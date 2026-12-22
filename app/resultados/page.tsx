import type { Metadata } from 'next';
import { CATEGORIAS } from '@/lib/procedimentos';
import { CtaFaixa, Trilha, AvisoResultados } from '@/components/ui';
import { GaleriaCasos } from '@/components/GaleriaCasos';
import { Reels } from '@/components/Reels';
import { SITE, MSG } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Resultados: antes e depois',
  description: `Galeria de resultados de procedimentos estéticos realizados no ${SITE.cidade}, ${SITE.uf}. Imagens publicadas mediante autorização. Resultados variam por paciente.`,
  alternates: { canonical: '/resultados' },
};

export default function Resultados() {
  return (
    <>
      {/* topo escuro — a seção-âncora desta página */}
      <section className="bg-ameixa text-white -mt-[73px] pt-[73px]">
        <div className="wrap pt-16 pb-20 md:pt-20 md:pb-24">
          <Trilha claro itens={[{ href: '/', label: 'Início' }, { label: 'Resultados' }]} />
          <div className="max-w-3xl mt-10">
            <p className="eyebrow text-malva">Antes e depois</p>
            <h1 className="display text-d1 text-white mt-6">
              O resultado é<br />
              <em className="italic">individual</em>.
            </h1>
            <p className="text-white/70 text-[17px] mt-8 max-w-medida">
              Cada caso abaixo é de uma pessoa com anatomia, histórico e objetivo próprios. Servem para mostrar
              o tipo de trabalho, nunca para prometer o mesmo desfecho.
            </p>
          </div>
        </div>
      </section>

      <GaleriaCasos categorias={CATEGORIAS.map(({ slug, nome }) => ({ slug, nome }))} />

      <section className="wrap pb-20 md:pb-24">
        <div className="mt-20 border-t border-linha pt-16">
          <p className="eyebrow text-roxo">Em movimento</p>
          <h2 className="display text-d2 mt-5 mb-3">
            O procedimento <em className="italic">acontecendo</em>
          </h2>
          <p className="text-tinta-2 text-[17px] max-w-medida mb-10">
            Foto parada mostra o resultado. O vídeo mostra a técnica, o cuidado e o tempo que cada
            etapa leva.
          </p>
          <Reels />
        </div>

        <div className="mt-16 border-t border-linha pt-8">
          <AvisoResultados />
          <p className="text-[12px] text-tinta-3 mt-4 max-w-lg leading-relaxed">
            Nenhuma imagem é publicada sem termo de autorização de uso assinado pela paciente, em
            conformidade com as normas do conselho profissional.
          </p>
        </div>
      </section>

      <CtaFaixa
        pergunta="Quer entender o que é possível no seu caso?"
        botao="Agendar avaliação"
        mensagem={MSG.resultados}
      />
    </>
  );
}
