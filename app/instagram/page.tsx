import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Foto } from '@/components/Foto';
import { Reels } from '@/components/Reels';
import { CtaFaixa, Reveal, Trilha } from '@/components/ui';
import { CONTEUDOS, PERFIL, postsInstagram, type PostInstagram } from '@/lib/instagram';
import { MSG, SITE } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Instagram da clínica',
  description: `Posts, vídeos e conteúdos do Instagram ${PERFIL.handle}, da clínica da ${SITE.nome}, no ${SITE.cidade}.`,
  alternates: { canonical: '/instagram' },
};

const dataCurta = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', timeZone: 'America/Sao_Paulo' });

/** primeira linha da legenda, sem hashtags: é o que resume o post */
const resumo = (legenda: string) => legenda.replace(/#\S+/g, '').trim().split('\n')[0];

function Post({ post }: { post: PostInstagram }) {
  const texto = resumo(post.legenda);
  return (
    <a href={post.link} target="_blank" rel="noopener" className="group block">
      <div className="foto-viva relative aspect-[4/5] w-full overflow-hidden bg-malva-nevoa">
        <Image
          src={post.imagem}
          alt={texto || `Post do Instagram ${PERFIL.handle}`}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover"
        />
        {post.tipo !== 'foto' && (
          <span className="rotulo absolute left-0 top-0 bg-ameixa/80 px-3 py-1.5 text-[10px] text-white">
            {post.tipo === 'video' ? 'Vídeo' : 'Carrossel'}
          </span>
        )}
      </div>
      <p className="rotulo mt-3 text-tinta-3">{dataCurta(post.data)}</p>
      {texto && (
        <p className="mt-1 line-clamp-3 text-[14px] leading-snug text-tinta-2 transition-colors group-hover:text-roxo md:text-[15px]">
          {texto}
        </p>
      )}
    </a>
  );
}

export default async function InstagramPage() {
  const posts = await postsInstagram();
  const aoVivo = posts.length > 0;

  return (
    <>
      <section className="bg-ameixa text-white -mt-[73px] pt-[73px]">
        <div className="wrap pt-12 pb-16 md:pt-20 md:pb-24">
          <Trilha claro itens={[{ href: '/', label: 'Início' }, { label: 'Instagram' }]} />
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="eyebrow text-malva">{PERFIL.handle}</p>
              <h1 className="display text-d1 text-white mt-6">
                A clínica no <em className="italic">dia a dia</em>.
              </h1>
              <p className="text-white/70 text-[17px] mt-6 max-w-medida">
                Resultados, bastidores e dúvidas respondidas, do jeito que aparecem no nosso perfil.
              </p>
            </div>
            <a href={PERFIL.url} target="_blank" rel="noopener" className="btn justify-self-start">
              Seguir no Instagram
            </a>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <h2 className="display text-d2">
          {aoVivo ? (
            <>
              Últimos <em className="italic">posts</em>
            </>
          ) : (
            <>
              Para ler e <em className="italic">salvar</em>
            </>
          )}
        </h2>
        <ul className="mt-9 grid grid-cols-2 gap-x-3 gap-y-9 md:mt-12 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
          {aoVivo
            ? posts.map((p) => (
                <li key={p.id}>
                  <Post post={p} />
                </li>
              ))
            : CONTEUDOS.map((c, i) => (
                <li key={c.arquivo} className="max-md:last:hidden">
                  <Reveal delay={(i % 3) * 70}>
                    <Link href={c.href} className="group block">
                      <Foto src={`/images/instagram/${c.arquivo}.jpg`} alt={c.titulo} className="aspect-[3/4] w-full" />
                      <p className="display mt-3 text-[17px] leading-snug transition-colors group-hover:text-roxo md:text-[21px]">
                        {c.titulo}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-snug text-tinta-3 md:text-[14.5px]">{c.texto}</p>
                    </Link>
                  </Reveal>
                </li>
              ))}
        </ul>
      </section>

      <section className="bg-superficie">
        <div className="wrap py-16 md:py-24">
          <h2 className="display text-d2 mb-10">
            Em <em className="italic">vídeo</em>
          </h2>
          <Reels />
        </div>
      </section>

      <CtaFaixa pergunta="Gostou do que viu? Conte o que você procura." botao="Falar no WhatsApp" mensagem={MSG.duvida} />
    </>
  );
}
