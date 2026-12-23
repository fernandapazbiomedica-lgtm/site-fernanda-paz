import type { Artigo } from '@/lib/blog';

/**
 * Artigos de dezembro de 2026.
 *
 * Mesma regra do lib/local.ts: Guarujá só entra no texto onde morar ou passar a
 * temporada aqui muda alguma coisa de verdade (sol, calor, praia, agenda). Cidade
 * repetida sem informação não ajuda quem lê nem quem busca.
 *
 * Dado que veio de fora tem a fonte em `fontes`, e ela aparece no fim da matéria.
 */
export const ARTIGOS_GUARUJA: Artigo[] = [
  {
    slug: 'toxina-botulinica-falsificada-alerta-anvisa',
    titulo: 'Anvisa apreende toxina botulínica falsificada: como conferir o produto',
    categoria: 'Notícias',
    resumo:
      'Dois lotes falsos de Letybo e um ácido hialurônico sem registro foram proibidos em dezembro. Veja o que olhar antes de qualquer aplicação.',
    leitura: '4 min',
    data: '2026-12-23',
    imagem: '/images/clinica-consultorio.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Em 14 de dezembro de 2026, a Anvisa determinou a apreensão de dois lotes falsificados da toxina botulínica Letybo 200 UI e proibiu um produto injetável de ácido hialurônico que não tem registro no país. A venda, a distribuição e o uso estão vetados.',
      },
      {
        tipo: 'p',
        texto:
          'A notícia não é sobre a marca, que é regularizada e tem produto autêntico no mercado. É sobre cópias. E ela interessa a qualquer pessoa que faz botox ou preenchimento, porque a conferência leva um minuto e pode ser feita por você.',
      },
      { tipo: 'h2', texto: 'O que foi proibido' },
      {
        tipo: 'lista',
        itens: [
          'Letybo 200 UI, lotes HGB25045 e HGA25094: identificados como falsificados pela empresa que detém o registro no Brasil',
          'Ácido Hialurônico do Instituto Fenix: todos os lotes fabricados a partir de 1º de janeiro de 2020, por falta de registro do produto e de autorização de funcionamento da empresa',
        ],
      },
      { tipo: 'h2', texto: 'Os sinais encontrados nos frascos falsos' },
      {
        tipo: 'p',
        texto:
          'Segundo a Anvisa, os frascos falsificados tinham letra diferente no número do lote e na validade, rolha de borracha com outra aparência, tampa de outra cor e nenhuma impressão do lote na cápsula de alumínio. São detalhes difíceis de perceber sem um frasco original ao lado, e por isso a origem da compra importa mais do que o olho treinado.',
      },
      {
        tipo: 'destaque',
        texto: 'Pedir para ver o frasco antes da aplicação não é desconfiança. É um direito seu.',
      },
      { tipo: 'h2', texto: 'Como conferir em três passos' },
      {
        tipo: 'lista',
        itens: [
          'Peça para ver a embalagem antes de abrir e fotografe marca, lote e validade',
          'Procure o produto no sistema de consultas da Anvisa: toxina botulínica fica em medicamentos, preenchedor fica em produtos para saúde',
          'Confira também a lista de produtos irregulares e falsificados: um registro válido não garante que aquele lote seja autêntico',
        ],
      },
      { tipo: 'h2', texto: 'Já fiz uma aplicação. E agora?' },
      {
        tipo: 'p',
        texto:
          'Não há motivo para pânico. Peça a quem aplicou a marca e o lote usados, e guarde a resposta junto dos seus registros. Se o lote for um dos proibidos, ou se ninguém souber informar, procure avaliação e comunique a vigilância sanitária do município.',
      },
      {
        tipo: 'p',
        texto:
          'Dificuldade para engolir, falar ou respirar, visão dupla ou fraqueza que se espalha depois de uma aplicação de toxina pedem atendimento de urgência, com qualquer produto e em qualquer prazo.',
      },
    ],
    faq: [
      {
        p: 'Quais lotes de toxina botulínica a Anvisa apreendeu em dezembro de 2026?',
        r: 'Os lotes HGB25045 e HGA25094 de Letybo 200 UI, identificados como falsificados. A medida foi publicada em 14 de dezembro de 2026 e não atinge os lotes autênticos da marca.',
      },
      {
        p: 'Como saber se o botox usado em mim é original?',
        r: 'Peça para ver a embalagem antes da aplicação, anote marca, lote e validade, e consulte o produto no sistema da Anvisa e na lista de produtos falsificados. Desconfie quando o frasco chega já aberto ou quando ninguém informa a marca.',
      },
      {
        p: 'Botox é o nome do produto ou do procedimento?',
        r: 'Botox é uma marca que virou apelido do procedimento. O nome da substância é toxina botulínica, e existem várias marcas registradas no Brasil. Por isso vale perguntar qual delas será usada em você.',
      },
    ],
    veja: [
      { label: 'Toxina botulínica no Guarujá', href: '/procedimentos/facial/toxina-botulinica' },
      { label: 'Clínica de estética no Guarujá: o que conferir antes de marcar', href: '/blog/como-escolher-clinica-de-estetica-guaruja' },
      { label: 'Botox deixa o rosto congelado?', href: '/blog/botox-deixa-o-rosto-congelado' },
    ],
    fontes: [
      { label: 'Anvisa, 14/12/2026: apreensão de toxina botulínica falsificada', href: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-determina-apreensao-de-toxina-botulinica-falsificada-1' },
      { label: 'O Tempo, 16/12/2026: como conferir o registro', href: 'https://www.otempo.com.br/saude-e-bem-estar/2026/12/16/anvisa-veta-acido-hialuronico-irregular-e-lotes-falsos-de-toxina-botulinica-como-conferir' },
    ],
    seo: {
      title: 'Toxina botulínica falsificada: alerta da Anvisa e como conferir',
      description:
        'Anvisa apreendeu dois lotes falsos de toxina botulínica em dezembro de 2026. Veja os lotes, os sinais e como conferir o produto antes de aplicar.',
    },
  },
  {
    slug: 'como-escolher-clinica-de-estetica-guaruja',
    titulo: 'Clínica de estética no Guarujá: o que conferir antes de marcar',
    categoria: 'Guia',
    resumo:
      'Foto bonita não responde às perguntas que importam. Sete verificações simples, que servem para qualquer clínica, inclusive esta.',
    leitura: '5 min',
    data: '2026-12-23',
    imagem: '/images/clinica-fachada.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Quem procura uma clínica de estética no Guarujá costuma começar pelo Instagram e terminar pelo preço. As duas coisas dizem pouco sobre segurança. O que protege você é menos visível e, felizmente, fácil de verificar.',
      },
      { tipo: 'h2', texto: 'Antes de marcar' },
      {
        tipo: 'lista',
        itens: [
          'Registro profissional: peça o nome completo e o número no conselho, e consulte. No caso de biomédicos, o CRBM tem busca pública de profissionais no site',
          'Licença sanitária: o estabelecimento precisa de licença da vigilância sanitária, e você pode pedir para ver',
          'Endereço fixo: saiba onde a clínica fica e quem encontrar se precisar voltar na semana seguinte',
          'Avaliação antes do procedimento: quem fecha pacote por mensagem ainda não viu o seu caso',
        ],
      },
      { tipo: 'h2', texto: 'Na avaliação' },
      {
        tipo: 'lista',
        itens: [
          'Perguntaram sobre doenças, alergias, remédios, gravidez e procedimentos anteriores',
          'Explicaram o que o procedimento não faz, os riscos e o que acontece se algo sair do esperado',
          'Disseram a marca do produto e aceitaram mostrar a embalagem lacrada, com lote e validade',
        ],
      },
      {
        tipo: 'destaque',
        texto: 'Uma boa avaliação às vezes termina em "não" ou em "agora não". Isso é um bom sinal.',
      },
      { tipo: 'h2', texto: 'Quando vale desconfiar' },
      {
        tipo: 'lista',
        itens: [
          'Resultado garantido, ou promessa de ficar igual a uma foto',
          'Pressa para decidir no mesmo dia por causa de desconto',
          'Aplicação em casa, em salão ou em evento, sem estrutura para atender uma intercorrência',
          'Resposta vaga sobre quem aplica: o nome da clínica não substitui o do profissional',
        ],
      },
      { tipo: 'h2', texto: 'Atenção redobrada na temporada' },
      {
        tipo: 'p',
        texto:
          'No verão a cidade recebe muita gente, e aparecem atendimentos que só existem por algumas semanas. O problema não é ser novo: é não haver a quem recorrer em fevereiro. Quase todo procedimento injetável tem retorno, e quem aplicou precisa estar por perto para fazê-lo.',
      },
      { tipo: 'h2', texto: 'Faça essas perguntas para a gente também' },
      {
        tipo: 'p',
        texto:
          'A Dra. Fernanda Paz é biomédica, CRBM-1 66797, e atende com hora marcada na Rua Buenos Aires, 40, sala 4, no Jardim Ideal, Guarujá. Pode consultar o registro antes de vir e trazer esta lista na consulta.',
      },
    ],
    faq: [
      {
        p: 'Como consultar o registro de um biomédico?',
        r: 'O Conselho Regional de Biomedicina da 1ª Região tem uma página de consulta de profissionais aberta ao público. Procure pelo nome ou pelo número informado pela clínica e confira se os dados batem.',
      },
      {
        p: 'Biomédico pode fazer procedimento estético injetável?',
        r: 'A biomedicina estética é uma habilitação reconhecida pelo conselho da profissão, com regras próprias sobre o que pode ser feito. Pergunte qual é a habilitação de quem vai atender e consulte o conselho em caso de dúvida.',
      },
      {
        p: 'Onde fica a clínica da Dra. Fernanda Paz no Guarujá?',
        r: 'Na Rua Buenos Aires, 40, sala 4, no Jardim Ideal, dentro da Physiomed Medicina e Saúde. O atendimento é com hora marcada, pelo WhatsApp (11) 97472-9060.',
      },
    ],
    veja: [
      { label: 'Quem é a Dra. Fernanda Paz', href: '/sobre' },
      { label: 'Endereço e como chegar', href: '/contato' },
      { label: 'Alerta da Anvisa: toxina botulínica falsificada', href: '/blog/toxina-botulinica-falsificada-alerta-anvisa' },
    ],
    fontes: [
      { label: 'CRBM 1ª Região: consulta de profissionais', href: 'https://crbm1.gov.br/consulta-de-profissionais-visao-nacional/' },
    ],
    seo: {
      title: 'Clínica de estética no Guarujá: como escolher com segurança',
      description:
        'Registro no conselho, licença sanitária, marca do produto e retorno: o que conferir antes de marcar um procedimento em uma clínica de estética no Guarujá.',
    },
  },
  {
    slug: 'indice-uv-guaruja-verao-protetor-solar',
    titulo: 'Sol do Guarujá no verão: o que o índice UV muda no seu protetor',
    categoria: 'Pele',
    resumo:
      'De dezembro a março, a estimativa para a cidade fica na faixa extrema. Nessa faixa, passar protetor de manhã e esquecer não resolve.',
    leitura: '5 min',
    data: '2026-12-23',
    imagem: '/images/blog-content/melasma.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'O índice ultravioleta mede a força da radiação que queima e mancha a pele. A Organização Mundial da Saúde recomenda proteção a partir de 3. No Guarujá, as estimativas mensais para o verão passam de 11, que é onde começa a faixa extrema: 14 em dezembro e janeiro, 12 em fevereiro e 11 em março.',
      },
      {
        tipo: 'p',
        texto:
          'São valores de pico, calculados para o meio do dia. O número real muda com as nuvens e a hora, e aparece nos aplicativos de previsão do tempo. Vale olhar antes de sair, como se olha a chance de chuva.',
      },
      { tipo: 'h2', texto: 'Dia nublado engana' },
      {
        tipo: 'p',
        texto:
          'A pele não sente ultravioleta. O que a gente sente é calor e luz, e nenhum dos dois serve de medida. Nuvem fina deixa passar boa parte da radiação, e o vento do mar refresca enquanto a pele continua exposta. É assim que se volta queimado de um dia que nem parecia de sol.',
      },
      {
        tipo: 'destaque',
        texto: 'Com índice de 8 para cima, a OMS trata sombra, camiseta, chapéu e protetor como obrigatórios.',
      },
      { tipo: 'h2', texto: 'Quanto passar e quando repetir' },
      {
        tipo: 'lista',
        itens: [
          'FPS 30 ou mais, com proteção também contra UVA',
          'Pelo menos uma colher de chá só para o rosto, e mais para pescoço e orelhas',
          'Cerca de 15 minutos antes de sair de casa',
          'De novo a cada duas horas, e sempre depois de entrar no mar, suar bastante ou se secar com a toalha',
        ],
      },
      { tipo: 'h2', texto: 'Quem trata mancha precisa de um passo a mais' },
      {
        tipo: 'p',
        texto:
          'Melasma reage a sol, a calor e também à luz visível, que o protetor transparente comum não bloqueia bem. Para esse caso, o protetor com cor costuma ser a melhor escolha, porque o pigmento ajuda nessa barreira. E a sombra continua valendo mais do que qualquer produto.',
      },
      { tipo: 'h2', texto: 'Quem mora aqui toma sol sem ir à praia' },
      {
        tipo: 'p',
        texto:
          'A caminhada no calçadão, a balsa, o trajeto de bicicleta e a mesa perto da janela somam. Para quem vive na cidade, a exposição que envelhece a pele é a da rotina, não a do fim de semana. Por isso o protetor faz mais diferença na terça do que no domingo.',
      },
    ],
    faq: [
      {
        p: 'Qual é o índice UV do Guarujá no verão?',
        r: 'As estimativas mensais ficam na faixa extrema, com cerca de 14 em dezembro e janeiro, 12 em fevereiro e 11 em março, no pico do dia. O valor de hoje depende das nuvens e do horário e pode ser visto em aplicativos de previsão do tempo.',
      },
      {
        p: 'Preciso de protetor solar em dia nublado na praia?',
        r: 'Precisa. Nuvens finas deixam passar boa parte da radiação ultravioleta, e a sensação de frescor não indica proteção. O que orienta é o índice UV: a partir de 3, a OMS recomenda se proteger.',
      },
      {
        p: 'Protetor com cor é melhor para melasma?',
        r: 'Costuma ser, porque o pigmento ajuda a bloquear a luz visível, que também estimula o melasma. A escolha do produto e do tom é feita na avaliação, junto com o restante da rotina.',
      },
    ],
    veja: [
      { label: 'Tratamento de melasma no Guarujá', href: '/procedimentos/pele/melasma' },
      { label: 'O que pode piorar o melasma sem você perceber', href: '/blog/o-que-piora-o-melasma' },
      { label: 'Planejamento de skincare', href: '/procedimentos/facial/planejamento-skincare' },
    ],
    fontes: [
      { label: 'OMS: perguntas e respostas sobre o índice ultravioleta', href: 'https://www.who.int/news-room/questions-and-answers/item/radiation-the-ultraviolet-(uv)-index' },
      { label: 'UV Index: estimativa mensal para o Guarujá', href: 'https://uvindex.sh/brazil/guaruja' },
      { label: 'Climatempo, 14/12/2026: protetor em dias nublados', href: 'https://www.climatempo.com.br/noticia/saude/indice-uv-protetor-solar-tambem-e-necessario-em-dias-nublados' },
      { label: 'Catraca Livre: quantidade e reaplicação', href: 'https://catracalivre.com.br/saude-bem-estar/protetor-solar-verao-quanto-usar-rosto-quando-reaplicar/' },
    ],
    seo: {
      title: 'Índice UV no Guarujá no verão: como usar o protetor solar',
      description:
        'No verão, o índice UV estimado para o Guarujá fica na faixa extrema. Veja quanto protetor passar, quando repetir e o que muda para quem tem melasma.',
    },
  },
  {
    slug: 'procedimento-estetico-nas-ferias-guaruja',
    titulo: 'De férias no Guarujá: dá para fazer um procedimento estético?',
    categoria: 'Guia',
    resumo:
      'Tempo livre você tem. O que falta é pele fora do sol e um retorno marcado. Veja o que cabe na temporada e o que é melhor deixar para depois.',
    leitura: '5 min',
    data: '2026-12-23',
    imagem: '/images/triptico-1.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Faz sentido querer aproveitar as férias: a agenda está livre e ninguém do trabalho vai ver o inchaço. Só que férias na praia trazem justamente o que o pós-procedimento pede para evitar, que é sol, calor, mar e bebida. A resposta depende de encaixar as duas coisas.',
      },
      { tipo: 'h2', texto: 'Três perguntas que decidem' },
      {
        tipo: 'lista',
        itens: [
          'Quantos dias você aceita passar na sombra, sem mar nem piscina?',
          'Você ainda vai estar na cidade no dia do retorno, ou consegue voltar?',
          'Tem festa, foto ou viagem de avião nos próximos dias?',
        ],
      },
      { tipo: 'h2', texto: 'O que costuma caber' },
      {
        tipo: 'lista',
        itens: [
          'Avaliação: não exige pausa nenhuma, e você volta para casa com o plano pronto',
          'Toxina botulínica: a orientação das primeiras horas é simples, mas o efeito se completa em até 15 dias, e é aí que se avalia algum ajuste',
          'Hidratação da pele: pode entrar no plano, desde que o sol direto fique de fora nos primeiros dias',
          'Preenchimento: só com alguns dias de folga da praia no começo, porque inchaço e roxo são esperados',
        ],
      },
      { tipo: 'h2', texto: 'O que é melhor adiar' },
      {
        tipo: 'lista',
        itens: [
          'Peelings e microagulhamento: a pele em renovação mancha com facilidade no sol do verão',
          'Vasinhos nas pernas: a região tratada precisa ficar longe do sol, e a meia de compressão não combina com janeiro',
          'Protocolos em várias sessões, se você só volta no próximo feriado',
        ],
      },
      {
        tipo: 'destaque',
        texto: 'Se a escolha é entre o procedimento e a praia, escolha a praia. O procedimento espera.',
      },
      { tipo: 'h2', texto: 'A ordem que funciona melhor' },
      {
        tipo: 'p',
        texto:
          'Deixe a avaliação para o começo da estadia e o procedimento, se for indicado, para um intervalo em que você possa se resguardar. Fazer na véspera de pegar a estrada é a pior combinação: você passa os primeiros dias, que são os que pedem atenção, longe de quem aplicou.',
      },
      {
        tipo: 'p',
        texto:
          'Quem tem casa aqui ou desce a serra com frequência leva vantagem: dá para avaliar agora e programar o restante para o outono, quando o sol fica mais fraco e a cidade, mais calma.',
      },
    ],
    faq: [
      {
        p: 'Posso fazer botox e ir à praia no mesmo dia?',
        r: 'Não é o ideal. Nas primeiras horas a orientação é evitar calor, atividade intensa e deitar. Marque para um dia sem praia e siga o que for combinado na sessão.',
      },
      {
        p: 'Moro em outra cidade. E o retorno?',
        r: 'Combine isso antes de aplicar. A toxina botulínica, por exemplo, é avaliada por volta de 15 dias depois. Se você não puder voltar nesse prazo, conte na avaliação, porque isso pode mudar a decisão de fazer agora.',
      },
      {
        p: 'Com quanta antecedência devo marcar na temporada?',
        r: 'O atendimento é com hora marcada, então vale chamar no WhatsApp assim que souber as datas da viagem. Informe os dias em que estará no Guarujá e se há algum evento no período.',
      },
    ],
    veja: [
      { label: 'Fiz preenchimento. Posso ir para a praia?', href: '/blog/preenchimento-e-sol-pode-ir-para-a-praia' },
      { label: 'Toxina botulínica no Guarujá', href: '/procedimentos/facial/toxina-botulinica' },
      { label: 'Quando começar os tratamentos para o verão', href: '/blog/quando-comecar-tratamentos-para-o-verao' },
    ],
    seo: {
      title: 'Procedimento estético nas férias no Guarujá: o que dá para fazer',
      description:
        'Vai passar a temporada no Guarujá? Veja quais procedimentos estéticos cabem nas férias, quais pedem distância do sol e como planejar o retorno.',
    },
  },
  {
    slug: 'vasinhos-nas-pernas-verao-guaruja',
    titulo: 'Vasinhos nas pernas: tratar agora ou esperar o verão passar?',
    categoria: 'Vascular',
    resumo:
      'O verão é quando mais incomodam e quando menos convém tratar. Entenda o motivo e o que adiantar até lá.',
    leitura: '4 min',
    data: '2026-12-23',
    imagem: '/images/blog-content/vasinhos-1.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Short, vestido, praia: é em dezembro que os vasinhos viram assunto. A escleroterapia, também chamada de PEIM, pode ser feita em qualquer mês, mas o depois dela pede algo raro no verão do Guarujá, que é perna fora do sol.',
      },
      { tipo: 'h2', texto: 'Por que o sol atrapalha' },
      {
        tipo: 'p',
        texto:
          'A aplicação fecha o vaso, e o corpo o reabsorve ao longo das semanas. Nesse caminho é comum haver roxo e, em parte dos casos, uma pigmentação temporária no trajeto tratado. Sol nessa fase aumenta a chance de a marca escurecer e demorar mais para sair.',
      },
      {
        tipo: 'p',
        texto:
          'Uma referência comum é evitar exposição por cerca de duas semanas depois da sessão, mantendo proteção na sequência. O prazo do seu caso é dado por quem aplica, conforme a extensão tratada e o seu tom de pele.',
      },
      { tipo: 'h2', texto: 'E ainda tem a meia' },
      {
        tipo: 'p',
        texto:
          'Em boa parte dos casos se usa meia de compressão por um período depois da sessão. Com 30 graus lá fora, muita gente desiste no terceiro dia. Um tratamento que você não consegue seguir até o fim não é o tratamento certo para agora.',
      },
      {
        tipo: 'destaque',
        texto: 'Se as pernas vão para a areia nas próximas semanas, espere. Se não vão, dá para conversar.',
      },
      { tipo: 'h2', texto: 'O que dá para adiantar no verão' },
      {
        tipo: 'lista',
        itens: [
          'A avaliação, que separa o vasinho estético do que precisa de investigação antes',
          'O exame vascular, quando for pedido, para não perder tempo em março',
          'O calendário de sessões, já pensado para o outono e o inverno',
        ],
      },
      { tipo: 'h2', texto: 'Quando não é só estética' },
      {
        tipo: 'p',
        texto:
          'Veia grossa e saltada, inchaço no fim do dia, dor, peso, coceira ou mudança de cor perto do tornozelo pedem avaliação com médico vascular antes de qualquer aplicação. E inchaço repentino em uma perna só, com dor ou calor, é motivo para ir ao pronto atendimento no mesmo dia.',
      },
    ],
    faq: [
      {
        p: 'Posso tratar vasinhos no verão?',
        r: 'Pode, desde que consiga manter as pernas fora do sol no período orientado e usar a meia de compressão quando indicada. Para quem vai à praia nas próximas semanas, o mais sensato costuma ser avaliar agora e tratar no outono.',
      },
      {
        p: 'Quanto tempo sem tomar sol depois da escleroterapia?',
        r: 'Uma referência comum é de cerca de duas semanas, com proteção solar na sequência. O prazo exato depende da extensão tratada e do seu tom de pele, e é informado na sessão.',
      },
      {
        p: 'Quem não deve fazer escleroterapia?',
        r: 'Gravidez, histórico de trombose, alergia à substância e alguns problemas de circulação ou de coração contraindicam ou exigem liberação médica. Diabetes também muda a escolha do produto. Conte seu histórico completo na avaliação.',
      },
    ],
    veja: [
      { label: 'Tratamento de vasinhos no Guarujá', href: '/procedimentos/vascular/tratamento-de-vasinhos' },
      { label: 'Sol do Guarujá no verão: índice UV e protetor', href: '/blog/indice-uv-guaruja-verao-protetor-solar' },
    ],
    fontes: [
      { label: 'Tua Saúde: escleroterapia, indicações e cuidados', href: 'https://www.tuasaude.com/escleroterapia/' },
    ],
    seo: {
      title: 'Vasinhos nas pernas no verão: tratar ou esperar? | Guarujá',
      description:
        'Escleroterapia pede perna fora do sol e, muitas vezes, meia de compressão. Veja quando tratar vasinhos no Guarujá e o que adiantar durante o verão.',
    },
  },
  {
    slug: 'rinomodelacao-quem-pode-quem-nao-pode',
    titulo: 'Rinomodelação: quem pode, quem não pode e o que perguntar antes',
    categoria: 'Facial',
    resumo:
      'Sem corte e sem internação não quer dizer sem risco. O nariz é uma das regiões que mais exigem de quem aplica.',
    leitura: '5 min',
    data: '2026-12-23',
    imagem: '/images/triptico-3.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'A rinomodelação ajusta o perfil do nariz com ácido hialurônico. Ela disfarça a curva do dorso, apoia a ponta e corrige pequenas assimetrias. O que ela não faz é diminuir: preenchimento acrescenta, nunca retira.',
      },
      { tipo: 'h2', texto: 'Quem costuma ter boa indicação' },
      {
        tipo: 'lista',
        itens: [
          'Quem se incomoda com a curva do dorso vista de perfil',
          'Quem tem a ponta levemente caída, com pouca sustentação',
          'Quem tem uma assimetria pequena e quer testar uma mudança que não é definitiva',
        ],
      },
      { tipo: 'h2', texto: 'Quem deve repensar ou adiar' },
      {
        tipo: 'lista',
        itens: [
          'Quem quer um nariz menor ou mais estreito: a conversa é com cirurgião',
          'Quem respira mal pelo nariz: preenchimento não corrige função',
          'Quem está grávida ou amamentando, ou tem infecção ativa na pele da região',
          'Quem já fez rinoplastia: a circulação pode ter mudado de lugar, o risco é maior e o caso pede cautela extrema',
        ],
      },
      { tipo: 'h2', texto: 'O risco que precisa ser dito' },
      {
        tipo: 'p',
        texto:
          'O nariz tem vasos finos e pouca circulação de reserva. Se o produto entra em um vaso ou o comprime, a pele pode ficar sem sangue e sofrer necrose. Em casos raros descritos na literatura, houve perda de visão. É incomum, mas é grave, e é o motivo de este não ser um procedimento para escolher pelo preço.',
      },
      {
        tipo: 'destaque',
        texto: 'Dor forte, pele pálida ou arroxeada e qualquer alteração na visão são urgência. Não espere o dia seguinte.',
      },
      { tipo: 'h2', texto: 'O que perguntar na avaliação' },
      {
        tipo: 'lista',
        itens: [
          'Meu caso é de rinomodelação ou de cirurgia?',
          'Qual produto será usado, e ele pode ser dissolvido?',
          'Há hialuronidase disponível no local durante a aplicação?',
          'Quem eu procuro, e por qual telefone, se algo mudar à noite ou no fim de semana?',
        ],
      },
      { tipo: 'h2', texto: 'Óculos de sol e praia' },
      {
        tipo: 'p',
        texto:
          'Um detalhe que pega quem mora em cidade de sol: óculos apoiam bem em cima da área tratada, e a pressão nos primeiros dias pode marcar o produto. Pergunte por quanto tempo evitar e planeje a data pensando nisso, no calor e no mar.',
      },
    ],
    faq: [
      {
        p: 'Rinomodelação diminui o nariz?',
        r: 'Não. O preenchimento acrescenta volume em pontos específicos para melhorar o perfil. O nariz pode parecer mais harmônico, mas quem quer reduzir tamanho ou largura tem indicação de avaliação cirúrgica.',
      },
      {
        p: 'Quem já fez rinoplastia pode fazer rinomodelação?',
        r: 'É um caso de cautela extrema. A cirurgia pode ter alterado a posição dos vasos e reduzido a circulação, o que aumenta o risco de necrose. A decisão depende de avaliação individual, e muitas vezes a resposta é não.',
      },
      {
        p: 'Quais sinais de alerta depois da rinomodelação?',
        r: 'Dor intensa ou que aumenta, pele pálida, arroxeada ou com aspecto rendilhado, bolhas e qualquer alteração na visão. Nesses casos, fale imediatamente com quem aplicou e procure um serviço de urgência.',
      },
    ],
    veja: [
      { label: 'Rinomodelação no Guarujá', href: '/procedimentos/facial/rinomodelacao' },
      { label: 'As primeiras 48 horas depois do preenchimento', href: '/blog/primeiras-48-horas-depois-do-preenchimento' },
      { label: 'Casos de antes e depois', href: '/resultados' },
    ],
    fontes: [
      { label: 'Revista Brasileira de Cirurgia Plástica: preenchimento nasal e complicações', href: 'https://scielo.br/j/rbcp/a/3czGvNdnnXHYLy9L6SnFBcx/?lang=en' },
    ],
    seo: {
      title: 'Rinomodelação: quem pode fazer, riscos e cuidados | Guarujá',
      description:
        'Quem tem indicação para rinomodelação, quem deve evitar, quais são os riscos reais e o que perguntar antes. Por Dra. Fernanda Paz, biomédica no Guarujá.',
    },
  },
  {
    slug: 'celulite-emagrecer-resolve',
    titulo: 'Celulite: por que emagrecer nem sempre resolve',
    categoria: 'Corporal',
    resumo:
      'Ela aparece em gente magra, em quem treina e em quem se cuida. O motivo está embaixo da pele, não na balança.',
    leitura: '5 min',
    data: '2026-12-23',
    imagem: '/images/blog-content/celulite-media.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Entre 80% e 90% das mulheres adultas têm algum grau de celulite. É mais fácil encontrar quem tem do que quem não tem, e isso já diz bastante: ela é uma característica do tecido, não um sinal de descuido.',
      },
      { tipo: 'h2', texto: 'O que puxa a pele para baixo' },
      {
        tipo: 'p',
        texto:
          'Sob a pele existem traves de tecido fibroso. Elas puxam para baixo enquanto a gordura entre elas empurra para cima, e o relevo aparece. Hormônios, genética, espessura da pele e idade influenciam o quanto isso fica visível.',
      },
      { tipo: 'h2', texto: 'Onde entra o peso' },
      {
        tipo: 'p',
        texto:
          'Para quem está acima do peso, emagrecer pode suavizar. Mas a trave continua lá. E quando a perda é grande ou rápida, a pele pode ficar mais solta e alguns furinhos aparecem mais do que antes.',
      },
      {
        tipo: 'destaque',
        texto: 'Nenhum tratamento elimina a celulite para sempre. O objetivo honesto é reduzir o relevo.',
      },
      { tipo: 'h2', texto: 'O que ajuda, e quanto' },
      {
        tipo: 'lista',
        itens: [
          'Treino de força: firma a região e melhora a aparência, embora não rompa as traves',
          'Subcisão: libera a trave e é a opção com melhor evidência para furinhos bem definidos',
          'Estímulo de colágeno: entra quando há flacidez junto, para dar mais sustentação à pele',
          'Creme com cafeína ou retinol: efeito pequeno e passageiro',
          'Chá e dieta detox: sem boa evidência de que funcionem',
        ],
      },
      { tipo: 'h2', texto: 'Faça este teste antes da consulta' },
      {
        tipo: 'p',
        texto:
          'Olhe a região em pé, com luz vindo de cima, e depois deitada. Se os furinhos só aparecem quando você aperta, é um estágio. Se aparecem em pé, é outro. Se continuam ali mesmo deitada, é o mais marcado. Essa diferença muda o tratamento e a expectativa.',
      },
      { tipo: 'h2', texto: 'E o verão que já começou?' },
      {
        tipo: 'p',
        texto:
          'Não existe protocolo sério que resolva em duas semanas. Subcisão deixa roxo, e roxo não combina com sol. Para quem mora ou passa a temporada no Guarujá, o melhor uso do verão é avaliar o grau e começar no outono, com tempo para o corpo responder. Até lá, vá à praia. Celulite nunca foi motivo para perder o mar.',
      },
    ],
    faq: [
      {
        p: 'Emagrecer acaba com a celulite?',
        r: 'Pode suavizar em quem está acima do peso, mas não elimina, porque as traves que puxam a pele continuam. Perda de peso grande ou rápida pode até deixar alguns furinhos mais visíveis, por causa da flacidez.',
      },
      {
        p: 'Celulite tem cura?',
        r: 'Não há tratamento que elimine a celulite de forma permanente. O que se consegue é reduzir o relevo e melhorar a qualidade da pele, com protocolo definido pelo grau e manutenção ao longo do tempo.',
      },
      {
        p: 'Qual tratamento funciona melhor para furinhos fundos?',
        r: 'Para depressões bem definidas, a subcisão é a opção com melhor evidência, porque libera a trave que puxa a pele. A indicação depende do exame da região, feito na avaliação.',
      },
    ],
    veja: [
      { label: 'Tratamento de celulite no Guarujá', href: '/procedimentos/corporal/celulite' },
      { label: 'Subcisão', href: '/procedimentos/corporal/subcisao' },
      { label: 'Quiz: gordura, flacidez ou textura?', href: '/quizzes' },
    ],
    fontes: [
      { label: 'MD.Saúde: celulite, causas, graus e tratamentos', href: 'https://www.mdsaude.com/dermatologia/celulite-hidrolipodistrofia-ginoide/' },
    ],
    seo: {
      title: 'Celulite: emagrecer resolve? O que funciona de verdade | Guarujá',
      description:
        'Celulite aparece até em pessoas magras. Entenda a causa, os graus, o que tem evidência e quando começar o tratamento de celulite no Guarujá.',
    },
  },
  {
    slug: 'pele-ressecada-depois-da-praia-creme-ou-skinbooster',
    titulo: 'Pele ressecada depois da praia: creme, hidratação ou skinbooster?',
    categoria: 'Pele',
    resumo:
      'Cada um age em uma profundidade diferente. Às vezes o que falta é só tirar o sal, e isso não custa nada.',
    leitura: '4 min',
    data: '2026-12-23',
    imagem: '/images/blog-content/pele-seca.jpg',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Depois de um dia de praia a pele repuxa, descama e perde o brilho. O sal fica na superfície, o vento leva a água embora e o sol irrita a barreira que deveria segurar tudo no lugar. Para quem vive no Guarujá, isso se repete toda semana, e a pele vai ficando para trás.',
      },
      { tipo: 'h2', texto: 'Comece pelo que é simples' },
      {
        tipo: 'lista',
        itens: [
          'Tire o sal com água doce assim que sair do mar, sem esperar chegar em casa',
          'Banho morno e rápido, com sabonete suave',
          'Hidratante com a pele ainda úmida, no rosto e no corpo',
          'Pausa nos ácidos e esfoliantes enquanto a pele estiver ardendo ou vermelha',
        ],
      },
      {
        tipo: 'p',
        texto:
          'Se em uma ou duas semanas de rotina bem feita a pele voltou ao normal, era ressecamento de superfície. Você não precisa de procedimento nenhum.',
      },
      { tipo: 'h2', texto: 'O que cada opção alcança' },
      {
        tipo: 'lista',
        itens: [
          'Creme: age na camada mais externa, reduz a perda de água e melhora o conforto. É a base de tudo',
          'Hidratação profunda em consultório: leva ativos além do que o creme alcança, com protocolo escolhido para a sua pele',
          'Skinbooster: ácido hialurônico aplicado dentro da pele, para quem perdeu viço e elasticidade mesmo com boa rotina. Não dá volume',
        ],
      },
      {
        tipo: 'destaque',
        texto: 'Skinbooster não conserta rotina ruim. Ele rende mais em quem já faz o básico bem feito.',
      },
      { tipo: 'h2', texto: 'Quando pensar em skinbooster' },
      {
        tipo: 'p',
        texto:
          'Quando a pele continua opaca com hidratante e protetor em dia, quando aparecem linhas finas que somem logo depois do creme e voltam à tarde, ou quando pescoço, colo e mãos envelheceram antes do rosto. São sinais de que a perda está em uma camada mais funda.',
      },
      { tipo: 'h2', texto: 'Não faça com a pele queimada' },
      {
        tipo: 'p',
        texto:
          'Pele ardendo, vermelha ou descamando precisa se recuperar antes de qualquer agulha. Depois da aplicação podem ficar pequenas elevações e um ou outro roxo por alguns dias, e nesse período o sol direto também fica de fora. Escolha uma semana sem praia.',
      },
      {
        tipo: 'p',
        texto:
          'Queimadura com bolhas, febre, tontura ou mal-estar não é caso de estética. É caso de atendimento médico no mesmo dia.',
      },
    ],
    faq: [
      {
        p: 'O que passar na pele depois da praia?',
        r: 'Primeiro, água doce para tirar o sal. Depois, banho morno com sabonete suave e hidratante com a pele ainda úmida. Deixe ácidos e esfoliantes de lado enquanto houver ardência ou vermelhidão.',
      },
      {
        p: 'Skinbooster substitui o hidratante?',
        r: 'Não. O hidratante protege a superfície e reduz a perda de água todos os dias. O skinbooster trabalha dentro da pele. Quem suspende a rotina aproveita menos o resultado.',
      },
      {
        p: 'Posso fazer skinbooster com a pele bronzeada ou queimada de sol?',
        r: 'Queimada, não: é preciso esperar a pele se recuperar. Bronzeada, depende da avaliação e de você conseguir ficar longe do sol direto nos primeiros dias depois da aplicação.',
      },
    ],
    veja: [
      { label: 'Skinbooster no Guarujá', href: '/procedimentos/facial/skinbooster' },
      { label: 'Hidratação profunda', href: '/procedimentos/pele/hidratacao-profunda' },
      { label: 'Cuidados essenciais para pele seca', href: '/blog/pele-seca' },
    ],
    seo: {
      title: 'Pele ressecada depois da praia: o que fazer | Guarujá',
      description:
        'Sal, vento e sol ressecam a pele. Veja o que fazer depois da praia, o que o creme resolve e quando hidratação profunda ou skinbooster faz sentido.',
    },
  },
];
