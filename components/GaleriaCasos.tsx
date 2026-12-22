'use client';

import { useState } from 'react';
import { AntesDepois } from '@/components/AntesDepois';
import { Reveal } from '@/components/ui';
import { CASOS_GALERIA } from '@/lib/imagens';

/**
 * GaleriaCasos — grade de antes e depois com filtro por categoria.
 *
 * Só recebe categoria que tem caso publicado: filtro que leva a uma grade vazia
 * é pior do que filtro nenhum. Caso novo entra em lib/imagens.ts e aparece aqui
 * sozinho, com a contagem atualizada.
 */
export function GaleriaCasos({ categorias }: { categorias: { slug: string; nome: string }[] }) {
  const [ativa, setAtiva] = useState<string | null>(null);

  const filtros = [
    { slug: null, nome: 'Todos', total: CASOS_GALERIA.length },
    ...categorias
      .map((c) => ({ ...c, total: CASOS_GALERIA.filter((k) => k.categoria === c.slug).length }))
      .filter((c) => c.total > 0),
  ];
  const casos = ativa ? CASOS_GALERIA.filter((c) => c.categoria === ativa) : CASOS_GALERIA;

  return (
    <>
      <div className="border-b border-linha sticky top-[73px] bg-papel/95 backdrop-blur z-30">
        <div className="wrap flex gap-6 overflow-x-auto" role="group" aria-label="Filtrar casos por categoria">
          {filtros.map((f) => (
            <button
              key={f.nome}
              type="button"
              aria-pressed={ativa === f.slug}
              onClick={() => setAtiva(f.slug)}
              className={`rotulo whitespace-nowrap py-4 border-b-2 transition-colors ${
                ativa === f.slug
                  ? 'text-roxo border-roxo'
                  : 'text-tinta-3 border-transparent hover:text-roxo'
              }`}
            >
              {f.nome} ({f.total})
            </button>
          ))}
        </div>
      </div>

      <div className="wrap pt-10 md:pt-24">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-9 md:gap-x-6 md:gap-y-14">
          {casos.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 80}>
              <div className={i % 3 === 1 ? 'lg:mt-10' : ''}>
                <AntesDepois caso={c} className="aspect-[4/5] w-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
