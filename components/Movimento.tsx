'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';

const BOTAO = '.btn, .btn-linha, .btn-claro';
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Movimento — a parte dos efeitos que precisa saber onde está o cursor ou a
 * que velocidade a página rola. O desenho de cada efeito fica no globals.css;
 * aqui só se escrevem variáveis CSS.
 *
 * Um ouvinte por evento, no documento inteiro, em vez de um por botão. Nada
 * disso roda para quem pediu menos movimento, e o que depende de mouse não
 * existe no celular.
 */
export function Movimento() {
  const pathname = usePathname();
  const primeira = useRef(true);

  /* a entrada suave vale na troca de página, não na primeira carga: lá ela só
     atrasaria o que a pessoa veio ver */
  useLayout(() => {
    if (primeira.current) primeira.current = false;
    else document.documentElement.dataset.navegou = '';
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const fim = new AbortController();
    const ouvir = { passive: true, signal: fim.signal };

    /* ——— botões: a cor nasce no ponto do cursor ou do toque ——— */
    const marcarPonto = (el: HTMLElement, x: number, y: number) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--x', `${x - r.left}px`);
      el.style.setProperty('--y', `${y - r.top}px`);
      return r;
    };
    const alvo = (e: PointerEvent, seletor: string) =>
      e.target instanceof Element ? e.target.closest<HTMLElement>(seletor) : null;

    document.addEventListener(
      'pointerdown',
      (e) => {
        const b = alvo(e, BOTAO);
        if (!b || e.pointerType === 'mouse') return;
        marcarPonto(b, e.clientX, e.clientY);
        b.dataset.toque = '';
        window.setTimeout(() => delete b.dataset.toque, 550);
      },
      ouvir,
    );

    if (temMouse) {
      let botao: HTMLElement | null = null;
      let foto: HTMLElement | null = null;
      let quadro = 0;

      const soltar = () => {
        botao?.style.removeProperty('--mx');
        botao?.style.removeProperty('--my');
      };
      const endireitar = () => {
        foto?.style.removeProperty('--rx');
        foto?.style.removeProperty('--ry');
      };

      const mover = (e: PointerEvent) => {
        const b = alvo(e, BOTAO);
        if (b !== botao) {
          soltar();
          botao = b;
        }
        if (b) {
          const r = marcarPonto(b, e.clientX, e.clientY);
          b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 10}px`);
          b.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 8}px`);
        }

        const f = alvo(e, '.group')?.querySelector<HTMLElement>('.foto-viva') ?? null;
        if (f !== foto) {
          endireitar();
          foto = f;
        }
        if (f) {
          const r = f.getBoundingClientRect();
          const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) - 0.5;
          const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) - 0.5;
          f.style.setProperty('--ry', `${px * 9}deg`);
          f.style.setProperty('--rx', `${py * -9}deg`);
        }

        const escura = alvo(e, 'section.bg-ameixa');
        if (escura) {
          const r = escura.getBoundingClientRect();
          escura.style.setProperty('--luz-x', `${e.clientX - r.left}px`);
          escura.style.setProperty('--luz-y', `${e.clientY - r.top}px`);
        }
      };

      document.addEventListener(
        'pointermove',
        (e) => {
          cancelAnimationFrame(quadro);
          quadro = requestAnimationFrame(() => mover(e));
        },
        ouvir,
      );
      document.documentElement.addEventListener(
        'pointerleave',
        () => {
          cancelAnimationFrame(quadro);
          soltar();
          endireitar();
        },
        ouvir,
      );
    }

    /* ——— letreiro: acelera com a rolagem e volta ao passo normal ——— */
    const fita = document.querySelector<HTMLElement>('.letreiro-fita');
    let ultimoY = window.scrollY;
    let ritmo = 1;
    let rodando = 0;
    const desacelerar = () => {
      ritmo += (1 - ritmo) * 0.06;
      if (ritmo < 1.05) ritmo = 1;
      fita?.getAnimations().forEach((a) => (a.playbackRate = ritmo));
      rodando = ritmo > 1 ? requestAnimationFrame(desacelerar) : 0;
    };
    window.addEventListener(
      'scroll',
      () => {
        ritmo = Math.min(14, ritmo + Math.abs(window.scrollY - ultimoY) * 0.04);
        ultimoY = window.scrollY;
        if (!rodando) rodando = requestAnimationFrame(desacelerar);
      },
      ouvir,
    );

    return () => {
      fim.abort();
      cancelAnimationFrame(rodando);
    };
  }, []);

  return null;
}

export default Movimento;
