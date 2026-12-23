import { ARTIGOS_GUARUJA } from '@/lib/blog-guaruja';

export type Artigo = {
  slug: string;
  titulo: string;
  categoria: string;
  resumo: string;
  leitura: string;
  data: string;
  imagem?: string;
  /** conteúdo em blocos. PENDENTE de revisão clínica da Dra. */
  corpo: ({ tipo: 'p' | 'h2' | 'destaque' | 'lista' | 'imagem'; texto?: string; itens?: string[]; src?: string; alt?: string } | {
    tipo: 'produtos';
    produtos: Array<{
      nome: string;
      marca: string;
      faixa: 'acessível' | 'intermediário' | 'investimento';
      porque: string;
      href?: string;
      selo?: string;
    }>;
  })[];
  faq?: { p: string; r: string }[];
  /** links internos ao fim da matéria: procedimento e leituras do mesmo assunto */
  veja?: { label: string; href: string }[];
  /** de onde veio o dado que não é da consulta */
  fontes?: { label: string; href: string }[];
  seo: { title: string; description: string };
};

export const ARTIGOS: Artigo[] = [
  ...ARTIGOS_GUARUJA,
  {
    slug: 'botox-deixa-o-rosto-congelado',
    titulo: 'Botox deixa o rosto congelado?',
    categoria: 'Facial',
    resumo:
      'A resposta curta é não, e a resposta longa explica exatamente por que algumas pessoas ficam com essa aparência.',
    leitura: '4 min',
    data: '2026-08-21',
    imagem: '/images/blog/botox.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'É a pergunta que mais aparece na consulta, e ela vem de um lugar legítimo: todo mundo já viu um rosto que parece parado. O que quase ninguém sabe é que esse resultado não vem da toxina botulínica em si: vem de como ela foi usada.',
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-madura.jpg',
        alt: 'Expressão facial natural: resultado correto do botox'
      },
      { tipo: 'h2', texto: 'O que a toxina realmente faz' },
      {
        tipo: 'p',
        texto:
          'A toxina botulínica reduz temporariamente a contração de músculos específicos. Quando o músculo contrai menos, a pele sobre ele dobra menos, e a linha de expressão marca menos. É um efeito localizado e reversível.',
      },
      {
        tipo: 'destaque',
        texto: 'Rosto congelado não é efeito da toxina. É efeito de dose alta aplicada sem planejamento.',
      },
      { tipo: 'h2', texto: 'De onde vem a aparência artificial' },
      {
        tipo: 'lista',
        itens: [
          'Dose alta demais para a força do músculo daquela pessoa',
          'Aplicação em pontos que não respeitam a anatomia individual',
          'Tratar todos os músculos com a mesma intensidade, sem hierarquia',
          'Ignorar que alguns músculos precisam continuar funcionando para o rosto parecer natural',
        ],
      },
      { tipo: 'h2', texto: 'O que muda quando há planejamento' },
      {
        tipo: 'p',
        texto:
          'A dose é calculada músculo a músculo, considerando a força de contração de cada um no seu rosto. Alguns pontos recebem mais, outros recebem pouco, outros não recebem nada. O objetivo não é eliminar o movimento: é reduzir a marca que ele deixa.',
      },
      {
        tipo: 'p',
        texto:
          'Na prática: você continua franzindo a testa, levantando as sobrancelhas e demonstrando emoção. A diferença é que a marca não fica gravada na pele depois que a expressão passa.',
      },
      { tipo: 'h2', texto: 'E se eu não gostar do resultado?' },
      {
        tipo: 'p',
        texto:
          'O efeito é temporário. Isso funciona como uma proteção: mesmo em um resultado que não agradou, ele se desfaz com o tempo. E o retorno de avaliação existe justamente para ajustar o que for necessário dentro da janela adequada.',
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/rugas-pescoco.jpg',
        alt: 'Rugas de expressão: o que o planejamento correto previne'
      },
    ],
    faq: [
      {
        p: 'Botox deixa o rosto congelado?',
        r: 'Não quando há planejamento. A aparência congelada vem de dose alta aplicada sem respeitar a anatomia e a força muscular individual. Com dose calculada por músculo, a expressão é preservada e apenas a marca da linha é suavizada.',
      },
      {
        p: 'Quanto tempo dura o efeito da toxina botulínica?',
        r: 'A duração média é de 3 a 4 meses. Ela varia com a força da sua musculatura, o metabolismo e a região aplicada: quem tem musculatura mais forte na testa, por exemplo, costuma sentir o efeito voltar um pouco antes. Se você parar de aplicar, o músculo retoma gradualmente a força que tinha e as linhas voltam ao padrão anterior; não pioram por causa do tratamento.',
      },
      {
        p: 'A partir de que idade posso fazer?',
        r: 'Não existe idade, existe indicação. O que define é como a sua musculatura marca a pele: há quem, aos vinte e poucos, já tenha linha visível em repouso e se beneficie de intervir antes que ela vire vinco fixo, e há quem aos quarenta ainda não precise. Isso é avaliado na consulta, com o rosto em movimento e em repouso.'
      },
    ],
    seo: {
      title: 'Botox deixa o rosto congelado? A resposta de quem aplica',
      description:
        'Entenda por que a toxina botulínica não deixa o rosto congelado e o que realmente causa a aparência artificial. Explicação da Dra. Fernanda Paz, Guarujá.',
    },
  },
  {
    slug: 'o-que-piora-o-melasma',
    titulo: 'O que pode piorar o melasma sem você perceber',
    categoria: 'Pele',
    resumo:
      'Sol é o vilão conhecido. Mas calor, luz de tela e alguns procedimentos comuns também entram na lista.',
    leitura: '5 min',
    data: '2026-08-14',
    imagem: '/images/blog/melasma.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Melasma é uma das condições mais frustrantes de tratar, não porque não responda, mas porque volta com facilidade quando os gatilhos continuam ativos. E muitos desses gatilhos passam despercebidos na rotina.',
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/melasma.jpg',
        alt: 'Melasma: manchas causadas por ativação do melanócito'
      },
      { tipo: 'h2', texto: 'Sol: o óbvio que ainda é subestimado' },
      {
        tipo: 'p',
        texto:
          'Não se trata só de praia. A exposição acumulada do dia a dia (o trajeto para o trabalho, o intervalo do almoço, a janela do escritório) é o que mais sustenta o quadro. Protetor aplicado uma vez pela manhã não cobre um dia inteiro.',
      },
      { tipo: 'h2', texto: 'Calor: o gatilho que quase ninguém considera' },
      {
        tipo: 'lista',
        itens: [
          'Forno e fogão em uso prolongado',
          'Banho muito quente no rosto',
          'Sauna e ambientes de calor intenso',
          'Secador de cabelo próximo à face',
        ],
      },
      { tipo: 'destaque', texto: 'O calor estimula o melanócito mesmo sem exposição solar direta.' },
      { tipo: 'h2', texto: 'Luz visível, inclusive de telas' },
      {
        tipo: 'p',
        texto:
          'A luz visível de alta energia contribui para o quadro. Por isso a orientação costuma incluir protetor com cor, que oferece uma barreira física adicional que o protetor incolor comum não entrega.',
      },
      { tipo: 'h2', texto: 'Procedimentos agressivos demais' },
      {
        tipo: 'p',
        texto:
          'Pele com melasma responde mal a agressão. Protocolos muito intensos podem gerar inflamação e piorar a mancha em vez de clarear. A escolha do procedimento e da intensidade precisa considerar essa particularidade.',
      },
      { tipo: 'h2', texto: 'Por que manutenção não é opcional' },
      {
        tipo: 'p',
        texto:
          'Melasma é uma condição crônica: ela se controla, não se cura. As sessões em consultório fazem parte do tratamento, mas o resultado se sustenta na rotina domiciliar e na fotoproteção contínua, todos os dias, inclusive nos nublados.',
      },
    ],
    faq: [
      {
        p: 'Melasma tem cura?',
        r: 'Melasma é uma condição crônica que se controla com tratamento e manutenção contínua. É possível clarear significativamente, mas os gatilhos precisam seguir controlados para o resultado se sustentar.',
      },
      {
        p: 'Posso fazer peeling se tenho melasma?',
        r: 'Depende inteiramente do peeling. Protocolo agressivo em pele com melasma costuma inflamar, e pele inflamada produz mais pigmento, então o tratamento acaba escurecendo o que veio clarear. Existem peelings indicados para melasma, escolhidos com concentração menor e intervalo maior, e essa escolha é o cerne do tratamento. É por isso que peeling em melasma não se faz por conta própria nem por indicação de quem não examinou a sua pele.'
      },
    ],
    seo: {
      title: 'O que piora o melasma: 5 gatilhos além do sol',
      description:
        'Calor, luz de tela e procedimentos agressivos também pioram o melasma. Entenda os gatilhos e como controlar. Dra. Fernanda Paz, Guarujá.',
    },
  },
  {
    slug: 'definicao-x-modelacao-abdominal',
    titulo: 'Definição ou modelação abdominal: qual é o seu caso?',
    categoria: 'Corporal',
    resumo:
      'Os nomes são parecidos, o resultado esperado é parecido, mas as indicações são quase opostas.',
    leitura: '4 min',
    data: '2026-08-07',
    imagem: '/images/blog/abdominal.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'É comum chegar na consulta pedindo "aquele procedimento do tanquinho" e descobrir que existem dois caminhos diferentes, e que escolher o errado significa não alcançar o resultado esperado.',
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/definicao-abdominal.jpg',
        alt: 'Definição abdominal: musculatura já existente evidenciada'
      },
      { tipo: 'h2', texto: 'Definição abdominal' },
      {
        tipo: 'p',
        texto:
          'Indicada para quem já tem musculatura abdominal desenvolvida, mas ela não aparece. O trabalho é sobre a camada que cobre o músculo: o objetivo é revelar uma estrutura que já existe.',
      },
      { tipo: 'destaque', texto: 'Definição revela o que já existe. Modelação desenha o que ainda não existe.' },
      { tipo: 'h2', texto: 'Modelação abdominal (efeito tanquinho)' },
      {
        tipo: 'p',
        texto:
          'Indicada para quem ainda não tem a musculatura formada e quer o contorno marcado. O trabalho é sobre criar o desenho e as linhas da região.',
      },
      { tipo: 'h2', texto: 'Como saber qual é o seu caso' },
      {
        tipo: 'lista',
        itens: [
          'Avaliação da musculatura abdominal existente',
          'Análise da camada de gordura superficial',
          'Histórico de treino e rotina de atividade física',
          'Resultado que você espera alcançar',
        ],
      },
      {
        tipo: 'p',
        texto:
          'Essa distinção é feita na avaliação presencial, e não pela foto ou pela descrição do que você quer. É exatamente por isso que a consulta vem antes.',
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/tonificacao-corporal.jpg',
        alt: 'Tonificação corporal: resultado de definição abdominal bem executada'
      },
    ],
    faq: [
      {
        p: 'Qual a diferença entre definição e modelação abdominal?',
        r: 'Definição abdominal evidencia uma musculatura que já está formada mas encoberta. Modelação abdominal cria o desenho e o contorno da região em quem ainda não tem essa musculatura desenvolvida. São indicações praticamente opostas.',
      },
      {
        p: 'Preciso treinar para manter o resultado?',
        r: 'Na definição abdominal, sim: o que o procedimento faz é evidenciar a musculatura que existe, então manter treino e percentual de gordura é o que mantém ela à vista. Ganho de peso posterior encobre o resultado de novo, mesmo ele ainda estando lá. Na modelação, que trabalha desenho e contorno, a dependência do treino é menor, mas a manutenção de peso continua importando.'
      },
    ],
    seo: {
      title: 'Definição x Modelação Abdominal: qual a diferença?',
      description:
        'Definição evidencia a musculatura existente, modelação cria o contorno. Entenda qual procedimento é indicado para o seu caso. Guarujá, SP.',
    },
  },
  {
    slug: 'quanto-tempo-dura-preenchimento-labial',
    titulo: 'Quanto tempo dura o preenchimento labial?',
    categoria: 'Facial',
    resumo:
      'A resposta varia de 8 a 18 meses, e o que decide onde você cai nessa faixa não é a marca do produto.',
    leitura: '5 min',
    data: '2026-08-24',
    imagem: '/images/blog/labios-detalhe.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'A pergunta quase sempre vem antes da pergunta real, que é: vou precisar refazer sempre? A duração média do ácido hialurônico nos lábios fica entre 8 e 18 meses, e essa faixa é larga porque ela depende muito mais de você do que do produto.',
      },
      { tipo: 'h2', texto: 'Por que a faixa é tão larga' },
      {
        tipo: 'lista',
        itens: [
          'Metabolismo individual: quem metaboliza mais rápido reabsorve o produto antes',
          'A boca é uma região de movimento constante, o que acelera a reabsorção',
          'Quantidade aplicada: volumes menores se diluem em menos tempo',
          'Tipo de ácido hialurônico e seu grau de reticulação',
          'Tabagismo e exposição solar sem proteção encurtam a duração',
        ],
      },
      {
        tipo: 'destaque',
        texto:
          'O produto não some de uma vez. Ele reduz aos poucos, e é por isso que muita gente não percebe que já saiu.',
      },
      { tipo: 'h2', texto: 'O que acontece quando acaba' },
      {
        tipo: 'p',
        texto:
          'O lábio volta ao que era antes. Não fica flácido, não fica pior e não fica dependente: o ácido hialurônico é reabsorvido pelo próprio organismo, que é a mesma substância que a sua pele já produz. Essa é justamente a vantagem dele sobre preenchedores definitivos.',
      },
      { tipo: 'h2', texto: 'Retoque não é a mesma coisa que refazer' },
      {
        tipo: 'p',
        texto:
          'Muita gente aplica de novo antes de o resultado sair por completo, para manter o volume estável em vez de deixar voltar ao ponto zero. Nesse caso a quantidade usada costuma ser menor, porque parte do produto anterior ainda está lá.',
      },
    ],
    faq: [
      {
        p: 'Quanto tempo dura o preenchimento labial?',
        r: 'Em média de 8 a 18 meses. A variação depende do metabolismo individual, da quantidade aplicada, do tipo de ácido hialurônico usado e de hábitos como tabagismo e exposição solar.',
      },
      {
        p: 'O lábio fica flácido quando o preenchimento acaba?',
        r: 'Não. O ácido hialurônico é reabsorvido gradualmente pelo organismo e o lábio retorna ao aspecto que tinha antes do procedimento. A ideia de que a pele "estica e cai" não se aplica aos volumes usados em preenchimento labial.',
      },
      {
        p: 'Preciso refazer sempre para não ficar estranho?',
        r: 'Não. Se você não reaplicar, o resultado vai reduzindo gradualmente até o lábio voltar ao ponto de partida. Não existe um estado intermediário deformado.',
      },
    ],
    seo: {
      title: 'Quanto tempo dura o preenchimento labial? | Dra. Fernanda Paz',
      description:
        'Preenchimento labial dura de 8 a 18 meses. Entenda o que faz essa variação, o que acontece quando o produto é reabsorvido e quando fazer retoque. Guarujá, SP.',
    },
  },
  {
    slug: 'harmonizacao-facial-nao-e-um-procedimento',
    titulo: 'Harmonização facial não é um procedimento',
    categoria: 'Facial',
    resumo:
      'É um plano. E entender essa diferença é o que separa um resultado natural de um rosto que virou meme.',
    leitura: '6 min',
    data: '2026-08-18',
    imagem: '/images/blog/perfil-facial.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Existe uma confusão que começa no próprio nome. Harmonização facial soa como se fosse uma coisa só, que se compra e se aplica. Não é. É um plano de tratamento que combina procedimentos diferentes, em regiões diferentes, muitas vezes em sessões diferentes.',
      },
      { tipo: 'h2', texto: 'O que pode compor um plano' },
      {
        tipo: 'lista',
        itens: [
          'Preenchimento de mento, para equilibrar o perfil',
          'Rinomodelação, para corrigir o ângulo e o dorso nasal sem cirurgia',
          'Preenchimento malar, que sustenta o terço médio',
          'Preenchimento labial, proporcional ao restante do rosto',
          'Toxina botulínica, para tratar a musculatura que compete com o resultado',
          'Bioestimuladores, quando a questão é qualidade de pele e sustentação',
        ],
      },
      {
        tipo: 'destaque',
        texto:
          'Nem todo rosto precisa de tudo. A maioria dos planos usa duas ou três dessas frentes, não seis.',
      },
      { tipo: 'h2', texto: 'Por que alguns resultados ficam artificiais' },
      {
        tipo: 'p',
        texto:
          'O rosto artificial quase nunca é resultado de um único excesso. Ele vem de tratar cada região isoladamente, sem olhar o conjunto: lábio grande num rosto sem projeção de mento, malar volumoso num terço inferior que não acompanha, preenchimento em cima de preenchimento sem esperar o anterior ser reabsorvido.',
      },
      {
        tipo: 'p',
        texto:
          'A avaliação existe justamente para definir a ordem. Em muitos casos o que a pessoa acha que precisa não é a primeira coisa a se fazer, e tratar na sequência errada gasta produto para corrigir um desequilíbrio que outra região estava causando.',
      },
      { tipo: 'h2', texto: 'Quantas sessões' },
      {
        tipo: 'p',
        texto:
          'Depende do plano. Alguns casos resolvem numa sessão, outros são divididos em duas ou três, com intervalo entre elas para avaliar o resultado antes de seguir. Dividir não é estratégia comercial: é o que permite corrigir a rota se a resposta do seu tecido for diferente da esperada.',
      },
    ],
    faq: [
      {
        p: 'Harmonização facial é um procedimento só?',
        r: 'Não. É um plano de tratamento que pode combinar preenchimentos em regiões diferentes, toxina botulínica e bioestimuladores. O que entra no plano depende da avaliação do seu rosto.',
      },
      {
        p: 'Por que alguns resultados ficam artificiais?',
        r: 'Geralmente por tratar cada região isoladamente sem considerar as proporções do rosto inteiro, por aplicar volume em cima de produto anterior ainda não reabsorvido, ou por seguir uma ordem de tratamento que não respeita o que está causando o desequilíbrio.',
      },
      {
        p: 'Quantas sessões são necessárias?',
        r: 'Varia conforme o plano. Casos simples podem resolver em uma sessão; planos mais amplos costumam ser divididos em duas ou três, com intervalo para avaliar a resposta antes de continuar.',
      },
    ],
    seo: {
      title: 'Harmonização facial: o que é e como funciona | Guarujá',
      description:
        'Harmonização facial é um plano de tratamento, não um procedimento único. Entenda o que pode compor o plano, por que alguns resultados ficam artificiais e quantas sessões são necessárias.',
    },
  },
  {
    slug: 'lipo-enzimatica-o-que-esperar',
    titulo: 'Lipo enzimática: o que ela faz e o que ela não faz',
    categoria: 'Corporal',
    resumo:
      'Ela não é lipoaspiração sem corte, e tratar as duas como equivalentes é a origem de quase toda frustração.',
    leitura: '5 min',
    data: '2026-08-11',
    imagem: '/images/blog/lipo-enzimatica.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'O nome não ajuda. Lipo enzimática carrega a palavra lipo, e a associação imediata é com lipoaspiração. São coisas diferentes, com resultados de escala diferente, e a expectativa desalinhada é o que mais gera decepção.',
      },
      { tipo: 'h2', texto: 'O que ela faz' },
      {
        tipo: 'p',
        texto:
          'A aplicação injetável atua sobre depósitos de gordura localizada, ajudando na quebra e na eliminação dessa gordura pelo próprio organismo. Funciona bem em regiões pontuais que resistem à dieta e ao treino: flancos, abdome inferior, região submentoniana, culote.',
      },
      {
        tipo: 'destaque',
        texto:
          'Gordura localizada é o alvo. Sobrepeso generalizado não é — e nenhuma quantidade de sessões muda isso.',
      },
      { tipo: 'h2', texto: 'O que ela não faz' },
      {
        tipo: 'lista',
        itens: [
          'Não substitui lipoaspiração em casos de grande volume',
          'Não trata flacidez de pele — que às vezes até fica mais aparente quando o volume reduz',
          'Não é método de emagrecimento e não altera o peso na balança de forma relevante',
          'Não dispensa alimentação e atividade física para manter o resultado',
        ],
      },
      { tipo: 'h2', texto: 'Quantas sessões' },
      {
        tipo: 'p',
        texto:
          'Costuma ser um protocolo de sessões seriadas, com intervalo entre elas, e não um resultado de aplicação única. O número exato depende da região, do volume presente e da resposta do seu organismo — que é avaliada ao longo do tratamento, não estimada de antemão pela foto.',
      },
      { tipo: 'h2', texto: 'Quando o caso pede outra coisa' },
      {
        tipo: 'p',
        texto:
          'Se a queixa principal é flacidez e não volume, o caminho é bioestimulador ou tecnologia de sustentação, não lipo enzimática. Se o volume é grande e difuso, a conversa honesta é encaminhar para avaliação com cirurgião plástico. Indicar o procedimento errado só adia o resultado.',
      },
    ],
    faq: [
      {
        p: 'Lipo enzimática é a mesma coisa que lipoaspiração?',
        r: 'Não. A lipo enzimática é injetável, atua sobre gordura localizada em regiões pontuais e tem escala de resultado bem menor. Lipoaspiração é procedimento cirúrgico e trata volumes muito maiores.',
      },
      {
        p: 'Lipo enzimática trata flacidez?',
        r: 'Não. Ela atua sobre o volume de gordura. Em pele já flácida, a redução de volume pode inclusive deixar a flacidez mais evidente. Flacidez pede bioestimulador ou tecnologia de sustentação.',
      },
      {
        p: 'Quantas sessões de lipo enzimática são necessárias?',
        r: 'É um protocolo seriado, com intervalo entre as sessões. O número depende da região tratada, do volume presente e da sua resposta ao longo do tratamento — por isso é definido na avaliação e reajustado durante o processo.',
      },
    ],
    seo: {
      title: 'Lipo enzimática: o que esperar do resultado | Guarujá, SP',
      description:
        'Lipo enzimática trata gordura localizada, não flacidez nem sobrepeso. Entenda o que o procedimento faz, o que não faz e quantas sessões são necessárias.',
    },
  },
  {
    slug: 'queda-de-cabelo-quando-procurar-tratamento',
    titulo: 'Queda de cabelo: quando é normal e quando não é',
    categoria: 'Capilar',
    resumo:
      'Perder fio todo dia é esperado. O que muda o jogo é perceber o momento em que deixou de ser.',
    leitura: '5 min',
    data: '2026-08-04',
    imagem: '/images/blog/capilar.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Perder entre 50 e 100 fios por dia faz parte do ciclo normal do cabelo. O problema é que ninguém conta fio, e a percepção de que "está caindo muito" costuma chegar tarde — quando já houve redução visível de densidade.',
      },
      { tipo: 'h2', texto: 'Sinais de que passou do esperado' },
      {
        tipo: 'lista',
        itens: [
          'Alargamento da risca central, que fica mais visível ao longo dos meses',
          'Redução perceptível do volume do rabo de cavalo',
          'Entradas que avançam ou linha frontal que recua',
          'Couro cabeludo visível em regiões onde antes não era',
          'Queda que se mantém intensa por mais de três meses seguidos',
        ],
      },
      {
        tipo: 'destaque',
        texto:
          'Folículo em miniaturização responde a tratamento. Folículo já cicatrizado não. O tempo entre um estado e outro é o que está em jogo.',
      },
      { tipo: 'h2', texto: 'Por que a avaliação vem antes' },
      {
        tipo: 'p',
        texto:
          'Queda capilar é sintoma, não diagnóstico. Ela pode vir de alopecia androgenética, de eflúvio telógeno após um evento estressor, de alteração hormonal, de carência nutricional ou de mais de uma dessas coisas ao mesmo tempo. O tratamento que funciona num caso não faz efeito no outro.',
      },
      {
        tipo: 'p',
        texto:
          'É por isso que a avaliação inclui histórico, exame do couro cabeludo e, com frequência, exames laboratoriais. Começar um protocolo sem saber a causa é gastar meses para descobrir que o alvo era outro.',
      },
      { tipo: 'h2', texto: 'O que o tratamento pode oferecer' },
      {
        tipo: 'p',
        texto:
          'A intradermoterapia capilar leva ativos direto ao couro cabeludo, e costuma ser combinada com microagulhamento e cuidado domiciliar. O objetivo é estimular os folículos que ainda estão vivos e desacelerar o processo. Resultados aparecem em meses, não em semanas — o cabelo cresce no ritmo dele.',
      },
    ],
    faq: [
      {
        p: 'Quantos fios por dia é normal perder?',
        r: 'Entre 50 e 100 fios por dia faz parte do ciclo normal de renovação do cabelo. O sinal de alerta não é a queda em si, mas a redução visível de densidade ao longo dos meses.',
      },
      {
        p: 'Quando devo procurar tratamento para queda de cabelo?',
        r: 'Quando houver alargamento da risca, redução do volume, recuo da linha frontal, couro cabeludo visível em áreas onde antes não era, ou queda intensa mantida por mais de três meses. Quanto mais cedo, mais folículos ainda respondem ao tratamento.',
      },
      {
        p: 'Em quanto tempo aparece resultado?',
        r: 'Em meses, não em semanas. O cabelo tem ciclo próprio de crescimento e os primeiros sinais costumam aparecer depois de algumas sessões, com avaliação comparativa ao longo do protocolo.',
      },
    ],
    seo: {
      title: 'Queda de cabelo: quando procurar tratamento | Guarujá, SP',
      description:
        'Perder de 50 a 100 fios por dia é normal. Entenda os sinais de que a queda passou do esperado, por que a causa precisa ser investigada e o que o tratamento capilar oferece.',
    },
  },
  {
    slug: 'quando-comecar-tratamentos-para-o-verao',
    titulo: 'Quer estar pronta no verão? A conta começa agora',
    categoria: 'Corporal',
    resumo:
      'Quase todo tratamento que muda alguma coisa de verdade leva meses. Novembro é tarde para começar.',
    leitura: '6 min',
    data: '2026-08-25',
    imagem: '/images/blog/verao.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Todo ano acontece a mesma coisa: a procura dispara em novembro, quando a viagem já está marcada. E aí boa parte do que a pessoa quer simplesmente não cabe no tempo que sobrou — não porque o procedimento seja ruim, mas porque o corpo tem um ritmo próprio de resposta que ninguém acelera.',
      },
      { tipo: 'h2', texto: 'O tempo real de cada frente' },
      {
        tipo: 'lista',
        itens: [
          'Bioestimulador de colágeno: o resultado se constrói ao longo de 3 a 6 meses, porque quem produz o colágeno é o seu organismo',
          'Protocolo para estrias e flacidez: sessões seriadas, geralmente ao longo de 3 a 4 meses',
          'Lipo enzimática: protocolo com intervalo entre as sessões, tipicamente 2 a 3 meses até fechar',
          'Tratamento capilar: os primeiros sinais aparecem por volta de 3 meses, porque o cabelo cresce no ritmo dele',
          'Toxina botulínica: efeito pleno em cerca de 15 dias — essa sim cabe em cima da hora',
          'Preenchimento: resultado imediato, mas com inchaço nos primeiros dias, então não se faz na véspera de evento',
        ],
      },
      {
        tipo: 'destaque',
        texto:
          'Fim de agosto é o último mês confortável para quem quer resultado consolidado em dezembro.',
      },
      { tipo: 'h2', texto: 'Por que o inverno é a estação certa para pele' },
      {
        tipo: 'p',
        texto:
          'Peelings, lasers e procedimentos que renovam a pele deixam ela temporariamente mais sensível ao sol, e sol em pele em recuperação é o caminho mais curto para mancha. Por isso esses tratamentos se concentram nos meses de sol mais fraco — e a janela vai fechando conforme a primavera chega.',
      },
      {
        tipo: 'p',
        texto:
          'Aqui no litoral esse ponto pesa mais do que em cidade de interior: mesmo em dia nublado, a reverberação da areia e da água aumenta bastante a exposição. Quem mora ou passa o fim de semana na praia precisa antecipar mais do que a média.',
      },
      { tipo: 'h2', texto: 'Fazer tudo de uma vez não compensa o atraso' },
      {
        tipo: 'p',
        texto:
          'A tentação de empilhar procedimentos para recuperar o tempo perdido costuma sair pior: alguns não podem ser feitos na mesma região em sequência curta, e outros precisam do resultado do anterior estabilizado para serem avaliados corretamente. Chegar tarde e acelerar não devolve os meses — só aumenta o risco.',
      },
      {
        tipo: 'p',
        texto:
          'A conversa mais honesta que existe nessa época é dizer o que dá e o que não dá no tempo disponível, e montar o plano a partir daí.',
      },
    ],
    faq: [
      {
        p: 'Quando devo começar os tratamentos para o verão?',
        r: 'Depende do procedimento. Bioestimulador pede de 3 a 6 meses, protocolos corporais para estrias e flacidez de 3 a 4 meses, lipo enzimática de 2 a 3 meses. Toxina botulínica tem efeito pleno em cerca de 15 dias. Para resultado consolidado em dezembro, agosto e setembro são os meses de começar.',
      },
      {
        p: 'Posso fazer peeling perto do verão?',
        r: 'Procedimentos que renovam a pele a deixam temporariamente mais sensível ao sol, o que aumenta o risco de mancha. Por isso são concentrados nos meses de sol mais fraco. Em cidade litorânea a antecipação precisa ser ainda maior, pela reverberação da areia e da água.',
      },
      {
        p: 'Dá para acelerar fazendo vários procedimentos juntos?',
        r: 'Não com segurança. Alguns procedimentos não podem ser feitos na mesma região em sequência curta e outros exigem que o resultado do anterior esteja estabilizado para serem avaliados. Empilhar tratamentos para recuperar tempo aumenta risco sem devolver os meses.',
      },
    ],
    seo: {
      title: 'Quando começar os tratamentos estéticos para o verão | Guarujá',
      description:
        'Bioestimulador leva de 3 a 6 meses, protocolos corporais de 3 a 4. Veja o tempo real de cada tratamento e quando começar para estar pronta no verão. Guarujá, SP.',
    },
  },
  {
    slug: 'preenchimento-e-sol-pode-ir-para-a-praia',
    titulo: 'Fiz preenchimento. Posso ir para a praia?',
    categoria: 'Facial',
    resumo:
      'A pergunta de quem mora no litoral. A resposta tem prazo, e tem um detalhe sobre calor que quase ninguém comenta.',
    leitura: '4 min',
    data: '2026-08-23',
    imagem: '/images/blog/praia.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Em cidade de praia essa dúvida aparece em quase toda consulta, e ela é legítima: não adianta orientar como se a pessoa morasse longe do mar e fosse ver sol só nas férias.',
      },
      { tipo: 'h2', texto: 'Os primeiros dias' },
      {
        tipo: 'p',
        texto:
          'Logo após o preenchimento a região está com edema e com pequenos pontos de entrada da agulha ou cânula ainda cicatrizando. Sol forte nesse momento favorece inchaço e, na pele com tendência a manchar, aumenta o risco de hiperpigmentação justamente onde houve trauma.',
      },
      {
        tipo: 'lista',
        itens: [
          'Evitar exposição solar direta e prolongada nos primeiros dias',
          'Evitar mar e piscina enquanto os pontos de entrada não estiverem fechados, pela questão de contaminação',
          'Protetor solar sempre, reaplicado — e isso vale para o ano inteiro, não só no pós',
          'Nada de esfregar, massagear ou apoiar a região com força',
        ],
      },
      {
        tipo: 'destaque',
        texto:
          'Calor intenso é diferente de sol. Sauna, banho muito quente e exposição prolongada ao calor aumentam o edema nos primeiros dias.',
      },
      { tipo: 'h2', texto: 'Sol degrada o preenchimento?' },
      {
        tipo: 'p',
        texto:
          'Não da forma dramática que circula por aí, mas o sol crônico e sem proteção acelera a degradação do ácido hialurônico e, principalmente, envelhece a pele ao redor. O produto até pode estar lá, e o conjunto parecer pior — porque a qualidade da pele caiu.',
      },
      { tipo: 'h2', texto: 'O prazo depende do caso' },
      {
        tipo: 'p',
        texto:
          'Quantidade aplicada, região tratada, se houve hematoma e o seu tipo de pele mudam a orientação. Por isso o prazo exato vem de quem aplicou, e vale mais do que qualquer regra geral de internet — inclusive esta.',
      },
    ],
    faq: [
      {
        p: 'Posso tomar sol depois de fazer preenchimento?',
        r: 'A exposição solar direta e prolongada deve ser evitada nos primeiros dias, enquanto há edema e os pontos de entrada estão cicatrizando, pelo risco de aumentar o inchaço e de manchar a região. O prazo exato é dado por quem aplicou, conforme a região e a quantidade.',
      },
      {
        p: 'Posso entrar no mar ou na piscina depois do preenchimento?',
        r: 'Não enquanto os pontos de entrada da agulha ou cânula não estiverem fechados, pela questão de contaminação. Esse prazo é orientado no pós-procedimento.',
      },
      {
        p: 'O sol faz o preenchimento durar menos?',
        r: 'Exposição solar crônica e sem proteção contribui para a degradação do ácido hialurônico e, sobretudo, envelhece a pele ao redor. O resultado pode parecer pior mesmo com produto ainda presente, porque a qualidade da pele caiu.',
      },
    ],
    seo: {
      title: 'Posso tomar sol e ir à praia depois do preenchimento? | Guarujá',
      description:
        'Sol direto, mar e piscina têm prazo depois do preenchimento. Entenda o risco de mancha, o efeito do calor no inchaço e o que fazer no litoral. Guarujá, SP.',
    },
  },
  {
    slug: 'bioestimulador-de-colageno-o-tempo-que-ele-pede',
    titulo: 'Bioestimulador não é preenchimento (e por isso demora)',
    categoria: 'Facial',
    resumo:
      'Sair da sessão sem ver diferença assusta quem esperava resultado na hora. Mas é exatamente assim que funciona.',
    leitura: '5 min',
    data: '2026-08-20',
    imagem: '/images/blog/bioestimulador.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Existe uma frustração clássica: a pessoa faz bioestimulador esperando o efeito do preenchimento, se olha no espelho no dia seguinte e acha que não funcionou. Funcionou — só que o resultado ainda nem começou a existir.',
      },
      { tipo: 'h2', texto: 'A diferença de mecanismo' },
      {
        tipo: 'p',
        texto:
          'O preenchimento ocupa espaço: você coloca o produto e ele dá volume ali, na hora. O bioestimulador faz outra coisa — ele provoca o seu organismo a produzir colágeno naquela região. Quem constrói o resultado é você, ao longo de meses, e é por isso que a melhora aparece devagar.',
      },
      {
        tipo: 'destaque',
        texto:
          'Preenchimento entrega volume. Bioestimulador entrega sustentação e qualidade de pele. São objetivos diferentes.',
      },
      { tipo: 'h2', texto: 'A linha do tempo' },
      {
        tipo: 'lista',
        itens: [
          'Primeiros dias: pode haver leve inchaço, que não é o resultado — muita gente confunde',
          'Primeiro mês: pouca ou nenhuma mudança visível, e isso é esperado',
          'A partir de 2 a 3 meses: a melhora de firmeza e de textura começa a aparecer',
          'De 3 a 6 meses: resultado se consolidando, geralmente com mais de uma sessão no protocolo',
        ],
      },
      { tipo: 'h2', texto: 'Quando um, quando o outro' },
      {
        tipo: 'p',
        texto:
          'Se a queixa é perda de projeção ou de volume em uma região específica, preenchimento resolve o que bioestimulador não resolve. Se a queixa é pele que perdeu firmeza, textura opaca, aquele aspecto de "caiu um pouco tudo", o bioestimulador é o caminho. Muitos planos usam os dois, em momentos diferentes.',
      },
      {
        tipo: 'p',
        texto:
          'Escolher errado aqui é caro em tempo: seis meses esperando um resultado que aquele produto nunca ia entregar.',
      },
    ],
    faq: [
      {
        p: 'Qual a diferença entre bioestimulador e preenchimento?',
        r: 'O preenchimento ocupa espaço e dá volume imediato. O bioestimulador estimula o organismo a produzir colágeno, então o resultado se constrói ao longo de meses e entrega sustentação e qualidade de pele, não volume pontual.',
      },
      {
        p: 'Quanto tempo demora para ver resultado do bioestimulador?',
        r: 'A melhora começa a aparecer por volta de 2 a 3 meses e se consolida entre 3 e 6 meses, normalmente com mais de uma sessão no protocolo. Pouca mudança no primeiro mês é esperada.',
      },
      {
        p: 'O inchaço dos primeiros dias é o resultado?',
        r: 'Não. O leve edema inicial é reação ao procedimento e passa. O resultado real é o colágeno que se forma ao longo dos meses seguintes.',
      },
    ],
    seo: {
      title: 'Bioestimulador de colágeno: quanto tempo leva o resultado | Guarujá',
      description:
        'Bioestimulador estimula colágeno e leva de 3 a 6 meses, diferente do preenchimento que dá volume imediato. Entenda a linha do tempo e quando cada um é indicado.',
    },
  },
  {
    slug: 'toxina-botulinica-ou-fios-de-pdo',
    titulo: 'Toxina botulínica ou fios de PDO: quando cada um resolve',
    categoria: 'Facial',
    resumo:
      'Os dois tratam a mesma região com frequência, mas atacam problemas diferentes. Um não substitui o outro.',
    leitura: '5 min',
    data: '2026-08-16',
    imagem: '/images/blog/toxina-pdo.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'A dúvida costuma nascer da região: os dois aparecem em conversa sobre olhar cansado, sobrancelha caída, pés de galinha. Só que um trata movimento e o outro trata sustentação — e confundir isso leva a fazer o procedimento certo para o problema errado.',
      },
      { tipo: 'h2', texto: 'O que a toxina botulínica faz' },
      {
        tipo: 'p',
        texto:
          'Reduz temporariamente a contração de músculos específicos. Ela age sobre a linha que aparece quando você faz a expressão. Se a marca some quando o rosto está em repouso, é candidata a toxina.',
      },
      { tipo: 'h2', texto: 'O que os fios de PDO fazem' },
      {
        tipo: 'p',
        texto:
          'Trabalham sustentação e estímulo de colágeno no trajeto do fio. Atuam sobre o tecido que perdeu firmeza e desceu — algo que a toxina não levanta, porque não é problema de músculo contraindo demais.',
      },
      {
        tipo: 'destaque',
        texto:
          'Marca que aparece só quando você faz expressão: toxina. Estrutura que desceu e fica caída em repouso: sustentação.',
      },
      { tipo: 'h2', texto: 'Por que muitas vezes se usa os dois' },
      {
        tipo: 'p',
        texto:
          'É comum o mesmo rosto ter as duas coisas ao mesmo tempo, e aí a combinação faz sentido: a toxina tira a marca dinâmica e reduz a força que puxa o tecido para baixo, enquanto o fio trabalha a sustentação. Um ajuda o resultado do outro a durar.',
      },
      { tipo: 'h2', texto: 'Duração' },
      {
        tipo: 'lista',
        itens: [
          'Toxina botulínica: efeito temporário, com retorno periódico definido na avaliação',
          'Fios de PDO: o fio é absorvido, mas o colágeno estimulado no trajeto permanece por mais tempo',
          'Nos dois casos, hábitos e características individuais mudam bastante a duração',
        ],
      },
      {
        tipo: 'p',
        texto:
          'Qual dos dois — ou os dois — é decisão da avaliação presencial, olhando o seu rosto em movimento e em repouso. Foto não mostra contração.',
      },
    ],
    faq: [
      {
        p: 'Qual a diferença entre toxina botulínica e fios de PDO?',
        r: 'A toxina reduz temporariamente a contração muscular e trata linhas de expressão. Os fios de PDO trabalham sustentação e estímulo de colágeno, atuando sobre tecido que perdeu firmeza. Tratam problemas diferentes.',
      },
      {
        p: 'Posso fazer os dois juntos?',
        r: 'Sim, é uma combinação comum quando o rosto apresenta as duas questões. A toxina reduz a marca dinâmica e a força que traciona o tecido, enquanto o fio trabalha a sustentação, o que costuma prolongar o resultado.',
      },
      {
        p: 'Como sei qual é o meu caso?',
        r: 'Se a marca aparece apenas quando você faz a expressão e some em repouso, é questão de movimento. Se a estrutura fica caída mesmo com o rosto relaxado, é questão de sustentação. A definição é feita na avaliação presencial, observando o rosto em movimento e em repouso.',
      },
    ],
    seo: {
      title: 'Toxina botulínica ou fios de PDO: qual é o seu caso? | Guarujá',
      description:
        'Toxina trata linha de expressão, fios de PDO tratam sustentação e estimulam colágeno. Entenda a diferença, quando combinar os dois e quanto dura cada um.',
    },
  },
  {
    slug: 'primeiras-48-horas-depois-do-preenchimento',
    titulo: 'As primeiras 48 horas depois do preenchimento',
    categoria: 'Facial',
    resumo:
      'O que é reação esperada, o que é sinal de alerta e a lista do que não fazer — mesmo achando que não tem problema.',
    leitura: '5 min',
    data: '2026-08-13',
    imagem: '/images/blog/pos-48h.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Boa parte da ansiedade do pós vem de não saber o que é normal. Inchaço, um roxinho, sensação de endurecido — quase tudo isso faz parte, mas ninguém consegue relaxar sem saber onde está a linha.',
      },
      { tipo: 'h2', texto: 'O que é esperado' },
      {
        tipo: 'lista',
        itens: [
          'Edema, principalmente nas primeiras 24 a 48 horas — nos lábios costuma ser mais evidente',
          'Pequenos hematomas nos pontos de entrada, que se resolvem em alguns dias',
          'Sensibilidade ao toque na região',
          'Sensação de que a área está mais firme ou irregular ao tocar, que melhora conforme o edema baixa',
        ],
      },
      {
        tipo: 'destaque',
        texto:
          'Não avalie o resultado nas primeiras 48 horas. O que você está vendo ainda é inchaço, não é o resultado.',
      },
      { tipo: 'h2', texto: 'O que evitar' },
      {
        tipo: 'lista',
        itens: [
          'Atividade física intensa, que aumenta o fluxo e o edema',
          'Calor: sauna, banho muito quente, exposição prolongada ao sol',
          'Álcool, que favorece inchaço e hematoma',
          'Massagear, apertar ou "ajeitar" a região por conta própria',
          'Dormir com o rosto pressionado contra o travesseiro, quando a aplicação foi facial',
        ],
      },
      { tipo: 'h2', texto: 'Quando entrar em contato' },
      {
        tipo: 'p',
        texto:
          'Dor que aumenta em vez de diminuir, palidez ou mudança de cor da pele na região, dor desproporcional, alteração de visão ou qualquer sintoma que foge do padrão descrito acima merecem contato imediato com quem aplicou. Isso não é comum, mas é o tipo de coisa em que tempo importa — não espere para ver se melhora sozinho.',
      },
      {
        tipo: 'p',
        texto:
          'Toda paciente sai da sessão com orientação de pós e com canal aberto para tirar dúvida. Essa parte não é formalidade: é o que permite agir cedo se algo fugir do esperado.',
      },
    ],
    faq: [
      {
        p: 'É normal ficar inchado depois do preenchimento?',
        r: 'Sim. O edema é esperado, especialmente nas primeiras 24 a 48 horas, e nos lábios costuma ser mais evidente. Pequenos hematomas nos pontos de entrada e sensibilidade ao toque também fazem parte.',
      },
      {
        p: 'O que não posso fazer depois do preenchimento?',
        r: 'Nas primeiras 48 horas evite atividade física intensa, calor (sauna, banho muito quente, sol prolongado), álcool, massagear ou apertar a região, e dormir com o rosto pressionado no travesseiro quando a aplicação foi facial.',
      },
      {
        p: 'Quando devo procurar atendimento?',
        r: 'Dor que aumenta em vez de diminuir, palidez ou mudança de cor da pele na região, dor desproporcional ou alteração de visão pedem contato imediato com quem aplicou. São situações incomuns, mas em que agir cedo faz diferença.',
      },
    ],
    seo: {
      title: 'Pós-preenchimento: as primeiras 48 horas | Dra. Fernanda Paz',
      description:
        'Inchaço, hematoma e sensibilidade são esperados depois do preenchimento. Veja o que evitar nas primeiras 48h e quais sinais pedem contato imediato.',
    },
  },
  {
    slug: 'posso-malhar-depois-do-procedimento',
    titulo: 'Posso malhar depois do procedimento?',
    categoria: 'Corporal',
    resumo:
      'A pergunta de quem não quer perder a rotina. A resposta muda conforme o procedimento — e o motivo não é frescura.',
    leitura: '4 min',
    data: '2026-08-09',
    imagem: '/images/blog/treino.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Quem treina com constância não quer parar, e a orientação de pausar costuma soar exagerada. Só que o motivo é concreto: exercício aumenta frequência cardíaca, pressão e fluxo sanguíneo, e isso interfere diretamente em duas coisas — inchaço e posicionamento do produto recém-aplicado.',
      },
      { tipo: 'h2', texto: 'Por que a pausa existe' },
      {
        tipo: 'lista',
        itens: [
          'Aumento de fluxo intensifica o edema, o que atrasa a leitura do resultado',
          'Aumenta a chance de hematoma nos pontos de entrada',
          'Calor e suor em pele com pontos de entrada abertos elevam o risco de contaminação',
          'Em preenchimento, movimento e pressão na região logo após a aplicação podem interferir na acomodação do produto',
        ],
      },
      {
        tipo: 'destaque',
        texto:
          'A pausa é curta e o prazo varia por procedimento. É bem menos tempo do que a maioria imagina.',
      },
      { tipo: 'h2', texto: 'Não é tudo igual' },
      {
        tipo: 'p',
        texto:
          'Um preenchimento facial, uma aplicação de toxina, um protocolo corporal injetável e um procedimento capilar têm orientações diferentes entre si — e a região tratada também pesa. Treino de pernas depois de um procedimento no rosto não tem o mesmo peso que abdominal depois de um procedimento no abdome.',
      },
      { tipo: 'h2', texto: 'O que costuma ser liberado antes' },
      {
        tipo: 'p',
        texto:
          'Caminhada leve e atividade de baixa intensidade normalmente voltam antes do treino pesado. O que fica por último é o que eleva muito a frequência cardíaca, o que gera muito suor e o que pressiona a região tratada.',
      },
      {
        tipo: 'p',
        texto:
          'Se a rotina de treino é importante para você — e para muita gente é —, diga isso na avaliação. Dá para planejar a data do procedimento em função da sua semana, em vez de descobrir a restrição depois.',
      },
    ],
    faq: [
      {
        p: 'Posso malhar depois de fazer preenchimento?',
        r: 'Atividade física intensa deve ser evitada logo após o procedimento, porque o aumento de fluxo sanguíneo intensifica o edema e a chance de hematoma, e a pressão na região pode interferir na acomodação do produto. O prazo é curto e definido conforme o caso.',
      },
      {
        p: 'Quanto tempo preciso ficar sem treinar?',
        r: 'Varia conforme o procedimento e a região tratada. Caminhada e atividades de baixa intensidade costumam ser liberadas antes do treino pesado. A orientação específica é dada no pós-procedimento.',
      },
      {
        p: 'Posso agendar o procedimento pensando na minha rotina de treino?',
        r: 'Sim, e é recomendável comentar isso na avaliação. Dá para escolher a data considerando sua semana de treino, em vez de descobrir a restrição depois de aplicado.',
      },
    ],
    seo: {
      title: 'Posso malhar depois do procedimento estético? | Guarujá, SP',
      description:
        'Exercício aumenta fluxo sanguíneo, edema e risco de hematoma no pós-procedimento. Entenda o porquê da pausa, quanto tempo dura e o que é liberado antes.',
    },
  },
  {
    slug: 'estrias-brancas-ou-vermelhas-tem-tratamento',
    titulo: 'Estrias brancas e vermelhas não são a mesma coisa',
    categoria: 'Pele',
    resumo:
      'A cor não é detalhe estético: ela diz em que fase a estria está, e isso muda tudo no que dá para esperar.',
    leitura: '5 min',
    data: '2026-08-06',
    imagem: '/images/blog/estrias.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Quase todo mundo chega perguntando se estria tem tratamento. Tem — mas a primeira pergunta de volta é sobre a cor, porque estria vermelha e estria branca são fases diferentes do mesmo processo, com potencial de resposta bem diferente.',
      },
      { tipo: 'h2', texto: 'Estria vermelha ou arroxeada' },
      {
        tipo: 'p',
        texto:
          'É a fase inicial, ainda inflamatória, com circulação ativa na região. É a melhor janela de tratamento que existe: o tecido ainda está em processo e responde melhor ao estímulo.',
      },
      {
        tipo: 'destaque',
        texto:
          'Estria vermelha é a janela boa. Quanto mais cedo ali dentro, melhor o resultado possível.',
      },
      { tipo: 'h2', texto: 'Estria branca' },
      {
        tipo: 'p',
        texto:
          'É a fase madura, já cicatricial. A resposta existe, mas é mais lenta e mais limitada: o objetivo passa a ser melhorar textura, reduzir a profundidade e atenuar o contraste com a pele ao redor. Prometer sumiço completo de estria branca não é promessa realista.',
      },
      { tipo: 'h2', texto: 'O que muda o resultado' },
      {
        tipo: 'lista',
        itens: [
          'A fase em que a estria está — o fator que mais pesa',
          'Largura e profundidade de cada lesão',
          'Extensão da área a tratar',
          'Constância: o protocolo é seriado, e resultado bom depende de completar as sessões',
          'Cuidado domiciliar entre uma sessão e outra',
        ],
      },
      { tipo: 'h2', texto: 'Expectativa honesta' },
      {
        tipo: 'p',
        texto:
          'O objetivo do tratamento é melhora significativa de aparência e textura, não apagar a estria. Quem promete pele lisa como antes está vendendo algo que a estria — que é uma cicatriz na derme — não permite entregar. E a diferença entre uma coisa e outra é justamente o que faz alguém sair satisfeito ou frustrado.',
      },
    ],
    faq: [
      {
        p: 'Qual a diferença entre estria vermelha e estria branca?',
        r: 'A vermelha ou arroxeada é a fase inicial, ainda inflamatória e com circulação ativa, e é a que melhor responde ao tratamento. A branca é a fase madura, já cicatricial, com resposta mais lenta e mais limitada.',
      },
      {
        p: 'Estria branca tem tratamento?',
        r: 'Tem, mas com objetivo diferente: melhorar textura, reduzir profundidade e atenuar o contraste com a pele ao redor. Sumiço completo não é resultado realista para estria em fase cicatricial.',
      },
      {
        p: 'Quantas sessões são necessárias?',
        r: 'O tratamento é seriado e o número depende da fase, da largura e profundidade das lesões e da extensão da área. Completar o protocolo e manter o cuidado domiciliar entre as sessões pesa diretamente no resultado.',
      },
    ],
    seo: {
      title: 'Estrias brancas e vermelhas: qual tem mais chance de melhorar?',
      description:
        'Estria vermelha está em fase inflamatória e responde melhor ao tratamento. Estria branca é cicatricial e pede expectativa realista. Entenda a diferença. Guarujá, SP.',
    },
  },
  {
    slug: 'pele-oleosa-acneica',
    titulo: 'Pele oleosa e acneica: a rotina completa, etapa por etapa',
    categoria: 'Skincare',
    resumo: 'Como montar a rotina em quatro etapas, com opções em faixas de investimento diferentes — e o que procurar em cada passo.',
    leitura: '9 min',
    data: '2026-08-27',
    imagem: '/images/blog-content/pele-acneica.jpg',
    corpo: [
      {
        tipo: 'p',
        texto: 'Pele oleosa produz sebo demais — e o erro mais comum é tratar isso como sujeira. Quando a rotina vira "dessecante total", a barreira fica comprometida, a pele fica inflamada, e produz MAIS sebo como proteção. É um ciclo que se retroalimenta.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-oleosa.jpg',
        alt: 'Pele oleosa: produção de sebo em excesso'
      },
      {
        tipo: 'destaque',
        texto: 'O objetivo não é secar a pele. É controlar o sebo mantendo a barreira intacta.'
      },
      {
        tipo: 'p',
        texto: 'Abaixo está uma rotina montada por etapa, com opções em faixas de investimento diferentes em cada uma. Escolha um produto por etapa — não precisa de mais.'
      },
      {
        tipo: 'h2',
        texto: 'Etapa 1 · Limpeza'
      },
      {
        tipo: 'p',
        texto: 'Duas vezes ao dia, e só. O limpador certo tira o excesso de sebo sem deixar aquela sensação de repuxo que alguns causam. Se lavar rosto mais de duas vezes por dia, você danifica a barreira.'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Gel de Limpeza GL-01 200g',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Fórmula enxuta e rende muito pelo tamanho. É o ponto de partida de melhor custo por uso da lista.',
            href: 'https://s.shopee.com.br/6L3xYyLYN3',
            selo: 'Melhor custo-benefício'
          },
          {
            nome: 'Effaclar Gel de Limpeza Concentrado 300g',
            marca: 'La Roche-Posay',
            faixa: 'intermediário',
            porque: 'O mais conhecido da categoria, e conhecido por bom motivo. Vale se a sua pele não tolerou bem os anteriores.',
            href: 'https://s.shopee.com.br/7VFuxJpeiR'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Etapa 2 · Tratamento'
      },
      {
        tipo: 'p',
        texto: 'É aqui que a rotina age de verdade. Niacinamida ajuda a regular sebo e a acalmar a vermelhidão; ácido salicílico e glicólico entram nos poros e desobstruem. Escolha UM nesta etapa — combinações muito concentradas de ativos irritam.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-acneica.jpg',
        alt: 'Pele acneica: acne ativa com inflamação e oleosidade'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Sérum NC-10 30ml',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Niacinamida a 10%. Se você vai comprar um único ativo desta lista, comece por este.',
            href: 'https://s.shopee.com.br/4VcJNdN7SC',
            selo: 'Comece por aqui'
          },
          {
            nome: 'Sérum Mix-01 30ml',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Combina mais de um ativo no mesmo frasco — simplifica a rotina de quem não quer gerenciar cinco potes.',
            href: 'https://s.shopee.com.br/3g3CO889y4'
          },
          {
            nome: 'Sérum Antiacne Acne Defense 5D 30ml',
            marca: 'Creamy',
            faixa: 'intermediário',
            porque: 'Formulado para quadro de acne ativa, não só para oleosidade. É o passo seguinte quando a niacinamida sozinha não resolve.',
            href: 'https://s.shopee.com.br/7fZL9Y4W0v',
            selo: 'Para acne ativa'
          },
          {
            nome: 'Depore Acne Intense Sérum',
            marca: 'Ada Tina',
            faixa: 'investimento',
            porque: 'Concentração maior e fórmula mais técnica. Faz sentido para quem já tentou o básico sem resposta.',
            href: 'https://s.shopee.com.br/20uyPHzm6A'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Etapa 3 · Hidratação'
      },
      {
        tipo: 'p',
        texto: 'A etapa que quem tem pele oleosa costuma pular — e é justamente ela que impede o efeito rebote. Usar um hidratante adequado não torna a pele mais oleosa. Torna-a mais resistente.'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Oil Control Loção Hidratante Facial 52g',
            marca: 'CeraVe',
            faixa: 'intermediário',
            porque: 'Hidrata com ceramidas e ainda ajuda no controle de brilho. Resolve a objeção de "hidratante deixa meu rosto oleoso".',
            href: 'https://s.shopee.com.br/8V8S9BlFNT',
            selo: 'Resolve o medo de hidratar'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Etapa 4 · Proteção solar'
      },
      {
        tipo: 'p',
        texto: 'Não é opcional, e em pele acneica é o que decide se a marca vermelha vira mancha escura permanente. A lista de protetores solares que funcionam bem em pele oleosa é longa, mas não cabe aqui. O critério: busque por "dry touch" ou "oil-free", e teste em meia carinha por uma semana antes de comprometer.'
      },
      {
        tipo: 'p',
        texto: 'Esta lista ainda não traz protetor solar. É a peça que falta para a rotina ficar completa — porque é categoria vasta e indicação depende muito da textura individual.'
      },
      {
        tipo: 'h2',
        texto: 'O que a rotina em casa não resolve'
      },
      {
        tipo: 'p',
        texto: 'Skincare controla o quadro; ele não retira o que já ficou. Poro dilatado, cicatriz de acne e mancha escura que ficou depois da inflamação — essas são indicações para consultório.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/poros-dilatados.jpg',
        alt: 'Poros dilatados: resultado da oleosidade não controlada'
      },
      {
        tipo: 'lista',
        itens: [
          'Peelings faciais: renovam a camada superficial e ajudam na textura e nas marcas',
          'Microagulhamento facial: atua sobre cicatriz de acne e qualidade da pele',
          'Skinbooster: hidratação profunda em pele que oleia mas está desidratada por dentro'
        ]
      },
      {
        tipo: 'p',
        texto: 'A escolha entre eles, a ordem e o intervalo saem da avaliação — porque pele oleosa com acne ativa não é "aplique skinbooster e pronto". Cada caso tem sua hora.'
      },
      {
        tipo: 'destaque',
        texto: 'Transparência: os links de produto desta página são links de afiliado. Se você comprar por eles, a clínica pode receber uma comissão sem custo adicional pra você.'
      }
    ],
    faq: [
      {
        p: 'Pele oleosa precisa de hidratante?',
        r: 'Precisa. Pular a hidratação é o erro que mais alimenta o problema: a barreira danificada faz a glândula sebácea trabalhar em dobro. Hidratante oil-free é a solução.'
      },
      {
        p: 'Quanto tempo até ver resultado?',
        r: 'De seis a oito semanas para os ativos mostrarem o que fazem, usando com constância. Trocar de produto toda semana por preguiça de esperar não conta como "tentei".'
      },
      {
        p: 'Posso usar niacinamida e ácido salicílico juntos?',
        r: 'Muita gente usa, mas introduza um de cada vez e com semanas de intervalo. Começar os dois juntos torna impossível saber qual irritou quando a pele reage.'
      },
      {
        p: 'Produto caro funciona melhor?',
        r: 'Nem sempre. O que decide é o ativo, a concentração e a constância de uso. Nesta lista há opções de cem reais que funcionam tanto quanto as de duzentos.'
      },
      {
        p: 'Isso substitui a consulta?',
        r: 'Não. Uma rotina bem montada controla oleosidade e ajuda no quadro leve. Acne moderada a grave, cicatrizes e manchas que ficaram precisam avaliação presencial. Este é um guia, não um diagnóstico.'
      }
    ],
    seo: {
      title: 'Pele oleosa e acneica: rotina completa por etapa | Dra. Fernanda Paz',
      description: 'Rotina de 4 etapas para pele oleosa com acne, com produtos recomendados em faixas de preço. Links de afiliado | Clínica da Fefe, Guarujá.'
    }
  },
  {
    slug: 'melasma-manchas',
    titulo: 'Tratamento de Melasma e Manchas da Pele',
    categoria: 'Skincare',
    resumo: 'Guia sobre causas, gatilhos, rotina de proteção e procedimentos eficazes para manchas',
    leitura: '7 min',
    data: '2026-08-27',
    imagem: '/images/blog-content/melasma.jpg',
    corpo: [
      {
        tipo: 'h2',
        texto: 'O que é Melasma?'
      },
      {
        tipo: 'p',
        texto: 'Melasma é manchas simétricas marrom-acinzentadas que aparecem principalmente no rosto. É mais comum em mulheres e em peles morenas/escuras, apesar de poder ocorrer em qualquer fototipo.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/melasma.jpg',
        alt: 'Melasma: manchas simétricas que exigem proteção contínua'
      },
      {
        tipo: 'destaque',
        texto: 'Melasma é uma condição crônica: se controla, não se cura. O foco é clarear ao máximo e depois manter os resultados.'
      },
      {
        tipo: 'h2',
        texto: 'Gatilhos que Pioram o Melasma'
      },
      {
        tipo: 'lista',
        itens: [
          'Exposição solar (mesmo sem queimadura - a exposição acumulada é o maior vilão)',
          'Calor intenso (forno, fogão, sauna, banho muito quente)',
          'Luz visível de alta energia (inclusive de telas)',
          'Inflamação crônica da pele',
          'Alguns medicamentos (antibióticos específicos, contraceptivos)',
          'Fatores hormonais (gravidez, reposição hormonal)'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Rotina de Proteção Diária'
      },
      {
        tipo: 'lista',
        itens: [
          'Protetor solar FPS 50+ todos os dias, inclusive nublados',
          'Reaplicar a cada 2-3 horas se houver exposição solar',
          'Usar protetor com cor ou bloqueador mineral para maior proteção',
          'Chapéus e óculos de sol quando possível',
          'Evitar banhos muito quentes no rosto',
          'Usar antioxidantes (vitamina C, niacinamida) no skincare'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Produtos Despigmentantes com Resultado'
      },
      {
        tipo: 'p',
        texto: 'Procure por ativos como Vitamina C, Ácido tranexâmico, Niacinamida e Ácido azeláico. Aplicar regularmente melhora o clareamento significativamente. Escolha um por etapa — não combine muitos ativos.'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Sérum Facial VC-10 30ml',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Vitamina C estabilizada a 10%. Antioxidante potente que clareia e restaura brilho. Melhor custo-benefício em vitamina C.',
            href: 'https://s.shopee.com.br/9AO8wXAbxN',
            selo: 'Começa por aqui'
          },
          {
            nome: 'Mela B3 Sérum Antimanchas 30ml',
            marca: 'La Roche-Posay',
            faixa: 'intermediário',
            porque: 'Niacinamida + B3 específico para manchas. Reduz produção de melanina e clareia marcas já instaladas.',
            href: 'https://s.shopee.com.br/qj11OSxHg'
          },
          {
            nome: 'Isdinceutics Melaclear Advanced 30ml',
            marca: 'Isdin',
            faixa: 'intermediário',
            porque: 'Fórmula potente com ativos clareadores concentrados. Para melasma que já foi trabalhado e precisa de potência extra.',
            href: 'https://s.shopee.com.br/4VcJO9wnNx'
          },
          {
            nome: 'Clarivis TX Ultra',
            marca: 'Ada Tina',
            faixa: 'investimento',
            porque: 'Combinação de ácido tranexâmico + retinol. Máxima potência em clareamento e renovação. Para quem já tentou básicos sem resultado.',
            href: 'https://s.shopee.com.br/3VjmCL4bAh'
          },
          {
            nome: 'Anti-Pigment Dual Sérum 30ml',
            marca: 'Eucerin',
            faixa: 'intermediário',
            porque: 'Dupla ação com ativos específicos para manchas e melasma. Textura leve, fácil de usar com outros produtos.',
            href: 'https://s.shopee.com.br/7VFuxZnjIf'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Por Que Procedimentos são Essenciais'
      },
      {
        tipo: 'p',
        texto: 'Skincare caseiro consegue clarear, mas procedimentos em consultório atacam o problema em profundidade. Peeling químico, microagulhamento e laser específicos para pigmentação aceleram muito os resultados.'
      },
      {
        tipo: 'destaque',
        texto: 'A combinação de rotina em casa + procedimentos em consultório é o que funciona melhor para melasma.'
      }
    ],
    faq: [
      {
        p: 'Como tirar manchas de melasma rapidamente?',
        r: 'Não existe "rápido" para melasma. Com procedimentos em consultório (laser ou peeling químico) + rotina em casa, 3-6 meses mostram resultado visível. Skincare sozinho é mais lento, mas funciona.'
      },
      {
        p: 'Qual produto é melhor para tirar manchas?',
        r: 'Nenhum produto isolado resolve melasma. A combinação de vitamina C + protetor solar FPS 50+ é o básico. Se quer resultado mais rápido, adicione ácido tranexâmico ou procure por procedimentos.'
      },
      {
        p: 'Melasma tem cura permanente?',
        r: 'Não. Melasma é uma tendência da pele — pode clarear muito, mas a predisposição permanece. O controle é excelente com proteção solar diária e rotina de clareamento consistente.'
      },
      {
        p: 'Posso fazer procedimentos para melasma durante o verão?',
        r: 'Alguns procedimentos intensificam sensibilidade ao sol. É melhor fazer em meses de menor exposição (março-maio ou setembro-outubro). Converse com a dermatologista sobre o melhor período.'
      },
      {
        p: 'Quanto tempo até ver resultado com skincare?',
        r: 'Com rotina consistente (vitamina C + protetor solar diário), 3-4 meses já mostram melhora. Resultado máximo leva 6-8 meses. Se estagnar, é hora de considerar procedimentos.'
      },
      {
        p: 'Protetor solar causa melasma?',
        r: 'Não — o que causa é a falta de protetor. Alguns protetores antigos com avobenzona podiam manchar, mas os atuais são seguros. Escolha um bom protetor e aplique bem para prevenir piorar.'
      }
    ],
    seo: {
      title: 'Guia de Melasma: Tratamento, Proteção e Procedimentos | Dra. Fernanda Paz',
      description: 'Entenda o melasma, seus gatilhos, rotina de proteção diária e procedimentos que funcionam. Clínica da Fefe, Guarujá, SP.'
    }
  },
  {
    slug: 'pele-seca',
    titulo: 'Cuidados Essenciais para Pele Seca',
    categoria: 'Skincare',
    resumo: 'Como hidratar e restaurar a barreira de proteção de pele ressecada',
    leitura: '6 min',
    data: '2026-08-27',
    imagem: '/images/blog-content/pele-seca.jpg',
    corpo: [
      {
        tipo: 'h2',
        texto: 'Por que a Pele Fica Seca?'
      },
      {
        tipo: 'p',
        texto: 'Pele seca ocorre quando há falta de água nas camadas superficiais da pele, ou quando a barreira protetora (camada lipídica) está comprometida. Isso pode ser genético, ambiental ou pelo uso de produtos inadequados.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-seca.jpg',
        alt: 'Pele seca: ressecamento e falta de hidratação'
      },
      {
        tipo: 'destaque',
        texto: 'Pele seca não é só falta de hidratante - é falta de água NA pele e falta de óleos que a mantêm selada.'
      },
      {
        tipo: 'h2',
        texto: 'Sinais de Pele Seca'
      },
      {
        tipo: 'lista',
        itens: [
          'Sensação de aperto e desconforto, especialmente após lavar',
          'Descamação visível',
          'Textura áspera ao toque',
          'Mais propensa a irritação',
          'Falta de brilho natural',
          'Linhas de expressão mais aparentes'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Rotina Completa para Pele Seca'
      },
      {
        tipo: 'p',
        texto: 'A rotina para pele seca deve focar em camadas de hidratação — hidrolato, sérum, creme e selante. Não pule etapas e escolha um produto por categoria.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-sensivel.jpg',
        alt: 'Pele sensível ressecada: necessidade de hidratação profunda'
      },
      {
        tipo: 'h2',
        texto: 'Etapa 1 · Limpeza Suave'
      },
      {
        tipo: 'p',
        texto: 'Óleos e leites demaquilantes são mais suaves que sabonetes. Removem maquiagem e impurezas sem danificar a barreira lipídica.'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Óleo de Limpeza Facial 236ml',
            marca: 'CeraVe',
            faixa: 'intermediário',
            porque: 'Remove maquiagem, sebo oxidado e impurezas sem ressecar. Sai com água e deixa a pele macia.',
            href: 'https://s.shopee.com.br/20uyQKIC6I',
            selo: 'Ideal para pele seca'
          },
          {
            nome: 'Limpador Facial Hidratante 200ml',
            marca: 'Creamy',
            faixa: 'acessível',
            porque: 'Leite demaquilante suave com ativos hidratantes. Perfeito para manhã e noite sem irritar.',
            href: 'https://s.shopee.com.br/4VcJOoblZo'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Etapa 2 · Hidratação Intensiva'
      },
      {
        tipo: 'p',
        texto: 'Séruns hidratantes com ácido hialurônico vêm antes do creme para preparar a pele a receber mais umidade.'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Sérum AH-2 30ml',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Ácido hialurônico em dupla molecularidade — penetra e retém água. Melhor custo-benefício da categoria.',
            href: 'https://s.shopee.com.br/AAGg9HWRUG',
            selo: 'Melhor custo-benefício'
          },
          {
            nome: 'Minéral 89 Sérum 30ml',
            marca: 'Vichy',
            faixa: 'intermediário',
            porque: 'Água termal + minerais que recompõem a umidade da pele. Levíssimo mas poderoso.',
            href: 'https://s.shopee.com.br/5LBQPWREz6'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Etapa 3 · Creme Hidratante Rico'
      },
      {
        tipo: 'p',
        texto: 'O creme sela a hidratação e restaura a barreira lipídica. Em pele muito seca, use logo após o sérum enquanto ainda está úmido.'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Creme Hidratante CH-01 50g',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Fórmula densa com ceramidas. Textura rica que absorve bem sem deixar oleoso.',
            href: 'https://s.shopee.com.br/20uyQ6WNFz',
            selo: 'Começa aqui'
          },
          {
            nome: 'Creme Hidratante Facial Pele Seca a Extrasseca 50g',
            marca: 'CeraVe',
            faixa: 'intermediário',
            porque: 'Ceramidas + ácido hialurônico. Específico para pele muito ressecada e irritada.',
            href: 'https://s.shopee.com.br/4fvjb4Bwc2'
          },
          {
            nome: 'Cicaplast Baume B5+ 40ml',
            marca: 'La Roche-Posay',
            faixa: 'intermediário',
            porque: 'Mais um bálsamo que creme. Para pele extremamente seca ou danificada. Uso também em lábios e cutículas.',
            href: 'https://s.shopee.com.br/AKa6Lf7n4R'
          },
          {
            nome: 'Hyalo 90 Ultra Minerals',
            marca: 'Ada Tina',
            faixa: 'investimento',
            porque: 'Concentração máxima de ácido hialurônico + minerais. Para quem já tentou tudo e precisa de resultado rápido.',
            href: 'https://s.shopee.com.br/8fRsMi72pK'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'O que Evitar'
      },
      {
        tipo: 'lista',
        itens: [
          'Ácidos muito concentrados ou uso frequente',
          'Álcool em produtos de limpeza',
          'Água muito quente no rosto',
          'Múltiplas lavagens do rosto',
          'Produtos com fragrância forte (irritam pele seca)',
          'Trocar de marca toda semana — a pele precisa de tempo para se adaptar'
        ]
      },
      {
        tipo: 'destaque',
        texto: 'Dica importante: se sua pele é muito seca mas o hidratante não ajuda, pode ser um problema de barreira danificada, dermatite atópica ou ressecação patológica — situações que precisam de avaliação clínica, não só skincare.'
      },
      {
        tipo: 'h2',
        texto: 'Quando Procurar Procedimentos?'
      },
      {
        tipo: 'p',
        texto: 'Se a ressecação é severa e afeta a qualidade de vida, procedimentos como hidratação profunda, skinbooster e rejuvenescimento podem restaurar a umidade em profundidade e melhorar significativamente.'
      }
    ],
    faq: [
      {
        p: 'Que tipo de skincare devo usar em pele seca?',
        r: 'Foco em limpeza suave (sem álcool), séruns com ácido hialurônico, cremes ricos com ceramidas, e selante como óleo. Evite ácidos muito concentrados ou esfoliação frequente.'
      },
      {
        p: 'Qual é o melhor produto para pele seca sensível?',
        r: 'Procure por fórmulas sem fragrância, com centella asiática, ácido hialurônico e ceramidas. Marcas como CeraVe, La Roche-Posay e Creamy são seguras para pele reativa.'
      },
      {
        p: 'Pele seca precisa de protetor solar?',
        r: 'Sim, absolutamente. Escolha um em creme ou bastão (stick), não fluidos. O UV danifica ainda mais a barreira já comprometida. Teste marcas formuladas para pele seca.'
      },
      {
        p: 'Posso usar óleos naturais no rosto?',
        r: 'Sim, mas com cuidado. Rosa mosqueta, argan e jojoba em pequena quantidade (2-3 gotas) após o sérum funcionam bem. Comece 1-2 vezes na semana para testar tolerância.'
      },
      {
        p: 'Com que frequência devo fazer máscaras de hidratação?',
        r: '1-2 vezes por semana. Escolha máscaras em creme ou gel que deixam o rosto úmido — evite aquelas que resecam rápido ou formam película.'
      },
      {
        p: 'Quanto tempo até minha pele seca melhorar?',
        r: '4-6 semanas de rotina consistente. A barreira leva tempo para se reconstruir. Se ainda estiver muito seca após 8 semanas, procure dermatologista — pode ser dermatite de contato ou ressecação patológica.'
      }
    ],
    seo: {
      title: 'Rotina Skincare para Pele Seca: Hidratação Profunda | Dra. Fernanda Paz',
      description: 'Como restaurar umidade em pele ressecada. Rotina, produtos recomendados e procedimentos de hidratação. Clínica da Fefe, Guarujá.'
    }
  },
  {
    slug: 'pele-madura-envelhecimento',
    titulo: 'Skincare para Pele Madura: Prevenção e Tratamento',
    categoria: 'Skincare',
    resumo: 'Guia de cuidados, ativos anti-envelhecimento e procedimentos para pele madura',
    leitura: '8 min',
    data: '2026-08-27',
    imagem: '/images/blog-content/pele-madura.jpg',
    corpo: [
      {
        tipo: 'h2',
        texto: 'O que Muda na Pele com o Tempo?'
      },
      {
        tipo: 'p',
        texto: 'A pele madura enfrenta diminuição de colágeno, elastina, ácido hialurônico e renovação celular. Resultado: rugas, flacidez, perda de brilho e textura mais áspera.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-madura.jpg',
        alt: 'Pele madura: sinais de envelhecimento naturais'
      },
      {
        tipo: 'destaque',
        texto: 'O envelhecimento é natural, mas seu ritmo pode ser controlado com proteção solar e ativos específicos desde cedo.'
      },
      {
        tipo: 'h2',
        texto: 'Ativos Anti-Envelhecimento Comprovados'
      },
      {
        tipo: 'lista',
        itens: [
          'Retinol / Retinoides: estimulam colágeno, reduzem rugas',
          'Vitamina C: antioxidante, melhora brilho',
          'Ácido Hialurônico: hidratação profunda',
          'Peptídeos: estimulam firmeza',
          'Antioxidantes (Chá verde, Vitamina E)',
          'Protetor solar: previne fotoenvelhecimento'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Rotina Anti-Envelhecimento Completa'
      },
      {
        tipo: 'p',
        texto: 'A rotina anti-age combina hidratação profunda, ativos que estimulam colágeno (retinol, vitamina C, peptídeos) e proteção solar rigorosa. Cada etapa é essencial.'
      },
      {
        tipo: 'h2',
        texto: 'Manhã: Proteção e Antioxidantes'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Sérum Vitamina C 15% + Ferúlico 0,5% 30ml',
            marca: 'Panvel Dermativ',
            faixa: 'investimento',
            porque: 'Vitamina C estabilizada em alta concentração com ferúlico. Potente em antioxidação e clareamento. Melhor custo-benefício de vitamina C forte.',
            href: 'https://s.shopee.com.br/4AzT0zsZmk',
            selo: 'Melhor custo-benefício'
          },
          {
            nome: 'Minéral 89 Sérum 30ml',
            marca: 'Vichy',
            faixa: 'intermediário',
            porque: 'Água termal + minerais que hidratam e tonificam. Base excelente para pele madura - preparação perfeita para hidratante e protetor.',
            href: 'https://s.shopee.com.br/5LBQPWREz6'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Noite: Estimulação de Colágeno'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Sérum AH-2 30ml',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Ácido hialurônico em dupla molecularidade. Prepara a pele para absorver o retinol e hidrata em profundidade.',
            href: 'https://s.shopee.com.br/4VcJPhkPne',
            selo: 'Começa aqui'
          },
          {
            nome: 'Sérum RN-0,3 30ml',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Retinol 0,3% — concentração perfeita para começar ou manutenção. Estimula colágeno, reduz rugas sem irritar muito.',
            href: 'https://s.shopee.com.br/70JeOn2NSB'
          },
          {
            nome: 'Sérum Antissinais Retinol 0,3% 30ml',
            marca: 'Sallve',
            faixa: 'intermediário',
            porque: 'Retinol 0,3% com ativos complementares. Melhora rugas e firmeza sem o ressecamento típico de retinóis altos.',
            href: 'https://s.shopee.com.br/3g3CQmlR9W'
          },
          {
            nome: 'Liftactiv Retinol Specialist',
            marca: 'Vichy',
            faixa: 'intermediário',
            porque: 'Retinol + água termal + cafeína. Para quem quer resultado em rugas e firmeza. Textura rica que não resseca.',
            href: 'https://s.shopee.com.br/6q0ECmQXQ2'
          },
          {
            nome: 'Hyalu B5 Sérum 30ml',
            marca: 'La Roche-Posay',
            faixa: 'intermediário',
            porque: 'Ácido hialurônico + panthenol. Hidratação máxima com efecto tensor suave. Ótimo para pele madura ressecada.',
            href: 'https://s.shopee.com.br/qj13HLUrp'
          },
          {
            nome: 'PDRN DNA Concentrate',
            marca: 'Ada Tina',
            faixa: 'investimento',
            porque: 'Ingrediente premium que estimula renovação celular profunda. Para pele muito envelhecida que quer resultado rápido.',
            href: 'https://s.shopee.com.br/AAGgAadJv0'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Hidratação Anti-Idade'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Neovadiol Peri/Pós-Menopausa',
            marca: 'Vichy',
            faixa: 'intermediário',
            porque: 'Formulado especificamente para pele madura em transição hormonal. Restabelece firmeza e hidratação profunda.',
            href: 'https://s.shopee.com.br/2gAfEkgtLT'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Procedimentos que Funcionam para Pele Madura'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/rugas-pescoco.jpg',
        alt: 'Rugas de pescoço: indicação para bioestimuladores e tratamentos'
      },
      {
        tipo: 'p',
        texto: 'Botox, bioestimulador, skinbooster, microagulhamento e fios de sustentação são excelentes para pele madura. Cada um trabalha diferente: toxina reduz rugas de expressão, bioestimulador restaura colágeno, fios sustentam flacidez.'
      },
      {
        tipo: 'destaque',
        texto: 'A combinação de um bom skincare + procedimentos em consultório é o máximo que pode ser alcançado em termos de rejuvenescimento.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-sensivel.jpg',
        alt: 'Pele madura com flacidez: necessidade de estimulação de colágeno'
      }
    ],
    faq: [
      {
        p: 'Que tipo de skincare devo usar se minha pele é madura?',
        r: 'Foco em hidratação profunda, ativos que estimulam colágeno (retinol, vitamina C), proteção solar rigorosa e contorno de olhos. Evite ácidos muito concentrados ou esfoliação frequente.'
      },
      {
        p: 'Retinol é bom para rugas mesmo? Esse produto funciona?',
        r: 'Sim, é comprovado. Retinol estimula colágeno e acelera renovação celular. Começar com 0,3% e aumentar gradualmente garante resultado sem irritação. Demora 8-12 semanas para ver diferença visível.'
      },
      {
        p: 'Com que idade devo começar a usar retinol?',
        r: 'Não existe idade de corte. Se sua pele já tem rugas dinâmicas (aparecem quando faz expressão), comece. Se quer prevenir, pode começar aos 25-30. O importante é começar baixo e aumentar conforme a pele adapta.'
      },
      {
        p: 'Qual é o melhor produto para tirar rugas?',
        r: 'Nenhum isolado resolve rugas. A combinação de protetor solar FPS 50+ + retinol + vitamina C é o básico que funciona. Para rugas profundas, procedimentos em consultório são mais efetivos.'
      },
      {
        p: 'Devo fazer procedimentos se tenho rugas?',
        r: 'Depende da profundidade. Rugas leves respondem bem ao skincare consistente. Rugas profundas (dinâmicas muito marcadas) pedem procedimentos como botox ou microagulhamento. Combinação é o ideal.'
      },
      {
        p: 'Posso parar de usar retinol?',
        r: 'Sim, mas a pele volta a envelhecer. Os resultados conquistados dependem da continuidade. Se quiser pausar, diminua gradualmente e não pare abruptamente.'
      }
    ],
    seo: {
      title: 'Skincare Anti-Envelhecimento: Pele Madura | Dra. Fernanda Paz',
      description: 'Rotina anti-idade, ativos comprovados e procedimentos de rejuvenescimento para pele madura. Clínica da Fefe, Guarujá.'
    }
  },
  {
    slug: 'linhas-expressao-rugas',
    titulo: 'Como Tratar Linhas de Expressão e Rugas',
    categoria: 'Skincare',
    resumo: 'Prevenção, ativos skincare e procedimentos eficazes para rugas',
    leitura: '7 min',
    data: '2026-08-27',
    imagem: '/images/blog-content/rugas-pescoco.jpg',
    corpo: [
      {
        tipo: 'h2',
        texto: 'Tipos de Rugas'
      },
      {
        tipo: 'p',
        texto: 'Rugas dinâmicas aparecem quando expressamos (testa, entre as sobrancelhas, ao redor dos olhos). Rugas estáticas ficam visíveis mesmo com o rosto em repouso - já deixaram sua marca na pele.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-madura.jpg',
        alt: 'Rugas estáticas: marcas que já ficaram fixas na pele'
      },
      {
        tipo: 'destaque',
        texto: 'Quanto mais cedo intervir nas dinâmicas, melhor - evita que virem estáticas.'
      },
      {
        tipo: 'h2',
        texto: 'Prevenção e Tratamento com Skincare'
      },
      {
        tipo: 'p',
        texto: 'Rugas finas e dinâmicas respondem bem ao skincare bem estruturado. O foco é estimular colágeno, proteger do sol e hidratar.'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Sérum RN-0,3 30ml',
            marca: 'Principia',
            faixa: 'acessível',
            porque: 'Retinol 0,3% — estimula colágeno e reduz rugas finas. Perfeito para começar sem irritar.',
            href: 'https://s.shopee.com.br/70JeOn2NSB',
            selo: 'Começa aqui'
          },
          {
            nome: 'Creme Ác. Glicólico 10% + Niacinamida 30g',
            marca: 'Creamy',
            faixa: 'acessível',
            porque: 'Ácido glicólico suave + niacinamida que suaviza rugas por renovação celular e firmeza.',
            href: 'https://s.shopee.com.br/9V0zNPee80'
          },
          {
            nome: 'Sérum Antissinais Retinol 0,3% 30ml',
            marca: 'Sallve',
            faixa: 'intermediário',
            porque: 'Retinol com ativos complementares que reduzem rugas sem o ressecamento extremo.',
            href: 'https://s.shopee.com.br/3g3CQmlR9W'
          },
          {
            nome: 'Liftactiv Retinol Specialist',
            marca: 'Vichy',
            faixa: 'intermediário',
            porque: 'Retinol + água termal + cafeína. Reduz rugas e tensiona levemente. Textura que não resseca.',
            href: 'https://s.shopee.com.br/6q0ECmQXQ2'
          },
          {
            nome: 'Isdinceutics Retinal Intense',
            marca: 'Isdin',
            faixa: 'investimento',
            porque: 'Retinaldehído (forma mais potente de retinol). Para quem quer máxima potência em redução de rugas.',
            href: 'https://s.shopee.com.br/2BEOeEYhEW'
          },
          {
            nome: 'BioRetinol Absolute',
            marca: 'Ada Tina',
            faixa: 'investimento',
            porque: 'Retinol em forma inovadora com máxima atividade. Para rugas estabelecidas que pedem potência.',
            href: 'https://s.shopee.com.br/9AO8z7gm2I'
          },
          {
            nome: 'CICA B12+ Multirreparador',
            marca: 'Ada Tina',
            faixa: 'intermediário',
            porque: 'B12 + centella que repara barreira enquanto trata rugas. Excelente para pele reativa que envelhece.',
            href: 'https://s.shopee.com.br/6VNNoEdK0m'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Procedimentos para Rugas Estabelecidas'
      },
      {
        tipo: 'p',
        texto: 'Se a linha de expressão já fica visível em repouso, procedimentos em consultório trabalham mais profundamente. Botox reduz rugas dinâmicas, bioestimulador restaura colágeno perdido, fios de sustentação elevam áreas caídas.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/rugas-pescoco.jpg',
        alt: 'Rugas de pescoço: resultado de exposição solar crônica'
      },
      {
        tipo: 'h2',
        texto: 'Expectativas Realistas'
      },
      {
        tipo: 'p',
        texto: 'Rugas muito profundas e antigas não desaparecem completamente, mas melhoram muito. Resultado depende de quanto tempo a ruga se desenvolveu e quanto colágeno ainda tem capacidade de ser restaurado.'
      }
    ],
    faq: [
      {
        p: 'Como tirar linhas de expressão naturalmente?',
        r: 'Protetor solar FPS 50+ diário é essencial (previne piorar). Retinol, vitamina C e hidratação reduzem linhas finas. Rugas profundas precisam de procedimentos para melhor resultado.'
      },
      {
        p: 'Qual produto é bom para suavizar rugas?',
        r: 'Retinol é o ativo comprovado mais eficaz. Comece com 0,3% e use à noite, 3-4x na semana. Demora 8-12 semanas para ver diferença. Vitamina C pela manhã potencializa o resultado.'
      },
      {
        p: 'Retinol é bom mesmo para rugas?',
        r: 'Sim, é comprovado por décadas de pesquisa. Estimula colágeno e acelera renovação. Começar baixo (0,3%) evita irritação. Resultado gradual mas consistente.'
      },
      {
        p: 'Aos 25 anos já preciso de retinol?',
        r: 'Não é obrigatório, mas prevenção é melhor que correção. Se tem exposição solar frequente, começa em concentração baixa para prevenir.'
      },
      {
        p: 'Botox deixa o rosto parado e artificial?',
        r: 'Não quando feito com bom planejamento. A dose respeita sua anatomia — você continua com expressão, a ruga apenas fica menos marcada.'
      },
      {
        p: 'Vale começar botox cedo como prevenção?',
        r: 'Depende. Se rugas já aparecem em repouso, pode fazer sentido. Se são só dinâmicas (aparecem ao fazer expressão), skincare + protetor solar bastam por mais tempo.'
      }
    ],
    seo: {
      title: 'Tratamento de Linhas de Expressão e Rugas | Dra. Fernanda Paz',
      description: 'Prevenção com skincare, ativos recomendados e procedimentos para suavizar rugas. Clínica da Fefe, Guarujá.'
    }
  },
  {
    slug: 'pele-sensivel',
    titulo: 'Rotina para Pele Sensível e Reativa',
    categoria: 'Skincare',
    resumo: 'Como cuidar de pele que reage com facilidade e construir tolerância',
    leitura: '6 min',
    data: '2026-08-27',
    imagem: '/images/blog-content/pele-sensivel.jpg',
    corpo: [
      {
        tipo: 'h2',
        texto: 'O que é Pele Sensível?'
      },
      {
        tipo: 'p',
        texto: 'Pele sensível reage com rapidez a produtos, clima, stress ou até toque. Fica vermelha, queimando, com coceira ou irritação facilmente. Geralmente tem barreira de proteção comprometida.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-sensivel.jpg',
        alt: 'Pele sensível e reativa: barreira comprometida'
      },
      {
        tipo: 'destaque',
        texto: 'Pele sensível não é fraca - é reativa. A estratégia é fortalecer a barreira, não agressão.'
      },
      {
        tipo: 'h2',
        texto: 'O que Causa Sensibilidade'
      },
      {
        tipo: 'lista',
        itens: [
          'Barreira de proteção danificada (lipídeos perdidos)',
          'Uso de produtos muito agressivos ou abrasivos',
          'Exposição solar sem proteção adequada',
          'Clima seco ou muito quente',
          'Ingredientes irritantes (álcool, fragrância, conservantes)',
          'Sensibilidades específicas a ingredientes'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Rotina Gentil e Restauradora'
      },
      {
        tipo: 'p',
        texto: 'Pele sensível precisa de menos etapas, não de marcas "especiais" caras. O que funciona é clareza de ingredientes, ausência de irritantes e consistência na aplicação.'
      },
      {
        tipo: 'produtos',
        produtos: [
          {
            nome: 'Sensibio H2O Solução Micelar',
            marca: 'Bioderma',
            faixa: 'intermediário',
            porque: 'Limpeza sem sabão, específica para sensível. Remove maquiagem e sujeira sem deixar resíduo irritante.',
            href: 'https://s.shopee.com.br/4LItEOHOpK',
            selo: 'Começa aqui'
          },
          {
            nome: 'Calming Cream Hypskin + Vitamina E 40g',
            marca: 'Creamy',
            faixa: 'acessível',
            porque: 'Creme calmante com centella asiática que reduz vermelhidão. Texto leve mas reconfortante para pele reativa.',
            href: 'https://s.shopee.com.br/7Ad4bUIVxb'
          },
          {
            nome: 'Cicaplast Baume B5+ 40ml',
            marca: 'La Roche-Posay',
            faixa: 'intermediário',
            porque: 'Bálsamo restaurador para pele muito irritada ou reativa. Panthenol + água termal que acalma profundamente.',
            href: 'https://s.shopee.com.br/AAGgB0tDRA'
          },
          {
            nome: 'Tolérance Control Creme Calmante 40ml',
            marca: 'Avène',
            faixa: 'intermediário',
            porque: 'Formulado para pele com rosácea ou reatividade frequente. Restaura barreira sem ingredientes agressivos.',
            href: 'https://s.shopee.com.br/9KhZBbokyf'
          },
          {
            nome: 'Toleriane Sensitive Creme',
            marca: 'La Roche-Posay',
            faixa: 'intermediário',
            porque: 'Creme restaurador com niacinamida e ceramidas. Para pele extremamente sensível que reage frequentemente.',
            href: 'https://s.shopee.com.br/6q0ED26fai'
          },
          {
            nome: 'Sérum Calmante Antirreatividade 30ml',
            marca: 'Ada Tina',
            faixa: 'intermediário',
            porque: 'Sérum que reduz inflamação e irritação. Base perfeita antes do hidratante em pele muito reativa.',
            href: 'https://s.shopee.com.br/7Ad4berw1k'
          },
          {
            nome: 'B12 Ultra Reparador',
            marca: 'Ada Tina',
            faixa: 'intermediário',
            porque: 'B12 que restaura e acalma. Excelente para pele que se irrita facilmente com ingredientes.',
            href: 'https://s.shopee.com.br/7Ad4berw1k'
          },
          {
            nome: 'Azelabio',
            marca: 'Ada Tina',
            faixa: 'intermediário',
            porque: 'Ácido azeláico gentil para pele sensível com rosácea ou acne leve. Reduz vermelhidão sem irritar.',
            href: 'https://s.shopee.com.br/3g3CREiigR'
          }
        ]
      },
      {
        tipo: 'h2',
        texto: 'Ingredientes Amigos da Pele Sensível'
      },
      {
        tipo: 'lista',
        itens: [
          'Ceramidas: restauram barreira',
          'Ácido hialurônico: hidrata sem irritar',
          'Panthenol: acalma e hidrata',
          'Centella asiática: anti-inflamatória',
          'Aloe vera: calmante natural',
          'Niacinamida: restaura barreira, anti-inflamatória'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Procedimentos Seguros para Pele Sensível'
      },
      {
        tipo: 'p',
        texto: 'Skinbooster é excelente para pele sensível - hidrata profundamente sem agressão. Procedimentos muito intensos devem ser evitados. Sempre com profissional que entenda sensibilidade.'
      },
      {
        tipo: 'imagem',
        src: '/images/blog-content/pele-seca.jpg',
        alt: 'Pele seca e sensível: necessidade de hidratação calmante'
      }
    ],
    faq: [
      {
        p: 'Que tipo de skincare é bom para pele sensível?',
        r: 'Procure por: sem fragrância, sem álcool, com ceramidas, centella asiática, niacinamida e ácido hialurônico. Marcas como Bioderma, La Roche-Posay, Creamy e Avène são seguras para sensível.'
      },
      {
        p: 'Qual é o melhor produto para pele sensível que fica vermelha?',
        r: 'Procure por séruns ou cremes com centella asiática, panthenol e niacinamida. Evite vitam C pura, retinol forte e ácidos concentrados. Comece com um produto calmante, não estimulante.'
      },
      {
        p: 'Posso usar retinol em pele sensível?',
        r: 'Sim, mas apenas retinol muito suave (0.03%) aplicado 1-2x semana. Aumentar gradualmente após 4-6 semanas. Pele sensível precisa de tempo para adaptação.'
      },
      {
        p: 'Qual protetor solar é bom para pele sensível?',
        r: 'Protetores minerais (óxido de zinco ou dióxido de titânio) são geralmente melhor tolerados. Alguns químicos podem irritar, então teste sempre em pequena área primeiro.'
      },
      {
        p: 'Quanto tempo leva para barreira de proteção se recuperar?',
        r: '2-4 semanas se você parar com agressores e usar só hidratantes restauradores. O importante é não trocar de produto nesse período - deixa agir.'
      },
      {
        p: 'Minha pele piora com alguns produtos — o que faço?',
        r: 'Pare imediatamente o produto suspeito. Use apenas água morna, limpeza ultra-suave e um hidratante restaurador nos próximos dias. Se não melhorar em 1 semana, procure dermatologista.'
      }
    ],
    seo: {
      title: 'Skincare para Pele Sensível e Reativa | Dra. Fernanda Paz',
      description: 'Rotina gentil, ingredientes calmantes e como restaurar a barreira de proteção de pele sensível. Clínica da Fefe, Guarujá.'
    }
  },
];

export const acharArtigo = (slug: string) => ARTIGOS.find((a) => a.slug === slug);
