'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';

/**
 * Trilho — carrossel horizontal com barra e setas próprias.
 *
 * A barra nativa não serve: o iPhone a esconde e, no computador, ela é fina
 * demais para acertar com o mouse. Aqui o traço continua fino, mas a área que
 * responde tem 44px de altura, aceita clique e arraste, e as setas avançam de
 * um em um. A rolagem com o dedo e com o trackpad continua sendo a nativa.
 */
export function Trilho({
  children,
  claro = false,
  rotulo,
  className = 'gap-4 md:gap-6',
}: {
  children: ReactNode;
  /** true sobre fundo escuro */
  claro?: boolean;
  /** o que está no carrossel, para leitor de tela */
  rotulo: string;
  className?: string;
}) {
  const pista = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState({ largura: 1, inicio: 0 });

  const medir = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    const curso = el.scrollWidth - el.clientWidth;
    const largura = Math.min(1, el.clientWidth / el.scrollWidth);
    setEstado({ largura, inicio: curso > 0 ? (el.scrollLeft / curso) * (1 - largura) : 0 });
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    medir();
    el.addEventListener('scroll', medir, { passive: true });
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => {
      el.removeEventListener('scroll', medir);
      obs.disconnect();
    };
  }, [medir]);

  const suave = (): ScrollBehavior =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  const passo = (direcao: 1 | -1) => {
    const el = pista.current;
    const item = el?.firstElementChild as HTMLElement | null;
    if (!el || !item) return;
    const vao = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direcao * (item.offsetWidth + vao), behavior: suave() });
  };

  /** leva o centro do marcador até o ponto apontado na barra */
  const irPara = (clientX: number, behavior: ScrollBehavior) => {
    const el = pista.current;
    const r = barra.current?.getBoundingClientRect();
    if (!el || !r || estado.largura >= 1) return;
    const ponto = (clientX - r.left) / r.width - estado.largura / 2;
    const fracao = Math.min(1, Math.max(0, ponto / (1 - estado.largura)));
    el.scrollTo({ left: fracao * (el.scrollWidth - el.clientWidth), behavior });
  };

  /* o encaixe automático briga com o arraste da barra: sai durante o gesto */
  const encaixe = (ligado: boolean) => {
    if (pista.current) pista.current.style.scrollSnapType = ligado ? '' : 'none';
  };

  const pegar = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    encaixe(false);
    irPara(e.clientX, 'auto');
  };
  const arrastar = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) irPara(e.clientX, 'auto');
  };

  const rola = estado.largura < 0.999;
  const noInicio = estado.inicio <= 0.002;
  const noFim = estado.inicio >= 1 - estado.largura - 0.002;
  const seta = `grid h-11 w-11 shrink-0 place-items-center border transition-colors disabled:opacity-30 ${
    claro
      ? 'border-white/35 text-white enabled:hover:bg-white enabled:hover:text-ameixa'
      : 'border-tinta/30 text-tinta enabled:hover:border-roxo enabled:hover:bg-roxo enabled:hover:text-white'
  }`;

  return (
    <div>
      <div
        ref={pista}
        role="group"
        aria-label={rotulo}
        tabIndex={0}
        className={`trilho -mx-6 flex snap-x snap-mandatory overflow-x-auto px-6 md:mx-0 md:px-0 ${className}`}
      >
        {children}
      </div>

      {rola && (
        <div className="mt-6 flex items-center gap-5">
          <div
            ref={barra}
            aria-hidden
            onPointerDown={pegar}
            onPointerMove={arrastar}
            onPointerUp={() => encaixe(true)}
            onPointerCancel={() => encaixe(true)}
            className="flex h-11 flex-1 cursor-pointer touch-none items-center"
          >
            <div className={`relative h-1 w-full ${claro ? 'bg-white/20' : 'bg-linha'}`}>
              <div
                className={`absolute inset-y-0 ${claro ? 'bg-white' : 'bg-roxo'}`}
                style={{ width: `${estado.largura * 100}%`, left: `${estado.inicio * 100}%` }}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" className={seta} onClick={() => passo(-1)} disabled={noInicio} aria-label="Anterior">
              <Seta className="rotate-180" />
            </button>
            <button type="button" className={seta} onClick={() => passo(1)} disabled={noFim} aria-label="Próximo">
              <Seta />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Seta({ className = '' }: { className?: string }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden className={className}>
      <path d="M1 6h15M11 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default Trilho;
