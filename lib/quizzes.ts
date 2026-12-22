/**
 * Dados dos quizzes interativos.
 *
 * Cada alternativa soma pontos para um ou mais resultados. Assim uma pergunta
 * pode falar de sol, rotina ou histórico sem que a pessoa perceba para onde
 * cada resposta leva, e o resultado sai do conjunto, não de uma resposta só.
 *
 * Quando o segundo colocado chega perto do primeiro, ele aparece como "também
 * vale conversar sobre". Alternativas com `aviso` acrescentam uma observação ao
 * resultado: é informação que muda a conduta e que a pessoa deve levar para a
 * avaliação.
 *
 * Ao escrever: nada de diagnóstico, promessa de resultado, preço ou promoção
 * (Res. CFBM 330/2020, art. 11).
 */

export type Opcao = {
  texto: string;
  pontos: Record<string, number>;
  aviso?: string;
};

export type Pergunta = {
  texto: string;
  /** uma linha de contexto: por que a pergunta importa */
  apoio?: string;
  opcoes: Opcao[];
};

export type Resultado = {
  id: string;
  titulo: string;
  descricao: string;
  /** o que perguntar na avaliação */
  pergunte: string;
  recomendacoes: { label: string; href: string; texto: string }[];
  /** leitura complementar: artigo do blog ou página de categoria */
  artigo: { label: string; href: string };
};

export type Quiz = {
  slug: string;
  titulo: string;
  categoria: string;
  descricao: string;
  perguntas: Pergunta[];
  resultados: Resultado[];
};

