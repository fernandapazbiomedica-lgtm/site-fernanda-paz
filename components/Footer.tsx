import Link from 'next/link';
import { CATEGORIAS, porCategoria, type CategoriaSlug } from '@/lib/procedimentos';
import { SITE, wa, MSG , REDES } from '@/lib/site';

function ListaProcedimentos({ categoria, className = '' }: { categoria: CategoriaSlug; className?: string }) {
  return (
    <ul className={`space-y-3 sm:space-y-1.5 ${className}`}>
      {porCategoria(categoria).map((p) => (
        <li key={p.slug}>
          <Link
            href={`/procedimentos/${categoria}/${p.slug}`}
            className="text-[14.5px] sm:text-[13.5px] text-white/60 sm:text-white/55 hover:text-white transition-colors"
          >
            {p.nome}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ameixa text-white/80">
      <div className="wrap pt-16 pb-28 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_2fr]">
          {/* marca + contato */}
          <div>
            <p className="display text-3xl text-white leading-tight">
              {SITE.nome}
            </p>
            <p className="rotulo text-white/60 mt-3">
              {SITE.papel} · {SITE.crbm}
            </p>
            <p className="mt-6 text-white/70 text-[15px] max-w-xs">
              Atendimento em {SITE.cidade}, {SITE.uf}. Cada plano começa por uma avaliação individual.
            </p>
            <a href={wa(MSG.geral)} target="_blank" rel="noopener" className="btn mt-8 bg-white text-ameixa hover:bg-malva">
              WhatsApp {SITE.whatsapp.exibicao}
            </a>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {REDES.map((r) => (
                <a
                  key={r.nome}
                  href={r.url}
                  target="_blank"
                  rel="noopener"
                  className="rotulo text-white/60 hover:text-white transition-colors"
                >
                  {r.nome}
                </a>
              ))}
              <Link href="/contato" className="rotulo text-white/60 hover:text-white transition-colors">
                Como chegar
              </Link>
            </div>
          </div>

          {/* sitemap por categoria — SEO interno */}
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* celular: categorias recolhidas, para o rodapé não virar três telas de links */}
            <div className="sm:hidden">
              {CATEGORIAS.map((c) => (
                <details key={c.slug} className="group border-b border-white/12">
                  <summary className="rotulo flex min-h-[48px] cursor-pointer list-none items-center justify-between text-white">
                    {c.nome}
                    <span className="spark text-[11px] text-malva group-open:rotate-45">✦</span>
                  </summary>
                  <ListaProcedimentos categoria={c.slug} className="pb-5" />
                </details>
              ))}
            </div>
            {CATEGORIAS.map((c) => (
              <div key={c.slug} className="hidden sm:block">
                <Link href={`/procedimentos/${c.slug}`} className="rotulo text-white block mb-3 hover:text-malva transition-colors">
                  {c.nome}
                </Link>
                <ListaProcedimentos categoria={c.slug} />
              </div>
            ))}
            <div>
              <p className="rotulo text-white mb-3">Institucional</p>
              <ul className="grid grid-cols-2 gap-y-3 sm:block sm:space-y-1.5">
                {[
                  ['/sobre', 'A Dra. Fernanda'],
                  ['/procedimentos', 'Todos os procedimentos'],
                  ['/resultados', 'Resultados'],
                  ['/quizzes', 'Quizzes'],
                  ['/instagram', 'Instagram'],
                  ['/blog', 'Blog'],
                  ['/contato', 'Contato e localização'],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-[13.5px] text-white/55 hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/12 pt-8 grid gap-6 text-[12.5px] leading-relaxed text-white/65 md:grid-cols-[1fr_2fr] md:gap-12">
          <p>
            © {new Date().getFullYear()} {SITE.nome}
            <br />
            {SITE.crbm} · {SITE.cidade}, {SITE.uf}
          </p>
          <div className="max-w-2xl space-y-3 md:justify-self-end">
            <p>
              Imagens de pacientes: {SITE.nome}, {SITE.crbm}. Divulgação autorizada pelo usuário. Esta imagem não
              representa, em hipótese alguma, garantia de resultado, pois cada pessoa tem características únicas. Todo
              procedimento depende de avaliação individual prévia.
            </p>
            <p>
              É proibida a cópia, a reprodução e a redistribuição das fotos e dos vídeos deste site, no todo ou em
              parte, sem autorização por escrito da clínica.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
