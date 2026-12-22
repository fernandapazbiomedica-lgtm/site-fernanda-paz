import Link from 'next/link';
import { PROCEDIMENTOS } from '@/lib/procedimentos';

/**
 * Letreiro — a barra que passa os nomes dos procedimentos no topo do site.
 *
 * A lista vai duas vezes no HTML e a animação anda exatamente metade da
 * largura: quando termina, a segunda cópia está onde a primeira começou e a
 * volta não aparece. A segunda cópia fica fora da leitura de tela e do teclado.
 *
 * Só CSS: pausa no hover e no foco, e não anda para quem pediu menos movimento
 * (nesse caso vira uma lista que rola com o dedo).
 */
export function Letreiro() {
  const itens = PROCEDIMENTOS.filter((p) => p.destaque || p.categoria !== 'bem-estar');

  return (
    <nav aria-label="Procedimentos" className="letreiro bg-roxo text-white">
      <div className="letreiro-fita">
        {[0, 1].map((copia) => (
          <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0 items-center">
            {itens.map((p) => (
              <li key={p.slug} className="flex shrink-0 items-center">
                <Link
                  href={`/procedimentos/${p.categoria}/${p.slug}`}
                  tabIndex={copia === 1 ? -1 : undefined}
                  prefetch={false}
                  className="rotulo whitespace-nowrap px-4 py-2.5 text-[11px] transition-opacity hover:opacity-70 md:px-5"
                >
                  {p.nome}
                </Link>
                <span aria-hidden className="text-[9px] text-white/60">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </nav>
  );
}

export default Letreiro;
