/**
 * Reels da clínica.
 *
 * O vídeo é o material mais forte que a clínica produz — é o que roda no
 * Instagram e é o que mostra o procedimento acontecendo, não só o resultado
 * parado. Por isso ele abre a home e aparece na página de resultados.
 *
 * A ordem importa: o primeiro é o que abre o hero, então ele é a primeira
 * impressão da clínica. Os arquivos vivem em /public/videos, convertidos para
 * MP4 720p com faststart (começa a tocar antes de terminar de baixar) e com um
 * poster de mesmo nome, para não piscar preto no carregamento.
 */

export type Reel = {
  arquivo: string;
  titulo: string;
  categoria: string;
  detalhe?: string;
  /** arquivo sem trilha de áudio: o botão de som não aparece */
  semSom?: true;
};

export const REELS: Reel[] = [
  {
    arquivo: 'reel-harmonizacao-facial',
    titulo: 'Harmonização facial',
    categoria: 'facial',
  },
  {
    arquivo: 'reel-labial-antes-depois',
    titulo: 'Preenchimento labial',
    categoria: 'facial',
  },
  {
    arquivo: 'reel-harmonizacao-completa',
    titulo: 'Harmonização facial',
    detalhe: 'Olheiras, queixo, mandíbula, malar, bigode chinês e rinomodelação',
    categoria: 'facial',
    semSom: true,
  },
  {
    arquivo: 'reel-rinomodelacao-labial',
    titulo: 'Rinomodelação e preenchimento labial',
    categoria: 'facial',
    semSom: true,
  },
  {
    arquivo: 'reel-perfiloplastia',
    titulo: 'Perfiloplastia',
    categoria: 'facial',
  },
  {
    arquivo: 'reel-harmonizacao-facial-2',
    titulo: 'Harmonização facial',
    categoria: 'facial',
  },
  {
    arquivo: 'reel-labial-trend',
    titulo: 'Preenchimento labial',
    categoria: 'facial',
  },
  {
    arquivo: 'reel-clinica',
    titulo: 'Dia a dia da clínica',
    categoria: 'clinica',
  },
];

/** Mostra a agulha, então fica fora da trilha de vídeos: só no banner e na página do tratamento. */
const VASINHOS: Reel = {
  arquivo: 'reel-vasinhos',
  titulo: 'Aplicação nos vasinhos',
  categoria: 'vascular',
  semSom: true,
};

/** Sequência do banner da home: abre com a harmonização e emenda nos mais novos. */
const NOVOS = ['reel-harmonizacao-completa', 'reel-rinomodelacao-labial'];
export const REELS_HERO: Reel[] = [
  REELS[0],
  ...REELS.filter((r) => NOVOS.includes(r.arquivo)),
  VASINHOS,
  ...REELS.slice(1).filter((r) => !NOVOS.includes(r.arquivo)),
];

const POR_PROCEDIMENTO: Record<string, Reel[]> = {
  'tratamento-de-vasinhos': [VASINHOS],
  rinomodelacao: REELS.filter((r) =>
    ['reel-rinomodelacao-labial', 'reel-harmonizacao-completa'].includes(r.arquivo),
  ),
  'harmonizacao-facial': REELS.filter((r) => r.arquivo === 'reel-harmonizacao-completa'),
};

export const reelsDoProcedimento = (slug: string): Reel[] => POR_PROCEDIMENTO[slug] ?? [];