export const QUIZZES: Quiz[] = [
  {
    slug: 'pele',
    titulo: 'O que a sua pele está pedindo?',
    categoria: 'Pele',
    descricao:
      'Oleosidade, falta de água, sensibilidade, mancha ou perda de viço: cada uma pede um caminho diferente, e é fácil confundir.',
    perguntas: [
      {
        texto: 'Você lavou o rosto e não passou nada. Uma hora depois, como ele está?',
        apoio: 'É o jeito mais simples de ver o comportamento da pele sem interferência de produto.',
        opcoes: [
          { texto: 'Brilhando, principalmente na testa e no nariz', pontos: { oleosa: 3 } },
          { texto: 'Repuxando, com vontade de passar creme', pontos: { seca: 3 } },
          { texto: 'Avermelhado ou ardendo em alguns pontos', pontos: { sensivel: 3 } },
          { texto: 'Confortável, quase não penso nisso', pontos: { firmeza: 1, manchas: 1 } },
        ],
      },
      {
        texto: 'No fim do dia, o que a maquiagem ou o protetor costuma mostrar?',
        opcoes: [
          { texto: 'Derreteu e juntou nos poros', pontos: { oleosa: 2 } },
          { texto: 'Craquelou nas linhas finas', pontos: { seca: 2, firmeza: 1 } },
          { texto: 'As manchas voltaram a aparecer por baixo', pontos: { manchas: 3 } },
          { texto: 'Aguentou bem, o que mudou foi o ar de cansaço', pontos: { firmeza: 2 } },
        ],
      },
      {
        texto: 'Quando você tem uma espinha ou um machucado, o que fica depois?',
        apoio: 'A resposta da pele à inflamação ajuda a decidir a intensidade de um peeling, por exemplo.',
        opcoes: [
          { texto: 'Uma marca escura que leva semanas ou meses', pontos: { manchas: 3 } },
          { texto: 'Uma marca vermelha que demora a sair', pontos: { sensivel: 2, manchas: 1 } },
          { texto: 'Às vezes um furinho ou relevo', pontos: { oleosa: 2 } },
          { texto: 'Nada, some sozinho', pontos: { seca: 1, firmeza: 1 } },
        ],
      },
      {
        texto: 'Produto novo com ácido ou vitamina C. O que costuma acontecer?',
        opcoes: [
          { texto: 'Arde, coça ou descama, e eu desisto', pontos: { sensivel: 3 } },
          { texto: 'Resseca nos primeiros dias', pontos: { seca: 2 } },
          { texto: 'Uso sem problema, mas não vejo diferença', pontos: { firmeza: 2, manchas: 1 } },
          { texto: 'Gosto, controla o brilho', pontos: { oleosa: 2 } },
        ],
      },
      {
        texto: 'Qual destas frases parece com a sua relação com o sol?',
        opcoes: [
          { texto: 'Moro perto da praia e pego sol quase toda semana', pontos: { manchas: 2, firmeza: 1 } },
          { texto: 'Uso protetor todo dia e reaplico', pontos: { seca: 1, sensivel: 1 } },
          { texto: 'Passo de manhã e esqueço do resto', pontos: { manchas: 2 } },
          { texto: 'Evito, porque o protetor pesa ou dá espinha', pontos: { oleosa: 2 } },
        ],
      },
      {
        texto: 'Compare com uma foto sua de cinco anos atrás. O que mudou mais?',
        opcoes: [
          { texto: 'A cor: hoje está menos uniforme', pontos: { manchas: 3 } },
          { texto: 'A firmeza: o rosto parece mais "solto"', pontos: { firmeza: 3 } },
          { texto: 'A textura: poros e marcas mais visíveis', pontos: { oleosa: 2 } },
          { texto: 'O viço: ela parece mais opaca', pontos: { seca: 2, firmeza: 1 } },
        ],
      },
      {
        texto: 'Alguma destas situações é a sua hoje?',
        apoio: 'Não muda a sua pele, mas muda o que pode ser feito agora.',
        opcoes: [
          {
            texto: 'Estou grávida ou amamentando',
            pontos: {},
            aviso: 'Gravidez e amamentação restringem boa parte dos procedimentos. Avise logo no primeiro contato.',
          },
          {
            texto: 'Uso ou usei isotretinoína no último ano',
            pontos: { oleosa: 1 },
            aviso: 'O uso recente de isotretinoína muda o momento certo para peelings e microagulhamento. Leve a data da última dose.',
          },
          {
            texto: 'Tenho melasma já identificado por um profissional',
            pontos: { manchas: 3 },
            aviso: 'Melasma é crônico e reage a calor e a inflamação, por isso o tratamento é de controle e vai por etapas.',
          },
          { texto: 'Nenhuma delas', pontos: {} },
        ],
      },
    ],
    resultados: [
      {
        id: 'oleosa',
        titulo: 'Equilíbrio da oleosidade',
        descricao:
          'Suas respostas apontam para uma pele que produz mais sebo e guarda marcas de textura. Ressecar costuma piorar: o caminho é regular, desobstruir e só depois tratar relevo.',
        pergunte: 'Minhas marcas são de relevo ou só de cor? O tratamento é diferente para cada uma.',
        recomendacoes: [
          { label: 'Peelings faciais', href: '/procedimentos/facial/peelings-faciais', texto: 'renovam a superfície e ajudam nos poros' },
          { label: 'Microagulhamento facial', href: '/procedimentos/facial/microagulhamento-facial', texto: 'trabalha textura e marcas' },
          { label: 'Cicatrizes de acne', href: '/procedimentos/facial/cicatrizes-de-acne', texto: 'quando o relevo já ficou' },
        ],
        artigo: { label: 'Como cuidar da pele oleosa e com acne', href: '/blog/pele-oleosa-acneica' },
      },
      {
        id: 'seca',
        titulo: 'Água antes de tudo',
        descricao:
          'O que você descreve combina com falta de água na pele: repuxa, craquela e perde o viço. Isso acontece até em pele oleosa, e muita linha fina suaviza só de hidratar direito.',
        pergunte: 'Minha pele é seca ou está desidratada? E o que eu uso em casa está ajudando?',
        recomendacoes: [
          { label: 'Skinbooster', href: '/procedimentos/facial/skinbooster', texto: 'hidratação injetável, em camada mais profunda' },
          { label: 'Hidratação profunda', href: '/procedimentos/pele/hidratacao-profunda', texto: 'para recuperar conforto e viço' },
          { label: 'Planejamento de skincare', href: '/procedimentos/facial/planejamento-skincare', texto: 'para a rotina de casa sustentar o resto' },
        ],
        artigo: { label: 'Pele seca: o que muda na rotina', href: '/blog/pele-seca' },
      },
      {
        id: 'sensivel',
        titulo: 'Barreira em primeiro lugar',
        descricao:
          'Sua pele reage rápido. Antes de pensar em procedimento mais intenso, faz sentido acalmar e reconstruir a barreira. Começar pelo mais forte costuma custar caro para quem reage assim.',
        pergunte: 'O que eu devo parar de usar agora, e por quanto tempo, antes de tratar?',
        recomendacoes: [
          { label: 'Planejamento de skincare', href: '/procedimentos/facial/planejamento-skincare', texto: 'menos produto, na ordem certa' },
          { label: 'PDRN', href: '/procedimentos/facial/pdrn', texto: 'voltado à recuperação da pele' },
          { label: 'Hidratação profunda', href: '/procedimentos/pele/hidratacao-profunda', texto: 'conforto antes de intensidade' },
        ],
        artigo: { label: 'Pele sensível: como cuidar sem irritar', href: '/blog/pele-sensivel' },
      },
      {
        id: 'manchas',
        titulo: 'Cor e uniformidade',
        descricao:
          'O tom é o que mais aparece nas suas respostas. Mancha de sol, marca de espinha e melasma se parecem no espelho e pedem condutas bem diferentes, então identificar vem antes de tratar.',
        pergunte: 'Que tipo de mancha é a minha, e o que pode fazê-la escurecer?',
        recomendacoes: [
          { label: 'Manchas', href: '/procedimentos/pele/manchas', texto: 'para entender a origem de cada uma' },
          { label: 'Melasma', href: '/procedimentos/pele/melasma', texto: 'tratamento de controle, por etapas' },
          { label: 'Peelings faciais', href: '/procedimentos/facial/peelings-faciais', texto: 'com intensidade escolhida para a sua pele' },
        ],
        artigo: { label: 'O que piora o melasma', href: '/blog/o-que-piora-o-melasma' },
      },
      {
        id: 'firmeza',
        titulo: 'Estímulo de colágeno',
        descricao:
          'Sua pele se comporta bem no dia a dia, e o que mudou foi firmeza e viço. É o perfil em que tratar aos poucos, estimulando o que a própria pele produz, costuma fazer mais sentido do que repor volume.',
        pergunte: 'Meu caso é de qualidade de pele, de sustentação ou dos dois?',
        recomendacoes: [
          { label: 'Bioestimuladores faciais', href: '/procedimentos/facial/bioestimuladores-faciais', texto: 'resposta gradual, ao longo de meses' },
          { label: 'Microagulhamento facial', href: '/procedimentos/facial/microagulhamento-facial', texto: 'estímulo e textura' },
          { label: 'Rejuvenescimento', href: '/procedimentos/pele/rejuvenescimento', texto: 'visão geral dos caminhos' },
        ],
        artigo: { label: 'Bioestimulador: o tempo que ele pede', href: '/blog/bioestimulador-de-colageno-o-tempo-que-ele-pede' },
      },
    ],
  },

  {
    slug: 'rosto',
    titulo: 'Por onde começar no rosto?',
    categoria: 'Rosto',
    descricao:
      'Movimento, sustentação, contorno, lábios ou pele. Descubra qual conversa vem primeiro no seu caso.',
    perguntas: [
      {
        texto: 'Em que momento o seu rosto mais te incomoda?',
        opcoes: [
          { texto: 'Quando rio ou franzo a testa', pontos: { movimento: 3 } },
          { texto: 'De perfil, em fotos que os outros tiram', pontos: { contorno: 3 } },
          { texto: 'No fim do dia, com cara de cansaço', pontos: { sustentacao: 2, pele: 1 } },
          { texto: 'De perto, no espelho do banheiro', pontos: { pele: 3 } },
          { texto: 'Quando falo ou passo batom', pontos: { labios: 3 } },
        ],
      },
      {
        texto: 'Pare em frente ao espelho com o rosto relaxado. As linhas da testa e dos olhos:',
        apoio: 'Linha que só aparece no movimento e linha que já ficou são tratadas de formas diferentes.',
        opcoes: [
          { texto: 'Somem quando relaxo', pontos: { movimento: 3 } },
          { texto: 'Continuam ali, mesmo parado', pontos: { movimento: 2, pele: 2 } },
          { texto: 'Quase não tenho', pontos: { contorno: 1, labios: 1 } },
          { texto: 'O que vejo mais é o sulco ao lado do nariz', pontos: { sustentacao: 3 } },
        ],
      },
      {
        texto: 'Se você apoia os dedos nas maçãs do rosto e puxa de leve para cima, o que pensa?',
        opcoes: [
          { texto: 'Era assim que meu rosto era', pontos: { sustentacao: 3 } },
          { texto: 'Muda pouco, meu ponto é outro', pontos: { labios: 1, movimento: 1, pele: 1 } },
          { texto: 'Gosto mais do desenho da mandíbula assim', pontos: { contorno: 2, sustentacao: 1 } },
          { texto: 'Fica estranho, prefiro como está', pontos: { pele: 1, movimento: 1 } },
        ],
      },
      {
        texto: 'Qual elogio você gostaria de ouvir?',
        opcoes: [
          { texto: '"Você está com cara de quem descansou"', pontos: { movimento: 2, sustentacao: 1 } },
          { texto: '"Que pele bonita"', pontos: { pele: 3 } },
          { texto: '"Seu rosto está mais marcado, emagreceu?"', pontos: { contorno: 3 } },
          { texto: '"Sua boca é linda"', pontos: { labios: 3 } },
        ],
      },
      {
        texto: 'E qual comentário te faria se arrepender?',
        apoio: 'Dizer o que você não quer ajuda tanto quanto dizer o que quer.',
        opcoes: [
          { texto: '"Você está sem expressão"', pontos: { movimento: 1, pele: 1 } },
          { texto: '"Seu rosto está inchado"', pontos: { sustentacao: 2 } },
          { texto: '"Você mudou, quase não reconheci"', pontos: { pele: 1, sustentacao: 1 } },
          { texto: '"Fez a boca, né?"', pontos: { labios: 2 } },
        ],
      },
      {
        texto: 'Qual destes ritmos combina com você?',
        opcoes: [
          { texto: 'Mudança aos poucos, ao longo de meses', pontos: { sustentacao: 2, pele: 1 } },
          { texto: 'Algo pontual, que eu veja logo', pontos: { labios: 2, contorno: 1 } },
          { texto: 'Manutenção leve, algumas vezes por ano', pontos: { movimento: 2 } },
          { texto: 'Um plano completo, por etapas', pontos: { contorno: 2, sustentacao: 1 } },
        ],
      },
      {
        texto: 'Você já fez algum procedimento injetável no rosto?',
        opcoes: [
          { texto: 'Nunca', pontos: {} },
          {
            texto: 'Sim, no último ano',
            pontos: {},
            aviso: 'Leve o nome do produto, a região e a data do que você já fez. Isso muda o que pode ser aplicado e onde.',
          },
          {
            texto: 'Sim, e não sei qual produto foi usado',
            pontos: {},
            aviso: 'Tente recuperar com quem aplicou o nome do produto e a data. Sem essa informação, a avaliação precisa de cuidado extra.',
          },
          {
            texto: 'Sim, e não gostei',
            pontos: {},
            aviso: 'Conte o que incomodou e leve fotos de antes. Entender o que não funcionou vem antes de fazer algo novo.',
          },
        ],
      },
    ],
    resultados: [
      {
        id: 'movimento',
        titulo: 'Linhas de movimento',
        descricao:
          'O que te incomoda aparece quando o rosto se mexe. A conversa começa por dosar o movimento, e a dose certa é a que suaviza sem apagar a expressão.',
        pergunte: 'Quais músculos valem tratar no meu caso, e quais é melhor deixar trabalhar?',
        recomendacoes: [
          { label: 'Toxina botulínica', href: '/procedimentos/facial/toxina-botulinica', texto: 'testa, entre as sobrancelhas e olhos' },
          { label: 'Skinbooster', href: '/procedimentos/facial/skinbooster', texto: 'para a linha fina que já ficou na pele' },
        ],
        artigo: { label: 'Botox deixa o rosto congelado?', href: '/blog/botox-deixa-o-rosto-congelado' },
      },
      {
        id: 'sustentacao',
        titulo: 'Sustentação',
        descricao:
          'Suas respostas falam de apoio, não de ruga. Quando a estrutura cede, o sulco aparece como consequência, e preencher só o sulco costuma pesar o rosto.',
        pergunte: 'Meu caso pede estímulo de colágeno, fios ou reposição de volume? Em que ordem?',
        recomendacoes: [
          { label: 'Bioestimuladores faciais', href: '/procedimentos/facial/bioestimuladores-faciais', texto: 'firmeza construída aos poucos' },
          { label: 'Fios de sustentação', href: '/procedimentos/facial/fios-de-sustentacao', texto: 'quando a queda é leve a moderada' },
          { label: 'Preenchimento malar', href: '/procedimentos/facial/preenchimento-malar', texto: 'apoio no terço médio' },
        ],
        artigo: { label: 'Toxina botulínica ou fios de PDO?', href: '/blog/toxina-botulinica-ou-fios-de-pdo' },
      },
      {
        id: 'contorno',
        titulo: 'Contorno e proporção',
        descricao:
          'Você olha para o desenho do rosto como um todo. Queixo, mandíbula, malar e nariz se influenciam, então vale planejar o conjunto antes de escolher um ponto.',
        pergunte: 'Qual região muda mais o meu perfil com a menor intervenção?',
        recomendacoes: [
          { label: 'Harmonização facial', href: '/procedimentos/facial/harmonizacao-facial', texto: 'o plano que organiza as etapas' },
          { label: 'Preenchimento de mento', href: '/procedimentos/facial/preenchimento-mento', texto: 'projeção do queixo' },
          { label: 'Preenchimento mandibular', href: '/procedimentos/facial/preenchimento-mandibular', texto: 'linha da mandíbula' },
          { label: 'Rinomodelação', href: '/procedimentos/facial/rinomodelacao', texto: 'ajuste do perfil do nariz' },
        ],
        artigo: { label: 'Harmonização facial não é um procedimento', href: '/blog/harmonizacao-facial-nao-e-um-procedimento' },
      },
      {
        id: 'labios',
        titulo: 'Lábios',
        descricao:
          'O centro da sua atenção é a boca. Contorno, hidratação e volume são três coisas diferentes, e dá para trabalhar uma sem mexer nas outras.',
        pergunte: 'Meu lábio precisa de volume, de contorno ou só de hidratação?',
        recomendacoes: [
          { label: 'Preenchimento labial', href: '/procedimentos/facial/preenchimento-labial', texto: 'planejado para a proporção do seu rosto' },
        ],
        artigo: { label: 'Quanto tempo dura o preenchimento labial', href: '/blog/quanto-tempo-dura-preenchimento-labial' },
      },
      {
        id: 'pele',
        titulo: 'Qualidade de pele',
        descricao:
          'Seu incômodo está na superfície: textura, viço, poro, marca. Antes de pensar em volume, tratar a pele costuma ser o passo que mais aparece.',
        pergunte: 'O que dá para resolver com rotina de casa e o que precisa de consultório?',
        recomendacoes: [
          { label: 'Skinbooster', href: '/procedimentos/facial/skinbooster', texto: 'viço e hidratação' },
          { label: 'Microagulhamento facial', href: '/procedimentos/facial/microagulhamento-facial', texto: 'textura e poros' },
          { label: 'Peelings faciais', href: '/procedimentos/facial/peelings-faciais', texto: 'renovação da superfície' },
        ],
        artigo: { label: 'Linhas de expressão e rugas: o que considerar', href: '/blog/linhas-expressao-rugas' },
      },
    ],
  },

  {
    slug: 'corpo',
    titulo: 'Gordura, flacidez ou textura?',
    categoria: 'Corpo',
    descricao:
      'No espelho elas se misturam, e o tratamento de uma não resolve a outra. Sete perguntas para separar.',
    perguntas: [
      {
        texto: 'Escolha a região que mais te incomoda e pince com os dedos. O que você sente?',
        apoio: 'A espessura da dobra é uma das primeiras coisas que se observa na avaliação.',
        opcoes: [
          { texto: 'Uma dobra cheia e macia', pontos: { gordura: 3 } },
          { texto: 'Uma pele fina, que demora a voltar', pontos: { flacidez: 3 } },
          { texto: 'Furinhos que ficam mais fundos', pontos: { celulite: 3 } },
          { texto: 'Nada demais, o que vejo é na superfície', pontos: { estrias: 2 } },
        ],
      },
      {
        texto: 'Como a região fica quando você contrai o músculo?',
        opcoes: [
          { texto: 'Igual, o volume continua ali', pontos: { gordura: 2 } },
          { texto: 'Melhora bastante, e cai quando relaxo', pontos: { flacidez: 2, contorno: 1 } },
          { texto: 'Os furinhos aparecem mais', pontos: { celulite: 3 } },
          { texto: 'Falta forma, mesmo contraindo', pontos: { contorno: 3 } },
        ],
      },
      {
        texto: 'O que aconteceu com o seu peso nos últimos dois anos?',
        opcoes: [
          { texto: 'Emagreci e a pele não acompanhou', pontos: { flacidez: 3 } },
          { texto: 'Estável, mas aquela área nunca responde', pontos: { gordura: 3 } },
          {
            texto: 'Subiu e desceu algumas vezes',
            pontos: { flacidez: 1, estrias: 2 },
            aviso: 'Com o peso ainda variando, vale combinar o momento certo de começar para o resultado não se perder.',
          },
          { texto: 'Tive uma gestação', pontos: { flacidez: 2, estrias: 2 } },
        ],
      },
      {
        texto: 'Qual luz é a sua inimiga?',
        opcoes: [
          { texto: 'A do provador, que vem de cima', pontos: { celulite: 3 } },
          { texto: 'A do sol de lado, na praia', pontos: { estrias: 2, celulite: 1 } },
          { texto: 'Nenhuma: o problema é a silhueta', pontos: { gordura: 2, contorno: 2 } },
          { texto: 'A do banheiro, quando me inclino para frente', pontos: { flacidez: 3 } },
        ],
      },
      {
        texto: 'Se a região tem marcas, como elas são?',
        apoio: 'Estria avermelhada é recente e responde de um jeito. A branca é antiga e pede outra abordagem.',
        opcoes: [
          { texto: 'Linhas avermelhadas ou arroxeadas', pontos: { estrias: 4 } },
          { texto: 'Linhas brancas ou da cor da pele', pontos: { estrias: 4 } },
          { texto: 'Depressões arredondadas', pontos: { celulite: 2 } },
          { texto: 'Não tem marcas', pontos: { gordura: 1, contorno: 1, flacidez: 1 } },
        ],
      },
      {
        texto: 'Qual peça de roupa você deixou de usar?',
        opcoes: [
          { texto: 'Calça justa ou top, porque marca', pontos: { gordura: 3 } },
          { texto: 'Regata ou blusa sem manga', pontos: { flacidez: 2, gordura: 1 } },
          { texto: 'Short e biquíni', pontos: { celulite: 2, estrias: 2 } },
          { texto: 'Vestido justo, porque falta forma', pontos: { contorno: 3 } },
        ],
      },
      {
        texto: 'Alguma destas situações é a sua hoje?',
        opcoes: [
          {
            texto: 'Gravidez, amamentação ou parto recente',
            pontos: {},
            aviso: 'Gravidez e amamentação restringem os procedimentos corporais. Avise logo no primeiro contato.',
          },
          {
            texto: 'Uso anticoagulante ou tenho alguma doença em tratamento',
            pontos: {},
            aviso: 'Leve a lista de medicamentos que você usa, com dose. Não interrompa nada por conta própria.',
          },
          {
            texto: 'Tenho viagem ou praia nas próximas semanas',
            pontos: {},
            aviso: 'Alguns procedimentos pedem intervalo sem sol. Conte a data da viagem para o plano caber nela.',
          },
          { texto: 'Nenhuma delas', pontos: {} },
        ],
      },
    ],
    resultados: [
      {
        id: 'gordura',
        titulo: 'Gordura localizada',
        descricao:
          'O que você descreve parece volume que não responde à rotina. É tratamento de contorno, não de emagrecimento: funciona melhor com peso estável e em área bem definida.',
        pergunte: 'Minha pele tem firmeza para acompanhar a redução, ou preciso cuidar disso junto?',
        recomendacoes: [
          { label: 'Lipo enzimática', href: '/procedimentos/corporal/lipo-enzimatica', texto: 'aplicação em gordura localizada' },
          { label: 'Gordura localizada', href: '/procedimentos/corporal/gordura-localizada', texto: 'como o protocolo é montado' },
          { label: 'Papada', href: '/procedimentos/corporal/papada', texto: 'se a região é abaixo do queixo' },
        ],
        artigo: { label: 'Lipo enzimática: o que esperar', href: '/blog/lipo-enzimatica-o-que-esperar' },
      },
      {
        id: 'flacidez',
        titulo: 'Firmeza da pele',
        descricao:
          'O volume já não é a questão, e sim a pele que não voltou junto. O trabalho é de estímulo, em etapas, e o tempo de resposta faz parte do tratamento.',
        pergunte: 'O que é flacidez de pele e o que é de músculo no meu caso?',
        recomendacoes: [
          { label: 'Bioestimuladores corporais', href: '/procedimentos/corporal/bioestimuladores-corporais', texto: 'estímulo de colágeno' },
          { label: 'Flacidez', href: '/procedimentos/corporal/flacidez', texto: 'os caminhos por região' },
          { label: 'Microagulhamento corporal', href: '/procedimentos/corporal/microagulhamento-corporal', texto: 'firmeza e textura' },
        ],
        artigo: { label: 'Quando começar os tratamentos para o verão', href: '/blog/quando-comecar-tratamentos-para-o-verao' },
      },
      {
        id: 'celulite',
        titulo: 'Relevo e celulite',
        descricao:
          'Os furinhos são o ponto central. Eles têm mais a ver com as fibras que puxam a pele para baixo do que com peso, e por isso emagrecer nem sempre muda o quadro.',
        pergunte: 'Meus furinhos vêm de fibra, de gordura ou de flacidez?',
        recomendacoes: [
          { label: 'Celulite', href: '/procedimentos/corporal/celulite', texto: 'avaliação do tipo e do grau' },
          { label: 'Subcisão', href: '/procedimentos/corporal/subcisao', texto: 'para as depressões mais fundas' },
          { label: 'Bioestimuladores corporais', href: '/procedimentos/corporal/bioestimuladores-corporais', texto: 'quando há flacidez junto' },
        ],
        artigo: { label: 'Ver todos os procedimentos corporais', href: '/procedimentos/corporal' },
      },
      {
        id: 'estrias',
        titulo: 'Estrias e textura',
        descricao:
          'Suas respostas apontam para a superfície da pele. Estria é uma cicatriz: o objetivo é aproximar cor e textura da pele em volta, e o tempo que ela tem muda a estratégia.',
        pergunte: 'Minhas estrias são recentes ou antigas, e quantas sessões costumam fazer sentido?',
        recomendacoes: [
          { label: 'Estrias', href: '/procedimentos/corporal/estrias', texto: 'recentes e antigas' },
          { label: 'Microagulhamento corporal', href: '/procedimentos/corporal/microagulhamento-corporal', texto: 'estímulo de reparo' },
          { label: 'Peelings corporais', href: '/procedimentos/corporal/peelings-corporais', texto: 'renovação e uniformidade' },
        ],
        artigo: { label: 'Estrias brancas ou vermelhas têm tratamento?', href: '/blog/estrias-brancas-ou-vermelhas-tem-tratamento' },
      },
      {
        id: 'contorno',
        titulo: 'Forma e definição',
        descricao:
          'Você sente falta de desenho, mais do que excesso. Aqui a conversa é sobre projeção e proporção, e sobre o que o treino já faz por você.',
        pergunte: 'Definição ou modelação: qual delas combina com o meu corpo hoje?',
        recomendacoes: [
          { label: 'Glúteo', href: '/procedimentos/corporal/gluteo', texto: 'forma e projeção' },
          { label: 'Modelação abdominal', href: '/procedimentos/corporal/modelacao-abdominal', texto: 'contorno do abdômen' },
          { label: 'Definição abdominal', href: '/procedimentos/corporal/definicao-abdominal', texto: 'para quem já treina' },
        ],
        artigo: { label: 'Definição ou modelação abdominal?', href: '/blog/definicao-x-modelacao-abdominal' },
      },
    ],
  },

  {
    slug: 'cabelo',
    titulo: 'Queda normal ou sinal de alerta?',
    categoria: 'Capilar',
    descricao:
      'Todo mundo perde cabelo. Seis perguntas para entender o padrão da sua queda e saber se é hora de investigar.',
    perguntas: [
      {
        texto: 'Como você percebeu que algo mudou?',
        opcoes: [
          { texto: 'Muito fio no ralo e na escova, de repente', pontos: { recente: 3 } },
          { texto: 'A risca do meio foi alargando', pontos: { afinamento: 3 } },
          { texto: 'As entradas ou o topo ficaram mais ralos', pontos: { afinamento: 3 } },
          { texto: 'Apareceu uma falha redonda, sem fio', pontos: { investigar: 30 } },
          { texto: 'O cabelo não cai tanto, mas está fraco', pontos: { fibra: 3 } },
        ],
      },
      {
        texto: 'Há quanto tempo isso acontece?',
        opcoes: [
          { texto: 'Menos de três meses', pontos: { recente: 3 } },
          { texto: 'De três meses a um ano', pontos: { recente: 1, afinamento: 1 } },
          { texto: 'Anos, bem devagar', pontos: { afinamento: 3 } },
          { texto: 'Vai e volta', pontos: { fibra: 2, recente: 1 } },
        ],
      },
      {
        texto: 'Pense nos três ou quatro meses antes de começar. Aconteceu alguma destas coisas?',
        apoio: 'O fio que cai hoje costuma ter recebido o aviso meses atrás.',
        opcoes: [
          { texto: 'Febre alta, cirurgia, parto ou doença', pontos: { recente: 3 } },
          { texto: 'Emagrecimento rápido ou dieta restritiva', pontos: { recente: 3 } },
          { texto: 'Um período de muito estresse', pontos: { recente: 2 } },
          { texto: 'Descoloração, alisamento ou química', pontos: { fibra: 3 } },
          { texto: 'Nada que eu lembre', pontos: { afinamento: 2 } },
        ],
      },
      {
        texto: 'Olhe um fio que caiu. Como ele é?',
        opcoes: [
          { texto: 'Comprido, com uma bolinha clara na ponta', pontos: { recente: 2 } },
          { texto: 'Curto e quebrado, sem bolinha', pontos: { fibra: 3 } },
          { texto: 'Mais fino do que os outros', pontos: { afinamento: 3 } },
          { texto: 'Nunca reparei', pontos: {} },
        ],
      },
      {
        texto: 'E o couro cabeludo?',
        opcoes: [
          { texto: 'Normal', pontos: {} },
          { texto: 'Oleoso ou com caspa', pontos: { fibra: 1, afinamento: 1 } },
          {
            texto: 'Dói, arde, coça muito ou tem feridas',
            pontos: { investigar: 30 },
            aviso: 'Dor, ferida ou coceira intensa no couro cabeludo pedem consulta com dermatologista antes de qualquer procedimento estético.',
          },
          { texto: 'Aparece mais quando tomo sol', pontos: { afinamento: 2 } },
        ],
      },
      {
        texto: 'Seus pais ou avós têm cabelo ralo ou calvície?',
        opcoes: [
          { texto: 'Sim, dos dois lados ou bem marcado', pontos: { afinamento: 3 } },
          { texto: 'Um caso ou outro', pontos: { afinamento: 1 } },
          { texto: 'Não', pontos: { recente: 1, fibra: 1 } },
          { texto: 'Não sei dizer', pontos: {} },
        ],
      },
    ],
    resultados: [
      {
        id: 'recente',
        titulo: 'Queda recente, com gatilho',
        descricao:
          'O padrão lembra uma queda que veio depois de um evento no corpo. Muitas vezes ela se resolve, mas descobrir o motivo importa mais do que tratar o fio, e exames podem ajudar.',
        pergunte: 'Quais exames fazem sentido antes de começar um protocolo?',
        recomendacoes: [
          { label: 'Queda capilar', href: '/procedimentos/capilar/queda-capilar', texto: 'como a avaliação é feita' },
          { label: 'Intradermoterapia capilar', href: '/procedimentos/capilar/intradermoterapia-capilar', texto: 'apoio à fase de recuperação' },
        ],
        artigo: { label: 'Queda de cabelo: quando procurar tratamento', href: '/blog/queda-de-cabelo-quando-procurar-tratamento' },
      },
      {
        id: 'afinamento',
        titulo: 'Afinamento gradual',
        descricao:
          'Devagar, com história na família e com fio mais fino: é o padrão que mais se beneficia de começar cedo. O objetivo costuma ser preservar o que existe e engrossar o que afinou.',
        pergunte: 'Em que fase estou, e o que dá para preservar a partir de agora?',
        recomendacoes: [
          { label: 'Calvície inicial', href: '/procedimentos/capilar/calvicie-inicial', texto: 'quando o quadro ainda está no começo' },
          { label: 'Microagulhamento capilar', href: '/procedimentos/capilar/microagulhamento-capilar', texto: 'estímulo no couro cabeludo' },
          { label: 'Intradermoterapia capilar', href: '/procedimentos/capilar/intradermoterapia-capilar', texto: 'ativos aplicados no local' },
        ],
        artigo: { label: 'Queda de cabelo: quando procurar tratamento', href: '/blog/queda-de-cabelo-quando-procurar-tratamento' },
      },
      {
        id: 'fibra',
        titulo: 'O fio está quebrando',
        descricao:
          'Suas respostas falam mais de quebra do que de queda. Química, calor e atrito afinam o comprimento, e o primeiro passo costuma ser dar trégua ao fio e olhar o couro cabeludo de perto.',
        pergunte: 'Estou perdendo fio pela raiz ou ele está quebrando no meio?',
        recomendacoes: [
          { label: 'Queda capilar', href: '/procedimentos/capilar/queda-capilar', texto: 'para separar queda de quebra' },
          { label: 'Tratamentos capilares', href: '/procedimentos/capilar', texto: 'todas as opções da clínica' },
        ],
        artigo: { label: 'Queda de cabelo: quando procurar tratamento', href: '/blog/queda-de-cabelo-quando-procurar-tratamento' },
      },
      {
        id: 'investigar',
        titulo: 'Investigue antes de tratar',
        descricao:
          'Falha redonda, dor ou ferida no couro cabeludo podem ter causas que precisam de cuidado médico. Aqui o melhor primeiro passo é um dermatologista, e a estética entra depois, se fizer sentido.',
        pergunte: 'Já tenho a causa identificada. O que pode ser feito em conjunto?',
        recomendacoes: [
          { label: 'Alopecias', href: '/procedimentos/capilar/alopecias', texto: 'entenda os tipos mais comuns' },
        ],
        artigo: { label: 'Queda de cabelo: quando procurar tratamento', href: '/blog/queda-de-cabelo-quando-procurar-tratamento' },
      },
    ],
  },

  {
    slug: 'primeira-vez',
    titulo: 'É o momento certo para o seu primeiro procedimento?',
    categoria: 'Antes de decidir',
    descricao:
      'Vontade é uma parte. Expectativa, agenda e saúde são as outras. Um quiz honesto, que também pode dizer "espere".',
    perguntas: [
      {
        texto: 'Há quanto tempo você pensa nisso?',
        opcoes: [
          { texto: 'Meses ou anos, sempre volta', pontos: { pronta: 3 } },
          { texto: 'Algumas semanas, desde que vi um resultado', pontos: { pesquisar: 2 } },
          { texto: 'Desde um comentário que fizeram sobre mim', pontos: { esperar: 3 } },
          { texto: 'Desde um término, luto ou fase difícil', pontos: { esperar: 3 } },
        ],
      },
      {
        texto: 'Se pedissem para descrever o que você quer mudar, você:',
        opcoes: [
          { texto: 'Aponta a região e explica o que incomoda', pontos: { pronta: 3 } },
          { texto: 'Mostra a foto de outra pessoa', pontos: { pesquisar: 3 } },
          { texto: 'Sabe que incomoda, mas não sabe dizer o quê', pontos: { pesquisar: 2, pronta: 1 } },
          { texto: 'Diria "tudo"', pontos: { esperar: 3 } },
        ],
      },
      {
        texto: 'O que você espera sentir depois?',
        opcoes: [
          { texto: 'Que sou eu, com uma versão mais descansada', pontos: { pronta: 3 } },
          { texto: 'Que resolvi um detalhe antigo', pontos: { pronta: 2 } },
          { texto: 'Que as pessoas vão me tratar diferente', pontos: { esperar: 3 } },
          { texto: 'Ainda não sei o que é realista esperar', pontos: { pesquisar: 3 } },
        ],
      },
      {
        texto: 'Se a profissional disser que o que você pediu não é indicado, você:',
        apoio: 'Uma boa avaliação às vezes termina em "não" ou em "agora não".',
        opcoes: [
          { texto: 'Quer entender o motivo e as alternativas', pontos: { pronta: 3 } },
          { texto: 'Fica na dúvida e procura outra opinião', pontos: { pesquisar: 2, pronta: 1 } },
          { texto: 'Procura quem faça mesmo assim', pontos: { esperar: 4 } },
          { texto: 'Sente alívio', pontos: { pesquisar: 2 } },
        ],
      },
      {
        texto: 'Como está a sua agenda nos próximos 15 dias?',
        apoio: 'Inchaço e roxo podem acontecer e costumam ser passageiros, mas precisam caber na semana.',
        opcoes: [
          { texto: 'Tranquila, dá para me resguardar', pontos: { pronta: 2 } },
          {
            texto: 'Tenho uma festa, foto ou casamento',
            pontos: { esperar: 2 },
            aviso: 'Evite estrear um procedimento às vésperas de um evento. Conte a data, para o plano respeitar o tempo de recuperação.',
          },
          {
            texto: 'Praia e sol o tempo todo',
            pontos: { esperar: 1, pesquisar: 1 },
            aviso: 'Sol e calor nos primeiros dias atrapalham a recuperação de vários procedimentos. Vale planejar em volta disso.',
          },
          { texto: 'Treino pesado todos os dias', pontos: { pronta: 1 }, aviso: 'Alguns procedimentos pedem pausa no treino. Pergunte quantos dias no seu caso.' },
        ],
      },
      {
        texto: 'O que você sabe sobre quem vai te atender?',
        opcoes: [
          { texto: 'Conferi o registro no conselho e a formação', pontos: { pronta: 3 } },
          { texto: 'Vi o perfil e os resultados', pontos: { pesquisar: 1, pronta: 1 } },
          { texto: 'Uma amiga indicou', pontos: { pesquisar: 1, pronta: 1 } },
          { texto: 'Ainda não escolhi', pontos: { pesquisar: 3 } },
        ],
      },
      {
        texto: 'Alguma destas situações é a sua?',
        opcoes: [
          {
            texto: 'Gravidez ou amamentação',
            pontos: { esperar: 30 },
            aviso: 'Na gravidez e na amamentação a clínica não realiza procedimentos injetáveis. O melhor é planejar para depois.',
          },
          {
            texto: 'Doença autoimune, alergia importante ou remédio contínuo',
            pontos: { pesquisar: 1 },
            aviso: 'Leve a lista do que você usa e o contato de quem te acompanha. Isso define o que é seguro para você.',
          },
          {
            texto: 'Infecção, herpes ativa ou febre nesta semana',
            pontos: { esperar: 30 },
            aviso: 'Com infecção ativa, espere melhorar antes de marcar o procedimento.',
          },
          { texto: 'Nenhuma delas', pontos: { pronta: 1 } },
        ],
      },
    ],
    resultados: [
      {
        id: 'pronta',
        titulo: 'É um bom momento para a sua avaliação',
        descricao:
          'Você sabe o que incomoda, tem expectativa realista e quer entender o porquê das coisas. É o melhor cenário para uma primeira conversa. Leve suas perguntas e fotos antigas, sem filtro.',
        pergunte: 'O que você faria primeiro no meu caso, e o que deixaria para depois?',
        recomendacoes: [
          { label: 'Procedimentos', href: '/procedimentos', texto: 'tudo o que é feito na clínica' },
          { label: 'A Dra. Fernanda', href: '/sobre', texto: 'formação e jeito de trabalhar' },
        ],
        artigo: { label: 'As primeiras 48 horas depois do preenchimento', href: '/blog/primeiras-48-horas-depois-do-preenchimento' },
      },
      {
        id: 'pesquisar',
        titulo: 'Falta pouco: junte mais informação',
        descricao:
          'A vontade existe, e algumas respostas ainda estão em aberto. Não é problema: ler sobre o assunto e ver casos parecidos com o seu deixa a avaliação muito mais produtiva.',
        pergunte: 'Isto que eu quero é possível no meu rosto ou no meu corpo?',
        recomendacoes: [
          { label: 'Resultados', href: '/resultados', texto: 'procure casos com ponto de partida parecido' },
          { label: 'Procedimentos', href: '/procedimentos', texto: 'como cada um funciona' },
        ],
        artigo: { label: 'Harmonização facial não é um procedimento', href: '/blog/harmonizacao-facial-nao-e-um-procedimento' },
      },
      {
        id: 'esperar',
        titulo: 'Vale esperar um pouco',
        descricao:
          'Pelo que você contou, talvez este não seja o melhor momento, por saúde, por agenda ou pelo que motivou a vontade. Nada aqui tem pressa, e uma conversa sem compromisso pode ajudar a escolher a hora.',
        pergunte: 'Qual seria o melhor momento para o meu caso, e o que posso fazer até lá?',
        recomendacoes: [
          { label: 'Planejamento de skincare', href: '/procedimentos/facial/planejamento-skincare', texto: 'cuidado possível enquanto isso' },
          { label: 'Blog', href: '/blog', texto: 'para decidir com calma' },
        ],
        artigo: { label: 'Preenchimento e sol: pode ir para a praia?', href: '/blog/preenchimento-e-sol-pode-ir-para-a-praia' },
      },
    ],
  },
];

/**
 * Soma os pontos e devolve o resultado principal, o segundo colocado (só quando
 * chega a pelo menos 75% do primeiro) e os avisos das alternativas escolhidas.
 * Empate fica com o resultado que aparece antes na lista.
 */
export function apurar(quiz: Quiz, respostas: number[]) {
  const total: Record<string, number> = {};
  const avisos: string[] = [];

  quiz.perguntas.forEach((pergunta, i) => {
    const opcao = pergunta.opcoes[respostas[i]];
    if (!opcao) return;
    for (const [id, pontos] of Object.entries(opcao.pontos)) total[id] = (total[id] ?? 0) + pontos;
    if (opcao.aviso) avisos.push(opcao.aviso);
  });

  const nota = (r: Resultado) => total[r.id] ?? 0;
  const [principal, segundo] = [...quiz.resultados].sort((a, b) => nota(b) - nota(a));
  const tambem = segundo && nota(segundo) > 0 && nota(segundo) >= nota(principal) * 0.75 ? segundo : null;

  return { principal, tambem, avisos };
}
