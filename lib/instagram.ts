import { SITE } from '@/lib/site';

/**
 * Posts do Instagram para a página /instagram.
 *
 * Com a variável de ambiente INSTAGRAM_TOKEN preenchida na Vercel, os posts vêm
 * da API oficial (Instagram API with Instagram Login) e a página se atualiza
 * sozinha de hora em hora, sem precisar publicar o site de novo.
 *
 * Sem token, com token vencido ou com a API fora do ar, a função devolve lista
 * vazia e a página mostra os conteúdos da clínica que já estão no site. Ela
 * nunca quebra e nunca fica vazia.
 *
 * O token de longa duração vale 60 dias e precisa ser renovado antes disso.
 * Ele nunca entra no código nem no repositório.
 */

export type PostInstagram = {
  id: string;
  link: string;
  imagem: string;
  legenda: string;
  tipo: 'foto' | 'video' | 'carrossel';
  /** ISO 8601 */
  data: string;
};

type MidiaApi = {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
};

const TIPO = { IMAGE: 'foto', VIDEO: 'video', CAROUSEL_ALBUM: 'carrossel' } as const;

export async function postsInstagram(limite = 24): Promise<PostInstagram[]> {
  const token = process.env.INSTAGRAM_TOKEN;
  if (!token) return [];

  const busca = new URLSearchParams({
    fields: 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp',
    limit: String(limite),
    access_token: token,
  });

  try {
    const resposta = await fetch(`https://graph.instagram.com/me/media?${busca}`, {
      next: { revalidate: 3600 },
    });
    if (!resposta.ok) {
      console.error(`Instagram respondeu ${resposta.status}. Verifique se o INSTAGRAM_TOKEN venceu.`);
      return [];
    }
    const { data = [] } = (await resposta.json()) as { data?: MidiaApi[] };

    return data.flatMap((m) => {
      const imagem = m.thumbnail_url ?? (m.media_type === 'VIDEO' ? undefined : m.media_url);
      if (!imagem) return [];
      return [
        {
          id: m.id,
          link: m.permalink,
          imagem,
          legenda: m.caption ?? '',
          tipo: TIPO[m.media_type],
          data: m.timestamp,
        },
      ];
    });
  } catch {
    console.error('Não foi possível falar com o Instagram.');
    return [];
  }
}

/** Artes do feed guardadas no site, usadas enquanto a conexão não está ativa. */
export const CONTEUDOS: { arquivo: string; titulo: string; texto: string; href: string }[] = [
  { arquivo: 'labial', titulo: 'Lábios que conversam com o seu rosto', texto: 'Contorno, proporção e hidratação, planejados sem exagero.', href: '/procedimentos/facial/preenchimento-labial' },
  { arquivo: 'harmonizacao', titulo: 'Harmonia não é mudar quem você é', texto: 'É equilibrar proporções e valorizar o que já é seu.', href: '/procedimentos/facial/harmonizacao-facial' },
  { arquivo: '3sinais', titulo: '3 sinais de que sua pele pede hidratação', texto: 'Linhas finas no fim do dia, maquiagem que craquela, pele sem viço.', href: '/procedimentos/facial/skinbooster' },
  { arquivo: 'botoxmasc', titulo: 'Botox também é para homens', texto: 'Técnica e dose pensadas para manter os traços masculinos.', href: '/procedimentos/facial/toxina-botulinica' },
  { arquivo: 'bioestimulador', titulo: 'Firmeza que vem de dentro', texto: 'Estímulo de colágeno, com resposta gradual.', href: '/procedimentos/facial/bioestimuladores-faciais' },
  { arquivo: 'mandibula', titulo: 'Contorno do rosto mais definido', texto: 'O preenchimento de mandíbula respeita o conjunto do rosto.', href: '/procedimentos/facial/preenchimento-mandibular' },
  { arquivo: 'hidratacao', titulo: 'Hidratação que o creme não alcança', texto: 'Ácido hialurônico aplicado nas camadas mais profundas.', href: '/procedimentos/facial/skinbooster' },
  { arquivo: 'gordura', titulo: 'Aquela gordura que não sai nem com treino', texto: 'A lipo enzimática atua na gordura localizada.', href: '/procedimentos/corporal/lipo-enzimatica' },
  { arquivo: 'rino', titulo: 'Rinomodelação: ajustes sutis', texto: 'Suaviza o dorso e ajusta a ponta do nariz, sem cirurgia.', href: '/procedimentos/facial/rinomodelacao' },
];

export const PERFIL = SITE.instagram;
