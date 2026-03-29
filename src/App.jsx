import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const tracks = [
  {
    id: "benefits",
    label: "Beneficios",
    badgeLabel: "Cidadania Digital",
    journeyTitle: "Trilha: Gov.br do zero",
    journeySubtitle: "Sua jornada para a cidadania digital",
    moduleLabel: "Modulo 1",
    progressReward: 120,
    accent: "navy",
    tipTitle: "Melhore seu nivel de seguranca",
    tipText: "Aprenda a criar senha forte e reconhecer paginas oficiais.",
    tipButton: "Saiba como",
    rights: [
      {
        title: "Absorventes gratuitos",
        simple: "Se a usuaria se encaixa nos criterios, o programa de dignidade menstrual ajuda no acesso.",
        where: "Meu SUS Digital + Programa Dignidade Menstrual",
      },
      {
        title: "Beneficios e previdencia",
        simple: "Para aposentadoria, extrato e pedidos, a plataforma mais direta e o Meu INSS.",
        where: "Meu INSS",
      },
      {
        title: "Programas sociais",
        simple: "CadUnico e uma porta importante para varios beneficios sociais.",
        where: "CadUnico + Gov.br",
      },
      {
        title: "Salario-maternidade",
        simple: "Gravidez, parto, adocao e guarda para adocao podem gerar direito ao salario-maternidade, conforme a regra previdenciaria.",
        where: "Meu INSS + empresa quando aplicavel",
      },
    ],
    suggestions: [
      "Quero ver aposentadoria",
      "Como criar conta Gov.br?",
      "Onde vejo absorventes gratuitos?",
    ],
    steps: [
      {
        id: 1,
        title: "Conta Gov.br",
        icon: "check",
        lessonTitle: "Criando sua conta Gov.br",
        lessonSubtitle: "A chave de entrada para beneficios e servicos oficiais",
        lessonPrompt: "A conta Gov.br abre a porta para Meu INSS, beneficios e outros servicos sem depender de links estranhos.",
        mockTitle: "Acesso Oficial",
        mockHeading: "Qual e a porta mais segura para comecar a usar servicos do governo?",
        options: [
          { label: "Gov.br", description: "Conta oficial para entrar em servicos publicos", correct: true },
          { label: "Link em anuncio", description: "Pode levar para pagina errada", correct: false },
          { label: "Site facilitador", description: "Nao e a porta oficial", correct: false },
        ],
        tutorText: "Comece pela porta oficial. Isso evita golpe e prepara o caminho para os outros aplicativos do governo.",
        helpPlatform: "Gov.br",
        helpWhere: "Gov.br",
        helpTerritory: "Federal",
        helpSteps: [
          "Abra a pagina ou o aplicativo oficial do Gov.br.",
          "Crie ou recupere o acesso usando o CPF e os dados pedidos pelo sistema.",
          "Guarde a senha com seguranca, porque a mesma conta entra em Meu INSS, Meu SUS Digital e Carteira de Trabalho Digital.",
        ],
        helpDocuments: ["CPF", "Celular com internet", "Dados pessoais basicos"],
        helpSources: [{ label: "Criar conta Gov.br", url: "https://www.gov.br/pt-br/servicos/criar-sua-conta-gov.br" }],
        helpWarning: "Nao use anuncio, pagina estranha ou mensagem de terceiros para criar sua conta.",
        helpNote: "A conta Gov.br nao e um beneficio. Ela e a chave para chegar aos beneficios certos.",
        rewardTitle: "Porta aberta",
        rewardText: "Voce aprendeu por onde comecar.",
      },
      {
        id: 2,
        title: "CadUnico",
        icon: "user-plus",
        lessonTitle: "Organizando o Cadastro Unico",
        lessonSubtitle: "A base de muitos programas sociais",
        lessonPrompt: "Muitos beneficios sociais comecam com o CadUnico atualizado e com os dados da familia em ordem.",
        mockTitle: "Programas Sociais",
        mockHeading: "Se a pessoa quer entrar ou manter programas sociais, o que deve olhar primeiro?",
        options: [
          { label: "Cadastro Unico", description: "Base para varios programas sociais", correct: true },
          { label: "App de banco", description: "Nao organiza beneficios sociais", correct: false },
          { label: "Loja de aplicativos", description: "Nao resolve o cadastro da familia", correct: false },
        ],
        tutorText: "Antes de correr para varios beneficios, vale ver se o Cadastro Unico esta certo e atualizado.",
        helpPlatform: "Cadastro Unico",
        helpWhere: "CRAS + canais oficiais do MDS",
        helpTerritory: "Federal e municipal",
        helpSteps: [
          "Veja se o caso e de nova inscricao ou de atualizacao cadastral.",
          "Confirme CPF, endereco e dados da familia.",
          "Se o cadastro estiver desatualizado, procure o atendimento municipal do Cadastro Unico ou o CRAS.",
        ],
        helpDocuments: ["CPF do responsavel familiar", "Documento com foto", "Dados da familia quando houver atendimento"],
        helpSources: [
          { label: "Cadastro Unico", url: "https://www.gov.br/mds/pt-br/acesso-a-informacao/carta-de-servicos/avaliacao-e-gestao-da-informacao-e-cadastro-unico/cadastro-unico" },
          { label: "App Cadastro Unico", url: "https://www.gov.br/pt-br/apps/cad" },
        ],
        helpNote: "CadUnico atualizado costuma evitar idas e vindas em varios programas.",
        rewardTitle: "Base organizada",
        rewardText: "Voce aprendeu a olhar o cadastro antes do beneficio.",
      },
    ],
    branches: [
      {
        id: "benefits-cadunico-update",
        tree: "Arvore: Programas sociais",
        title: "Atualizar CadUnico",
        description: "Aprender quando e atualizacao, como conferir dados da familia e por onde continuar no municipio.",
        icon: "user-plus",
        milestones: ["Conferir CPF e endereco", "Entender se e inscricao ou atualizacao", "Procurar o atendimento municipal"],
      },
      {
        id: "benefits-bolsa-familia",
        tree: "Arvore: Programas sociais",
        title: "Bolsa Familia",
        description: "Entender regras basicas, como o CadUnico entra no caminho e onde acompanhar informacoes oficiais.",
        icon: "star",
        milestones: ["Ligar o beneficio ao CadUnico", "Ver regras e calendario", "Entender a porta oficial do acompanhamento"],
      },
      {
        id: "benefits-tarifa-social",
        tree: "Arvore: Programas sociais",
        title: "Tarifa Social de Energia",
        description: "Aprender quem pode ter desconto na conta de luz e como esse caminho conversa com o cadastro social.",
        icon: "coin",
        milestones: ["Entender quem pode entrar", "Ver ligacao com o CadUnico", "Acompanhar o desconto na energia"],
      },
      {
        id: "benefits-meu-inss",
        tree: "Arvore: Previdencia e assistencia",
        title: "Meu INSS",
        description: "Aprender a entrar, consultar extratos e acompanhar pedidos sem rodar por varios canais.",
        icon: "bank",
        milestones: ["Entrar com Gov.br", "Consultar extratos e pedidos", "Entender os proximos passos do atendimento"],
      },
      {
        id: "benefits-bpc",
        tree: "Arvore: Previdencia e assistencia",
        title: "BPC",
        description: "Entender quando o Beneficio de Prestacao Continuada pode fazer sentido e como comecar esse caminho.",
        icon: "shield",
        milestones: ["Descobrir se o caso pode entrar", "Separar a rota entre cadastro e pedido", "Abrir a porta oficial do beneficio"],
      },
      {
        id: "benefits-maternity",
        tree: "Arvore: Previdencia e assistencia",
        title: "Salario-maternidade",
        description: "Ramo para gravidez, parto, adocao e guarda quando houver direito previdenciario.",
        icon: "heart",
        milestones: ["Entender quando existe direito", "Separar documentos basicos", "Abrir a porta oficial do pedido"],
      },
      {
        id: "benefits-goias-por-elas",
        tree: "Arvore: Apoios locais",
        title: "Goias por Elas",
        description: "Aprender quando o apoio financeiro estadual para mulheres em violencia pode entrar na jornada.",
        icon: "alert",
        milestones: ["Entender o perfil atendido", "Conferir medida protetiva e CadUnico", "Ver a entrada pela rede oficial"],
      },
    ],
  },
  {
    id: "work",
    label: "Trabalho",
    badgeLabel: "Trabalho e Renda",
    journeyTitle: "Trilha: Trabalho e renda",
    journeySubtitle: "Caminho para emprego, cursos e autonomia economica",
    moduleLabel: "Modulo 2",
    progressReward: 120,
    accent: "green",
    tipTitle: "Aproxime curso e renda",
    tipText: "Descubra a plataforma certa para trabalho e qualificacao.",
    tipButton: "Ver atalhos",
    rights: [
      {
        title: "Igualdade salarial",
        simple: "Mulheres tem direito a igualdade salarial e criterios remuneratorios justos.",
        where: "Carteira de Trabalho Digital + orientacao trabalhista",
      },
      {
        title: "Cursos gratuitos",
        simple: "Ha politicas para qualificar mulheres e apoiar insercao produtiva.",
        where: "Qualifica Goias + Mulheres Mil",
      },
      {
        title: "Empreendedorismo e credito",
        simple: "Formacao, credito e apoio podem caminhar juntos para autonomia economica.",
        where: "Credito Social + GoiasFomento + Sebrae Delas",
      },
    ],
    suggestions: [
      "Quero curso gratuito",
      "Quero empreender",
      "Como achar trabalho digital?",
    ],
    steps: [
      {
        id: 1,
        title: "Conta Gov.br",
        icon: "brief",
        lessonTitle: "Comecando pelo Gov.br",
        lessonSubtitle: "A chave de entrada para trabalho digital",
        lessonPrompt: "No trabalho digital, a conta Gov.br e a base para abrir a Carteira de Trabalho Digital e outros servicos oficiais.",
        mockTitle: "Acesso ao Trabalho",
        mockHeading: "Qual porta oficial ajuda a destravar os servicos de trabalho no celular?",
        options: [
          { label: "Gov.br", description: "Conta oficial para entrar em servicos de trabalho", correct: true },
          { label: "Grupo de vagas", description: "Nao substitui o acesso oficial", correct: false },
          { label: "Link enviado por terceiro", description: "Pode confundir ou expor dados", correct: false },
        ],
        tutorText: "Antes da Carteira Digital, vale garantir a chave de entrada oficial. Isso deixa a jornada mais segura e mais simples.",
        helpPlatform: "Gov.br",
        helpWhere: "Gov.br",
        helpTerritory: "Federal",
        helpSteps: [
          "Abra a pagina ou o aplicativo oficial do Gov.br.",
          "Crie ou recupere o acesso usando o CPF.",
          "Use a mesma conta para entrar na Carteira de Trabalho Digital e em outros servicos do trabalho.",
        ],
        helpDocuments: ["CPF", "Celular com internet", "Dados pessoais basicos"],
        helpSources: [{ label: "Criar conta Gov.br", url: "https://www.gov.br/pt-br/servicos/criar-sua-conta-gov.br" }],
        helpWarning: "Nao entregue codigo ou senha para terceiros que prometem acelerar vaga ou beneficio.",
        helpNote: "No começo, a melhor ajuda e acertar a porta de entrada.",
        rewardTitle: "Entrada liberada",
        rewardText: "Voce preparou o caminho para a vida profissional digital.",
      },
      {
        id: 2,
        title: "Carteira Digital",
        icon: "cap",
        lessonTitle: "Carteira de Trabalho Digital",
        lessonSubtitle: "A porta mais direta para a vida profissional",
        lessonPrompt: "A Carteira de Trabalho Digital ajuda a ver contratos, dados do trabalho formal e servicos ligados ao emprego.",
        mockTitle: "Vida Profissional",
        mockHeading: "Qual aplicativo combina mais com trabalho formal e historico profissional?",
        options: [
          { label: "Carteira de Trabalho Digital", description: "Porta oficial do trabalho formal", correct: true },
          { label: "Meu SUS Digital", description: "E ligado a saude", correct: false },
          { label: "Ligue 180", description: "E ligado a protecao", correct: false },
        ],
        tutorText: "Quando o tema e emprego, a Carteira Digital costuma ser a primeira tela que faz sentido abrir.",
        helpPlatform: "Carteira de Trabalho Digital",
        helpWhere: "App oficial CTPS Digital + Gov.br",
        helpTerritory: "Federal",
        helpSteps: [
          "Baixe a Carteira de Trabalho Digital ou use a versao web oficial.",
          "Entre com CPF e conta Gov.br.",
          "Consulte contratos, dados da vida laboral e servicos relacionados ao trabalho.",
        ],
        helpDocuments: ["CPF", "Conta Gov.br"],
        helpSources: [
          { label: "Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/temas/carteira-de-trabalho-digital" },
          { label: "App CTPS Digital", url: "https://www.gov.br/pt-br/apps/ctps-digital" },
        ],
        helpNote: "A Carteira Digital ajuda a organizar a vida profissional sem depender de papel.",
        rewardTitle: "Vida laboral organizada",
        rewardText: "Voce encontrou a porta principal do trabalho digital.",
      },
    ],
    branches: [
      {
        id: "work-insurance",
        tree: "Arvore: Protecao da renda",
        title: "Seguro-desemprego",
        description: "Ramo para entender pedido, acompanhamento e documentos basicos quando o emprego formal acaba.",
        icon: "star",
        milestones: ["Entender se o caso entra na regra", "Pedir no canal oficial", "Acompanhar o beneficio"],
      },
      {
        id: "work-qualifica-goias",
        tree: "Arvore: Qualificacao",
        title: "Qualifica Goias",
        description: "Aprender como escolher curso estadual, ver criterios e acompanhar turmas abertas.",
        icon: "cap",
        milestones: ["Escolher curso ou formacao", "Ver criterios e turmas", "Separar documentos para inscricao"],
      },
      {
        id: "work-mulheres-mil",
        tree: "Arvore: Qualificacao",
        title: "Mulheres Mil",
        description: "Aprender quando um programa pensado para mulheres pode ser a melhor porta de qualificacao.",
        icon: "heart",
        milestones: ["Entender para quem o programa serve", "Ver oferta e criterios", "Entrar no caminho certo da inscricao"],
      },
      {
        id: "work-goiania-courses",
        tree: "Arvore: Qualificacao",
        title: "Centro de Formacao da Mulher",
        description: "Aprender a usar a porta municipal de cursos para mulheres em Goiania.",
        icon: "home",
        milestones: ["Descobrir as turmas abertas", "Separar documentos da inscricao", "Acompanhar a oferta municipal"],
      },
      {
        id: "work-credito-social",
        tree: "Arvore: Renda e autonomia",
        title: "Credito Social",
        description: "Entender quando o apoio para renda entra depois da qualificacao e como esse caminho comeca.",
        icon: "coin",
        milestones: ["Entender a ligacao com profissionalizacao", "Ver se o programa combina com a necessidade", "Organizar o proximo passo oficial"],
      },
      {
        id: "work-goiasfomento",
        tree: "Arvore: Renda e autonomia",
        title: "GoiasFomento para mulheres",
        description: "Aprender quando o caminho deixa de ser curso e passa a ser credito produtivo para empreender.",
        icon: "brief",
        milestones: ["Entender a diferenca entre apoio e credito", "Ver quando a linha faz sentido", "Seguir para a porta oficial do financiamento"],
      },
    ],
  },
  {
    id: "health",
    label: "Saude",
    badgeLabel: "Saude da Mulher",
    journeyTitle: "Trilha: Saude e cuidado",
    journeySubtitle: "Acesso digital ao cuidado, ao territorio e a referencia",
    moduleLabel: "Modulo 3",
    progressReward: 120,
    accent: "teal",
    tipTitle: "Saude com menos atrito",
    tipText: "Leve a usuaria da duvida para a plataforma certa.",
    tipButton: "Explorar",
    rights: [
      {
        title: "Saude integral da mulher",
        simple: "A mulher pode precisar de cuidado em varias fases da vida e o app ajuda a achar a porta certa.",
        where: "Meu SUS Digital + HEMU",
      },
      {
        title: "Teleconsulta local",
        simple: "Em Goiania, o acesso digital pode passar por teleconsulta e servicos locais de saude.",
        where: "Teleconsulta Goiania + Saude Facil",
      },
      {
        title: "Atendimento sem BO em violencia sexual",
        simple: "No atendimento de saude por violencia sexual, a mulher nao precisa de boletim de ocorrencia para ser atendida no SUS.",
        where: "SUS + HEMU + rede de urgencia",
      },
      {
        title: "Acompanhante em atendimentos de saude",
        simple: "A mulher tem direito a acompanhante em consultas, exames e procedimentos, conforme a lei e as regras do servico.",
        where: "Unidade de saude + lei federal",
      },
      {
        title: "Atendimento humanizado",
        simple: "Em situacoes sensiveis, a mulher deve encontrar cuidado e fluxo acolhedor.",
        where: "Sala Lilas + HEMU",
      },
    ],
    suggestions: [
      "Como abrir Meu SUS Digital?",
      "Onde tem teleconsulta em Goiania?",
      "Onde buscar saude da mulher?",
    ],
    steps: [
      {
        id: 1,
        title: "Conta Gov.br",
        icon: "heart",
        lessonTitle: "Comecando pelo Gov.br",
        lessonSubtitle: "A chave para entrar nos servicos digitais de saude",
        lessonPrompt: "Antes de usar o Meu SUS Digital, a pessoa precisa reconhecer a conta Gov.br como porta oficial de entrada.",
        mockTitle: "Acesso em Saude",
        mockHeading: "Qual porta oficial ajuda a entrar nos servicos digitais de saude?",
        options: [
          { label: "Gov.br", description: "Conta oficial para acesso aos servicos", correct: true },
          { label: "Link em anuncio", description: "Pode levar para pagina errada", correct: false },
          { label: "App de mensagens", description: "Nao e a porta oficial", correct: false },
        ],
        tutorText: "Acertar a porta de entrada deixa a jornada de saude mais leve e evita confusao com links nao oficiais.",
        helpPlatform: "Gov.br",
        helpWhere: "Gov.br",
        helpTerritory: "Federal",
        helpSteps: [
          "Abra a pagina ou o aplicativo oficial do Gov.br.",
          "Crie ou recupere o acesso com CPF e dados pessoais.",
          "Use essa mesma conta para entrar no Meu SUS Digital e em outros servicos oficiais de saude.",
        ],
        helpDocuments: ["CPF", "Celular com internet", "Dados pessoais basicos"],
        helpSources: [{ label: "Criar conta Gov.br", url: "https://www.gov.br/pt-br/servicos/criar-sua-conta-gov.br" }],
        helpWarning: "Nao use anuncio ou pagina estranha para entrar em servicos de saude.",
        helpNote: "Primeiro a pessoa acerta o acesso. Depois fica mais facil usar o restante da trilha.",
        rewardTitle: "Acesso preparado",
        rewardText: "Voce abriu a rota digital da saude.",
      },
      {
        id: 2,
        title: "Meu SUS Digital",
        icon: "phone",
        lessonTitle: "Vendo sua saude no celular",
        lessonSubtitle: "Consultas, vacinas e informacoes basicas em um so lugar",
        lessonPrompt: "O Meu SUS Digital ajuda a olhar informacoes de saude sem depender de varios sites e papeis.",
        mockTitle: "Saude no Celular",
        mockHeading: "Qual aplicativo ajuda a ver vacinas, atendimentos e parte do historico de saude?",
        options: [
          { label: "Meu SUS Digital", description: "Plataforma oficial de saude", correct: true },
          { label: "Meu INSS", description: "E ligado a previdencia", correct: false },
          { label: "Carteira de Trabalho Digital", description: "E ligada a trabalho", correct: false },
        ],
        tutorText: "Aqui a pessoa aprende a olhar a propria informacao de saude sem medo de apertar no lugar errado.",
        helpPlatform: "Meu SUS Digital",
        helpWhere: "Meu SUS Digital + Gov.br",
        helpTerritory: "Federal",
        helpSteps: [
          "Entre no Meu SUS Digital com a conta Gov.br.",
          "Veja vacinas, atendimentos e outras informacoes que o aplicativo mostrar para o seu perfil.",
          "Use esse acesso como base antes de procurar outros canais de saude.",
        ],
        helpDocuments: ["CPF", "Conta Gov.br", "Celular com internet"],
        helpSources: [{ label: "Meu SUS Digital", url: "https://www.gov.br/pt-br/apps/conecte-sus" }],
        helpNote: "Essa etapa ensina a consultar informacoes basicas de saude de forma simples.",
        rewardTitle: "Saude na mao",
        rewardText: "Voce encontrou a plataforma principal da saude digital.",
      },
    ],
    branches: [
      {
        id: "health-teleconsulta",
        tree: "Arvore: Atendimento local",
        title: "Teleconsulta Goiânia",
        description: "Ramo para aprender quando o atendimento local resolve e como reduzir idas e vindas para consulta.",
        icon: "cross",
        milestones: ["Abrir o canal oficial", "Entender se serve para o caso", "Acompanhar o atendimento local"],
      },
      {
        id: "health-saude-facil",
        tree: "Arvore: Atendimento local",
        title: "Saude Facil",
        description: "Aprender o caminho municipal para agilizar agendamento e consulta em Goiania.",
        icon: "phone",
        milestones: ["Entender quando usar", "Acompanhar agendamento", "Separar o atendimento local do estadual"],
      },
      {
        id: "health-hemu",
        tree: "Arvore: Saude da mulher",
        title: "HEMU",
        description: "Aprender quando a referencia estadual em saude da mulher e a porta mais adequada.",
        icon: "flower",
        milestones: ["Entender quando o HEMU faz sentido", "Separar a rota entre cidade e estado", "Buscar atendimento na referencia certa"],
      },
      {
        id: "health-violencia-sexual",
        tree: "Arvore: Saude da mulher",
        title: "Atendimento apos violencia sexual",
        description: "Aprender a rota de cuidado urgente e humanizado quando ha violencia sexual.",
        icon: "alert",
        milestones: ["Buscar atendimento rapido", "Entender o cuidado especializado", "Conectar saude e rede de protecao"],
      },
      {
        id: "health-menstrual",
        tree: "Arvore: Saude da mulher",
        title: "Dignidade Menstrual",
        description: "Ramo para absorventes gratuitos, orientacao e apoio pratico na saude menstrual.",
        icon: "heart",
        milestones: ["Ver criterios do programa", "Entender a retirada", "Usar a orientacao oficial"],
      },
      {
        id: "health-companion-right",
        tree: "Arvore: Direitos no cuidado",
        title: "Acompanhante na saude",
        description: "Aprender quando a mulher pode pedir acompanhante em consulta, exame e procedimento.",
        icon: "clock",
        milestones: ["Conhecer a regra", "Entender como pedir", "Levar esse direito para a unidade de saude"],
      },
    ],
  },
  {
    id: "protection",
    label: "Protecao",
    badgeLabel: "Protecao e Rede",
    journeyTitle: "Trilha: Protecao e acolhimento",
    journeySubtitle: "Canais rapidos, rede local e orientacao simples",
    moduleLabel: "Modulo 4",
    progressReward: 120,
    accent: "orange",
    tipTitle: "Protecao sem dar voltas",
    tipText: "Mostre a porta certa para a mulher no menor numero de passos.",
    tipButton: "Ver ajuda",
    rights: [
      {
        title: "Maria da Penha",
        simple: "Violencia domestica e familiar gera direito a protecao, acolhimento e medidas urgentes.",
        where: "Ligue 180 + Delegacia Especializada + Rede de Protecao",
      },
      {
        title: "Violencia psicologica",
        simple: "Nao e preciso haver agressao fisica para haver violencia contra a mulher.",
        where: "Ligue 180 + Defensoria + Centro Cora Coralina",
      },
      {
        title: "Abrigo e acolhimento",
        simple: "Quando ha risco grave, a mulher precisa de rota objetiva para abrigo e protecao.",
        where: "Casa Abrigo Sempre Viva + Mulher Mais Segura",
      },
    ],
    suggestions: [
      "Quero denunciar violencia",
      "Preciso de abrigo urgente",
      "Quero ajuda juridica",
    ],
    steps: [
      {
        id: 1,
        title: "Ligue 180",
        icon: "shield",
        lessonTitle: "Pedindo ajuda pelo canal certo",
        lessonSubtitle: "Quando precisa de orientacao, denuncia e encaminhamento",
        lessonPrompt: "O Ligue 180 e a porta mais clara para comecar quando a mulher precisa de orientacao ou quer denunciar violencia.",
        mockTitle: "Ajuda Imediata",
        mockHeading: "Qual canal orienta, acolhe e encaminha mulheres em situacao de violencia?",
        options: [
          { label: "Ligue 180", description: "Canal nacional de orientacao e encaminhamento", correct: true },
          { label: "Meu INSS", description: "Nao e protecao", correct: false },
          { label: "Qualifica Goias", description: "Nao e protecao", correct: false },
        ],
        tutorText: "Se a mulher precisa de orientacao agora, o nome do canal precisa aparecer com muita clareza e sem complicacao.",
        helpPlatform: "Ligue 180",
        helpWhere: "Canal nacional de ajuda",
        helpTerritory: "Federal",
        helpSteps: [
          "Use o Ligue 180 para orientacao, acolhimento e encaminhamento.",
          "Se houver risco imediato, a prioridade continua sendo a emergencia policial.",
          "Depois do primeiro contato, siga a rede indicada para o caso.",
        ],
        helpDocuments: ["Nenhum documento e necessario para pedir orientacao inicial", "Informacoes basicas do caso se a mulher quiser relatar"],
        helpSources: [
          { label: "Ligue 180", url: "https://www.gov.br/pt-br/servicos/denunciar-e-buscar-ajuda-a-vitimas-de-violencia-contra-mulheres" },
        ],
        helpChannels: [
          { label: "Ligue 180", url: "https://www.gov.br/pt-br/servicos/denunciar-e-buscar-ajuda-a-vitimas-de-violencia-contra-mulheres" },
          { label: "Emergencia 190", url: "tel:190" },
        ],
        helpWarning: "Se houver risco atual, nao espere outras etapas do app para pedir ajuda.",
        helpNote: "A primeira licao ensina onde ligar quando a mulher nao sabe por onde comecar.",
        rewardTitle: "Primeira protecao",
        rewardText: "Voce encontrou a porta inicial da ajuda.",
      },
      {
        id: 2,
        title: "Mulher Segura",
        icon: "alert",
        lessonTitle: "Usando o celular em emergencia",
        lessonSubtitle: "Atalho estadual para pedir ajuda rapida",
        lessonPrompt: "Depois do canal nacional, a mulher pode usar o App Mulher Segura em Goias para comunicar violencia e localizar apoio.",
        mockTitle: "Ajuda pelo Celular",
        mockHeading: "Qual aplicativo estadual ajuda a pedir ajuda rapida em Goias?",
        options: [
          { label: "Mulher Segura", description: "App estadual para ajuda e localizacao de apoio", correct: true },
          { label: "Banco do Povo", description: "Nao e protecao", correct: false },
          { label: "Teleconsulta", description: "Nao e a porta principal aqui", correct: false },
        ],
        tutorText: "A mulher nao deveria adivinhar o nome do orgao. O app precisa mostrar esse atalho de forma direta.",
        helpPlatform: "App Mulher Segura",
        helpWhere: "Seguranca Publica de Goias",
        helpTerritory: "Goias",
        helpSteps: [
          "Abra a pagina oficial do App Mulher Segura.",
          "Use o aplicativo para comunicar violencia, acionar emergencia e localizar delegacias e batalhoes proximos.",
          "Se o uso do celular aumentar o risco, priorize ligacao ou atendimento presencial seguro.",
        ],
        helpDocuments: ["Celular com internet", "Dados solicitados pelo aplicativo quando houver cadastro"],
        helpSources: [{ label: "App Mulher Segura", url: "https://goias.gov.br/seguranca/app-mulher-segura/" }],
        helpChannels: [{ label: "Emergencia 190", url: "tel:190" }],
        helpWarning: "Se o agressor monitora o celular, use esse recurso apenas se for seguro.",
        helpNote: "A licao ensina uma saida rapida pelo celular, sem obrigar a mulher a decorar orgaos.",
        rewardTitle: "Atalho salvo",
        rewardText: "Voce conectou a protecao ao uso real do celular.",
      },
    ],
    branches: [
      {
        id: "protection-cora-coralina",
        tree: "Arvore: Acolhimento",
        title: "Centro Cora Coralina",
        description: "Aprender a usar a porta municipal de acolhimento psicologico, social e juridico em Goiania.",
        icon: "home",
        milestones: ["Entender para que o centro serve", "Usar acolhimento sem juridiques", "Ligar a rede de apoio ao caso"],
      },
      {
        id: "protection-crei",
        tree: "Arvore: Acolhimento",
        title: "CREI",
        description: "Aprender a diferenciar a referencia estadual de acolhimento e igualdade da porta municipal.",
        icon: "heart",
        milestones: ["Descobrir quando o CREI ajuda", "Entender a referencia estadual", "Conectar com a rede local quando preciso"],
      },
      {
        id: "protection-deam",
        tree: "Arvore: Protecao formal",
        title: "Delegacia Especializada",
        description: "Aprender o caminho policial especializado quando a situacao pede registro e protecao formal.",
        icon: "scale",
        milestones: ["Encontrar a unidade certa", "Entender o registro", "Ligar a delegacia a outros passos da rede"],
      },
      {
        id: "protection-measure",
        tree: "Arvore: Protecao formal",
        title: "Medida protetiva",
        description: "Aprender por onde o pedido comeca e como a rede juridica entra nesse caminho.",
        icon: "shield",
        milestones: ["Entender quando faz sentido pedir", "Organizar o caminho com a rede", "Conectar delegacia, justica e defesa"],
      },
      {
        id: "protection-defensoria",
        tree: "Arvore: Justica e defesa",
        title: "Defensoria e plantao",
        description: "Aprender quando a orientacao juridica gratuita e o proximo passo mais importante.",
        icon: "scale",
        milestones: ["Descobrir quando buscar defesa juridica", "Entender o papel do plantao", "Seguir sem precisar falar juridiquês"],
      },
      {
        id: "protection-shelter",
        tree: "Arvore: Risco alto",
        title: "Casa Abrigo Sempre Viva",
        description: "Aprender quando a situacao entra em risco alto e o abrigo sigiloso passa a fazer parte da rota.",
        icon: "alert",
        milestones: ["Reconhecer risco alto", "Usar emergencia e rede oficial", "Entender quando o abrigo entra na rota"],
      },
    ],
  },
  {
    id: "rights",
    label: "Direitos",
    badgeLabel: "Direitos Simples",
    journeyTitle: "Trilha: Direitos femininos",
    journeySubtitle: "Explicacoes curtas para saber o que e direito e onde buscar",
    moduleLabel: "Modulo 5",
    progressReward: 120,
    accent: "violet",
    tipTitle: "Direitos em linguagem simples",
    tipText: "O aplicativo traduz lei em acao pratica, sem juridiques.",
    tipButton: "Explorar",
    rights: [
      {
        title: "Maria da Penha",
        simple: "Protege contra violencia domestica e familiar e garante articulacao de rede.",
        where: "Ligue 180 + Delegacia + Rede de Protecao",
      },
      {
        title: "Igualdade salarial",
        simple: "Mulheres tem direito a igualdade salarial e criterios justos de remuneracao.",
        where: "Carteira de Trabalho Digital + orientacao trabalhista",
      },
      {
        title: "Violencia politica",
        simple: "Mulheres na vida publica e politica devem ser protegidas contra intimidacao e ataques.",
        where: "Canais do Ministerio das Mulheres + apoio juridico",
      },
      {
        title: "Plano de cuidados",
        simple: "Tempo, cuidado e sobrecarga tambem impactam estudo, renda e acesso a servicos.",
        where: "Rede de assistencia + politicas de cuidado",
      },
      {
        title: "Nao e Nao",
        simple: "Em bares, festas e eventos, constrangimento e violencia contra a mulher exigem resposta imediata e acolhimento.",
        where: "Estabelecimento + 180 + policia se necessario",
      },
    ],
    suggestions: [
      "O que diz a Maria da Penha?",
      "Violencia psicologica conta?",
      "Como entender igualdade salarial?",
    ],
    steps: [
      {
        id: 1,
        title: "Maria da Penha",
        icon: "mind",
        lessonTitle: "Entendendo a Lei Maria da Penha",
        lessonSubtitle: "O direito mais conhecido de protecao contra violencia domestica",
        lessonPrompt: "A Lei Maria da Penha protege a mulher em situacoes de violencia domestica e familiar e liga a pessoa a uma rede de ajuda.",
        mockTitle: "Protecao e Direito",
        mockHeading: "Qual lei protege contra violencia domestica e familiar?",
        options: [
          { label: "Lei Maria da Penha", description: "Protege contra violencia domestica e familiar", correct: true },
          { label: "Carteira de Trabalho Digital", description: "E um servico de trabalho", correct: false },
          { label: "Meu SUS Digital", description: "E um servico de saude", correct: false },
        ],
        tutorText: "O app traduz a lei em linguagem simples: quando ha violencia em casa ou na familia, existe direito a protecao.",
        helpPlatform: "Lei Maria da Penha + rede de protecao",
        helpWhere: "Ligue 180 + delegacia especializada + rede local",
        helpTerritory: "Federal",
        helpLaw: "Lei 11.340/2006",
        helpSteps: [
          "Entenda que a Lei Maria da Penha protege em casos de violencia domestica e familiar.",
          "A mulher nao precisa saber falar juridiquês para pedir ajuda.",
          "O primeiro passo pode ser o Ligue 180, a delegacia especializada ou outra porta segura da rede.",
        ],
        helpDocuments: ["Documento pessoal quando houver atendimento", "Registros apenas se existirem e se for seguro levar"],
        helpSources: [
          { label: "Lei Maria da Penha", url: "https://www.planalto.gov.br/ccivil_03/_Ato2004-2006/2006/Lei/L11340.htm" },
          { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
        ],
        helpNote: "A licao mostra que direito e protecao comecam por uma informacao clara, nao por linguagem dificil.",
        rewardTitle: "Direito reconhecido",
        rewardText: "Voce identificou a base mais conhecida de protecao.",
      },
      {
        id: 2,
        title: "Violencia psicologica",
        icon: "equal",
        lessonTitle: "Violencia psicologica tambem conta",
        lessonSubtitle: "Nem toda violencia deixa marca no corpo",
        lessonPrompt: "A lei reconhece violencia psicologica contra a mulher. O app ajuda a nomear isso sem juridiques.",
        mockTitle: "Nomeando o que acontece",
        mockHeading: "Qual afirmacao esta correta?",
        options: [
          { label: "Violencia psicologica tambem e violencia", description: "A lei reconhece esse dano", correct: true },
          { label: "So agressao fisica conta", description: "Isso esta errado", correct: false },
          { label: "So vale se houver testemunha", description: "Isso esta errado", correct: false },
        ],
        tutorText: "Quando a mulher consegue nomear o que vive, fica mais facil pedir ajuda e nao minimizar a propria dor.",
        helpPlatform: "Lei 14.188/2021 + rede de protecao",
        helpWhere: "Ligue 180 + acolhimento psicossocial + Defensoria quando necessario",
        helpTerritory: "Federal",
        helpLaw: "Lei 14.188/2021",
        helpSteps: [
          "Entenda que violencia contra a mulher nao e so agressao fisica.",
          "Se a mulher esta sofrendo humilhacao, ameaca, controle e dano emocional, isso tambem merece atencao.",
          "Use a rede oficial para orientacao, acolhimento e proximo passo.",
        ],
        helpDocuments: ["Registros, mensagens e provas apenas se existirem", "Documento pessoal quando houver atendimento"],
        helpSources: [
          { label: "Lei 14.188/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/L14188.htm" },
          { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
        ],
        helpNote: "A segunda licao tira a violencia psicologica da invisibilidade e transforma isso em linguagem simples.",
        rewardTitle: "Violencia nomeada",
        rewardText: "Voce reconheceu um direito importante sem precisar de juridiques.",
      },
    ],
    branches: [
      {
        id: "rights-equal-pay",
        tree: "Arvore: Trabalho",
        title: "Igualdade salarial",
        description: "Ramo para salario justo, registros de trabalho e orientacao pratica no mundo do emprego.",
        icon: "megaphone",
        milestones: ["Entender a regra", "Olhar a vida profissional", "Buscar a orientacao oficial"],
      },
      {
        id: "rights-health-companion",
        tree: "Arvore: Saude",
        title: "Acompanhante na saude",
        description: "Ramo para consultas, exames e procedimentos em que a mulher pode pedir acompanhamento.",
        icon: "clock",
        milestones: ["Conhecer a regra", "Saber como pedir", "Usar o direito na unidade de saude"],
      },
      {
        id: "rights-importunacao",
        tree: "Arvore: Seguranca e espaco publico",
        title: "Importunacao sexual",
        description: "Aprender a reconhecer o crime e entender por onde a resposta pode comecar.",
        icon: "shield",
        milestones: ["Reconhecer o que aconteceu", "Buscar acolhimento", "Entrar na rota de denuncia se fizer sentido"],
      },
      {
        id: "rights-nao-e-nao",
        tree: "Arvore: Seguranca e espaco publico",
        title: "Protocolo Nao e Nao",
        description: "Aprender a resposta pratica esperada em bares, festas, eventos e locais de lazer.",
        icon: "flower",
        milestones: ["Entender o protocolo", "Reconhecer sinais de risco", "Saber como pedir acolhimento no local"],
      },
      {
        id: "rights-politics",
        tree: "Arvore: Participacao publica",
        title: "Violencia politica contra a mulher",
        description: "Aprender quando intimidacao e ataque na vida publica tambem sao violencia de genero.",
        icon: "megaphone",
        milestones: ["Nomear a violencia politica", "Guardar registros quando existirem", "Buscar orientacao institucional"],
      },
      {
        id: "rights-housing",
        tree: "Arvore: Direitos locais",
        title: "Moradia prioritaria em Goiania",
        description: "Aprender o direito local de prioridade habitacional em situacoes especificas de violencia.",
        icon: "home",
        milestones: ["Entender a regra municipal", "Descobrir quando a prioridade pode valer", "Ligar o direito aos programas habitacionais"],
      },
    ],
  },
];

const trackRightsSupplement = {
  benefits: [
    {
      title: "Conta Gov.br abre varias portas",
      simple: "A mesma conta pode ser exigida para entrar em Meu INSS, Meu SUS Digital e outros servicos publicos.",
      where: "Gov.br + apps oficiais conectados",
    },
    {
      title: "CadUnico pode ser a porta para varios beneficios",
      simple: "Atualizacao cadastral e CPF em dia ajudam a reduzir bloqueios e desencontros nos servicos sociais.",
      where: "CadUnico + CRAS + plataformas federais e estaduais",
    },
  ],
  work: [
    {
      title: "Cursos municipais podem pedir documentos simples",
      simple: "Em Goiania, os cursos para mulheres em vulnerabilidade costumam informar requisitos e documentos com antecedencia.",
      where: "SEMASDH Goiania + Centro de Formacao da Mulher",
    },
    {
      title: "Credito e qualificacao nao sao a mesma coisa",
      simple: "A mulher pode precisar primeiro do curso certo e depois do apoio financeiro ou do credito produtivo.",
      where: "Credito Social + GoiasFomento + Sebrae Delas",
    },
  ],
  health: [
    {
      title: "Atendimento humanizado importa",
      simple: "Em violencia sexual e outras situacoes sensiveis, a mulher tem direito a acolhimento sem revitimizacao.",
      where: "HEMU + Sala Lilas + rede oficial",
    },
    {
      title: "Saude digital nao substitui referencia especializada",
      simple: "Meu SUS Digital e Teleconsulta ajudam no acesso, mas casos especificos podem exigir HEMU ou outro servico da rede.",
      where: "Meu SUS Digital + HEMU + rede local",
    },
  ],
  protection: [
    {
      title: "O app Mulher Segura e uma porta estadual",
      simple: "Em Goias, o aplicativo ajuda a acionar a rede de seguranca e localizar batalhoes e delegacias proximas.",
      where: "Mulher Segura + Seguranca Publica de Goias",
    },
    {
      title: "Acolhimento psicologico e juridico tambem contam",
      simple: "Nem toda mulher quer ou consegue ir direto para a delegacia. A rede de acolhimento pode ser o primeiro passo.",
      where: "Centro Cora Coralina + DPE-GO + MPGO",
    },
  ],
  rights: [
    {
      title: "Importunacao sexual e crime",
      simple: "A mulher tem direito a denunciar importunacao sexual e buscar acolhimento e orientacao sem minimizar o ocorrido.",
      where: "Ligue 180 + delegacia + rede de protecao",
    },
    {
      title: "Violencia politica contra a mulher tambem e proibida",
      simple: "A lei combate intimidacao, assedio e ataque a mulheres na vida politica e na participacao publica.",
      where: "Lei 14.192/2021 + rede de denuncia e protecao",
    },
  ],
};

const appTracks = tracks.map((track) => ({
  ...track,
  rights: [...track.rights, ...(trackRightsSupplement[track.id] || [])],
}));

const quickAnswersSupplement = [
  {
    id: "goias-por-elas",
    serviceId: "benefits",
    title: "Preciso de apoio financeiro apos violencia",
    simple: "O Goias por Elas atende mulheres com medida protetiva, vulnerabilidade social e inscricao no CadUnico, com apoio mensal e conexao a outros beneficios.",
    platform: "Goias por Elas",
    where: "Goias Social + rede de protecao",
    keywords: ["goias por elas", "goiás por elas", "apoio financeiro violencia", "300 reais", "medida protetiva cadunico"],
  },
  {
    id: "cadunico-atualizar",
    serviceId: "benefits",
    title: "Preciso atualizar meu CadUnico",
    simple: "O CadUnico atualizado ajuda a evitar barreiras em beneficios federais, estaduais e municipais que usam esse cadastro.",
    platform: "CadUnico",
    where: "CRAS + orientacao oficial do MDS",
    keywords: ["atualizar cadunico", "cad unico atualizar", "cras", "cadastro unico"],
  },
  {
    id: "juridico-gratuito",
    serviceId: "protection",
    title: "Quero orientacao juridica gratuita",
    simple: "Defensoria Publica e rede de protecao ajudam com medidas, documentos e direitos sem exigir linguagem juridica da mulher.",
    platform: "DPE-GO + rede de protecao",
    where: "DPE-GO + Centro Cora Coralina + TJGO",
    keywords: ["orientacao juridica", "ajuda juridica", "defensoria", "advogada gratis", "nudem"],
  },
  {
    id: "mulher-segura",
    serviceId: "protection",
    title: "Quero um canal rapido em Goias",
    simple: "O aplicativo Mulher Segura da acesso direto a servicos do Estado para comunicar violencia, acionar atendimento e localizar batalhoes e delegacias proximas.",
    platform: "Aplicativo Mulher Segura",
    where: "Seguranca Publica de Goias",
    keywords: ["mulher segura", "aplicativo mulher segura", "botao do panico", "chat policia"],
  },
  {
    id: "apoio-psicologico",
    serviceId: "protection",
    title: "Quero apoio psicologico e social",
    simple: "O Centro Cora Coralina oferece acolhimento social, psicologico e orientacao juridica, inclusive de forma itinerante.",
    platform: "Centro Cora Coralina",
    where: "SEMASDH Goiania",
    keywords: ["apoio psicologico", "acolhimento", "cora coralina", "apoio social", "violencia psicologica"],
  },
  {
    id: "violencia-sexual",
    serviceId: "health",
    title: "Preciso de atendimento apos violencia sexual",
    simple: "Em Goias, HEMU e Sala Lilas aparecem como referencias de acolhimento humanizado e articulacao com a rede oficial.",
    platform: "HEMU + Sala Lilas",
    where: "HEMU + Sala Lilas + 190 em emergencia",
    keywords: ["violencia sexual", "estupro", "abuso sexual", "sala lilas", "atendimento humanizado"],
  },
  {
    id: "curso-goiania",
    serviceId: "work",
    title: "Quero curso da prefeitura para mulheres",
    simple: "Goiania oferece cursos de capacitacao para mulheres em vulnerabilidade com requisitos e documentos informados pelo servico oficial.",
    platform: "Cursos de Capacitacao para Mulheres",
    where: "SEMASDH Goiania",
    keywords: ["curso prefeitura mulher", "curso para mulheres", "capacitacao mulheres goiania", "curso semasdh"],
  },
  {
    id: "carteira-digital",
    serviceId: "work",
    title: "Quero minha Carteira de Trabalho Digital",
    simple: "A Carteira de Trabalho Digital e uma das portas mais diretas para organizar a vida profissional com apoio da conta Gov.br.",
    platform: "Carteira de Trabalho Digital",
    where: "Gov.br + app oficial",
    keywords: ["carteira de trabalho digital", "ctps digital", "carteira digital", "trabalho formal"],
  },
  {
    id: "importunacao",
    serviceId: "rights",
    title: "Importunacao sexual e crime?",
    simple: "Sim. A mulher pode denunciar e buscar acolhimento, sem normalizar toques ou constrangimentos sem consentimento.",
    platform: "Ligue 180 + delegacia + rede de protecao",
    where: "Ligue 180 + delegacia especializada",
    keywords: ["importunacao sexual", "assedio", "tocou sem permissao", "crime sexual"],
  },
];

const answerDetailsSupplement = {
  "goias-por-elas": {
    steps: [
      "Confirme se ha medida protetiva e inscricao no CadUnico, porque esses pontos aparecem na comunicacao oficial do programa.",
      "Procure a rede de protecao e os canais do Goias Social para orientacao sobre entrada e continuidade.",
      "Depois do beneficio, observe se a mulher pode acessar outros apoios do Estado, como tarifa social, agua social, bolsa qualificacao ou credito social.",
    ],
    documents: ["Documento pessoal", "Comprovacao da medida protetiva", "CadUnico quando exigido"],
    sources: [
      { label: "Goias por Elas", url: "https://goias.gov.br/social/goias-por-elas/" },
      { label: "Cooperacao institucional do programa", url: "https://goias.gov.br/seguranca/governo-de-goias-assina-termo-de-cooperacao-com-tjgo-mpgo-e-defensoria-publica-para-programa-goias-por-elas/" },
    ],
    note: "A entrada e a manutencao dependem das regras do programa e da situacao concreta da mulher.",
  },
  "cadunico-atualizar": {
    steps: [
      "Verifique se a necessidade e nova inscricao ou atualizacao cadastral.",
      "Use o CRAS e a orientacao oficial do MDS para confirmar documentos e a necessidade de atualizar o cadastro.",
      "Mantenha o CPF em dia, porque a nova plataforma do CadUnico usa o CPF como chave de unicidade.",
    ],
    documents: ["CPF", "Documento com foto", "Comprovantes familiares quando o atendimento pedir"],
    sources: [
      { label: "Novo CadUnico", url: "https://www.gov.br/mds/pt-br/noticias-e-conteudos/desenvolvimento-social/noticias-desenvolvimento-social/novo-cadastro-unico-mais-moderno-e-eficiente-entra-em-vigor-em-marco-de-2025" },
      { label: "Informes do Cadastro Unico", url: "https://www.gov.br/mds/pt-br/acoes-e-programas/cadastro-unico/informes/informe-cadastro-unico-84" },
    ],
    note: "O fluxo pode variar conforme o municipio e o beneficio que usa o CadUnico.",
  },
  "juridico-gratuito": {
    steps: [
      "Se nao for emergencia imediata, a mulher pode comecar pela orientacao juridica gratuita e pelo acolhimento da rede.",
      "A Defensoria Publica orienta direitos, medidas e documentos sem exigir que a mulher ja saiba o nome do procedimento juridico.",
      "Quando o caso envolver violencia, combine Defensoria, Centro Cora Coralina e Rede de Protecao para reduzir idas e vindas.",
    ],
    documents: ["Documento pessoal quando houver atendimento", "Registros, mensagens ou provas se a mulher tiver", "Informacoes basicas do caso"],
    sources: [
      { label: "Carta de Servicos DPE-GO", url: "https://www2.defensoria.go.def.br/assets/carta-de-servicos/carta-servicos-2025.pdf" },
      { label: "Centro Cora Coralina", url: "https://www.goiania.go.gov.br/semasdh/centro-de-referencia-cora-coralina/" },
      { label: "Rede de Protecao do TJGO", url: "https://www.tjgo.jus.br/index.php/coordenadoria-da-mulher/onde-procurar-ajuda/rede-de-protecao-as-mulheres" },
    ],
    note: "A orientacao juridica gratuita nao substitui emergencia policial quando ha risco imediato.",
  },
  "mulher-segura": {
    steps: [
      "Baixe e cadastre o aplicativo somente se isso for seguro para a mulher.",
      "Use o app para comunicar violencia, acionar atendimento de emergencia ou localizar batalhoes e delegacias proximas.",
      "Se houver risco imediato, a prioridade continua sendo o acionamento rapido da rede oficial.",
    ],
    documents: ["Celular com acesso a loja de aplicativos", "Cadastro basico no app quando solicitado"],
    sources: [
      { label: "Ouvidoria das Mulheres MPGO", url: "https://www.mpgo.mp.br/portal/conteudo/ouvidoria-das-mulheres" },
      { label: "Operacao reforca combate a violencia", url: "https://goias.gov.br/casacivil/operacao-reforca-combate-a-violencia-contra-mulher/" },
    ],
    note: "Se o uso do celular aumentar o risco, priorize ligacoes e portas presenciais seguras.",
  },
  "apoio-psicologico": {
    steps: [
      "Quando a mulher precisa primeiro de acolhimento, apoio psicologico e escuta qualificada podem ser a melhor entrada.",
      "O Centro Cora Coralina oferece atendimento social, psicologico e de orientacao juridica.",
      "Se a mulher nao consegue ir ate o servico, a pagina oficial informa que o atendimento tambem pode ser itinerante.",
    ],
    documents: ["Documento pessoal quando houver atendimento", "Informacoes basicas da situacao se a mulher quiser relatar"],
    sources: [
      { label: "Centro Cora Coralina", url: "https://www.goiania.go.gov.br/semasdh/centro-de-referencia-cora-coralina/" },
      { label: "SEMASDH Goiânia", url: "https://www.goiania.go.gov.br/semasdh/sobre-a-secretaria/" },
    ],
    note: "Acolhimento psicologico e social nao substitui emergencia quando ha risco atual.",
  },
  "violencia-sexual": {
    steps: [
      "Se houver risco atual, acione ajuda imediata.",
      "Em Goias, HEMU e Sala Lilas aparecem nas fontes oficiais como referencias de acolhimento humanizado e articulacao com saude e pericia.",
      "A rede oficial pode orientar quais proximos passos fazem sentido no caso concreto, inclusive exames, acolhimento e encaminhamentos.",
    ],
    documents: ["Documento pessoal se for solicitado", "Informacoes basicas do ocorrido se a mulher quiser relatar", "Registros e roupas apenas se a rede orientar e se isso for seguro"],
    sources: [
      { label: "HEMU", url: "https://goias.gov.br/saude/hemu/" },
      { label: "Sala Lilas", url: "https://goias.gov.br/seguranca/salas-lilas-espaco-criado-para-acolher-vitimas-de-violencia-e-reconhecido-com-aprovacao-de-mais-de-90/" },
    ],
    note: "O app informa rotas de entrada, mas a conduta clinica e pericial depende do atendimento oficial.",
  },
  "curso-goiania": {
    steps: [
      "Veja se o perfil da usuaria combina com as regras do servico municipal.",
      "Organize os documentos pedidos para inscricao, como RG, CPF, comprovante de escolaridade e comprovante de endereco.",
      "Se nao houver turma aberta, acompanhe a Secretaria da Mulher para novas oportunidades.",
    ],
    documents: ["RG", "CPF", "Comprovante de escolaridade", "Comprovante de endereco"],
    sources: [
      { label: "Cursos de Capacitacao para Mulheres", url: "https://www.goiania.go.gov.br/semasdh/cursos-de-capacitacao-para-mulheres/" },
    ],
    note: "As ofertas e convenios podem mudar; a pagina oficial deve ser priorizada para confirmar turmas abertas.",
  },
  "carteira-digital": {
    steps: [
      "Comece pela conta Gov.br ativa ou em recuperacao de acesso.",
      "Abra a Carteira de Trabalho Digital no canal oficial para consultar dados do trabalho formal e acompanhar a vida profissional.",
      "Use essa base para ligar emprego, cursos e direitos trabalhistas com menos burocracia.",
    ],
    documents: ["CPF", "Conta Gov.br", "Dados pessoais basicos"],
    sources: [
      { label: "Criar conta Gov.br", url: "https://www.gov.br/pt-br/servicos/criar-sua-conta-gov.br" },
      { label: "Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho" },
    ],
    note: "Alguns acessos e validacoes podem depender do nivel da conta Gov.br.",
  },
  importunacao: {
    steps: [
      "Importunacao sexual e crime e nao deve ser tratada como normal.",
      "A mulher pode buscar acolhimento, orientacao e registrar a denuncia na rede oficial.",
      "Se o caso gerar risco ou trauma, combine a rota de protecao com acolhimento psicossocial e juridico.",
    ],
    documents: ["Relato do ocorrido", "Registros, testemunhas ou mensagens se existirem", "Documento pessoal quando houver atendimento"],
    sources: [
      { label: "Lei 13.718/2018", url: "https://www.planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13718.htm" },
      { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
    ],
    note: "O caminho institucional pode variar conforme o local e a urgencia do caso.",
  },
};

const resourceDirectorySupplement = {
  benefits: [
    {
      id: "benefits-inss",
      serviceId: "benefits",
      title: "Meu INSS",
      subtitle: "Extrato, pedidos e acompanhamento previdenciario com a mesma conta Gov.br",
      platform: "Meu INSS",
      where: "Meu INSS + Gov.br",
      steps: ["Entrar com Gov.br", "Consultar pedidos e extratos", "Acompanhar a solicitacao sem depender de varios canais"],
      documents: ["CPF", "Senha Gov.br", "Documentos do pedido quando o sistema solicitar"],
      sources: [{ label: "Meu INSS", url: "https://www.gov.br/inss/pt-br" }],
    },
    {
      id: "benefits-cadunico",
      serviceId: "benefits",
      title: "CadUnico",
      subtitle: "Base importante para varios programas sociais federais, estaduais e municipais",
      platform: "Cadastro Unico",
      where: "CRAS + orientacao oficial do MDS",
      steps: ["Entender se e inscricao ou atualizacao", "Organizar CPF e documentos da familia", "Conferir se o cadastro precisa ser revisto"],
      documents: ["CPF", "Documento com foto", "Documentos familiares quando houver atendimento"],
      sources: [
        { label: "Novo CadUnico", url: "https://www.gov.br/mds/pt-br/noticias-e-conteudos/desenvolvimento-social/noticias-desenvolvimento-social/novo-cadastro-unico-mais-moderno-e-eficiente-entra-em-vigor-em-marco-de-2025" },
      ],
    },
  ],
  work: [
    {
      id: "work-courses-goiania",
      serviceId: "work",
      title: "Cursos de Capacitacao para Mulheres",
      subtitle: "Porta municipal de qualificacao em Goiania para mulheres em vulnerabilidade",
      platform: "SEMASDH Goiânia",
      where: "Secretaria da Mulher de Goiânia",
      steps: ["Ver requisitos", "Separar documentos", "Acompanhar turmas abertas"],
      documents: ["RG", "CPF", "Comprovante de escolaridade", "Comprovante de endereco"],
      sources: [{ label: "Cursos de Capacitacao para Mulheres", url: "https://www.goiania.go.gov.br/semasdh/cursos-de-capacitacao-para-mulheres/" }],
    },
    {
      id: "work-carteira",
      serviceId: "work",
      title: "Carteira de Trabalho Digital",
      subtitle: "Porta clara para a vida profissional digital com apoio da conta Gov.br",
      platform: "Carteira de Trabalho Digital",
      where: "Gov.br + app oficial",
      steps: ["Criar ou recuperar conta Gov.br", "Abrir a carteira digital", "Usar a plataforma para organizar a jornada profissional"],
      documents: ["CPF", "Conta Gov.br"],
      sources: [
        { label: "Criar conta Gov.br", url: "https://www.gov.br/pt-br/servicos/criar-sua-conta-gov.br" },
        { label: "Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho" },
      ],
    },
    {
      id: "work-start",
      serviceId: "work",
      title: "Start e Goianas na Ciencia e Inovacao",
      subtitle: "Programas estaduais de tecnologia, ciencia e oportunidades para meninas e mulheres",
      platform: "Secti + Fapeg",
      where: "Inovacao Goias",
      steps: ["Ver a oportunidade aberta", "Entender se e formacao, bolsa ou fomento", "Conectar tecnologia com autonomia economica"],
      documents: ["Documentos do edital ou da chamada correspondente"],
      sources: [
        { label: "Start", url: "https://goias.gov.br/inovacao/start/" },
        { label: "Goianas na Ciencia e Inovacao", url: "https://goias.gov.br/inovacao/programa-goianas-na-ciencia-e-inovacao-2/" },
      ],
    },
  ],
  health: [
    {
      id: "health-sala-lilas",
      serviceId: "health",
      title: "Sala Lilas",
      subtitle: "Acolhimento humanizado com articulacao entre saude e pericia em casos de violencia",
      platform: "Policia Cientifica + SES-GO",
      where: "Sala Lilas",
      steps: ["Confirmar a rota segura", "Entender o acolhimento humanizado", "Seguir orientacao oficial para exames e encaminhamentos"],
      documents: ["Documento pessoal quando solicitado", "Informacoes basicas do caso quando a mulher quiser relatar"],
      sources: [{ label: "Sala Lilas", url: "https://goias.gov.br/seguranca/salas-lilas-espaco-criado-para-acolher-vitimas-de-violencia-e-reconhecido-com-aprovacao-de-mais-de-90/" }],
    },
    {
      id: "health-pnaism",
      serviceId: "health",
      title: "Politica Nacional de Atencao Integral a Saude da Mulher",
      subtitle: "Base oficial para entender cuidado integral e direitos em saude da mulher",
      platform: "Ministerio da Saude",
      where: "PNAISM + rede SUS",
      steps: ["Entender o direito ao cuidado integral", "Ligar o direito aos servicos digitais e presenciais", "Usar a referencia certa quando o caso for especifico"],
      documents: ["Nao exige documento especifico para entender o direito"],
      sources: [{ label: "PNAISM", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/s/saude-da-mulher/pnaism" }],
    },
  ],
  protection: [
    {
      id: "protection-mulher-segura",
      serviceId: "protection",
      title: "Aplicativo Mulher Segura",
      subtitle: "Canal estadual para comunicar violencia, acionar emergencia e localizar delegacias e batalhoes",
      platform: "Mulher Segura",
      where: "Seguranca Publica de Goias",
      steps: ["Baixar o app se isso for seguro", "Fazer o cadastro", "Usar chat, emergencia e localizacao de unidades"],
      documents: ["Celular com acesso a loja de aplicativos", "Cadastro basico quando solicitado"],
      sources: [{ label: "Ouvidoria das Mulheres MPGO", url: "https://www.mpgo.mp.br/portal/conteudo/ouvidoria-das-mulheres" }],
    },
    {
      id: "protection-delegacia",
      serviceId: "protection",
      title: "Delegacias Especializadas da Mulher",
      subtitle: "Rede especializada para ocorrencia, orientacao e medidas de protecao",
      platform: "Policia Civil de Goias",
      where: "Delegacias Especializadas + rede local",
      steps: ["Encontrar a unidade mais proxima", "Entender a situacao de risco", "Seguir o fluxo oficial do caso"],
      documents: ["Documento pessoal quando houver atendimento", "Registros e provas se a mulher tiver"],
      sources: [{ label: "Delegacias Especializadas", url: "https://goias.gov.br/policiacivil/delegacias-especializadas/" }],
    },
    {
      id: "protection-ouvidoria",
      serviceId: "protection",
      title: "Ouvidoria das Mulheres do MPGO",
      subtitle: "Canal para pedir ajuda, denunciar, buscar informacoes ou registrar sugestoes",
      platform: "MPGO",
      where: "Ouvidoria das Mulheres",
      steps: ["Usar o canal para orientacao e denuncia", "Em urgencia, priorizar 190 e delegacia", "Combinar a ouvidoria com a rede local quando necessario"],
      documents: ["Informacoes basicas do caso quando a mulher quiser registrar"],
      sources: [{ label: "Ouvidoria das Mulheres MPGO", url: "https://www.mpgo.mp.br/portal/conteudo/ouvidoria-das-mulheres" }],
    },
    {
      id: "protection-defensoria",
      serviceId: "protection",
      title: "Defensoria Publica de Goias",
      subtitle: "Assistencia juridica gratuita e orientacao para defesa de direitos",
      platform: "DPE-GO",
      where: "Carta de Servicos DPE-GO",
      steps: ["Entender se a demanda e de orientacao juridica", "Organizar documento pessoal e registros que a mulher tiver", "Usar a rede para nao repetir a historia em muitos lugares"],
      documents: ["Documento pessoal", "Registros do caso se existirem", "Informacoes basicas da demanda"],
      sources: [{ label: "Carta de Servicos DPE-GO", url: "https://www2.defensoria.go.def.br/assets/carta-de-servicos/carta-servicos-2025.pdf" }],
    },
  ],
  rights: [
    {
      id: "rights-psicologica",
      serviceId: "rights",
      title: "Violencia psicologica",
      subtitle: "A legislacao reconhece violencia psicologica como violencia contra a mulher",
      platform: "Lei 14.188/2021",
      where: "Ligue 180 + acolhimento + Defensoria",
      steps: ["Nomear a violencia sem juridiques", "Conectar o direito com portas de acolhimento", "Organizar o proximo passo oficial"],
      documents: ["Relatos, mensagens ou registros quando a mulher tiver"],
      sources: [{ label: "Lei 14.188/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/L14188.htm" }],
    },
    {
      id: "rights-importunacao",
      serviceId: "rights",
      title: "Importunacao sexual",
      subtitle: "Toques, constrangimentos e abordagens sem consentimento nao sao normais e podem ser crime",
      platform: "Lei 13.718/2018",
      where: "Ligue 180 + delegacia + rede de protecao",
      steps: ["Reconhecer o que aconteceu", "Buscar acolhimento e orientacao", "Seguir a rota oficial de denuncia quando fizer sentido"],
      documents: ["Relato do ocorrido", "Registros e testemunhas se existirem"],
      sources: [{ label: "Lei 13.718/2018", url: "https://www.planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13718.htm" }],
    },
    {
      id: "rights-conem",
      serviceId: "rights",
      title: "Conselho Estadual da Mulher",
      subtitle: "Orgao colegiado estadual voltado a articulacao e acompanhamento de politicas para mulheres em Goias",
      platform: "CONEM",
      where: "Desenvolvimento Social Goias",
      steps: ["Entender o papel do conselho", "Reconhecer que direitos tambem dependem de politica publica e controle social", "Usar esse conhecimento para cobrar a rede quando necessario"],
      documents: ["Nao exige documento especifico para consulta"],
      sources: [{ label: "CONEM", url: "https://goias.gov.br/social/conselho-estadual-da-mulher-conem/" }],
    },
  ],
};

const quickAnswers = [
  {
    id: "violencia",
    serviceId: "protection",
    title: "Quero denunciar violencia domestica",
    simple: "Para orientacao e encaminhamento nacional, a porta mais rapida e o Ligue 180. Em risco imediato, a prioridade e seguranca.",
    platform: "Ligue 180",
    where: "Ligue 180 + Mulher Mais Segura + 190 em emergencia",
    keywords: ["violencia", "denunciar", "agressao", "ameaca", "maria da penha"],
  },
  {
    id: "medida",
    serviceId: "protection",
    title: "Preciso de medida protetiva",
    simple: "O caminho costuma passar por rede especializada, orientacao juridica e fluxo de protecao.",
    platform: "Delegacia Especializada + TJGO + DPE-GO",
    where: "Delegacias Especializadas + Rede de Protecao + Defensoria",
    keywords: ["medida protetiva", "delegacia", "juridica", "defensoria"],
  },
  {
    id: "abrigo",
    serviceId: "protection",
    title: "Preciso de abrigo urgente",
    simple: "Em risco grave, a rota precisa ser curta e sigilosa.",
    platform: "Casa Abrigo Sempre Viva",
    where: "Casa Abrigo Sempre Viva + Mulher Mais Segura",
    keywords: ["abrigo", "urgente", "risco", "fugir", "casa abrigo"],
  },
  {
    id: "inss",
    serviceId: "benefits",
    title: "Quero ver aposentadoria ou beneficio",
    simple: "Para extrato, pedidos e aposentadoria, a plataforma mais direta e o Meu INSS.",
    platform: "Meu INSS",
    where: "Meu INSS + Gov.br",
    keywords: ["inss", "aposentadoria", "beneficio", "previdencia", "auxilio"],
  },
  {
    id: "absorvente",
    serviceId: "benefits",
    title: "Quero absorventes gratuitos",
    simple: "O programa de dignidade menstrual ajuda mulheres elegiveis a encontrar o beneficio.",
    platform: "Meu SUS Digital + Programa Dignidade Menstrual",
    where: "Meu SUS Digital + orientacao de retirada",
    keywords: ["absorvente", "menstrual", "dignidade", "menstruacao"],
  },
  {
    id: "cadunico",
    serviceId: "benefits",
    title: "Quero comecar por programas sociais",
    simple: "CadUnico e a porta de entrada mais comum para varios programas sociais.",
    platform: "CadUnico",
    where: "CadUnico + Gov.br quando necessario",
    keywords: ["cadunico", "bolsa familia", "programa social", "beneficio social"],
  },
  {
    id: "cursos",
    serviceId: "work",
    title: "Quero curso gratuito",
    simple: "Ha caminhos rapidos para cursos e caminhos mais focados em mulheres em vulnerabilidade.",
    platform: "Qualifica Goias + Mulheres Mil",
    where: "Qualifica Goias + Mulheres Mil",
    keywords: ["curso", "qualificacao", "gratuito", "mulheres mil", "estudar"],
  },
  {
    id: "empreender",
    serviceId: "work",
    title: "Quero empreender",
    simple: "Para renda e negocio, vale diferenciar credito, formacao e apoio ao empreendedorismo.",
    platform: "Credito Social + GoiasFomento + Sebrae Delas",
    where: "Credito Social + GoiasFomento + Sebrae Delas",
    keywords: ["empreender", "credito", "negocio", "renda", "sebrae"],
  },
  {
    id: "carteira",
    serviceId: "work",
    title: "Quero organizar minha vida profissional",
    simple: "A porta mais clara para trabalho formal digital e a Carteira de Trabalho Digital.",
    platform: "Carteira de Trabalho Digital",
    where: "Carteira de Trabalho Digital",
    keywords: ["trabalho", "emprego", "carteira", "vaga", "profissional"],
  },
  {
    id: "sus",
    serviceId: "health",
    title: "Quero usar servicos de saude",
    simple: "Para saude digital, a plataforma central e o Meu SUS Digital.",
    platform: "Meu SUS Digital",
    where: "Meu SUS Digital",
    keywords: ["sus", "saude", "consulta", "exame", "vacina"],
  },
  {
    id: "teleconsulta",
    serviceId: "health",
    title: "Quero atendimento em Goiania",
    simple: "No contexto local, o caminho mais rapido pode passar por teleconsulta e saude local.",
    platform: "Teleconsulta Goiania + Saude Facil",
    where: "Teleconsulta Goiania + Saude Facil",
    keywords: ["teleconsulta", "goiania", "atendimento digital", "ubs", "saude facil"],
  },
  {
    id: "hemu",
    serviceId: "health",
    title: "Quero saude da mulher",
    simple: "Quando o caso pede referencia, o HEMU aparece como servico importante em Goias.",
    platform: "HEMU",
    where: "HEMU",
    keywords: ["hemu", "saude da mulher", "ginecologia", "obstetricia"],
  },
  {
    id: "maria",
    serviceId: "rights",
    title: "Quero entender a Maria da Penha",
    simple: "A lei protege contra violencia domestica e familiar e aciona uma rede de protecao integrada.",
    platform: "Ligue 180 + Rede de Protecao",
    where: "Ligue 180 + Delegacia + Rede de Protecao",
    keywords: ["maria da penha", "lei", "violencia domestica", "direitos"],
  },
  {
    id: "salario",
    serviceId: "rights",
    title: "Quero entender igualdade salarial",
    simple: "A mulher tem direito a igualdade salarial e orientacao trabalhista.",
    platform: "Carteira de Trabalho Digital + orientacao do trabalho",
    where: "Carteira de Trabalho Digital + materiais do trabalho",
    keywords: ["igualdade salarial", "salario", "trabalhista", "direitos"],
  },
  {
    id: "psicologica",
    serviceId: "rights",
    title: "Violencia psicologica conta?",
    simple: "Sim. A lei reconhece violencia psicologica como violencia contra a mulher.",
    platform: "Ligue 180 + Centro Cora Coralina + Defensoria",
    where: "Ligue 180 + Centro Cora Coralina + DPE-GO",
    keywords: ["violencia psicologica", "psicologica", "mental", "controle"],
  },
];

const answerDetails = {
  violencia: {
    steps: [
      "Se houver risco imediato, a prioridade e seguranca e apoio rapido.",
      "Use o Ligue 180 para orientacao, acolhimento e encaminhamento.",
      "Em Goiania, conecte a rota com Mulher Mais Segura e a rede local.",
    ],
    documents: ["Documento com foto se for seguro levar", "Endereco ou ponto de referencia", "Nome do agressor se a mulher quiser informar"],
    sources: [
      { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
      { label: "Mulher Mais Segura", url: "https://www.goiania.go.gov.br/orgao/agencia-da-guarda-civil-metropolitana/diretoria-de-capacitacao-e-ensino/programa-mulher-mais-segura/" },
    ],
    note: "O app nao substitui emergencia. Em risco imediato, a prioridade e acionar ajuda urgente.",
  },
  medida: {
    steps: [
      "Comece pela rede especializada para entender a situacao e o risco.",
      "Registre a ocorrencia na delegacia especializada quando esse for o caminho indicado.",
      "Busque Defensoria e Rede de Protecao para apoio juridico e proximos passos.",
    ],
    documents: ["Documento pessoal", "Comprovantes, mensagens ou registros se existirem", "Informacoes sobre a situacao e o agressor"],
    sources: [
      { label: "Delegacias Especializadas", url: "https://goias.gov.br/policiacivil/delegacias-especializadas/" },
      { label: "Rede de Protecao do TJGO", url: "https://www.tjgo.jus.br/index.php/coordenadoria-da-mulher/onde-procurar-ajuda/rede-de-protecao-as-mulheres" },
      { label: "Carta de Servicos DPE-GO", url: "https://www2.defensoria.go.def.br/assets/carta-de-servicos/carta-servicos-2025.pdf" },
    ],
    note: "Medida protetiva depende do fluxo institucional e do caso concreto.",
  },
  abrigo: {
    steps: [
      "Em risco grave, busque uma rota curta e protegida com a rede especializada.",
      "A Casa Abrigo Sempre Viva costuma depender de encaminhamento institucional.",
      "A rede local ajuda a orientar qual porta de entrada faz mais sentido agora.",
    ],
    documents: ["Documento pessoal se for seguro", "Informacoes sobre dependentes se houver", "Telefone de apoio seguro"],
    sources: [
      { label: "Casa Abrigo Sempre Viva", url: "https://www.goiania.go.gov.br/sing_servicos/acolhimento-de-mulheres-vitimas-de-violencia-domestica-e-ou-familiar/" },
      { label: "Mulher Mais Segura", url: "https://www.goiania.go.gov.br/orgao/agencia-da-guarda-civil-metropolitana/diretoria-de-capacitacao-e-ensino/programa-mulher-mais-segura/" },
    ],
    note: "Acolhimento em abrigo pode exigir sigilo e encaminhamento oficial.",
  },
  inss: {
    steps: [
      "Garanta a conta Gov.br ativa para entrar no servico.",
      "Abra o Meu INSS para consultar extrato, pedidos e beneficios.",
      "Acompanhe o status do pedido sem depender de varios canais ao mesmo tempo.",
    ],
    documents: ["CPF", "Senha Gov.br", "Documentos do beneficio quando forem pedidos"],
    sources: [],
    note: "Beneficios e aposentadorias podem exigir documentos complementares.",
  },
  absorvente: {
    steps: [
      "Verifique se a mulher se encaixa nos criterios do programa.",
      "Use o Meu SUS Digital para entender o acesso e a retirada.",
      "Leve CPF e documentos pedidos na etapa de retirada, quando houver.",
    ],
    documents: ["CPF", "Informacoes do CadUnico quando aplicavel", "Documento pessoal"],
    sources: [
      { label: "Programa Dignidade Menstrual", url: "https://www.gov.br/mulheres/pt-br/acesso-a-informacao/acoes-e-programas/dignidade-menstrual" },
      { label: "Retirada via MDS", url: "https://www.gov.br/mds/pt-br/noticias-e-conteudos/desenvolvimento-social/noticias-desenvolvimento-social/programa-de-promocao-e-protecao-da-dignidade-menstrual-garante-absorventes-a-pessoas-inscritas-no-cadastro-unico" },
      { label: "Dignidade Menstrual Goias", url: "https://goias.gov.br/social/dignidade-menstrual/" },
    ],
    note: "O acesso depende de criterios do programa e da confirmacao de elegibilidade.",
  },
  cadunico: {
    steps: [
      "Comece entendendo se o objetivo e beneficio social ou atualizacao cadastral.",
      "CadUnico costuma ser a porta de entrada para varios programas.",
      "Depois, a conta Gov.br pode ser usada para acompanhar outras etapas digitais.",
    ],
    documents: ["CPF", "Documento com foto", "Comprovantes familiares quando o atendimento pedir"],
    sources: [],
    note: "A jornada pode mudar conforme o beneficio social desejado.",
  },
  cursos: {
    steps: [
      "Veja se a rota mais simples e um curso gratuito geral ou um programa focado em mulheres.",
      "Use Qualifica Goias para cursos de empregabilidade e formacao rapida.",
      "Se a politica for mais aderente ao publico feminino, avalie Mulheres Mil.",
    ],
    documents: ["CPF", "Documento com foto", "Comprovantes pedidos pela inscricao"],
    sources: [
      { label: "Qualifica Goias", url: "https://goias.gov.br/social/qualificacao-profissional/" },
      { label: "Mulheres Mil", url: "https://portal.mec.gov.br/programa-mulheres-mil" },
      { label: "Cursos para mulheres em Goiania", url: "https://www.goiania.go.gov.br/sing_servicos/cursos-de-capacitacao-para-mulheres/" },
    ],
    note: "O app aproxima a usuaria da oportunidade certa sem depender de menus longos.",
  },
  empreender: {
    steps: [
      "Separe o objetivo entre credito, qualificacao e apoio para vender melhor.",
      "Credito Social ajuda a conectar formacao e autonomia economica.",
      "GoiasFomento e Sebrae Delas podem complementar apoio a negocio e gestao.",
    ],
    documents: ["CPF", "Documento pessoal", "Informacoes basicas do negocio quando forem pedidas"],
    sources: [
      { label: "Credito Social", url: "https://goias.gov.br/social/programa-credito-social/" },
      { label: "GoiasFomento para mulheres", url: "https://goias.gov.br/casacivil/goiasfomento-oferece-credito-especial-para-mulheres-empreendedoras/" },
      { label: "Sebrae Delas", url: "https://www.sebraego.com.br/empreendedorismo-feminino/" },
    ],
    note: "Nem toda mulher quer abrir empresa de imediato. O app ajuda a separar cada porta.",
  },
  carteira: {
    steps: [
      "Use a Carteira de Trabalho Digital como porta de entrada para a vida profissional.",
      "Acompanhe dados de trabalho formal e informacoes contratuais quando a jornada pedir.",
      "Depois, conecte essa trilha com cursos e oportunidades de renda.",
    ],
    documents: ["CPF", "Conta Gov.br", "Dados pessoais basicos"],
    sources: [],
    note: "Vida profissional digital fica mais facil quando a usuaria reconhece a plataforma certa.",
  },
  sus: {
    steps: [
      "Comece pelo Meu SUS Digital quando o assunto for saude.",
      "Use o app para concentrar informacoes e acessar servicos digitais.",
      "Quando o caso exigir referencia, avance para a rede local e servicos especializados.",
    ],
    documents: ["CPF", "Conta Gov.br quando a jornada pedir", "Documento pessoal"],
    sources: [
      { label: "Meu SUS Digital", url: "https://www.gov.br/saude/pt-br/composicao/seidigi/meususdigital" },
      { label: "PNAISM", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/s/saude-da-mulher/pnaism" },
    ],
    note: "Saude digital precisa ser apresentada por necessidade e nao por nome de orgao.",
  },
  teleconsulta: {
    steps: [
      "Quando a mulher quer atendimento em Goiania, a rota local precisa aparecer rapido.",
      "Teleconsulta e Saude Facil ajudam a reduzir deslocamento e fila.",
      "Se a demanda for mais especifica, o app indica a referencia correta.",
    ],
    documents: ["CPF", "Dados do atendimento se houver", "Celular com internet"],
    sources: [
      { label: "Teleconsulta Goiania", url: "https://www.goiania.go.gov.br/sing_servicos/central-de-atendimento-ao-cidadao-teleconsulta-de-goiania/" },
      { label: "Saude Facil Goiania", url: "https://saude.goiania.go.gov.br/_servicos/_prefeitura-lanca-aplicativo-para-agilizar-agendamento-de-consultas/" },
    ],
    note: "Essa e uma dor real de competencia digital aplicada ao territorio.",
  },
  hemu: {
    steps: [
      "Nem tudo se resolve em um app unico. Algumas situacoes pedem referencia especializada.",
      "HEMU aparece como servico importante para saude da mulher em Goias.",
      "Quando houver violencia sexual ou necessidade especifica, o app encurta a descoberta da referencia.",
    ],
    documents: ["Documento pessoal se solicitado", "Encaminhamentos quando existirem", "Informacoes basicas do atendimento"],
    sources: [{ label: "HEMU", url: "https://goias.gov.br/saude/hemu/" }],
    note: "O objetivo do prototipo e reduzir medo institucional e tempo de busca.",
  },
  maria: {
    steps: [
      "A Lei Maria da Penha protege contra violencia domestica e familiar.",
      "Ela articula rede de seguranca, justica, saude e assistencia.",
      "O caminho pratico pode comecar no Ligue 180 e na rede local de protecao.",
    ],
    documents: ["Nao e preciso dominar linguagem juridica para pedir ajuda", "Registros podem ajudar, mas a mulher nao precisa esperar tudo pronto"],
    sources: [
      { label: "Lei Maria da Penha", url: "https://www.planalto.gov.br/ccivil_03/_Ato2004-2006/2006/Lei/L11340.htm" },
      { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
    ],
    note: "O app traduz a lei em portas de entrada concretas.",
  },
  salario: {
    steps: [
      "Igualdade salarial e um direito, nao um favor.",
      "A usuaria pode precisar entender trabalho formal e provas do contexto profissional.",
      "A trilha leva a mulher para o universo de trabalho e orientacao trabalhista.",
    ],
    documents: ["Dados do trabalho", "Informacoes de remuneracao quando a mulher tiver", "Registro profissional quando houver"],
    sources: [
      { label: "Lei de Igualdade Salarial", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm" },
    ],
    note: "O prototipo mostra a primeira porta pratica, nao promete resolver o caso sozinha.",
  },
  psicologica: {
    steps: [
      "Violencia psicologica tambem e violencia contra a mulher.",
      "A linguagem do app ajuda a nomear o que esta acontecendo sem juridiquês.",
      "Depois, a rota pratica pode passar por Ligue 180, acolhimento psicossocial e Defensoria.",
    ],
    documents: ["Registros e mensagens podem ajudar se a mulher tiver", "Documento pessoal quando houver atendimento"],
    sources: [
      { label: "Lei 14.188/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/L14188.htm" },
      { label: "Centro Cora Coralina", url: "https://www.goiania.go.gov.br/semasdh/centro-de-referencia-cora-coralina/" },
    ],
    note: "Nem toda violencia deixa marca fisica. O app precisa comunicar isso com clareza.",
  },
};

const resourceDirectory = {
  benefits: [
    {
      id: "benefits-gov",
      serviceId: "benefits",
      title: "Conta Gov.br",
      subtitle: "Conta unica para entrar em varios servicos publicos",
      platform: "Gov.br",
      where: "Conta Gov.br + apps conectados",
      steps: ["Criar a conta", "Aprender a recuperar acesso", "Usar a mesma conta em outros apps publicos"],
      documents: ["CPF", "Celular com internet", "Dados pessoais basicos"],
      sources: [{ label: "Portal Gov.br", url: "https://www.gov.br/pt-br" }],
    },
    {
      id: "benefits-menstrual",
      serviceId: "benefits",
      title: "Dignidade Menstrual",
      subtitle: "Beneficio orientado por criterio e retirada organizada",
      platform: "Meu SUS Digital + Dignidade Menstrual",
      where: "Meu SUS Digital + orientacao de retirada",
      steps: ["Ver elegibilidade", "Consultar a orientacao oficial", "Organizar retirada quando couber"],
      documents: ["CPF", "CadUnico quando aplicavel", "Documento pessoal"],
      sources: [
        { label: "Programa Dignidade Menstrual", url: "https://www.gov.br/mulheres/pt-br/acesso-a-informacao/acoes-e-programas/dignidade-menstrual" },
        { label: "Retirada via MDS", url: "https://www.gov.br/mds/pt-br/noticias-e-conteudos/desenvolvimento-social/noticias-desenvolvimento-social/programa-de-promocao-e-protecao-da-dignidade-menstrual-garante-absorventes-a-pessoas-inscritas-no-cadastro-unico" },
      ],
    },
    {
      id: "benefits-social",
      serviceId: "benefits",
      title: "Goias Por Elas",
      subtitle: "Protecao e renda andando juntas",
      platform: "Goias Por Elas",
      where: "Goias Por Elas",
      steps: ["Entender se a situacao combina com a politica", "Organizar documentos", "Conectar beneficio com autonomia"],
      documents: ["Documento pessoal", "Comprovacoes que o programa pedir"],
      sources: [{ label: "Goias Por Elas", url: "https://goias.gov.br/social/goias-por-elas/" }],
    },
  ],
  work: [
    {
      id: "work-qualifica",
      serviceId: "work",
      title: "Qualifica Goias",
      subtitle: "Cursos gratuitos para empregabilidade e autonomia",
      platform: "Qualifica Goias",
      where: "Qualifica Goias",
      steps: ["Buscar curso", "Entender criterio de inscricao", "Acompanhar a jornada de formacao"],
      documents: ["CPF", "Documento pessoal", "Comprovacoes da inscricao"],
      sources: [{ label: "Qualifica Goias", url: "https://goias.gov.br/social/qualificacao-profissional/" }],
    },
    {
      id: "work-mulheres-mil",
      serviceId: "work",
      title: "Mulheres Mil",
      subtitle: "Qualificacao e inclusao produtiva com foco em mulheres",
      platform: "Mulheres Mil",
      where: "Mulheres Mil",
      steps: ["Descobrir turma ou oferta", "Entender perfil do programa", "Se inscrever sem depender de linguagem burocratica"],
      documents: ["CPF", "Documento pessoal", "Dados pedidos pela oferta"],
      sources: [{ label: "Programa Mulheres Mil", url: "https://portal.mec.gov.br/programa-mulheres-mil" }],
    },
    {
      id: "work-credito",
      serviceId: "work",
      title: "Credito Social",
      subtitle: "Formacao, renda e apoio financeiro em uma mesma conversa",
      platform: "Credito Social",
      where: "Credito Social + GoiasFomento",
      steps: ["Separar credito de curso", "Entender o apoio disponivel", "Montar uma proxima acao objetiva"],
      documents: ["CPF", "Documento pessoal", "Informacoes do negocio quando houver"],
      sources: [
        { label: "Credito Social", url: "https://goias.gov.br/social/programa-credito-social/" },
        { label: "GoiasFomento para mulheres", url: "https://goias.gov.br/casacivil/goiasfomento-oferece-credito-especial-para-mulheres-empreendedoras/" },
      ],
    },
  ],
  health: [
    {
      id: "health-sus",
      serviceId: "health",
      title: "Meu SUS Digital",
      subtitle: "Porta digital principal para saude",
      platform: "Meu SUS Digital",
      where: "Meu SUS Digital",
      steps: ["Abrir o app correto", "Reconhecer a entrada oficial", "Usar a plataforma com seguranca"],
      documents: ["CPF", "Conta Gov.br quando aplicavel"],
      sources: [{ label: "Meu SUS Digital", url: "https://www.gov.br/saude/pt-br/composicao/seidigi/meususdigital" }],
    },
    {
      id: "health-local",
      serviceId: "health",
      title: "Teleconsulta Goiania",
      subtitle: "Atendimento digital local para reduzir friccao",
      platform: "Teleconsulta Goiania + Saude Facil",
      where: "Teleconsulta Goiania + Saude Facil",
      steps: ["Descobrir a rota local", "Entender o que o atendimento resolve", "Levar a mulher ate o servico certo"],
      documents: ["CPF", "Dados basicos do atendimento"],
      sources: [
        { label: "Teleconsulta Goiania", url: "https://www.goiania.go.gov.br/sing_servicos/central-de-atendimento-ao-cidadao-teleconsulta-de-goiania/" },
        { label: "Saude Facil Goiania", url: "https://saude.goiania.go.gov.br/_servicos/_prefeitura-lanca-aplicativo-para-agilizar-agendamento-de-consultas/" },
      ],
    },
    {
      id: "health-hemu",
      serviceId: "health",
      title: "HEMU",
      subtitle: "Referencia em saude da mulher em Goias",
      platform: "HEMU",
      where: "HEMU",
      steps: ["Reconhecer quando a demanda e especializada", "Entender a referencia correta", "Reduzir medo institucional"],
      documents: ["Documento pessoal quando solicitado", "Encaminhamentos se existirem"],
      sources: [{ label: "HEMU", url: "https://goias.gov.br/saude/hemu/" }],
    },
  ],
  protection: [
    {
      id: "protection-180",
      serviceId: "protection",
      title: "Ligue 180",
      subtitle: "Orientacao, acolhimento e encaminhamento nacional",
      platform: "Ligue 180",
      where: "Ligue 180",
      steps: ["Buscar orientacao inicial", "Entender o risco", "Conectar com a rede local"],
      documents: ["Nao exige dominar linguagem juridica"],
      sources: [{ label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" }],
    },
    {
      id: "protection-cora",
      serviceId: "protection",
      title: "Centro Cora Coralina",
      subtitle: "Acolhimento social, psicologico e orientacao juridica",
      platform: "Centro Cora Coralina",
      where: "Centro Cora Coralina",
      steps: ["Identificar se o caso e de continuidade e apoio", "Chegar ao servico com menos medo", "Seguir em acompanhamento"],
      documents: ["Documento pessoal quando houver atendimento"],
      sources: [{ label: "Centro Cora Coralina", url: "https://www.goiania.go.gov.br/semasdh/centro-de-referencia-cora-coralina/" }],
    },
    {
      id: "protection-abrigo",
      serviceId: "protection",
      title: "Casa Abrigo Sempre Viva",
      subtitle: "Acolhimento sigiloso em risco de morte",
      platform: "Casa Abrigo Sempre Viva",
      where: "Encaminhamento institucional",
      steps: ["Entender que a entrada pode depender de encaminhamento", "Reduzir tempo de busca", "Conectar servico e seguranca"],
      documents: ["Documento pessoal se for seguro", "Informacoes sobre dependentes quando houver"],
      sources: [{ label: "Casa Abrigo Sempre Viva", url: "https://www.goiania.go.gov.br/sing_servicos/acolhimento-de-mulheres-vitimas-de-violencia-domestica-e-ou-familiar/" }],
    },
  ],
  rights: [
    {
      id: "rights-maria",
      serviceId: "rights",
      title: "Lei Maria da Penha",
      subtitle: "Protecao contra violencia domestica e familiar",
      platform: "Rede de protecao e orientacao",
      where: "Ligue 180 + rede local",
      steps: ["Traduzir a lei em necessidade real", "Mostrar a primeira porta de entrada", "Conectar com rede integrada"],
      documents: ["A mulher nao precisa dominar linguagem juridica para pedir ajuda"],
      sources: [{ label: "Lei Maria da Penha", url: "https://www.planalto.gov.br/ccivil_03/_Ato2004-2006/2006/Lei/L11340.htm" }],
    },
    {
      id: "rights-salario",
      serviceId: "rights",
      title: "Igualdade Salarial",
      subtitle: "Direito a criterios remuneratorios justos",
      platform: "Trabalho formal + orientacao trabalhista",
      where: "Carteira de Trabalho Digital + orientacao",
      steps: ["Nomear o direito", "Ligar o direito a uma plataforma util", "Organizar a proxima acao"],
      documents: ["Dados do trabalho quando existirem"],
      sources: [{ label: "Lei de Igualdade Salarial", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm" }],
    },
    {
      id: "rights-cuidado",
      serviceId: "rights",
      title: "Plano Nacional de Cuidados",
      subtitle: "Reconhece sobrecarga de cuidado e barreiras reais",
      platform: "Politicas de cuidado e rede de apoio",
      where: "Rede de assistencia e politicas de cuidado",
      steps: ["Nomear a barreira de tempo", "Conectar cuidado com acesso digital", "Organizar apoio realista"],
      documents: ["Nao exige documento especifico para entendimento do direito"],
      sources: [{ label: "Plano Nacional de Cuidados", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/Lei/L15069.htm" }],
    },
  ],
};

// Complementa o prototipo com conteudo adicional auditado em fontes oficiais federais,
// estaduais e municipais, sem alterar a estrutura principal da experiencia.
const benefitsTrack = tracks.find((track) => track.id === "benefits");
const workTrack = tracks.find((track) => track.id === "work");
const healthTrack = tracks.find((track) => track.id === "health");
const protectionTrack = tracks.find((track) => track.id === "protection");
const rightsTrack = tracks.find((track) => track.id === "rights");

benefitsTrack?.rights.push(
  {
    title: "Cadastro Unico atualizado",
    simple: "Cadastro Unico atualizado ajuda a abrir e manter acesso a varios programas sociais.",
    where: "Cadastro Unico + CRAS/posto local + app oficial",
    steps: [
      "Veja se a familia ja esta inscrita ou precisa se cadastrar.",
      "Use o app oficial para consultar comprovante e integrantes da familia.",
      "Se houver mudanca de renda, endereco ou composicao familiar, procure a atualizacao cadastral no municipio.",
    ],
    documents: ["CPF de todas as pessoas da familia quando possivel", "Comprovante de residencia de preferencia", "Documento pessoal do responsavel familiar"],
    sources: [
      { label: "Cadastro Unico app oficial", url: "https://www.gov.br/pt-br/apps/cad" },
      { label: "Emitir comprovante do Cadastro Unico", url: "https://www.gov.br/pt-br/servicos/emitir-comprovante-do-cadastro-unico" },
    ],
    note: "A inscricao e a atualizacao cadastral dependem do atendimento municipal. O app ajuda a chegar preparada.",
  },
  {
    title: "Goias Por Elas",
    simple: "Em Goias, o programa Goias Por Elas transfere renda para mulheres com medida protetiva ativa e selecao via CadUnico.",
    where: "Goias Por Elas + CadUnico + medida protetiva ativa",
    steps: [
      "Confirme se existe medida protetiva ativa.",
      "Verifique a situacao no Cadastro Unico.",
      "Use os canais oficiais do Governo de Goias para entender se o municipio esta contemplado e como funciona a selecao.",
    ],
    documents: ["CPF", "Comprovante ou dados da medida protetiva ativa", "Dados do Cadastro Unico"],
    sources: [
      { label: "Goias Por Elas", url: "https://goias.gov.br/social/goias-por-elas/" },
      { label: "Noticia oficial sobre criterios do Goias Por Elas", url: "https://goias.gov.br/goias-por-elas-contempla-novas-beneficiarias-em-16-municipios-goianos/" },
    ],
    note: "A selecao e territorial. O programa nao atende automaticamente toda mulher em violencia no estado.",
  },
);

workTrack?.rights.push(
  {
    title: "Carteira de Trabalho Digital",
    simple: "A Carteira de Trabalho Digital ajuda a acompanhar a vida laboral e a acessar direitos do trabalho formal.",
    where: "Carteira de Trabalho Digital + gov.br",
    steps: [
      "Entre pelo app oficial ou pela versao web da Carteira de Trabalho Digital.",
      "Use o CPF e a conta gov.br para acesso.",
      "Confira contratos, dados laborais e servicos relacionados ao trabalho.",
    ],
    documents: ["CPF", "Conta gov.br"],
    sources: [
      { label: "Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/apps/ctps-digital" },
      { label: "Obter a Carteira de Trabalho", url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho" },
    ],
    note: "A CTPS Digital nao substitui orientacao juridica, mas encurta muito o primeiro acesso ao universo do trabalho formal.",
  },
  {
    title: "Cursos para mulheres em Goiania",
    simple: "Goiânia tem oferta oficial de capacitacao para mulheres, com foco em autonomia e vulnerabilidade social.",
    where: "Centro de Formacao da Mulher",
    steps: [
      "Consulte os cursos divulgados pela Prefeitura de Goiania.",
      "Veja as exigencias da turma disponivel.",
      "Organize os documentos e acompanhe os canais oficiais de inscricao.",
    ],
    documents: ["CPF", "Documento pessoal", "Documentos especificos do curso quando forem exigidos"],
    sources: [{ label: "Centro de Formacao da Mulher", url: "https://www.goiania.go.gov.br/sing_servicos/cursos-de-capacitacao-para-mulheres/" }],
    note: "A disponibilidade depende das turmas abertas. O app ajuda a reduzir perda de oportunidade por falta de informacao.",
  },
);

healthTrack?.rights.push(
  {
    title: "Violencia sexual exige acolhimento rapido",
    simple: "Em Goias, o HEMU tem atendimento especializado e humanizado para mulheres vitimas de violencia sexual.",
    where: "HEMU + rede de saude + Sala Lilas",
    steps: [
      "Procure atendimento o quanto antes para cuidados de saude e orientacoes legais.",
      "No HEMU, o atendimento pode acontecer por busca espontanea ou por encaminhamento.",
      "Use a rede local para apoio psicologico, social e de seguranca quando necessario.",
    ],
    documents: ["Documento pessoal se houver", "Encaminhamento quando existir", "A mulher nao precisa esperar reunir tudo para buscar cuidado"],
    sources: [
      { label: "HEMU", url: "https://goias.gov.br/saude/hemu/" },
      { label: "Atendimento especializado em violencia sexual no HEMU", url: "https://goias.gov.br/saude/governo-de-goias-atende-vitimas-de-violencia-sexual-com-servico-especializado/" },
      { label: "Sala Lilas", url: "https://goias.gov.br/policiacientifica/sala-lilas/" },
    ],
    note: "A prioridade e o cuidado e a protecao. A mulher nao precisa dominar termos tecnicos para ser acolhida.",
  },
);

protectionTrack?.rights.push(
  {
    title: "App Mulher Segura",
    simple: "No Estado de Goias, o App Mulher Segura permite comunicar violencia, acionar emergencia e localizar delegacias e batalhoes proximos.",
    where: "App Mulher Segura + rede estadual de seguranca",
    steps: [
      "Baixe ou abra a pagina oficial do app.",
      "Use o aplicativo para acesso direto aos servicos estaduais de seguranca.",
      "Em risco imediato, priorize o acionamento da emergencia.",
    ],
    documents: ["Celular com internet", "Dados pessoais que o app solicitar"],
    sources: [
      { label: "Mulher Segura - SSP GO", url: "https://goias.gov.br/seguranca/mulher-segura/" },
      { label: "Ligar 190 em emergencia", url: "tel:190" },
    ],
    note: "O aplicativo e complementar. Em emergencia, a rota mais curta continua sendo o acionamento imediato da policia.",
  },
  {
    title: "Acolhimento psicossocial e juridico em Goiania",
    simple: "O Centro de Referencia da Mulher Cora Coralina atende mulheres em situacao de violencia com acolhimento psicologico, social e orientacao juridica.",
    where: "Centro Cora Coralina",
    steps: [
      "Use a pagina oficial para entender o servico municipal.",
      "Chegue ao atendimento sem esperar dominar linguagem juridica.",
      "Siga o acompanhamento para apoio continuado, nao apenas para o momento da crise.",
    ],
    documents: ["Documento pessoal quando houver atendimento", "Registros e comprovantes apenas se a mulher tiver e se for seguro levar"],
    sources: [
      { label: "Centro Cora Coralina", url: "https://www.goiania.go.gov.br/semasdh/centro-de-referencia-cora-coralina/" },
      { label: "Denuncia de violencia contra a mulher - SEMASDH", url: "https://www.goiania.go.gov.br/semasdh/nucleo-especializado-de-atendimento-a-servidora/denuncia-violencia-contra-a-mulher/" },
    ],
    note: "Nem todo caso comeca em emergencia. O centro municipal ajuda especialmente na continuidade do cuidado.",
  },
);

rightsTrack?.rights.push(
  {
    title: "Feminicidio",
    simple: "Feminicidio e a qualificacao do homicidio praticado contra a mulher por razoes da condicao de sexo feminino.",
    where: "Lei federal + rede de protecao + canais de emergencia",
    steps: [
      "Em risco letal, a prioridade e o acionamento imediato da emergencia.",
      "Depois da crise, a rede oficial ajuda a proteger, registrar e acompanhar.",
      "O app traduz a lei em urgencia pratica: nao espere a violencia piorar para buscar ajuda.",
    ],
    documents: ["Documento pessoal quando houver atendimento", "Registros apenas se existirem e se forem seguros"],
    sources: [
      { label: "Lei do Feminicidio - Lei 13.104/2015", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13104.htm" },
      { label: "Pacto Nacional de Prevencao aos Feminicidios", url: "https://www.gov.br/mulheres/pt-br/acesso-a-informacao/acoes-e-programas/pacto-nacional-de-prevencao-aos-feminicidios" },
      { label: "Ligar 190 em emergencia", url: "tel:190" },
    ],
    note: "O direito existe para proteger a vida. O app nao substitui atendimento emergencial.",
  },
  {
    title: "Importunacao sexual e crime",
    simple: "Importunacao sexual e crime e a mulher pode buscar acolhimento, registro e orientacao oficial.",
    where: "Lei federal + delegacia + rede de protecao",
    steps: [
      "Busque um local seguro e acione ajuda se houver risco.",
      "Considere registrar o ocorrido na rede policial e buscar apoio psicossocial.",
      "Se houver violencia sexual, o cuidado em saude tambem pode ser urgente.",
    ],
    documents: ["Documento pessoal quando houver atendimento", "Registros e testemunhas somente se existirem"],
    sources: [
      { label: "Lei 13.718/2018", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13718.htm" },
      { label: "Delegacias Especializadas PCGO", url: "https://www.goias.gov.br/policiacivil/delegacias-especializadas/" },
      { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
    ],
    note: "A estrategia muda conforme o caso concreto. O app aponta portas iniciais, nao substitui rede juridica ou policial.",
  },
  {
    title: "Moradia prioritaria em Goiania",
    simple: "Em Goiania, a lei reserva 5% das unidades de programas habitacionais municipais para mulheres vitimas de violencia, trafico de pessoas ou exploracao sexual.",
    where: "Programas habitacionais do municipio de Goiania",
    steps: [
      "Confirme se o caso se enquadra nas hipoteses previstas em lei.",
      "Organize documentos sobre a situacao de violencia e os criterios do programa habitacional.",
      "Use os canais municipais para entender edital, fila ou inscricao quando houver oferta.",
    ],
    documents: ["Documento pessoal", "Comprovacoes do caso quando o programa exigir", "Documentos de inscricao habitacional quando houver"],
    sources: [
      { label: "Lei 10.994/2023 - Goiânia", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230717_000010994.html" },
      { label: "Lei 10.887/2023 - consolidacao municipal", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230105_000010887.html" },
    ],
    note: "Reserva legal nao significa entrega imediata de unidade. A aplicacao depende dos programas habitacionais e de seus criterios.",
  },
  {
    title: "Lei municipal de enfrentamento em Goiania",
    simple: "Goiânia consolidou diretrizes municipais de enfrentamento a violencia contra a mulher e fortalecimento da rede local.",
    where: "Lei 10.887/2023 + rede municipal",
    steps: [
      "Use a legislacao municipal para entender que o municipio tambem tem dever de acolher, informar e articular servicos.",
      "Busque atendimento psicologico, juridico, social e de saude na rede local quando precisar.",
      "Se a violencia gerar dano fisico estetico, existe ainda regime especial de atendimento em saude e referencia cirurgica no municipio.",
    ],
    documents: ["Documento pessoal quando houver atendimento", "Registros e laudos quando o servico de saude exigir"],
    sources: [
      { label: "Lei 10.887/2023 - consolidacao goianiense", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230105_000010887.html" },
      { label: "Lei 10.996/2023 - atendimento especial em saude", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230717_000010996.html" },
      { label: "Lei 10.725/2022 - revogada pela 10.887/2023", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2022/lo_20220103_000010725.html" },
    ],
    note: "A Lei 10.725/2022 foi revogada, na integra, pela Lei 10.887/2023. O app precisa sempre mostrar a norma vigente.",
  },
);

quickAnswers.push(
  {
    id: "cadunico-comprovante",
    serviceId: "benefits",
    title: "Quero tirar comprovante do Cadastro Unico",
    simple: "O comprovante pode ser emitido pelo app oficial do Cadastro Unico ou pela internet.",
    platform: "Cadastro Unico",
    where: "App Cadastro Unico + posto municipal quando precisar atualizar",
    keywords: ["cadunico", "comprovante", "nis", "cadastro unico", "app cadastro unico"],
  },
  {
    id: "bolsa-familia",
    serviceId: "benefits",
    title: "Quero saber do Bolsa Familia",
    simple: "Bolsa Familia depende de regras do programa e do Cadastro Unico. O caminho oficial passa pelo MDS e pelo cadastro atualizado.",
    platform: "Bolsa Familia + Cadastro Unico",
    where: "MDS + Cadastro Unico",
    keywords: ["bolsa familia", "beneficio", "renda", "cadunico"],
  },
  {
    id: "goias-por-elas",
    serviceId: "benefits",
    title: "Tenho medida protetiva e preciso de renda",
    simple: "No Estado de Goias, o Goias Por Elas atende mulheres com medida protetiva ativa e selecao via CadUnico.",
    platform: "Goias Por Elas",
    where: "Goias Por Elas + CadUnico",
    keywords: ["goias por elas", "medida protetiva", "renda", "auxilio goias"],
  },
  {
    id: "ctps-digital",
    serviceId: "work",
    title: "Quero abrir a Carteira de Trabalho Digital",
    simple: "A CTPS Digital ajuda a acompanhar contratos e a vida laboral com acesso por CPF e gov.br.",
    platform: "Carteira de Trabalho Digital",
    where: "App oficial CTPS Digital + gov.br",
    keywords: ["ctps", "carteira digital", "carteira de trabalho", "trabalho formal"],
  },
  {
    id: "curso-mulher-goiania",
    serviceId: "work",
    title: "Quero curso para mulheres em Goiania",
    simple: "O Centro de Formacao da Mulher e a porta municipal mais direta para cursos de capacitacao voltados a mulheres.",
    platform: "Centro de Formacao da Mulher",
    where: "Prefeitura de Goiania",
    keywords: ["curso mulher goiania", "centro de formacao da mulher", "capacitacao mulheres"],
  },
  {
    id: "saude-facil",
    serviceId: "health",
    title: "Quero agendar consulta em Goiania",
    simple: "Em Goiania, o Saude Facil e a Teleconsulta ajudam a reduzir deslocamento e fila para servicos locais.",
    platform: "Saude Facil + Teleconsulta Goiania",
    where: "Saude Facil + Teleconsulta",
    keywords: ["saude facil", "agendar consulta", "goiania", "teleconsulta"],
  },
  {
    id: "violencia-sexual-saude",
    serviceId: "health",
    title: "Sofri violencia sexual e preciso de atendimento",
    simple: "O HEMU tem atendimento especializado e humanizado para vitimas de violencia sexual em Goias.",
    platform: "HEMU",
    where: "HEMU + rede de saude + Sala Lilas",
    keywords: ["violencia sexual", "estupro", "hemu", "sala lilas", "atendimento urgente"],
  },
  {
    id: "app-mulher-segura",
    serviceId: "protection",
    title: "Quero usar o App Mulher Segura",
    simple: "O App Mulher Segura permite comunicar violencia, acionar emergencia e localizar apoio em Goias.",
    platform: "Mulher Segura",
    where: "App Mulher Segura + rede estadual",
    keywords: ["mulher segura", "app mulher segura", "emergencia", "goias"],
  },
  {
    id: "cora-coralina-ajuda",
    serviceId: "protection",
    title: "Quero apoio psicologico e juridico em Goiania",
    simple: "O Centro Cora Coralina oferece acolhimento social, psicologico e orientacao juridica para mulheres em situacao de violencia.",
    platform: "Centro Cora Coralina",
    where: "Centro Cora Coralina",
    keywords: ["cora coralina", "acolhimento", "psicologico", "juridico", "goiania"],
  },
  {
    id: "importunacao-sexual",
    serviceId: "rights",
    title: "Importunacao sexual e crime?",
    simple: "Sim. A Lei 13.718/2018 trata de importunacao sexual e outros crimes sexuais.",
    platform: "Lei 13.718/2018 + rede de protecao",
    where: "Delegacia + Ligue 180 + atendimento em saude quando necessario",
    keywords: ["importunacao sexual", "crime sexual", "assedio", "direito"],
  },
  {
    id: "moradia-protecao",
    serviceId: "rights",
    title: "Existe moradia prioritaria em Goiania para mulher em violencia?",
    simple: "Ha reserva legal de 5% das unidades em programas habitacionais do municipio para mulheres em situacoes especificas de violencia.",
    platform: "Lei 10.994/2023 - Goiânia",
    where: "Programas habitacionais do municipio",
    keywords: ["moradia", "habitacao", "violencia domestica", "goiania", "10.994"],
  },
);

Object.assign(answerDetails, {
  "cadunico-comprovante": {
    steps: [
      "Abra o app oficial do Cadastro Unico ou a emissao de comprovante pela internet.",
      "Consulte o comprovante e veja dados como NIS, codigo familiar e ultima atualizacao.",
      "Se o cadastro estiver desatualizado, procure o atendimento municipal do Cadastro Unico.",
    ],
    documents: ["CPF do responsavel familiar", "Dados da familia quando precisar atualizar", "Comprovante de residencia de preferencia"],
    sources: [
      { label: "Cadastro Unico app oficial", url: "https://www.gov.br/pt-br/apps/cad" },
      { label: "Emitir comprovante do Cadastro Unico", url: "https://www.gov.br/pt-br/servicos/emitir-comprovante-do-cadastro-unico" },
    ],
    note: "O app ajuda na consulta e comprovante. A inscricao e a atualizacao continuam vinculadas ao atendimento municipal.",
  },
  "bolsa-familia": {
    steps: [
      "Confirme se a familia esta no Cadastro Unico e se os dados estao atualizados.",
      "Use os canais oficiais do MDS para entender regras, informes e calendario.",
      "Se houver duvida de cadastro, comece pelo Cadastro Unico antes de procurar outros apps.",
    ],
    documents: ["CPF", "Dados do Cadastro Unico", "Documentos da familia quando houver atendimento presencial"],
    sources: [
      { label: "Informes oficiais do Bolsa Familia", url: "https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/informes" },
      { label: "Cadastro Unico", url: "https://www.gov.br/pt-br/apps/cad" },
    ],
    note: "O programa depende das regras vigentes e da situacao cadastral da familia. O app nao promete concessao automatica.",
  },
  "goias-por-elas": {
    steps: [
      "Confirme se existe medida protetiva ativa.",
      "Veja se o Cadastro Unico esta regular.",
      "Use os canais do Governo de Goias para entender se ha selecao no municipio e como funciona o pagamento.",
    ],
    documents: ["CPF", "Dados do CadUnico", "Informacao ou comprovacao da medida protetiva ativa"],
    sources: [
      { label: "Goias Por Elas", url: "https://goias.gov.br/social/goias-por-elas/" },
      { label: "Criterios e alcance do Goias Por Elas", url: "https://goias.gov.br/goias-por-elas-contempla-novas-beneficiarias-em-16-municipios-goianos/" },
    ],
    note: "A entrada depende dos criterios do programa e da selecao territorial. A politica combina protecao e autonomia economica.",
  },
  "ctps-digital": {
    steps: [
      "Baixe a Carteira de Trabalho Digital ou use a versao web oficial.",
      "Acesse com CPF e conta gov.br.",
      "Consulte contratos, dados da vida laboral e servicos relacionados ao trabalho.",
    ],
    documents: ["CPF", "Conta gov.br"],
    sources: [
      { label: "Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/apps/ctps-digital" },
      { label: "Obter a Carteira de Trabalho", url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho" },
    ],
    note: "A CTPS Digital e uma porta importante para emprego formal e direitos trabalhistas.",
  },
  "curso-mulher-goiania": {
    steps: [
      "Abra a pagina oficial do Centro de Formacao da Mulher.",
      "Veja as turmas disponiveis e os criterios do curso.",
      "Organize os documentos pedidos e acompanhe os canais oficiais da Prefeitura.",
    ],
    documents: ["CPF", "Documento pessoal", "Documentos especificos da turma quando houver"],
    sources: [{ label: "Centro de Formacao da Mulher", url: "https://www.goiania.go.gov.br/sing_servicos/cursos-de-capacitacao-para-mulheres/" }],
    note: "Os cursos dependem de oferta ativa. O app ajuda a transformar oportunidade em passo concreto.",
  },
  "saude-facil": {
    steps: [
      "Abra o canal oficial do Saude Facil ou da Teleconsulta Goiania.",
      "Veja qual servico resolve melhor sua necessidade agora.",
      "Acompanhe o agendamento ou o atendimento local sem se perder em varios sites.",
    ],
    documents: ["CPF", "Celular com internet", "Dados do atendimento quando o servico pedir"],
    sources: [
      { label: "Saude Facil Goiania", url: "https://saude.goiania.go.gov.br/_servicos/_prefeitura-lanca-aplicativo-para-agilizar-agendamento-de-consultas/" },
      { label: "Teleconsulta Goiania", url: "https://www.goiania.go.gov.br/sing_servicos/central-de-atendimento-ao-cidadao-teleconsulta-de-goiania/" },
    ],
    note: "A rota local muda conforme a necessidade. O objetivo e reduzir atrito no acesso a saude municipal.",
  },
  "violencia-sexual-saude": {
    steps: [
      "Procure atendimento o quanto antes para cuidado, profilaxia e acolhimento.",
      "O HEMU atende mulheres vitimas de violencia sexual por busca espontanea ou encaminhamento.",
      "Se for necessario, conecte o cuidado com delegacia, Ligue 180 e apoio psicossocial.",
    ],
    documents: ["Documento pessoal se houver", "Encaminhamento quando existir", "A mulher nao precisa esperar reunir documentos para buscar cuidado"],
    sources: [
      { label: "HEMU", url: "https://goias.gov.br/saude/hemu/" },
      { label: "Atendimento especializado em violencia sexual", url: "https://goias.gov.br/saude/governo-de-goias-atende-vitimas-de-violencia-sexual-com-servico-especializado/" },
      { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
    ],
    note: "Em casos de violencia sexual, o tempo do atendimento pode ser decisivo para saude e protecao.",
  },
  "app-mulher-segura": {
    steps: [
      "Abra a pagina oficial do App Mulher Segura.",
      "Use o aplicativo para comunicar violencia, acionar emergencia e localizar delegacias e batalhoes proximos.",
      "Em risco imediato, nao espere outras etapas: use a emergencia.",
    ],
    documents: ["Celular com internet", "Dados solicitados pelo app quando houver cadastro"],
    sources: [
      { label: "Mulher Segura - SSP GO", url: "https://goias.gov.br/seguranca/mulher-segura/" },
      { label: "Ligar 190 em emergencia", url: "tel:190" },
    ],
    note: "O aplicativo e um atalho util, mas nao substitui o acionamento imediato da emergencia quando houver risco atual.",
  },
  "cora-coralina-ajuda": {
    steps: [
      "Use a pagina oficial para identificar o Centro Cora Coralina como porta municipal de acolhimento.",
      "Chegue ao servico mesmo sem dominar linguagem juridica.",
      "Acompanhe o atendimento psicologico, social e juridico conforme a necessidade.",
    ],
    documents: ["Documento pessoal quando houver atendimento", "Registros apenas se existirem e se for seguro levar"],
    sources: [
      { label: "Centro Cora Coralina", url: "https://www.goiania.go.gov.br/semasdh/centro-de-referencia-cora-coralina/" },
      { label: "Casa Abrigo Sempre Viva", url: "https://www.goiania.go.gov.br/sing_servicos/acolhimento-de-mulheres-vitimas-de-violencia-domestica-e-ou-familiar/" },
    ],
    note: "Nem todo atendimento precisa comecar em delegacia. A rede psicossocial municipal e parte central da protecao.",
  },
  "importunacao-sexual": {
    steps: [
      "Busque um local seguro e acolhimento imediato se precisar.",
      "Considere registrar o fato na rede policial e acionar o Ligue 180 para orientacao.",
      "Se houver necessidade de cuidado em saude, procure a rede de saude sem demora.",
    ],
    documents: ["Documento pessoal quando houver atendimento", "Registros e testemunhas apenas se existirem"],
    sources: [
      { label: "Lei 13.718/2018", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13718.htm" },
      { label: "Delegacias Especializadas PCGO", url: "https://www.goias.gov.br/policiacivil/delegacias-especializadas/" },
      { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
    ],
    note: "A resposta pratica depende do caso concreto. O app aponta portas iniciais e fontes oficiais.",
  },
  "moradia-protecao": {
    steps: [
      "Veja se o caso se enquadra nas hipoteses da lei municipal.",
      "Organize documentos de inscricao habitacional e da situacao de violencia quando forem exigidos.",
      "Acompanhe os programas habitacionais do municipio e os criterios de selecao.",
    ],
    documents: ["Documento pessoal", "Documentos de inscricao habitacional quando houver", "Comprovacoes do caso quando o programa exigir"],
    sources: [
      { label: "Lei 10.994/2023 - Goiânia", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230717_000010994.html" },
      { label: "Lei 10.887/2023 - consolidacao municipal", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230105_000010887.html" },
    ],
    note: "A lei cria reserva legal, nao garantia automatica de unidade habitacional imediata.",
  },
});

resourceDirectory.benefits.push(
  {
    id: "benefits-inss",
    serviceId: "benefits",
    title: "Meu INSS",
    subtitle: "Extratos, requerimentos e acompanhamento digital de servicos previdenciarios",
    platform: "Meu INSS",
    where: "Meu INSS + gov.br",
    steps: ["Abrir o Meu INSS", "Entrar com gov.br", "Consultar extratos, pedidos e beneficios"],
    documents: ["CPF", "Conta gov.br", "Documentos do requerimento quando o servico pedir"],
    sources: [{ label: "Meu INSS - servicos digitais", url: "https://www.gov.br/pt-br/temas/meu-inss" }],
    note: "O portal ajuda a acompanhar servicos previdenciarios sem depender de varios canais ao mesmo tempo.",
  },
  {
    id: "benefits-cadunico",
    serviceId: "benefits",
    title: "Cadastro Unico",
    subtitle: "Consulta, comprovante e acompanhamento do cadastro social da familia",
    platform: "Cadastro Unico",
    where: "App oficial + atendimento municipal",
    steps: ["Abrir o app oficial", "Ver comprovante e dados da familia", "Atualizar cadastro no municipio se necessario"],
    documents: ["CPF do responsavel familiar", "Documentos da familia quando houver atualizacao", "Comprovante de residencia de preferencia"],
    sources: [
      { label: "Cadastro Unico app oficial", url: "https://www.gov.br/pt-br/apps/cad" },
      { label: "Emitir comprovante do Cadastro Unico", url: "https://www.gov.br/pt-br/servicos/emitir-comprovante-do-cadastro-unico" },
    ],
  },
  {
    id: "benefits-bolsa",
    serviceId: "benefits",
    title: "Bolsa Familia",
    subtitle: "Programa federal vinculado a regras vigentes e ao Cadastro Unico",
    platform: "Bolsa Familia + Cadastro Unico",
    where: "MDS + Cadastro Unico",
    steps: ["Entender a regra oficial", "Conferir o Cadastro Unico", "Acompanhar informes e calendario oficiais"],
    documents: ["CPF", "Dados do Cadastro Unico", "Documentos da familia quando houver atendimento"],
    sources: [
      { label: "Informes oficiais do Bolsa Familia", url: "https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/informes" },
      { label: "Cadastro Unico", url: "https://www.gov.br/pt-br/apps/cad" },
    ],
  },
);

resourceDirectory.work.push(
  {
    id: "work-ctps",
    serviceId: "work",
    title: "Carteira de Trabalho Digital",
    subtitle: "Porta digital para acompanhar contratos e direitos do trabalho formal",
    platform: "Carteira de Trabalho Digital",
    where: "App oficial CTPS Digital",
    steps: ["Baixar ou abrir a CTPS Digital", "Entrar com CPF e gov.br", "Consultar a vida laboral"],
    documents: ["CPF", "Conta gov.br"],
    sources: [
      { label: "Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/apps/ctps-digital" },
      { label: "Obter a Carteira de Trabalho", url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho" },
    ],
  },
  {
    id: "work-goiania-cursos",
    serviceId: "work",
    title: "Centro de Formacao da Mulher",
    subtitle: "Cursos municipais de capacitacao para mulheres em Goiania",
    platform: "Prefeitura de Goiania",
    where: "Centro de Formacao da Mulher",
    steps: ["Consultar a oferta oficial", "Ver turma e criterios", "Organizar inscricao"],
    documents: ["CPF", "Documento pessoal", "Outros documentos do curso quando houver"],
    sources: [{ label: "Centro de Formacao da Mulher", url: "https://www.goiania.go.gov.br/sing_servicos/cursos-de-capacitacao-para-mulheres/" }],
  },
);

resourceDirectory.health.push(
  {
    id: "health-saude-facil",
    serviceId: "health",
    title: "Saude Facil",
    subtitle: "Canal municipal para agilizar agendamento de consultas e exames em Goiania",
    platform: "Saude Facil",
    where: "Saude Facil Goiania",
    steps: ["Abrir o canal oficial", "Entender o servico local", "Acompanhar agendamento e consulta"],
    documents: ["CPF", "Celular com internet", "Dados do atendimento quando pedidos"],
    sources: [{ label: "Saude Facil Goiania", url: "https://saude.goiania.go.gov.br/_servicos/_prefeitura-lanca-aplicativo-para-agilizar-agendamento-de-consultas/" }],
  },
  {
    id: "health-violencia-sexual",
    serviceId: "health",
    title: "Atendimento a vitimas de violencia sexual",
    subtitle: "Cuidado especializado e humanizado em Goias com porta de entrada oficial",
    platform: "HEMU",
    where: "HEMU + rede de saude",
    steps: ["Buscar atendimento rapido", "Receber cuidado de saude e orientacoes", "Conectar com a rede de protecao se necessario"],
    documents: ["Documento pessoal se houver", "Encaminhamento quando existir"],
    sources: [
      { label: "HEMU", url: "https://goias.gov.br/saude/hemu/" },
      { label: "Atendimento especializado em violencia sexual", url: "https://goias.gov.br/saude/governo-de-goias-atende-vitimas-de-violencia-sexual-com-servico-especializado/" },
    ],
    note: "O cuidado em saude pode ser urgente. O app deve encurtar o tempo ate a porta certa.",
  },
);

resourceDirectory.protection.push(
  {
    id: "protection-app",
    serviceId: "protection",
    title: "App Mulher Segura",
    subtitle: "Acesso direto a servicos de seguranca em Goias para comunicar violencia e localizar apoio",
    platform: "Mulher Segura",
    where: "App Mulher Segura + SSP GO",
    steps: ["Abrir a pagina oficial", "Entender as funcoes do app", "Usar para comunicar violencia e localizar apoio"],
    documents: ["Celular com internet", "Dados solicitados pelo app"],
    sources: [
      { label: "Mulher Segura - SSP GO", url: "https://goias.gov.br/seguranca/mulher-segura/" },
      { label: "Ligar 190 em emergencia", url: "tel:190" },
    ],
  },
  {
    id: "protection-deam",
    serviceId: "protection",
    title: "Delegacias Especializadas",
    subtitle: "Rede policial especializada para atendimento a mulher em Goias",
    platform: "PCGO",
    where: "Delegacias Especializadas",
    steps: ["Identificar a delegacia especializada mais proxima", "Entender o atendimento da rede policial", "Conectar o registro com a rede de protecao quando necessario"],
    documents: ["Documento pessoal quando houver registro", "Registros e provas apenas se existirem"],
    sources: [{ label: "Delegacias Especializadas PCGO", url: "https://www.goias.gov.br/policiacivil/delegacias-especializadas/" }],
  },
  {
    id: "protection-dpe-mpgo",
    serviceId: "protection",
    title: "Defensoria e Ouvidoria das Mulheres",
    subtitle: "Portas oficiais para orientacao juridica, escuta institucional e defesa de direitos em Goias",
    platform: "DPE-GO + MPGO",
    where: "Defensoria Publica + Ouvidoria das Mulheres do MPGO",
    steps: ["Ver qual orgao ajuda melhor no caso", "Buscar orientacao juridica e institucional", "Conectar com a rede local de protecao"],
    documents: ["Documento pessoal quando houver atendimento", "Registros do caso se existirem"],
    sources: [
      { label: "Carta de Servicos DPE-GO", url: "https://www2.defensoria.go.def.br/assets/carta-de-servicos/carta-servicos-2025.pdf" },
      { label: "Ouvidoria das Mulheres MPGO", url: "https://www.mpgo.mp.br/portal/conteudo/ouvidoria-das-mulheres" },
    ],
  },
);

resourceDirectory.rights.push(
  {
    id: "rights-feminicidio",
    serviceId: "rights",
    title: "Lei do Feminicidio",
    subtitle: "Protecao penal reforcada para homicidio contra a mulher por razoes da condicao de sexo feminino",
    platform: "Lei 13.104/2015",
    where: "Emergencia + rede de protecao",
    steps: ["Reconhecer risco letal", "Acionar ajuda imediata", "Usar a rede oficial de protecao e justica"],
    documents: ["Documento pessoal quando houver atendimento", "Registros quando existirem"],
    sources: [
      { label: "Lei 13.104/2015", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13104.htm" },
      { label: "Pacto Nacional de Prevencao aos Feminicidios", url: "https://www.gov.br/mulheres/pt-br/acesso-a-informacao/acoes-e-programas/pacto-nacional-de-prevencao-aos-feminicidios" },
    ],
  },
  {
    id: "rights-psicologica",
    serviceId: "rights",
    title: "Violencia psicologica",
    subtitle: "A Lei 14.188/2021 reconhece e combate a violencia psicologica contra a mulher",
    platform: "Lei 14.188/2021",
    where: "Ligue 180 + acolhimento + rede local",
    steps: ["Nomear a violencia", "Buscar orientacao oficial", "Conectar com acolhimento psicossocial e juridico"],
    documents: ["Registros, mensagens e provas apenas se existirem", "Documento pessoal quando houver atendimento"],
    sources: [
      { label: "Lei 14.188/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/L14188.htm" },
      { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
    ],
  },
  {
    id: "rights-importunacao",
    serviceId: "rights",
    title: "Importunacao sexual",
    subtitle: "Crime previsto em lei, com porta de entrada pratica pela rede de protecao e seguranca",
    platform: "Lei 13.718/2018",
    where: "Delegacia + Ligue 180 + saude quando necessario",
    steps: ["Buscar seguranca", "Registrar e pedir orientacao", "Acionar saude e protecao quando o caso exigir"],
    documents: ["Documento pessoal quando houver atendimento", "Registros e testemunhas se existirem"],
    sources: [
      { label: "Lei 13.718/2018", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13718.htm" },
      { label: "Delegacias Especializadas PCGO", url: "https://www.goias.gov.br/policiacivil/delegacias-especializadas/" },
    ],
  },
  {
    id: "rights-politica",
    serviceId: "rights",
    title: "Violencia politica contra a mulher",
    subtitle: "A Lei 14.192/2021 protege a participacao politica feminina contra intimidacao e ataques",
    platform: "Lei 14.192/2021",
    where: "Ministerio das Mulheres + apoio juridico + canais eleitorais quando couber",
    steps: ["Reconhecer a violencia politica", "Guardar registros quando existirem", "Buscar orientacao juridica e institucional"],
    documents: ["Registros, prints e provas quando existirem", "Documento pessoal"],
    sources: [
      { label: "Lei 14.192/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14192.htm" },
      { label: "Noticias do Ministerio das Mulheres sobre violencia politica", url: "https://www.gov.br/mulheres/pt-br/central-de-conteudos/noticias/2023/abril/autonomia-economica-e-enfrentamento-a-violencia-100-dias-de-retomada-dos-direitos-das-mulheres" },
    ],
  },
  {
    id: "rights-goiania-lei",
    serviceId: "rights",
    title: "Consolidacao municipal de protecao em Goiania",
    subtitle: "Lei municipal consolida direitos, rede de atendimento e deveres de enfrentamento a violencia contra a mulher",
    platform: "Lei 10.887/2023",
    where: "Rede municipal de Goiania",
    steps: ["Entender que o municipio tambem tem dever de acolher e articular servicos", "Usar a rede local com informacao mais clara", "Conectar protecao, assistencia, saude e autonomia"],
    documents: ["Documento pessoal quando houver atendimento", "Registros do caso quando forem pedidos"],
    sources: [
      { label: "Lei 10.887/2023", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230105_000010887.html" },
      { label: "Lei 10.994/2023", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230717_000010994.html" },
      { label: "Lei 10.996/2023", url: "https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2023/lo_20230717_000010996.html" },
    ],
  },
);

const quickAnswersCatalog = [...quickAnswers, ...quickAnswersSupplement];
const answerDetailsCatalog = { ...answerDetails, ...answerDetailsSupplement };
const resourceDirectoryCatalog = Object.fromEntries(
  [...new Set([...Object.keys(resourceDirectory), ...Object.keys(resourceDirectorySupplement)])].map((key) => [
    key,
    [...(resourceDirectory[key] || []), ...(resourceDirectorySupplement[key] || [])],
  ])
);

const initialProgress = {
  benefits: 0,
  work: 0,
  health: 0,
  protection: 0,
  rights: 0,
};

const initialFocus = {
  benefits: 0,
  work: 0,
  health: 0,
  protection: 0,
  rights: 0,
};

const initialAssistant = [
  {
    role: "assistant",
    text: "Oi, eu sou a LIA. Minha versao com RAG especialista em direitos das mulheres e conexao com API sera implementada em breve. Por enquanto, voce ja pode testar o envio de mensagens por aqui.",
  },
];

const initialProfile = {
  id: "usuario-exemplo-local",
  name: "Usuaria Exemplo",
  subtitle: "Conta local deste celular",
  roleLabel: "Exploradora digital em teste",
};

const APP_STATE_STORAGE_KEY = "missao-cidada-state-v5";
const LARGE_TEXT_STORAGE_KEY = "missao-cidada-large-text";
const HIGH_CONTRAST_STORAGE_KEY = "missao-cidada-high-contrast";
const LAST_REVIEWED_AT = "28/03/2026";

const featuredAnswerIdsByTrack = {
  benefits: ["inss", "goias-por-elas", "cadunico-atualizar"],
  work: ["carteira-digital", "cursos", "empreender"],
  health: ["violencia-sexual", "sus", "teleconsulta"],
  protection: ["violencia", "mulher-segura", "juridico-gratuito"],
  rights: ["maria", "importunacao", "psicologica"],
};

const rightGuideDetails = {
  "Conta Gov.br abre varias portas": {
    platform: "Gov.br",
    where: "Conta Gov.br + apps conectados",
    territory: "Federal",
    steps: [
      "Crie ou recupere a conta Gov.br em um canal oficial.",
      "Use a mesma conta para entrar em servicos como Meu INSS, Meu SUS Digital e Carteira de Trabalho Digital.",
      "Nao entregue senha ou codigo fora dos canais oficiais.",
    ],
    documents: ["CPF", "Celular com internet", "Dados pessoais basicos"],
    sources: [
      { label: "Criar conta Gov.br", url: "https://www.gov.br/pt-br/servicos/criar-sua-conta-gov.br" },
    ],
  },
  "CadUnico pode ser a porta para varios beneficios": {
    platform: "CadUnico",
    where: "CRAS + orientacao do MDS",
    territory: "Federal + municipal",
    steps: [
      "Veja se o caso e de inscricao ou atualizacao cadastral.",
      "Organize CPF e documentos da familia antes de sair.",
      "Confirme no atendimento local qual beneficio usa esse cadastro.",
    ],
    documents: ["CPF", "Documento com foto", "Comprovantes familiares quando houver"],
    sources: [
      { label: "Inscricao no CadUnico", url: "https://www.gov.br/pt-br/servicos/inscrever-se-no-cadastro-unico-para-programas-sociais-do-governo-federal" },
      { label: "Novo CadUnico", url: "https://www.gov.br/mds/pt-br/noticias-e-conteudos/desenvolvimento-social/noticias-desenvolvimento-social/novo-cadastro-unico-mais-moderno-e-eficiente-entra-em-vigor-em-marco-de-2025" },
    ],
    note: "O direito costuma ser federal, mas a porta pratica e municipal.",
  },
  "Igualdade salarial": {
    platform: "Carteira de Trabalho Digital + MTE",
    where: "CTPS Digital + orientacao trabalhista",
    territory: "Federal",
    law: "Lei no 14.611/2023",
    sources: [
      { label: "Igualdade Salarial no MTE", url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/igualdade-salarial" },
      { label: "Lei 14.611/2023", url: "https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2023/Lei/L14611.htm" },
    ],
    warning: "Nao prometa resultado automatico. Oriente o primeiro passo e o canal oficial.",
  },
  "Saude integral da mulher": {
    platform: "Meu SUS Digital + HEMU",
    where: "SUS + referencia especializada",
    territory: "Federal + Goias",
    sources: [
      { label: "Meu SUS Digital", url: "https://www.gov.br/pt-br/apps/conecte-sus" },
      { label: "HEMU", url: "https://goias.gov.br/saude/hemu/" },
    ],
  },
  "Teleconsulta local": {
    platform: "Teleconsulta Goiania + Saude Facil",
    where: "Portal e app oficiais da prefeitura",
    territory: "Goiania",
    sources: [
      { label: "Teleconsulta Goiania", url: "https://www.goiania.go.gov.br/sing_servicos/central-de-atendimento-ao-cidadao-teleconsulta-de-goiania/" },
      { label: "Saude Facil", url: "https://saude.goiania.go.gov.br/_servicos/_prefeitura-lanca-aplicativo-para-agilizar-agendamento-de-consultas/" },
    ],
  },
  "Atendimento sem BO em violencia sexual": {
    platform: "SUS + HEMU + rede de urgencia",
    where: "Servico de saude oficial",
    territory: "Federal + Goias",
    law: "Lei no 12.845/2013",
    steps: [
      "Busque atendimento de saude o quanto antes.",
      "Nao espere boletim de ocorrencia para receber atendimento medico.",
      "Se a mulher quiser, combine a rota de saude com 180 e rede local.",
    ],
    documents: ["Documento pessoal quando houver", "Nao e necessario BO para o atendimento de saude"],
    sources: [
      { label: "Violencia sexual no SUS", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-mulher/saude-sexual-e-reprodutiva/violencia-sexual" },
      { label: "HEMU", url: "https://goias.gov.br/saude/hemu/" },
    ],
    warning: "Nao exija BO para orientar o acesso a saude.",
  },
  "Acompanhante em atendimentos de saude": {
    platform: "Unidade de saude + lei federal",
    where: "Consultas, exames e procedimentos",
    territory: "Federal",
    law: "Lei no 14.737/2023",
    sources: [
      { label: "Lei 14.737/2023", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14737.htm" },
      { label: "Ministerio da Saude", url: "https://www.gov.br/saude/pt-br/assuntos/noticias/2023/novembro/presidente-sanciona-lei-que-garante-acompanhante-a-mulher-em-atendimentos-medicos" },
    ],
    warning: "Pode haver regras operacionais e excecoes clinicas conforme o atendimento.",
  },
  "Atendimento humanizado": {
    platform: "Sala Lilas + HEMU",
    where: "Rede humanizada e especializada",
    territory: "Goias",
    sources: [
      { label: "Sala Lilas", url: "https://goias.gov.br/policiacientifica/sala-lilas/" },
      { label: "HEMU", url: "https://goias.gov.br/saude/hemu/" },
    ],
  },
  "Maria da Penha": {
    platform: "Ligue 180 + rede de protecao",
    where: "Ligue 180 + delegacia + rede local",
    territory: "Federal + execucao local",
    law: "Lei no 11.340/2006",
    channels: [
      { label: "Ligar 180", url: "tel:180" },
      { label: "Ligar 190", url: "tel:190" },
    ],
    sources: [
      { label: "Lei Maria da Penha", url: "https://www.planalto.gov.br/ccivil_03/_Ato2004-2006/2006/Lei/L11340.htm" },
      { label: "Servico Ligue 180", url: "https://www.gov.br/pt-br/servicos/denunciar-e-buscar-ajuda-a-vitimas-de-violencia-contra-mulheres" },
    ],
    warning: "A lei e federal, mas a execucao depende da rede local de seguranca, justica, saude e assistencia.",
  },
  "Violencia psicologica": {
    platform: "Ligue 180 + acolhimento + Defensoria",
    where: "180 + acolhimento psicossocial + rede juridica",
    territory: "Federal + Goiania",
    law: "Lei no 14.188/2021",
    sources: [
      { label: "Lei 14.188/2021", url: "https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14188.htm" },
      { label: "Centro Cora Coralina", url: "https://www.goiania.go.gov.br/semasdh/centro-de-referencia-cora-coralina/" },
    ],
  },
  "Abrigo e acolhimento": {
    platform: "Casa Abrigo Sempre Viva + Mulher Mais Segura",
    where: "Encaminhamento institucional e rede local",
    territory: "Goiania",
    sources: [
      { label: "Casa Abrigo Sempre Viva", url: "https://www.goiania.go.gov.br/sing_servicos/acolhimento-de-mulheres-vitimas-de-violencia-domestica-e-ou-familiar/" },
      { label: "Mulher Mais Segura", url: "https://www.goiania.go.gov.br/orgao/agencia-da-guarda-civil-metropolitana/diretoria-de-capacitacao-e-ensino/programa-mulher-mais-segura/" },
    ],
    warning: "Em risco grave, o abrigo pode depender de sigilo e encaminhamento oficial.",
  },
  "Violencia politica": {
    platform: "Justica Eleitoral + apoio juridico",
    where: "Rede oficial de denuncia e protecao",
    territory: "Federal",
    law: "Lei no 14.192/2021",
    sources: [
      { label: "Lei 14.192/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14192.htm" },
      { label: "Violencia politica - MDH", url: "https://www.gov.br/mdh/pt-br/assuntos/mais-mulheres-na-politica/violencia-politica" },
    ],
  },
  "Plano de cuidados": {
    platform: "Politicas de cuidado e rede de apoio",
    where: "Assistencia e politicas de cuidado",
    territory: "Federal",
    law: "Lei no 15.069/2024",
    sources: [
      { label: "Lei 15.069/2024", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/Lei/L15069.htm" },
    ],
  },
  "Importunacao sexual e crime": {
    platform: "Ligue 180 + delegacia + rede de protecao",
    where: "180 + delegacia especializada",
    territory: "Federal + local",
    law: "Lei no 13.718/2018",
    sources: [
      { label: "Lei 13.718/2018", url: "https://www.planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13718.htm" },
      { label: "Ligue 180", url: "https://www.gov.br/mulheres/pt-br/ligue180" },
    ],
  },
  "O app Mulher Segura e uma porta estadual": {
    platform: "Aplicativo Mulher Segura",
    where: "Seguranca Publica de Goias",
    territory: "Goias",
    sources: [
      { label: "Operacao de combate a violencia", url: "https://goias.gov.br/casacivil/operacao-reforca-combate-a-violencia-contra-mulher/" },
      { label: "Ouvidoria das Mulheres MPGO", url: "https://www.mpgo.mp.br/portal/conteudo/ouvidoria-das-mulheres" },
    ],
  },
  "Acolhimento psicologico e juridico tambem contam": {
    platform: "Centro Cora Coralina + DPE-GO + MPGO",
    where: "Rede de acolhimento e defesa de direitos",
    territory: "Goiania + Goias",
    sources: [
      { label: "Centro Cora Coralina", url: "https://www.goiania.go.gov.br/semasdh/centro-de-referencia-cora-coralina/" },
      { label: "Carta de Servicos DPE-GO", url: "https://www2.defensoria.go.def.br/assets/carta-de-servicos/carta-servicos-2025.pdf" },
      { label: "Ouvidoria das Mulheres MPGO", url: "https://www.mpgo.mp.br/portal/conteudo/ouvidoria-das-mulheres" },
    ],
  },
  "Nao e Nao": {
    platform: "Estabelecimento + 180 + policia quando necessario",
    where: "Eventos, bares e casas noturnas",
    territory: "Federal",
    law: "Lei no 14.786/2023",
    sources: [
      { label: "Lei 14.786/2023", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14786.htm" },
      { label: "Mini guia do protocolo", url: "https://www.gov.br/mulheres/pt-br/central-de-conteudos/publicacoes/mini-guia-digital-sobre-protocolo-nao-e-nao-2013-mulheres-seguras_final.pdf/view" },
    ],
  },
};

const answerGuideMeta = {
  violencia: {
    territory: "Federal + Goiania + Goias",
    law: "Lei no 11.340/2006",
    channels: [
      { label: "Ligar 180", url: "tel:180" },
      { label: "Ligar 190", url: "tel:190" },
    ],
    warning: "Em risco imediato, a prioridade e a emergencia. O app ajuda na orientacao, mas nao substitui a rede oficial.",
  },
  medida: {
    territory: "Federal + execucao local",
    law: "Lei no 11.340/2006",
    warning: "Medida protetiva depende de fluxo institucional e analise do caso concreto.",
  },
  abrigo: {
    territory: "Goiania",
    channels: [{ label: "Ligar 190", url: "tel:190" }],
    warning: "A Casa Abrigo Sempre Viva depende de sigilo e costuma exigir encaminhamento institucional.",
  },
  inss: {
    territory: "Federal",
    platform: "Meu INSS",
  },
  absorvente: {
    territory: "Federal + Goias",
    law: "Lei no 14.214/2021 + Lei estadual no 21.163/2021",
    warning: "O programa federal e o estadual nao sao a mesma coisa e podem ter criterios e fluxos diferentes.",
  },
  cadunico: {
    territory: "Federal + municipal",
    platform: "CadUnico",
    warning: "Cadastro, atualizacao e comprovante dependem da porta municipal e das regras vigentes.",
  },
  "goias-por-elas": {
    territory: "Goias",
    law: "Lei estadual no 21.812/2023",
    warning: "O programa exige criterios como medida protetiva ativa, residencia em Goias, CadUnico e vulnerabilidade economica.",
  },
  "cadunico-atualizar": {
    territory: "Federal + municipal",
    platform: "CadUnico",
  },
  "cadunico-comprovante": {
    territory: "Federal + municipal",
    platform: "CadUnico",
  },
  "bolsa-familia": {
    territory: "Federal",
    platform: "Bolsa Familia + CadUnico",
    law: "Lei no 14.601/2023",
    warning: "A concessao depende das regras vigentes do programa e da situacao cadastral da familia.",
  },
  cursos: {
    territory: "Federal + Goias + Goiania",
    platform: "Qualifica Goias + Mulheres Mil",
  },
  carteira: {
    territory: "Federal",
    platform: "Carteira de Trabalho Digital",
  },
  "carteira-digital": {
    territory: "Federal",
    platform: "Carteira de Trabalho Digital",
  },
  "ctps-digital": {
    territory: "Federal",
    platform: "Carteira de Trabalho Digital",
  },
  empreender: {
    territory: "Goias + apoio privado",
    platform: "Credito Social + GoiasFomento + Sebrae Delas",
    warning: "Credito, qualificacao e apoio ao negocio nao sao a mesma porta e podem ter regras diferentes.",
  },
  sus: {
    territory: "Federal",
    platform: "Meu SUS Digital",
  },
  teleconsulta: {
    territory: "Goiania",
    platform: "Teleconsulta Goiania + Saude Facil",
  },
  "saude-facil": {
    territory: "Goiania",
    platform: "Saude Facil + Teleconsulta Goiania",
  },
  hemu: {
    territory: "Goias",
    platform: "HEMU",
  },
  "violencia-sexual": {
    territory: "Federal + Goias",
    platform: "HEMU + Sala Lilas",
    law: "Lei no 12.845/2013",
    channels: [
      { label: "Ligar 180", url: "tel:180" },
      { label: "Ligar 190", url: "tel:190" },
      { label: "Ligar 192", url: "tel:192" },
    ],
    warning: "Atendimento de saude apos violencia sexual nao depende de boletim de ocorrencia.",
  },
  "violencia-sexual-saude": {
    territory: "Federal + Goias",
    platform: "HEMU + rede de saude",
    law: "Lei no 12.845/2013",
    warning: "Atendimento de saude apos violencia sexual nao depende de boletim de ocorrencia.",
  },
  "juridico-gratuito": {
    territory: "Goias + Goiania",
    platform: "DPE-GO + rede de protecao",
  },
  "mulher-segura": {
    territory: "Goias",
    platform: "Aplicativo Mulher Segura",
    channels: [{ label: "Ligar 190", url: "tel:190" }],
    warning: "Use o aplicativo apenas quando isso for seguro para a mulher e para o aparelho.",
  },
  "app-mulher-segura": {
    territory: "Goias",
    platform: "Aplicativo Mulher Segura",
    channels: [{ label: "Ligar 190", url: "tel:190" }],
    warning: "Use o aplicativo apenas quando isso for seguro para a mulher e para o aparelho.",
  },
  "apoio-psicologico": {
    territory: "Goiania",
    platform: "Centro Cora Coralina",
  },
  "cora-coralina-ajuda": {
    territory: "Goiania",
    platform: "Centro Cora Coralina",
  },
  maria: {
    territory: "Federal + execucao local",
    platform: "Ligue 180 + Rede de Protecao",
    law: "Lei no 11.340/2006",
    channels: [
      { label: "Ligar 180", url: "tel:180" },
      { label: "Ligar 190", url: "tel:190" },
    ],
    warning: "A lei e federal, mas a resposta concreta depende da rede local de seguranca, justica, saude e assistencia.",
  },
  salario: {
    territory: "Federal",
    law: "Lei no 14.611/2023",
    warning: "O app mostra a primeira porta de orientacao, mas nao promete correcao automatica de salario.",
  },
  psicologica: {
    territory: "Federal + Goiania",
    law: "Lei no 14.188/2021",
  },
  importunacao: {
    territory: "Federal + local",
    law: "Lei no 13.718/2018",
  },
  "importunacao-sexual": {
    territory: "Federal + local",
    law: "Lei no 13.718/2018",
  },
  "curso-goiania": {
    territory: "Goiania",
    platform: "Cursos de Capacitacao para Mulheres",
  },
  "curso-mulher-goiania": {
    territory: "Goiania",
    platform: "Centro de Formacao da Mulher",
  },
  "moradia-protecao": {
    territory: "Goiania",
    law: "Lei municipal no 10.994/2023",
    warning: "Reserva legal nao significa entrega automatica de unidade habitacional.",
  },
};

function getStoredAppState() {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(APP_STATE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function saveStoredAppState(state) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(APP_STATE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Persistencia local nao deve bloquear o uso do app.
  }
}

function getLinkProps(url) {
  return /^https?:/i.test(url) ? { target: "_blank", rel: "noreferrer" } : {};
}

export default function App() {
  const persistedStateRef = useRef(getStoredAppState());
  const persistedState = persistedStateRef.current;

  const [activeTab, setActiveTab] = useState(persistedState?.activeTab || "trail");
  const [activeServiceId, setActiveServiceId] = useState(persistedState?.activeServiceId || "benefits");
  const [profile] = useState(persistedState?.profile || initialProfile);
  const [progressMap, setProgressMap] = useState(persistedState?.progressMap || initialProgress);
  const [focusMap, setFocusMap] = useState(persistedState?.focusMap || initialFocus);
  const [trailMode, setTrailMode] = useState("map");
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState("");
  const [assistantMessages, setAssistantMessages] = useState(initialAssistant);
  const [searchValue, setSearchValue] = useState("");
  const [toast, setToast] = useState("");
  const [xp, setXp] = useState(typeof persistedState?.xp === "number" ? persistedState.xp : 0);
  const [level, setLevel] = useState(typeof persistedState?.level === "number" ? persistedState.level : 1);
  const [badgeCount, setBadgeCount] = useState(typeof persistedState?.badgeCount === "number" ? persistedState.badgeCount : 0);
  const [celebration, setCelebration] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [detailPanel, setDetailPanel] = useState(null);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [safeMode, setSafeMode] = useState(false);
  const [largeText, setLargeText] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(LARGE_TEXT_STORAGE_KEY) === "true";
  });
  const [highContrast, setHighContrast] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(HIGH_CONTRAST_STORAGE_KEY) === "true";
  });

  const assistantMessagesRef = useRef(null);
  const screenScrollRef = useRef(null);

  const activeTrack = appTracks.find((track) => track.id === activeServiceId) || appTracks[0];
  const currentProgress = progressMap[activeServiceId];
  const currentFocusIndex = focusMap[activeServiceId];
  const focusedStep = activeTrack.steps[currentFocusIndex];
  const isCorrectChoice = selectedChoice === focusedStep?.options.findIndex((option) => option.correct);
  const trailProgressPercent = Math.round((currentProgress / activeTrack.steps.length) * 100);
  const totalCompleted = Object.values(progressMap).reduce((sum, value) => sum + value, 0);
  const totalSteps = appTracks.reduce((sum, track) => sum + track.steps.length, 0);
  const activeResources = resourceDirectoryCatalog[activeServiceId] || [];
  const completedTracks = appTracks.filter((track) => progressMap[track.id] === track.steps.length).length;
  const screenKey = `${safeMode ? "safe" : "live"}-${activeTab}-${trailMode}-${activeServiceId}-${currentFocusIndex}-${celebration?.title || "base"}`;

  const filteredAnswers = useMemo(() => {
    const normalized = searchValue.trim().toLowerCase();
    const base = quickAnswersCatalog.filter((answer) => answer.serviceId === activeServiceId);

    if (!normalized) return base;

    return quickAnswersCatalog.filter((answer) => {
      const haystack = `${answer.title} ${answer.simple} ${answer.platform} ${answer.where} ${answer.keywords.join(" ")}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [activeServiceId, searchValue]);

  const themeAnswers = useMemo(
    () => quickAnswersCatalog.filter((answer) => answer.serviceId === activeServiceId),
    [activeServiceId]
  );

  const featuredAnswers = useMemo(() => {
    const ids = featuredAnswerIdsByTrack[activeServiceId] || [];
    const answerById = new Map(quickAnswersCatalog.map((answer) => [answer.id, answer]));
    const curated = ids.map((id) => answerById.get(id)).filter(Boolean);

    if (curated.length) return curated;
    return quickAnswersCatalog.filter((answer) => answer.serviceId === activeServiceId).slice(0, 3);
  }, [activeServiceId]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    saveStoredAppState({
      activeTab,
      activeServiceId,
      profile,
      progressMap,
      focusMap,
      xp,
      level,
      badgeCount,
    });
  }, [activeTab, activeServiceId, profile, progressMap, focusMap, xp, level, badgeCount]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.localStorage.setItem(LARGE_TEXT_STORAGE_KEY, String(largeText));
    window.localStorage.setItem(HIGH_CONTRAST_STORAGE_KEY, String(highContrast));
    document.documentElement.dataset.textSize = largeText ? "large" : "default";
    document.documentElement.dataset.contrast = highContrast ? "high" : "default";
  }, [largeText, highContrast]);

  useEffect(() => {
    if (assistantMessagesRef.current) {
      assistantMessagesRef.current.scrollTop = assistantMessagesRef.current.scrollHeight;
    }
  }, [assistantMessages, assistantOpen]);

  useEffect(() => {
    setSelectedChoice(null);
  }, [activeServiceId, trailMode, currentFocusIndex]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      setDetailPanel(null);
      setCertificateOpen(false);
      setAssistantOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  function getNodeStatus(stepIndex) {
    if (stepIndex < currentProgress) return "done";
    if (stepIndex === currentProgress && currentProgress < activeTrack.steps.length) return "current";
    return "locked";
  }

  function scrollToHomeSection(sectionId) {
    if (typeof window === "undefined") return;

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const container = screenScrollRef.current;
        const target = document.getElementById(sectionId);

        if (!container || !target) return;

        const targetTop =
          target.getBoundingClientRect().top -
          container.getBoundingClientRect().top +
          container.scrollTop;

        container.scrollTo({
          top: Math.max(0, targetTop),
          behavior: "smooth",
        });
      });
    });
  }

  function switchService(serviceId) {
    setActiveServiceId(serviceId);
    setTrailMode("map");
    setSearchValue("");
    setSelectedChoice(null);
    setDetailPanel(null);
    setMenuOpen(false);
  }

  function submitHomeSearch() {
    const normalized = searchValue.trim().toLowerCase();

    if (!normalized) {
      setToast("Digite algo ou escolha um tema abaixo.");
      scrollToHomeSection("home-themes");
      return;
    }

    const directTrack = appTracks.find((track) => {
      const haystack = `${track.label} ${track.id} ${track.suggestions.join(" ")}`.toLowerCase();
      return haystack.includes(normalized);
    });

    const matches = quickAnswersCatalog
      .map((answer) => {
        const haystack = `${answer.title} ${answer.simple} ${answer.platform} ${answer.where} ${answer.keywords.join(" ")}`.toLowerCase();
        const tokens = normalized.split(/\s+/).filter(Boolean);
        const score = (haystack.includes(normalized) ? 4 : 0) + tokens.filter((token) => haystack.includes(token)).length;

        if (!score) return null;

        return { answer, score };
      })
      .filter(Boolean)
      .sort((left, right) => right.score - left.score);

    const targetServiceId = directTrack?.id || matches[0]?.answer.serviceId;

    if (!targetServiceId) {
      setToast("Nao encontrei um tema claro. Tente outra palavra.");
      scrollToHomeSection("home-results");
      return;
    }

    setActiveServiceId(targetServiceId);
    setActiveTab("home");
    setTrailMode("map");
    setSelectedChoice(null);
    setDetailPanel(null);
    setMenuOpen(false);
    setAssistantOpen(false);

    const targetTrack = appTracks.find((track) => track.id === targetServiceId);

    setToast(
      matches.length
        ? `${Math.min(matches.length, 9)} resultado(s) encontrados em ${targetTrack?.label || "um tema"}.`
        : `Tema ${targetTrack?.label || "selecionado"} aberto.`
    );

    scrollToHomeSection("home-results");
  }

  function clearHomeSearch() {
    setSearchValue("");
    setToast("Busca limpa.");
    scrollToHomeSection("home-themes");
  }

  function openStep(stepIndex) {
    const status = stepIndex < progressMap[activeServiceId]
      ? "done"
      : stepIndex === progressMap[activeServiceId] && progressMap[activeServiceId] < activeTrack.steps.length
        ? "current"
        : "locked";

    if (status === "locked") {
      setToast("Conclua a etapa atual para desbloquear esta licao.");
      return;
    }

    setFocusMap((current) => ({
      ...current,
      [activeServiceId]: stepIndex,
    }));
    setTrailMode("lesson");
  }

  function chooseOption(index) {
    setSelectedChoice(index);

    const option = focusedStep.options[index];
    if (!option.correct) {
      pushAssistant(
        "assistant",
        "Quase. Aqui a usuaria precisa da plataforma mais direta e mais segura para esse objetivo."
      );
      setToast("Essa nao e a melhor porta.");
    }
  }

  function completeLesson() {
    if (!isCorrectChoice) {
      setToast("Escolha a acao certa para continuar.");
      return;
    }

    setCelebration({
      trackId: activeServiceId,
      title: focusedStep.title,
      xpGain: activeTrack.progressReward,
      rewardTitle: focusedStep.rewardTitle,
      rewardText: focusedStep.rewardText,
      progressAfter: Math.min(currentProgress + 1, activeTrack.steps.length),
    });
    setTrailMode("celebration");
  }

  function continueAfterCelebration() {
    if (!celebration) return;

    const nextProgress = Math.min(currentProgress + 1, activeTrack.steps.length);
    const nextFocus = Math.min(nextProgress, activeTrack.steps.length - 1);

    setProgressMap((current) => ({
      ...current,
      [activeServiceId]: nextProgress,
    }));

    setFocusMap((current) => ({
      ...current,
      [activeServiceId]: nextFocus,
    }));

    setXp((current) => current + activeTrack.progressReward);
    setLevel((current) => current + (nextProgress === activeTrack.steps.length ? 1 : 0));
    setBadgeCount((current) => current + 1);
    setSelectedChoice(null);
    setActiveTab("trail");
    setTrailMode(nextProgress < activeTrack.steps.length ? "lesson" : "map");
    setCelebration(null);
  }

  function returnAfterCelebration() {
    if (!celebration) return;

    const nextProgress = Math.min(currentProgress + 1, activeTrack.steps.length);
    const nextFocus = Math.min(nextProgress, activeTrack.steps.length - 1);

    setProgressMap((current) => ({
      ...current,
      [activeServiceId]: nextProgress,
    }));

    setFocusMap((current) => ({
      ...current,
      [activeServiceId]: nextFocus,
    }));

    setXp((current) => current + activeTrack.progressReward);
    setLevel((current) => current + (nextProgress === activeTrack.steps.length ? 1 : 0));
    setBadgeCount((current) => current + 1);
    setSelectedChoice(null);
    setActiveTab("trail");
    setTrailMode("map");
    setCelebration(null);
  }

  function closeSheets() {
    setMenuOpen(false);
    setDetailPanel(null);
    setCertificateOpen(false);
  }

  function openTrack(serviceId = activeServiceId) {
    setActiveServiceId(serviceId);
    setActiveTab("trail");
    setTrailMode(progressMap[serviceId] < appTracks.find((track) => track.id === serviceId)?.steps.length ? "lesson" : "map");
    setAssistantOpen(false);
    closeSheets();
  }

  function readPanelAloud(panel) {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !panel) {
      setToast("Leitura em voz alta indisponivel neste aparelho.");
      return;
    }

    const text = [
      panel.title,
      panel.subtitle,
      panel.platform ? `Plataforma: ${panel.platform}` : "",
      panel.where ? `Onde procurar: ${panel.where}` : "",
      panel.territory ? `Territorio: ${panel.territory}` : "",
      panel.law ? `Base legal: ${panel.law}` : "",
      ...(panel.channels || []).map((channel) => `Canal rapido: ${channel.label}`),
      ...(panel.steps || []),
      ...(panel.documents || []),
      panel.warning ? `Atencao: ${panel.warning}` : "",
      panel.note || "",
      panel.checkedAt ? `Conteudo revisado em ${panel.checkedAt}` : "",
    ]
      .filter(Boolean)
      .join(". ");

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
    setToast("Leitura em voz alta iniciada.");
  }

  function buildGuidePanel(answer) {
    const details = answerDetailsCatalog[answer.id] || {};
    const meta = answerGuideMeta[answer.id] || {};
    const inferredTerritory = inferTerritory(
      answer.title,
      answer.platform,
      answer.where,
      details.platform,
      details.where,
      details.territory,
      meta.platform,
      meta.territory,
      ...(details.sources || []).flatMap((source) => [source.label, source.url]),
      ...(meta.sources || []).flatMap((source) => [source.label, source.url])
    );

    return {
      kind: "guide",
      title: answer.title,
      subtitle: answer.simple,
      platform: meta.platform || details.platform || answer.platform,
      where: answer.where,
      serviceId: answer.serviceId,
      steps: details.steps || ["Entenda o objetivo", "Abra a plataforma certa", "Siga o proximo passo oficial"],
      documents: details.documents || ["CPF", "Documento pessoal", "Informacoes basicas"],
      sources: details.sources || [],
      channels: meta.channels || details.channels || [],
      territory: meta.territory || details.territory || answer.territory || inferredTerritory,
      law: meta.law || details.law || answer.law || "",
      warning: meta.warning || details.warning || "",
      note: meta.note || details.note || "",
      checkedAt: LAST_REVIEWED_AT,
    };
  }

  function inferTerritory(...values) {
    const normalized = values
      .flat()
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    if (!normalized) return "";
    if (normalized.includes("goiania")) return "Goiania";
    if (normalized.includes("goias")) return "Goias";
    if (normalized.includes("municipal") || normalized.includes("local")) return "Goiania e rede local";
    if (
      normalized.includes("federal") ||
      normalized.includes("gov.br") ||
      normalized.includes("ministerio") ||
      normalized.includes("ministerio") ||
      normalized.includes("meu inss") ||
      normalized.includes("inss")
    ) {
      return "Federal";
    }

    return "";
  }

  function buildResourcePanel(resource) {
    const inferredTerritory = inferTerritory(
      resource.title,
      resource.platform,
      resource.where,
      resource.territory,
      ...(resource.sources || []).flatMap((source) => [source.label, source.url])
    );

    return {
      kind: "resource",
      title: resource.title,
      subtitle: resource.subtitle,
      platform: resource.platform,
      where: resource.where,
      serviceId: resource.serviceId,
      steps: resource.steps,
      documents: resource.documents,
      sources: resource.sources || [],
      channels: resource.channels || [],
      territory: resource.territory || inferredTerritory,
      law: resource.law || "",
      warning: resource.warning || "",
      note: resource.note || "",
      checkedAt: LAST_REVIEWED_AT,
    };
  }

  function buildRightPanel(right) {
    const details = rightGuideDetails[right.title] || {};
    const inferredTerritory = inferTerritory(
      right.title,
      right.where,
      right.platform,
      right.territory,
      details.platform,
      details.where,
      details.territory,
      ...(details.sources || []).flatMap((source) => [source.label, source.url]),
      ...(right.sources || []).flatMap((source) => [source.label, source.url])
    );

    return {
      kind: "right",
      title: right.title,
      subtitle: right.simple,
      platform: details.platform || right.platform || right.where,
      where: details.where || right.where,
      serviceId: activeServiceId,
      steps: details.steps || right.steps || [
        "Entenda esse direito em linguagem simples.",
        "Veja a porta de entrada mais provavel para comecar.",
        "Use a rede oficial para apoio, orientacao ou continuidade.",
      ],
      documents:
        details.documents ||
        right.documents || ["Documento pessoal quando o atendimento pedir", "Registros ou comprovantes apenas se a mulher tiver"],
      sources: details.sources || right.sources || activeResources.slice(0, 2).flatMap((resource) => resource.sources || []),
      channels: details.channels || right.channels || [],
      territory: details.territory || right.territory || inferredTerritory,
      law: details.law || right.law || "",
      warning: details.warning || right.warning || "",
      note: details.note || right.note || "O objetivo do app e transformar direito em proxima acao clara.",
      checkedAt: LAST_REVIEWED_AT,
    };
  }

  function buildLessonHelpPanel(step) {
    return {
      kind: "lesson",
      title: step.lessonTitle,
      subtitle: step.helpSubtitle || step.lessonSubtitle || "Como essa licao ajuda na vida real",
      platform: step.helpPlatform || step.mockTitle,
      where: step.helpWhere || activeTrack.badgeLabel,
      serviceId: activeServiceId,
      territory: step.helpTerritory || "",
      law: step.helpLaw || "",
      steps: step.helpSteps || [
        step.lessonPrompt,
        "A usuaria testa escolhas em um ambiente seguro antes de ir para a plataforma oficial.",
        "A trilha reduz medo de errar e acelera o acesso ao servico real.",
      ],
      documents: step.helpDocuments || ["Celular com internet", "CPF quando o servico pedir", "Conta Gov.br quando a jornada exigir"],
      sources: step.helpSources || activeResources.slice(0, 2).flatMap((resource) => resource.sources || []),
      channels: step.helpChannels || [],
      warning: step.helpWarning || "",
      note: step.helpNote || "As microlicoes foram pensadas para durar poucos minutos e ensinar uma tarefa de verdade.",
      checkedAt: LAST_REVIEWED_AT,
    };
  }

  function getThemeScope(territory = "") {
    const normalized = territory.toLowerCase();
    return normalized.includes("goiania") ||
      normalized.includes("goias") ||
      normalized.includes("municipal") ||
      normalized.includes("local")
      ? "regional"
      : "federal";
  }

  function openAnswerGuide(answer) {
    setDetailPanel(buildGuidePanel(answer));
    setAssistantOpen(false);
    setCertificateOpen(false);
    setMenuOpen(false);
  }

  function openResourceGuide(resource) {
    setDetailPanel(buildResourcePanel(resource));
    setAssistantOpen(false);
    setCertificateOpen(false);
    setMenuOpen(false);
  }

  function openRightGuide(right) {
    setDetailPanel(buildRightPanel(right));
    setAssistantOpen(false);
    setCertificateOpen(false);
    setMenuOpen(false);
  }

  function openLessonHelp() {
    if (!focusedStep) return;

    setDetailPanel(buildLessonHelpPanel(focusedStep));
    setMenuOpen(false);
    setAssistantOpen(false);
    setCertificateOpen(false);
  }

  function openSourcesPanel() {
    setDetailPanel({
      kind: "sources",
      title: `Fontes oficiais: ${activeTrack.label}`,
      subtitle: "Servicos e oportunidades usados para montar essa categoria do prototipo.",
      serviceId: activeServiceId,
      resources: activeResources,
    });
    setMenuOpen(false);
    setAssistantOpen(false);
    setCertificateOpen(false);
  }

  function openThemePanel() {
    const allThemeEntries = [
      ...themeAnswers.map((answer) => {
        const detailPanel = buildGuidePanel(answer);
        return {
          ...detailPanel,
          detailPanel,
          entryId: answer.id,
          entryKind: "guide",
          entryTypeLabel: "Beneficio e ajuda",
          actionLabel: "Ver orientacao completa",
        };
      }),
      ...activeResources.map((resource) => {
        const detailPanel = buildResourcePanel(resource);
        return {
          ...detailPanel,
          detailPanel,
          entryId: resource.id,
          entryKind: "resource",
          entryTypeLabel: "Servico",
          actionLabel: "Ver orientacao completa",
        };
      }),
      ...activeTrack.rights.map((right) => {
        const detailPanel = buildRightPanel(right);
        return {
          ...detailPanel,
          detailPanel,
          entryId: right.title,
          entryKind: "right",
          entryTypeLabel: "Direito",
          actionLabel: "Ver orientacao completa",
        };
      }),
    ].sort((left, right) => {
      const order = { resource: 0, guide: 1, right: 2 };
      const kindDiff = (order[left.entryKind] ?? 9) - (order[right.entryKind] ?? 9);
      if (kindDiff !== 0) return kindDiff;
      return left.title.localeCompare(right.title, "pt-BR");
    });

    setDetailPanel({
      kind: "theme",
      title: activeTrack.label,
      subtitle: `Todos os beneficios, servicos e direitos do tema ${activeTrack.label.toLowerCase()}, organizados primeiro pelo que e regional e depois pelo que e federal.`,
      serviceId: activeServiceId,
      groupedEntries: {
        regional: allThemeEntries.filter((entry) => getThemeScope(entry.territory) === "regional"),
        federal: allThemeEntries.filter((entry) => getThemeScope(entry.territory) === "federal"),
      },
      checkedAt: LAST_REVIEWED_AT,
      note: "A ordem prioriza Goiânia, Goiás e rede local quando existir, depois os caminhos federais e nacionais.",
    });
    setAssistantOpen(false);
    setCertificateOpen(false);
    setMenuOpen(false);
  }

  function openAboutPanel() {
    setDetailPanel({
      kind: "about",
      title: "Como a Missao Cidada funciona",
      subtitle: "O app ensina competencias digitais aplicadas a necessidades reais das mulheres.",
      serviceId: activeServiceId,
      steps: [
        "Triagem por objetivo: protecao, saude, beneficios, trabalho e direitos.",
        "Microlicoes de 2 a 5 minutos com simulacao segura e linguagem simples.",
        "Checklist, servicos oficiais e proximo passo para reduzir a fragmentacao do acesso.",
      ],
      documents: [
        "Baixo uso de dados e foco em celular simples",
        "Rotas locais de Goiania e Goias",
        "Texto maior, alto contraste, pular conteudo e leitura facilitada",
        "Nao substitui canais oficiais de emergencia",
      ],
      sources: [],
      note: `As trilhas e guias foram revisados com base em fontes oficiais ate ${LAST_REVIEWED_AT}, mas criterios institucionais ainda devem ser confirmados no canal responsavel.`,
    });
    setMenuOpen(false);
    setAssistantOpen(false);
    setCertificateOpen(false);
  }

  function openCertificate() {
    setCertificateOpen(true);
    setMenuOpen(false);
    setDetailPanel(null);
    setAssistantOpen(false);
  }

  async function shareSummary() {
    const summary = `Missao Cidada\n${totalCompleted}/${totalSteps} missoes concluidas\n${xp} XP\n${completedTracks} trilhas completas`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Missao Cidada",
          text: summary,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(summary);
      }

      setToast("Resumo pronto para compartilhar.");
    } catch {
      setToast("Nao foi possivel compartilhar agora.");
    }
  }

  function resetDemo() {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(APP_STATE_STORAGE_KEY);
    }

    setActiveTab("trail");
    setActiveServiceId("benefits");
    setProgressMap(initialProgress);
    setFocusMap(initialFocus);
    setTrailMode("map");
    setSelectedChoice(null);
    setAssistantMessages(initialAssistant);
    setAssistantInput("");
    setSearchValue("");
    setXp(0);
    setLevel(1);
    setBadgeCount(0);
    setCelebration(null);
    setMenuOpen(false);
    setDetailPanel(null);
    setCertificateOpen(false);
    setAssistantOpen(false);
    saveStoredAppState({
      activeTab: "trail",
      activeServiceId: "benefits",
      profile: initialProfile,
      progressMap: initialProgress,
      focusMap: initialFocus,
      xp: 0,
      level: 1,
      badgeCount: 0,
    });
    setToast("Conta local reiniciada para um novo teste.");
  }

  function enableSafeMode() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSafeMode(true);
    setAssistantOpen(false);
    closeSheets();
    setActiveTab("home");
    setTrailMode("map");
  }

  function disableSafeMode() {
    setSafeMode(false);
    setToast("Voce voltou para a Missao Cidada.");
  }

  function pushAssistant(role, text) {
    setAssistantMessages((current) => [...current, { role, text }]);
  }

  function askLia(text) {
    pushAssistant("user", text);
    setAssistantOpen(true);

    window.setTimeout(() => {
      pushAssistant(
        "assistant",
        `Recebi sua mensagem${text ? ` sobre "${text}".` : "."} A LIA com RAG especialista em direitos das mulheres, busca em fontes confiaveis e conexao com API sera implementada em breve. Nesta versao, o campo de envio ja esta pronto para a futura integracao.`
      );
    }, 220);
  }

  function submitAssistant(event) {
    event.preventDefault();
    const value = assistantInput.trim();
    if (!value) return;
    setAssistantInput("");
    askLia(value);
  }

  const achievements = appTracks.map((track) => {
    const done = progressMap[track.id];
    return {
      serviceId: track.id,
      title: track.label,
      progress: `${done}/${track.steps.length}`,
      reward: track.steps[Math.max(0, done - 1)]?.rewardTitle || "Badge inicial",
    };
  });

  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteudo principal
      </a>
      <div className="bg-orb bg-orb--a"></div>
      <div className="bg-orb bg-orb--b"></div>

      <main className={`layout ${largeText ? "is-large-text" : ""} ${highContrast ? "is-high-contrast" : ""}`}>
        <section className="phone-stage" aria-label="Prototipo mobile">
          <div className="phone-shell">
            <div className="phone-notch"></div>

            <header className="phone-status">
              <span>9:41</span>
              <div className="phone-status__right">
                <span>5G</span>
                <span>82%</span>
              </div>
            </header>

            {safeMode ? (
              <SafeModeScreen onResume={disableSafeMode} />
            ) : (
              <>
                <div className="screen-root">
                  <div className="screen-scroll" id="main-content" ref={screenScrollRef} tabIndex={-1}>
                    <Header
                      onOpenAssistant={() => setAssistantOpen(true)}
                      onOpenMenu={() => {
                        setMenuOpen(true);
                        setAssistantOpen(false);
                      }}
                    />

                    <div className="screen-content screen-enter" key={screenKey}>
                      {activeTab === "trail" && trailMode === "map" ? (
                        <ServiceChips
                          tracks={appTracks}
                          activeServiceId={activeServiceId}
                          onSelect={switchService}
                        />
                      ) : null}

                      {activeTab === "home" ? (
                        <HomeScreen
                          track={activeTrack}
                          tracks={appTracks}
                          activeServiceId={activeServiceId}
                          featuredAnswers={featuredAnswers}
                          searchValue={searchValue}
                          onSearchChange={setSearchValue}
                          onSubmitSearch={submitHomeSearch}
                          onClearSearch={clearHomeSearch}
                          answers={filteredAnswers}
                          onAskLia={askLia}
                          onSwitchService={switchService}
                          onOpenTrack={openTrack}
                          onOpenThemePanel={openThemePanel}
                          onOpenAnswerGuide={openAnswerGuide}
                          onEnableSafeMode={enableSafeMode}
                        />
                      ) : activeTab === "trail" ? (
                        trailMode === "lesson" ? (
                          <LessonScreen
                            track={activeTrack}
                            step={focusedStep}
                            stepNumber={currentFocusIndex + 1}
                            stepTotal={activeTrack.steps.length}
                            progressPercent={Math.round(((currentFocusIndex + 1) / activeTrack.steps.length) * 100)}
                            selectedChoice={selectedChoice}
                            isCorrectChoice={isCorrectChoice}
                            onBack={() => setTrailMode("map")}
                            onChoose={chooseOption}
                            onSkip={() => {
                              setSelectedChoice(null);
                              setTrailMode("map");
                              setToast("Tutorial pulado. Voce pode voltar quando quiser.");
                            }}
                            onContinue={completeLesson}
                            onOpenHelp={openLessonHelp}
                          />
                        ) : trailMode === "celebration" && celebration ? (
                          <CelebrationScreen
                            profile={profile}
                            stepTitle={celebration.title}
                            xpGain={celebration.xpGain}
                            rewardTitle={celebration.rewardTitle}
                            rewardText={celebration.rewardText}
                            level={level}
                            progress={Math.round((celebration.progressAfter / activeTrack.steps.length) * 100)}
                            onContinue={continueAfterCelebration}
                            onBack={returnAfterCelebration}
                          />
                        ) : (
                          <TrailScreen
                            track={activeTrack}
                            progressPercent={trailProgressPercent}
                            currentProgress={currentProgress}
                            totalSteps={activeTrack.steps.length}
                            onOpenStep={openStep}
                            getNodeStatus={getNodeStatus}
                            onAskLia={() => askLia(activeTrack.suggestions[0])}
                          />
                        )
                      ) : activeTab === "achievements" ? (
                        <AchievementsScreen
                          xp={xp}
                          level={level}
                          badgeCount={badgeCount}
                          achievements={achievements}
                          onOpenTrack={(serviceId) => openTrack(serviceId)}
                          onOpenCertificate={openCertificate}
                        />
                      ) : (
                        <ProfileScreen
                          profile={profile}
                          totalCompleted={totalCompleted}
                          totalSteps={totalSteps}
                          xp={xp}
                          level={level}
                          badgeCount={badgeCount}
                          tracks={appTracks}
                          progressMap={progressMap}
                          onOpenTrack={(serviceId) => openTrack(serviceId)}
                          onOpenCertificate={openCertificate}
                          onResetDemo={resetDemo}
                        />
                      )}
                    </div>
                  </div>
                </div>

                <aside
                  id="assistant-panel"
                  className={`assistant-panel ${assistantOpen ? "is-open" : ""}`}
                  role="dialog"
                  aria-modal="false"
                  aria-labelledby="assistant-panel-title"
                  aria-hidden={!assistantOpen}
                >
                  <div className="assistant-panel__handle"></div>
                  <div className="assistant-panel__header">
                    <div>
                      <p className="assistant-panel__eyebrow">lia em breve</p>
                      <h2 id="assistant-panel-title">Envie sua mensagem para a futura LIA</h2>
                    </div>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => setAssistantOpen(false)}
                    >
                      Fechar
                    </button>
                  </div>

                  <div className="assistant-messages" ref={assistantMessagesRef}>
                    {assistantMessages.map((message, index) => (
                      <div
                        key={`${message.role}-${index}`}
                        className={`bubble bubble--${message.role === "assistant" ? "assistant" : "user"}`}
                      >
                        {message.text}
                      </div>
                    ))}
                  </div>

                  <form className="assistant-form" onSubmit={submitAssistant}>
                    <input
                      type="text"
                      value={assistantInput}
                      onChange={(event) => setAssistantInput(event.target.value)}
                      placeholder="Digite sua pergunta para a futura LIA"
                      maxLength={140}
                    />
                    <button type="submit">Enviar</button>
                  </form>
                </aside>

                <MenuSheet
                  open={menuOpen}
                  activeTrack={activeTrack}
                  largeText={largeText}
                  highContrast={highContrast}
                  onGoHome={() => {
                    setActiveTab("home");
                    setTrailMode("map");
                    setMenuOpen(false);
                  }}
                  onOpenSources={openSourcesPanel}
                  onOpenAbout={openAboutPanel}
                  onOpenCertificate={openCertificate}
                  onEnableSafeMode={enableSafeMode}
                  onToggleLargeText={() => setLargeText((current) => !current)}
                  onToggleHighContrast={() => setHighContrast((current) => !current)}
                  onResetDemo={resetDemo}
                  onClose={() => setMenuOpen(false)}
                />

                <DetailSheet
                  panel={detailPanel}
                  speechSupported={typeof window !== "undefined" && "speechSynthesis" in window}
                  onClose={() => {
                    if (typeof window !== "undefined" && "speechSynthesis" in window) {
                      window.speechSynthesis.cancel();
                    }
                    setDetailPanel(null);
                  }}
                  onOpenDetailPanel={(panel) => setDetailPanel(panel)}
                  onOpenTrack={openTrack}
                  onAskLia={askLia}
                  onReadAloud={readPanelAloud}
                />

                <CertificateSheet
                  open={certificateOpen}
                  profile={profile}
                  level={level}
                  xp={xp}
                  totalCompleted={totalCompleted}
                  totalSteps={totalSteps}
                  completedTracks={completedTracks}
                  onClose={() => setCertificateOpen(false)}
                  onShare={shareSummary}
                />

                <nav className="bottom-nav" aria-label="Navegacao principal">
                  <NavItem
                    active={activeTab === "home"}
                    label="Inicio"
                    icon={<HomeIcon />}
                    onClick={() => {
                      setAssistantOpen(false);
                      setActiveTab("home");
                      setTrailMode("map");
                    }}
                  />
                  <NavItem
                    active={assistantOpen}
                    label="Lia"
                    icon={<MindIcon />}
                    onClick={() => {
                      setAssistantOpen((current) => !current);
                      setMenuOpen(false);
                      setDetailPanel(null);
                      setCertificateOpen(false);
                    }}
                  />
                  <NavItem
                    active={activeTab === "trail"}
                    label="Trilha"
                    icon={<PathIcon />}
                    emphasis
                    onClick={() => {
                      setAssistantOpen(false);
                      setActiveTab("trail");
                    }}
                  />
                  <NavItem
                    active={activeTab === "achievements"}
                    label="Conquistas"
                    icon={<TrophyIcon />}
                    onClick={() => {
                      setAssistantOpen(false);
                      setActiveTab("achievements");
                      setTrailMode("map");
                    }}
                  />
                  <NavItem
                    active={activeTab === "profile"}
                    label="Perfil"
                    icon={<PersonIcon />}
                    onClick={() => {
                      setAssistantOpen(false);
                      setActiveTab("profile");
                      setTrailMode("map");
                    }}
                  />
                </nav>
              </>
            )}
          </div>
        </section>
      </main>

      <div className={`toast ${toast ? "is-visible" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}

function Header({ onOpenAssistant, onOpenMenu }) {
  return (
    <div className="top-bar">
      <button type="button" className="icon-button" onClick={onOpenMenu} aria-label="Abrir menu">
        <MenuIcon />
      </button>
      <strong>Missão Cidadã</strong>
      <button type="button" className="profile-button" onClick={onOpenAssistant} aria-label="Abrir a Lia">
        <PersonAvatar />
      </button>
    </div>
  );
}

function ServiceChips({ tracks, activeServiceId, onSelect }) {
  const railRef = useRef(null);
  const chipRefs = useRef(new Map());
  const [indicator, setIndicator] = useState({ width: 0, height: 0, left: 0, ready: false });

  useLayoutEffect(() => {
    function updateIndicator() {
      const activeChip = chipRefs.current.get(activeServiceId);
      if (!activeChip) return;

      setIndicator({
        width: activeChip.offsetWidth,
        height: activeChip.offsetHeight,
        left: activeChip.offsetLeft,
        ready: true,
      });
    }

    const activeChip = chipRefs.current.get(activeServiceId);
    updateIndicator();

    if (activeChip) {
      activeChip.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateIndicator) : null;

    if (resizeObserver) {
      if (railRef.current) resizeObserver.observe(railRef.current);
      if (activeChip) resizeObserver.observe(activeChip);
    }

    window.addEventListener("resize", updateIndicator);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeServiceId, tracks]);

  return (
    <div className="service-chips" aria-label="Filtros de servico">
      <div className="service-chips__rail" ref={railRef}>
        <span
          className={`service-chips__indicator ${indicator.ready ? "is-ready" : ""}`}
          aria-hidden="true"
          style={{
            width: `${indicator.width}px`,
            height: `${indicator.height}px`,
            transform: `translateX(${indicator.left}px)`,
          }}
        />

        {tracks.map((track) => (
          <button
            key={track.id}
            type="button"
            ref={(node) => {
              if (node) {
                chipRefs.current.set(track.id, node);
              } else {
                chipRefs.current.delete(track.id);
              }
            }}
            className={`service-chip ${track.id === activeServiceId ? "is-active" : ""}`}
            onClick={() => onSelect(track.id)}
            aria-pressed={track.id === activeServiceId}
          >
            {track.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function HomeScreen({
  track,
  tracks,
  activeServiceId,
  featuredAnswers,
  searchValue,
  onSearchChange,
  onSubmitSearch,
  onClearSearch,
  answers,
  onAskLia,
  onSwitchService,
  onOpenTrack,
  onOpenThemePanel,
  onOpenAnswerGuide,
  onEnableSafeMode,
}) {
  const trimmedSearch = searchValue.trim();
  const visibleAnswers = trimmedSearch ? answers : answers.slice(0, 4);
  const themeHighlights = featuredAnswers.slice(0, 2);
  const resultsTitle = trimmedSearch ? "Resultados da busca" : `Atalhos em ${track.label}`;
  const resultsCopy = trimmedSearch
    ? "Abrimos as portas mais provaveis para o que foi digitado."
    : "Comece pelos atalhos mais usados dessa categoria e abra a trilha quando quiser.";

  return (
    <>
      <div className="section-copy">
        <p className="section-copy__eyebrow">acesso rapido</p>
        <h1>Encontre o que precisa sem confusao</h1>
        <p>Digite sua situacao, escolha um tema abaixo ou comece pelos exemplos mais buscados.</p>
      </div>

      <form
        className="search-card"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmitSearch();
        }}
      >
        <span>Buscar por situacao, direito ou plataforma</span>
        <input
          type="text"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Ex: medida protetiva, Meu INSS, absorvente"
        />
        <small className="search-card__helper">Exemplos: abrigo urgente, curso gratuito, saude da mulher, igualdade salarial.</small>
        <div className="search-card__actions">
          <button type="submit" className="solid-button">
            Buscar
          </button>
          <button type="button" className="ghost-button" onClick={onClearSearch}>
            Limpar
          </button>
        </div>
      </form>

      <div className="home-quick-actions" aria-label="Atalhos rapidos">
        <a href="tel:190">190 emergencia</a>
        <a href="tel:180">180 orientacao</a>
        <a href="tel:192">192 saude</a>
        <button type="button" onClick={onEnableSafeMode}>
          Modo seguro
        </button>
      </div>

      <section className="resource-section" id="home-themes">
        <div className="section-heading">
          <div>
            <p className="section-copy__eyebrow">temas e atalhos</p>
            <h2>Escolha um tema e veja os exemplos mais buscados</h2>
            <p className="results-section__copy">O tema afina a home e mostra so os atalhos mais uteis para comecar.</p>
          </div>
        </div>

        <ServiceChips tracks={tracks} activeServiceId={activeServiceId} onSelect={onSwitchService} />

        <article className="popular-theme is-active">
          <div className="popular-theme__header">
            <strong>{track.label}</strong>
            <div className="popular-theme__actions">
              <button type="button" className="text-button" onClick={onOpenThemePanel}>
                Ver mais
              </button>
            </div>
          </div>

          <div className="popular-theme__list">
            {themeHighlights.map((answer) => (
              <button
                key={answer.id}
                type="button"
                className="popular-hit"
                onClick={() => onOpenAnswerGuide(answer)}
              >
                <strong>{answer.title}</strong>
                <span>{answer.platform}</span>
              </button>
            ))}
          </div>
        </article>
      </section>

      <section className="results-section" id="home-results">
        <div className="section-heading">
          <div>
            <p className="section-copy__eyebrow">resultado rapido</p>
            <h2>{resultsTitle}</h2>
            <p className="results-section__copy">{resultsCopy}</p>
          </div>
        </div>

        <div className="starter-list starter-list--compact">
          {featuredAnswers.map((answer) => (
            <button key={answer.id} type="button" className="starter-card" onClick={() => onOpenAnswerGuide(answer)}>
              <strong>{answer.title}</strong>
              <span>{answer.platform}</span>
            </button>
          ))}
        </div>

        <div className="answer-list">
          {visibleAnswers.length ? (
            visibleAnswers.map((answer) => (
            <article key={answer.id} className="quick-card">
              <p className="quick-card__eyebrow">{track.label}</p>
              <h3>{answer.title}</h3>
              <p>{answer.simple}</p>
              <div className="quick-card__meta">
                <span>Plataforma</span>
                <strong>{answer.platform}</strong>
              </div>
              <div className="quick-card__meta">
                <span>Onde procurar</span>
                <strong>{answer.where}</strong>
              </div>
              <div className="quick-card__actions">
                <button type="button" className="solid-button" onClick={() => onOpenAnswerGuide(answer)}>
                  Ver passos
                </button>
                <button type="button" className="ghost-button" onClick={() => onOpenTrack(answer.serviceId)}>
                  Abrir trilha
                </button>
              </div>
            </article>
            ))
          ) : (
            <article className="quick-card quick-card--empty">
              <p className="quick-card__eyebrow">busca</p>
              <h3>Nada apareceu ainda</h3>
              <p>Tente outra palavra, como abrigo, curso, Meu SUS Digital, igualdade salarial ou medida protetiva.</p>
              <div className="quick-card__actions">
                <button type="button" className="solid-button" onClick={() => onAskLia("preciso de ajuda para encontrar um servico")}>
                  Perguntar pra Lia
                </button>
              </div>
            </article>
          )}
        </div>
      </section>

      <article className="trust-card trust-card--compact">
        <strong>Informacoes oficiais revisadas em {LAST_REVIEWED_AT}</strong>
        <span>O app prioriza busca simples, portas de entrada claras e trilhas curtas para comecar.</span>
      </article>
    </>
  );
}

function TrailScreen({ track, progressPercent, currentProgress, totalSteps, onOpenStep, getNodeStatus, onAskLia }) {
  const branchCount = track.branches?.length || 0;
  const pathNodes = [
    ...track.steps.map((step, index) => ({
      ...step,
      nodeKind: "lesson",
      nodeStatus: getNodeStatus(index),
      nodeOrder: index,
    })),
    ...(track.branches || []).map((branch, index) => ({
      ...branch,
      nodeKind: "branch",
      nodeStatus: "future",
      nodeOrder: track.steps.length + index,
      rootSide: index % 2 === 0 ? "left" : "right",
    })),
  ];

  return (
    <>
      <div className="section-copy section-copy--center">
        <h1>{track.journeyTitle}</h1>
        <p>{track.journeySubtitle}</p>
      </div>

      <article className="progress-card">
        <div className="progress-card__ribbon">+{track.progressReward} XP</div>
        <div className="progress-card__row">
          <strong>Fase inicial jogavel</strong>
          <div>
            <b>{progressPercent}%</b> concluido
          </div>
        </div>
        <div className="progress-bar">
          <div className="progress-bar__fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
        {branchCount ? (
          <small className="progress-card__helper">
            {totalSteps} licoes liberadas agora e {branchCount} caminho(s) especifico(s) visiveis, mas bloqueados neste MVP.
          </small>
        ) : null}
      </article>

      <section className="trail-map">
        <div className="trail-map__line"></div>
        {pathNodes.map((node) => {
          const isLesson = node.nodeKind === "lesson";
          const status = node.nodeStatus;
          const isCurrent = status === "current";

          return (
            <div
              key={node.id}
              className={`trail-map__item ${isLesson ? "" : `trail-map__item--future trail-map__item--${node.rootSide}`}`}
              style={{ "--delay": `${node.nodeOrder * 90}ms` }}
            >
              {isLesson ? (
                <button
                  type="button"
                  className={`trail-node trail-node--${status}`}
                  onClick={() => onOpenStep(node.nodeOrder)}
                  aria-label={`${node.title}. ${status === "done" ? "Concluido" : status === "current" ? "Etapa atual" : "Bloqueado"}`}
                >
                  <StepIcon type={status === "done" ? "check" : status === "locked" ? "lock" : node.icon} />
                </button>
              ) : (
                <div className="trail-node trail-node--future" aria-hidden="true">
                  <StepIcon type="lock" />
                </div>
              )}

              {isLesson ? (
                <div className="trail-map__label">
                  <strong>{node.title}</strong>
                  <span>
                    {status === "done"
                      ? "Concluido"
                      : status === "current"
                        ? "Etapa atual"
                        : "Bloqueado"}
                    </span>
                </div>
              ) : (
                <div className="trail-map__label trail-map__label--future">
                  <strong>{node.title}</strong>
                </div>
              )}

              {isCurrent ? (
                <button type="button" className="trail-callout" onClick={() => onOpenStep(node.nodeOrder)}>
                  Vamos la!
                </button>
              ) : null}
            </div>
          );
        })}
      </section>

      <article className="tip-card">
        <div>
          <p className="tip-card__eyebrow">Dica extra</p>
          <h3>{track.tipTitle}</h3>
          <p>{track.tipText}</p>
          <button type="button" className="tip-card__button" onClick={onAskLia}>
            {track.tipButton}
          </button>
        </div>
        <div className="tip-card__icon">
          <StepIcon type={track.steps[Math.min(currentProgress, totalSteps - 1)]?.icon || "shield"} />
        </div>
      </article>
    </>
  );
}

function LessonScreen({
  track,
  step,
  stepNumber,
  stepTotal,
  progressPercent,
  selectedChoice,
  isCorrectChoice,
  onBack,
  onChoose,
  onSkip,
  onContinue,
  onOpenHelp,
}) {
  const tutorMessage =
    selectedChoice == null
      ? step.tutorText
      : isCorrectChoice
        ? "Perfeito. Agora voce pode continuar para registrar essa conquista."
        : "Essa opcao nao e a melhor porta. Toque na plataforma ou acao mais direta para o objetivo.";

  return (
    <>
      <div className="lesson-topbar">
        <button type="button" className="icon-button" onClick={onBack}>
          <BackIcon />
        </button>
        <div>
          <div className="lesson-topbar__tags">
            <span>{track.moduleLabel}</span>
            <strong>{track.badgeLabel}</strong>
          </div>
          <h1>{step.lessonTitle}</h1>
        </div>
      </div>

      <div className="progress-bar progress-bar--wide">
        <div className="progress-bar__fill" style={{ width: `${progressPercent}%` }}></div>
      </div>

      <section className="lesson-shell">
        <div className="lesson-shell__header">
          <div className="lesson-shell__brand">gov.b</div>
          <strong>{step.mockTitle}</strong>
          <button type="button" className="lesson-shell__help" onClick={onOpenHelp} aria-label="Ver ajuda da licao">
            ?
          </button>
        </div>

        <div className="lesson-shell__body">
          <h3>{step.mockHeading}</h3>
          <p>{step.lessonPrompt}</p>

          <div className="lesson-shell__options">
            {step.options.map((option, index) => {
              const stateClass =
                selectedChoice === index ? (option.correct ? "is-correct" : "is-wrong") : "";

              return (
                <button
                  key={option.label}
                  type="button"
                  className={`mock-action ${stateClass}`}
                  onClick={() => onChoose(index)}
                >
                  <span className="mock-action__icon">
                    <StepIcon type={index === 0 ? step.icon : index === 1 ? "bank" : "qr"} />
                  </span>
                  <span className="mock-action__text">
                    <strong>{option.label}</strong>
                    <small>{option.description}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="tutor-bubble">
            <p>{tutorMessage}</p>
            <div className="tutor-bubble__avatar">
              <PersonAvatar compact />
            </div>
          </div>

          <div className="lesson-shell__footer">
            <small>
              Passo {stepNumber} de {stepTotal}
            </small>
          </div>
        </div>
      </section>

      <div className="lesson-actions">
        <button type="button" className="ghost-inline" onClick={onBack}>
          <BackIcon />
          Voltar
        </button>
        <button type="button" className="ghost-pill" onClick={onSkip}>
          Pular Tutorial
        </button>
        <button type="button" className="continue-pill" onClick={onContinue}>
          Continuar
        </button>
      </div>
    </>
  );
}

function CelebrationScreen({ profile, stepTitle, xpGain, rewardTitle, rewardText, level, progress, onContinue, onBack }) {
  return (
    <>
      <div className="celebration-hero">
        <div className="celebration-hero__badge">
          <div className="celebration-hero__medal">
            <StepIcon type="shield" />
          </div>
        </div>
        <h1>Parabens, {profile.name}!</h1>
        <p>Voce concluiu a etapa {stepTitle} e avancou no seu caminho digital.</p>
      </div>

      <div className="celebration-stats">
        <article>
          <div className="celebration-stats__icon">
            <BoltIcon />
          </div>
          <strong>+{xpGain} XP</strong>
          <span>Pontos de jornada</span>
        </article>
        <article>
          <div className="celebration-stats__ring">
            <span>{progress}%</span>
          </div>
          <strong>Nivel {level}</strong>
        </article>
      </div>

      <article className="badge-card">
        <div className="badge-card__icon">
          <BadgeIcon />
        </div>
        <div>
          <strong>{rewardTitle}</strong>
          <span>{rewardText}</span>
        </div>
      </article>

      <button type="button" className="celebration-button" onClick={onContinue}>
        Continuar para a proxima licao
        <ArrowIcon />
      </button>

      <button type="button" className="celebration-link" onClick={onBack}>
        Voltar
      </button>
    </>
  );
}

function AchievementsScreen({ xp, level, badgeCount, achievements, onOpenTrack, onOpenCertificate }) {
  return (
    <>
      <div className="section-copy">
        <p className="section-copy__eyebrow">conquistas</p>
        <h1>Seu caminho em badges</h1>
        <p>Reconheca o que ja foi aprendido e quais trilhas ja renderam mais confianca digital.</p>
      </div>

      <div className="celebration-stats">
        <article>
          <div className="celebration-stats__icon">
            <BoltIcon />
          </div>
          <strong>{xp} XP</strong>
          <span>Pontos acumulados</span>
        </article>
        <article>
          <div className="celebration-stats__ring">
            <span>{level}</span>
          </div>
          <strong>Nivel atual</strong>
        </article>
      </div>

      <article className="badge-card">
        <div className="badge-card__icon">
          <BadgeIcon />
        </div>
        <div>
          <strong>{badgeCount} badges desbloqueadas</strong>
          <span>Cada conquista mostra progresso real para a usuaria e para a banca.</span>
        </div>
      </article>

      <div className="panel-actions">
        <button type="button" className="solid-button" onClick={onOpenCertificate}>
          Ver certificado
        </button>
      </div>

      <div className="achievement-list">
        {achievements.map((achievement) => (
          <button
            key={achievement.title}
            type="button"
            className="achievement-item"
            onClick={() => onOpenTrack(achievement.serviceId)}
          >
            <div className="achievement-item__icon">
              <TrophyIcon />
            </div>
            <div>
              <strong>{achievement.title}</strong>
              <span>
                {achievement.progress} passos concluidos
              </span>
              <small>{achievement.reward}</small>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}

function ProfileScreen({ profile, totalCompleted, totalSteps, xp, level, badgeCount, tracks, progressMap, onOpenTrack, onOpenCertificate, onResetDemo }) {
  return (
    <>
      <div className="section-copy">
        <p className="section-copy__eyebrow">perfil</p>
        <h1>Perfil da jornada</h1>
        <p>Uma leitura simples do progresso da usuaria por categoria de servico.</p>
      </div>

      <div className="profile-card">
        <div className="profile-card__top">
          <div className="profile-card__avatar">
            <PersonAvatar compact />
          </div>
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.roleLabel}</span>
            <small>{profile.subtitle}</small>
            <small>ID local: {profile.id}</small>
          </div>
        </div>

        <div className="profile-card__metrics">
          <article>
            <strong>{totalCompleted}/{totalSteps}</strong>
            <span>missoes</span>
          </article>
          <article>
            <strong>{xp}</strong>
            <span>XP</span>
          </article>
          <article>
            <strong>{level}</strong>
            <span>nivel</span>
          </article>
          <article>
            <strong>{badgeCount}</strong>
            <span>badges</span>
          </article>
        </div>
      </div>

      <div className="panel-actions">
        <button type="button" className="solid-button" onClick={onOpenCertificate}>
          Ver certificado
        </button>
        <button type="button" className="ghost-button" onClick={onResetDemo}>
          Reiniciar demo
        </button>
      </div>

      <div className="profile-track-list">
        {tracks.map((track) => (
          <button
            key={track.id}
            type="button"
            className="profile-track-item"
            onClick={() => onOpenTrack(track.id)}
          >
            <div>
              <strong>{track.label}</strong>
              <span>
                {progressMap[track.id]}/{track.steps.length} etapas
              </span>
            </div>
            <div className="profile-track-item__bar">
              <div
                className="profile-track-item__fill"
                style={{ width: `${(progressMap[track.id] / track.steps.length) * 100}%` }}
              ></div>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}

function MenuSheet({
  open,
  activeTrack,
  largeText,
  highContrast,
  onGoHome,
  onOpenSources,
  onOpenAbout,
  onOpenCertificate,
  onEnableSafeMode,
  onToggleLargeText,
  onToggleHighContrast,
  onResetDemo,
  onClose,
}) {
  return (
    <>
      <div className={`sheet-scrim ${open ? "is-visible" : ""}`} onClick={onClose}></div>
      <aside className={`sheet-card menu-sheet ${open ? "is-open" : ""}`} aria-hidden={!open} role="dialog" aria-modal="true">
        <div className="sheet-card__handle"></div>
        <div className="sheet-card__header">
          <div>
            <p className="assistant-panel__eyebrow">menu</p>
            <h2>Atalhos da Missão Cidadã</h2>
          </div>
          <button type="button" className="text-button" onClick={onClose}>
            Fechar
          </button>
        </div>

        <div className="menu-sheet__list">
          <button type="button" className="menu-action" onClick={onGoHome}>
            <strong>Inicio rapido</strong>
            <span>Busque direitos, beneficios e servicos sem depender do nome do orgao.</span>
          </button>
          <button type="button" className="menu-action" onClick={onOpenSources}>
            <strong>Fontes oficiais de {activeTrack.label}</strong>
            <span>Abra os servicos e oportunidades usados nessa categoria do prototipo.</span>
          </button>
          <button type="button" className="menu-action" onClick={onOpenCertificate}>
            <strong>Certificado de jornada</strong>
            <span>Mostre progresso, XP e nivel em uma tela de demo pronta para banca.</span>
          </button>
          <button type="button" className="menu-action" onClick={onToggleLargeText}>
            <strong>{largeText ? "Texto maior ativado" : "Texto maior"}</strong>
            <span>{largeText ? "Voltar para o tamanho padrao." : "Aumenta fontes e espacos para facilitar a leitura."}</span>
          </button>
          <button type="button" className="menu-action" onClick={onToggleHighContrast}>
            <strong>{highContrast ? "Alto contraste ativado" : "Alto contraste"}</strong>
            <span>{highContrast ? "Voltar para a paleta padrao." : "Aumenta contraste visual para leitura e toque."}</span>
          </button>
          <button type="button" className="menu-action" onClick={onEnableSafeMode}>
            <strong>Modo seguro</strong>
            <span>Troca a interface por uma tela neutra em um toque.</span>
          </button>
          <button type="button" className="menu-action" onClick={onOpenAbout}>
            <strong>Como o app funciona</strong>
            <span>Resume a tese do produto, a triagem e as trilhas aplicadas.</span>
          </button>
          <button type="button" className="menu-action" onClick={onResetDemo}>
            <strong>Reiniciar demo</strong>
            <span>Volta a jornada para o ponto ideal de apresentacao.</span>
          </button>
        </div>

        <p className="sheet-note">
          Conteudo revisado com fontes oficiais federais, de Goias e de Goiania ate {LAST_REVIEWED_AT}. Em urgencia, priorize 190, 180 e a rede oficial.
        </p>
      </aside>
    </>
  );
}

function DetailSheet({
  panel,
  speechSupported,
  onClose,
  onOpenDetailPanel,
  onOpenTrack,
  onAskLia,
  onReadAloud,
}) {
  if (!panel) return null;

  const metaItems = [
    panel.platform ? { label: "Plataforma", value: panel.platform } : null,
    panel.where ? { label: "Onde procurar", value: panel.where } : null,
    panel.territory ? { label: "Territorio", value: panel.territory } : null,
    panel.law ? { label: "Base legal", value: panel.law } : null,
  ].filter(Boolean);

  if (panel.kind === "sources") {
    return (
      <>
        <div className="sheet-scrim is-visible" onClick={onClose}></div>
        <aside className="sheet-card detail-sheet is-open" aria-hidden={false} role="dialog" aria-modal="true">
          <div className="sheet-card__handle"></div>
          <div className="sheet-card__header">
            <div>
              <p className="assistant-panel__eyebrow">fontes oficiais</p>
              <h2>{panel.title}</h2>
            </div>
            <div className="sheet-card__header-actions">
              <button type="button" className="text-button" onClick={onClose}>
                Fechar
              </button>
            </div>
          </div>

          <p className="sheet-card__copy">{panel.subtitle}</p>

          <div className="source-stack">
            {panel.resources.map((resource) => (
              <article key={resource.id} className="source-card">
                <strong>{resource.title}</strong>
                <span>{resource.subtitle}</span>
                <small>{resource.where}</small>
                <div className="source-links">
                  {resource.sources?.length ? (
                    resource.sources.map((source) => (
                      <a key={source.label} href={source.url} {...getLinkProps(source.url)}>
                        {source.label}
                      </a>
                    ))
                  ) : (
                    <button type="button" onClick={() => onOpenTrack(resource.serviceId)}>
                      Abrir trilha
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </aside>
      </>
    );
  }

  if (panel.kind === "theme") {
    const sections = [
      {
        key: "regional",
        title: "Goiânia, Goias e rede local",
        copy: "Comece pelo que esta mais perto da realidade local da pessoa: cidade, estado e rede de apoio da regiao.",
        items: panel.groupedEntries?.regional || [],
      },
      {
        key: "federal",
        title: "Servicos e direitos federais",
        copy: "Depois veja os canais nacionais, programas federais e direitos que valem de forma mais ampla.",
        items: panel.groupedEntries?.federal || [],
      },
    ].filter((section) => section.items.length);

    return (
      <>
        <div className="sheet-scrim is-visible" onClick={onClose}></div>
        <aside className="sheet-card detail-sheet is-open" aria-hidden={false} role="dialog" aria-modal="true">
          <div className="sheet-card__handle"></div>
          <div className="sheet-card__header">
            <div>
              <p className="assistant-panel__eyebrow">ver mais</p>
              <h2>{panel.title}</h2>
            </div>
            <div className="sheet-card__header-actions">
              <button type="button" className="text-button" onClick={onClose}>
                Fechar
              </button>
            </div>
          </div>

          <p className="sheet-card__copy">{panel.subtitle}</p>

          {sections.map((section) => (
            <section key={section.key} className="sheet-block">
              <h3>{section.title}</h3>
              <p className="sheet-card__copy">{section.copy}</p>
              {[
                {
                  key: "resource",
                  title: "Servicos para resolver agora",
                  copy: "Apps, canais e portas oficiais para usar primeiro.",
                },
                {
                  key: "guide",
                  title: "Beneficios e ajuda",
                  copy: "Apoios, programas e caminhos praticos para comecar.",
                },
                {
                  key: "right",
                  title: "Direitos para entender melhor",
                  copy: "Explicacoes simples sobre direitos ligados a esse tema.",
                },
              ]
                .map((category) => ({
                  ...category,
                  items: section.items.filter((entry) => entry.entryKind === category.key),
                }))
                .filter((category) => category.items.length)
                .map((category) => (
                  <div key={`${section.key}-${category.key}`} className="sheet-block">
                    <h3>{category.title}</h3>
                    <p className="sheet-card__copy">{category.copy}</p>
                    <div className="source-stack">
                      {category.items.map((entry) => (
                        <article key={`${section.key}-${entry.entryKind}-${entry.entryId}`} className="source-card">
                          <span className="resource-card__tag">{entry.entryTypeLabel}</span>
                          <strong>{entry.title}</strong>
                          <span>{entry.subtitle}</span>
                          {entry.platform ? <small>Plataforma: {entry.platform}</small> : null}
                          {entry.where ? <small>Onde procurar: {entry.where}</small> : null}
                          {entry.territory ? <small>Territorio: {entry.territory}</small> : null}
                          {entry.law ? <small>Base legal: {entry.law}</small> : null}

                          {entry.steps?.length ? (
                            <div className="sheet-list">
                              {entry.steps.map((step) => (
                                <div key={`${entry.entryId}-${step}`} className="sheet-list__item">
                                  <span className="sheet-list__dot"></span>
                                  <p>{step}</p>
                                </div>
                              ))}
                            </div>
                          ) : null}

                          {entry.documents?.length ? (
                            <div className="chip-list">
                              {entry.documents.map((document) => (
                                <span key={`${entry.entryId}-${document}`} className="info-chip">
                                  {document}
                                </span>
                              ))}
                            </div>
                          ) : null}

                          {entry.sources?.length ? (
                            <div className="source-links source-links--stack">
                              {entry.sources.map((source) => (
                                <a key={`${entry.entryId}-${source.label}-${source.url}`} href={source.url} {...getLinkProps(source.url)}>
                                  {source.label}
                                </a>
                              ))}
                            </div>
                          ) : null}

                          {entry.warning ? <p className="sheet-warning">{entry.warning}</p> : null}
                          {entry.note ? <p className="sheet-note">{entry.note}</p> : null}

                          <div className="source-links">
                            <button
                              type="button"
                              onClick={() => onOpenDetailPanel(entry.detailPanel)}
                            >
                              {entry.actionLabel}
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
            </section>
          ))}

          {panel.note ? <p className="sheet-note">{panel.note}</p> : null}
          {panel.checkedAt ? <p className="sheet-review">Conteudo revisado em {panel.checkedAt}</p> : null}

          <div className="sheet-actions">
            <button type="button" className="solid-button" onClick={() => onOpenTrack(panel.serviceId)}>
              Abrir trilha
            </button>
            <button type="button" className="ghost-button" onClick={() => onAskLia(panel.title)}>
              Perguntar pra Lia
            </button>
          </div>
        </aside>
      </>
    );
  }

  return (
    <>
      <div className="sheet-scrim is-visible" onClick={onClose}></div>
      <aside className="sheet-card detail-sheet is-open" aria-hidden={false} role="dialog" aria-modal="true">
        <div className="sheet-card__handle"></div>
        <div className="sheet-card__header">
          <div>
            <p className="assistant-panel__eyebrow">{panel.kind === "about" ? "proposta" : "guia rapido"}</p>
            <h2>{panel.title}</h2>
          </div>
          <div className="sheet-card__header-actions">
            {speechSupported ? (
              <button type="button" className="text-button" onClick={() => onReadAloud(panel)}>
                Ouvir
              </button>
            ) : null}
            <button type="button" className="text-button" onClick={onClose}>
              Fechar
            </button>
          </div>
        </div>

        <p className="sheet-card__copy">{panel.subtitle}</p>

        {metaItems.length ? (
          <div className="sheet-meta">
            {metaItems.map((item) => (
              <article key={`${item.label}-${item.value}`}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </article>
            ))}
          </div>
        ) : null}

        {panel.steps?.length ? (
          <section className="sheet-block">
            <h3>Passo a passo</h3>
            <div className="sheet-list">
              {panel.steps.map((step) => (
                <div key={step} className="sheet-list__item">
                  <span className="sheet-list__dot"></span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {panel.documents?.length ? (
          <section className="sheet-block">
            <h3>O que pode ser pedido</h3>
            <div className="chip-list">
              {panel.documents.map((doc) => (
                <span key={doc} className="info-chip">
                  {doc}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {panel.channels?.length ? (
          <section className="sheet-block">
            <h3>Canais rapidos</h3>
            <div className="source-links">
              {panel.channels.map((channel) => (
                <a key={`${channel.label}-${channel.url}`} href={channel.url} {...getLinkProps(channel.url)}>
                  {channel.label}
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {panel.sources?.length ? (
          <section className="sheet-block">
            <h3>Fontes oficiais</h3>
            <div className="source-links source-links--stack">
              {panel.sources.map((source) => (
                <a key={`${source.label}-${source.url}`} href={source.url} {...getLinkProps(source.url)}>
                  {source.label}
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {panel.warning ? <p className="sheet-warning">{panel.warning}</p> : null}
        {panel.note ? <p className="sheet-note">{panel.note}</p> : null}
        {panel.checkedAt ? <p className="sheet-review">Conteudo revisado em {panel.checkedAt}</p> : null}

        <div className="sheet-actions">
          <button type="button" className="solid-button" onClick={() => onOpenTrack(panel.serviceId)}>
            Abrir trilha
          </button>
          <button type="button" className="ghost-button" onClick={() => onAskLia(panel.title)}>
            Perguntar pra Lia
          </button>
        </div>
      </aside>
    </>
  );
}

function CertificateSheet({ open, profile, level, xp, totalCompleted, totalSteps, completedTracks, onClose, onShare }) {
  return (
    <>
      <div className={`sheet-scrim ${open ? "is-visible" : ""}`} onClick={onClose}></div>
      <aside className={`sheet-card certificate-sheet ${open ? "is-open" : ""}`} aria-hidden={!open} role="dialog" aria-modal="true">
        <div className="sheet-card__handle"></div>
        <div className="sheet-card__header">
          <div>
            <p className="assistant-panel__eyebrow">certificado</p>
            <h2>Resumo da jornada</h2>
          </div>
          <button type="button" className="text-button" onClick={onClose}>
            Fechar
          </button>
        </div>

        <div className="certificate-sheet__hero">
          <div className="certificate-sheet__seal">
            <BadgeIcon />
          </div>
          <strong>{profile.name}</strong>
          <span>{profile.subtitle}</span>
        </div>

        <div className="certificate-sheet__metrics">
          <article>
            <strong>{totalCompleted}/{totalSteps}</strong>
            <span>missoes</span>
          </article>
          <article>
            <strong>{xp}</strong>
            <span>XP</span>
          </article>
          <article>
            <strong>{level}</strong>
            <span>nivel</span>
          </article>
          <article>
            <strong>{completedTracks}</strong>
            <span>trilhas completas</span>
          </article>
        </div>

        <p className="sheet-note">
          Esse certificado simboliza confianca digital aplicada a direitos, servicos publicos e oportunidades reais.
        </p>

        <div className="sheet-actions">
          <button type="button" className="solid-button certificate-share-button" onClick={onShare}>
            Compartilhar resumo
          </button>
          <button type="button" className="ghost-button" onClick={onClose}>
            Voltar
          </button>
        </div>
      </aside>
    </>
  );
}

function SafeModeScreen({ onResume }) {
  return (
    <div className="safe-screen">
      <div className="safe-screen__header">
        <span>Visao protegida</span>
        <button type="button" className="text-button" onClick={onResume}>
          Retomar app
        </button>
      </div>

      <div className="safe-screen__hero">
        <h1>Resumo do dia</h1>
        <p>Tela neutra ativada para reduzir exposicao em situacoes sensiveis.</p>
      </div>

      <div className="safe-screen__cards">
        <article>
          <strong>Agenda</strong>
          <span>2 lembretes importantes</span>
        </article>
        <article>
          <strong>Saude</strong>
          <span>1 cuidado pendente</span>
        </article>
        <article>
          <strong>Estudo</strong>
          <span>1 trilha salva</span>
        </article>
      </div>

      <button type="button" className="safe-screen__button" onClick={onResume}>
        Voltar para Missão Cidadã
      </button>
    </div>
  );
}

function NavItem({ active, label, icon, onClick, emphasis = false }) {
  return (
    <button
      type="button"
      className={`bottom-nav__item ${active ? "is-active" : ""} ${emphasis ? "is-emphasis" : ""}`}
      onClick={onClick}
    >
      <span className="bottom-nav__icon-wrap">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function StepIcon({ type }) {
  switch (type) {
    case "check":
      return <CheckIcon />;
    case "lock":
      return <LockIcon />;
    case "user-plus":
      return <UserPlusIcon />;
    case "bank":
      return <BankIcon />;
    case "brief":
      return <BriefIcon />;
    case "cap":
      return <CapIcon />;
    case "star":
      return <StarIcon />;
    case "coin":
      return <CoinIcon />;
    case "heart":
      return <HeartIcon />;
    case "phone":
      return <PhoneIcon />;
    case "cross":
      return <CrossIcon />;
    case "flower":
      return <FlowerIcon />;
    case "shield":
      return <ShieldIcon />;
    case "alert":
      return <AlertIcon />;
    case "home":
      return <HomeIcon compact />;
    case "scale":
      return <ScaleIcon />;
    case "mind":
      return <MindIcon />;
    case "equal":
      return <EqualIcon />;
    case "megaphone":
      return <MegaphoneIcon />;
    case "clock":
      return <ClockIcon />;
    case "qr":
      return <QrIcon />;
    default:
      return <StarIcon />;
  }
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PersonAvatar({ compact = false }) {
  return (
    <div className={`avatar-logo ${compact ? "is-compact" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="30" className="avatar-logo__bg" />
        <circle cx="32" cy="32" r="29" className="avatar-logo__ring" />
        <path
          className="avatar-logo__blindfold"
          d="M20 19.5c4.2-3.1 8-4.6 12.2-4.6 5.1 0 9.1 1.9 12.5 5.1l-1.9 2.3c-3-2.2-6.4-3.5-10.8-3.5-3.6 0-7 1.1-10.1 3.4z"
        />
        <path
          className="avatar-logo__head"
          d="M32 17.4c4.6 0 8.4 3.7 8.4 8.2 0 4.4-3.8 8-8.4 8s-8.4-3.6-8.4-8c0-4.5 3.8-8.2 8.4-8.2z"
        />
        <path
          className="avatar-logo__robe"
          d="M21.2 48.8c1.7-8.2 6.3-12.8 10.8-12.8 4.6 0 9.2 4.6 10.8 12.8H21.2z"
        />
        <path className="avatar-logo__neck" d="M29.4 31.7h5.2v6.2h-5.2z" />
        <path
          className="avatar-logo__scale"
          d="M46.5 27.5a2.2 2.2 0 1 1 2.2 2.2h-1.2v9.4l6 1.2 3.1 7.1a1.6 1.6 0 0 1-1.5 2.3H42.4a1.6 1.6 0 0 1-1.5-2.3l3.1-7.1 6-1.2v-9.4h-1.3a2.2 2.2 0 0 1-2.2-2.2zm-1.1 14.4-1.8 4.2h10.1l-1.8-4.2zm-27.9-14.4a2.2 2.2 0 1 0-2.2 2.2h1.2v9.4l-6 1.2-3.1 7.1a1.6 1.6 0 0 0 1.5 2.3h12.7a1.6 1.6 0 0 0 1.5-2.3l-3.1-7.1-6-1.2v-9.4h1.3a2.2 2.2 0 0 0 2.2-2.2zm1.1 14.4 1.8 4.2H10.3l1.8-4.2z"
        />
      </svg>
    </div>
  );
}

function HomeIcon({ compact = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={compact ? "icon-compact" : ""}>
      <path d="M4 11.5 12 5l8 6.5V20h-5v-5H9v5H4z" fill="currentColor" />
    </svg>
  );
}

function PathIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 16c2.5 0 2.5-8 5-8s2.5 8 5 8 2.5-8 6-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="4" cy="16" r="2" fill="currentColor" />
      <circle cx="9" cy="8" r="2" fill="currentColor" />
      <circle cx="14" cy="16" r="2" fill="currentColor" />
      <circle cx="20" cy="8" r="2" fill="currentColor" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 4h8v3h2a2 2 0 0 1-2 2h-.3A4.7 4.7 0 0 1 13 12.7V15h3v2H8v-2h3v-2.3A4.7 4.7 0 0 1 8.3 9H8A2 2 0 0 1 6 7h2z" fill="currentColor" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" fill="currentColor" />
      <path d="M5 20c1-4 4-6 7-6s6 2 7 6" fill="currentColor" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.5 10V8a4.5 4.5 0 1 1 9 0v2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="6" y="10" width="12" height="10" rx="2.5" fill="currentColor" />
    </svg>
  );
}

function UserPlusIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10" cy="9" r="4" fill="currentColor" />
      <path d="M3.5 19c1.4-3.3 4.1-5 6.5-5 2.5 0 5.2 1.7 6.6 5" fill="currentColor" />
      <path d="M18 7v6M15 10h6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9h16M6 9v7M10 9v7M14 9v7M18 9v7M3 18h18M12 4l8 3H4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BriefIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="7" width="16" height="12" rx="2.4" fill="currentColor" />
      <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" fill="none" stroke="#fff" strokeWidth="1.8" />
    </svg>
  );
}

function CapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 9.5 12 5l9 4.5L12 14z" fill="currentColor" />
      <path d="M6.5 11.2V15c2 1.4 4 2 5.5 2 1.6 0 3.6-.6 5.5-2v-3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 3 2.5 5.4 5.9.8-4.3 4.2 1 5.8L12 16.2 6.9 19.2l1-5.8L3.6 9.2l5.9-.8z" fill="currentColor" />
    </svg>
  );
}

function CoinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="currentColor" />
      <path d="M9 10.5c.4-.9 1.3-1.5 3-1.5s2.8.7 2.8 1.8c0 2-4.8 1.2-4.8 3.3 0 1 1 1.9 2.6 1.9 1.4 0 2.4-.5 2.9-1.5" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20c-4.6-3.5-7-6-7-9a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 3-2.4 5.5-7 9Z" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8" y="3.5" width="8" height="17" rx="2.2" fill="currentColor" />
      <circle cx="12" cy="17.5" r="1" fill="#fff" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z" fill="currentColor" />
    </svg>
  );
}

function FlowerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <circle cx="12" cy="6.5" r="3" fill="currentColor" opacity=".78" />
      <circle cx="17.5" cy="12" r="3" fill="currentColor" opacity=".78" />
      <circle cx="12" cy="17.5" r="3" fill="currentColor" opacity=".78" />
      <circle cx="6.5" cy="12" r="3" fill="currentColor" opacity=".78" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 19 6v5.6c0 4-2.8 6.9-7 9.4-4.2-2.5-7-5.4-7-9.4V6z" fill="currentColor" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4 4 18h16z" fill="currentColor" />
      <path d="M12 9v4.4M12 16.2h.01" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ScaleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M7 7h10M6 19h12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="m7 7-3 5h6zM17 7l-3 5h6z" fill="currentColor" />
    </svg>
  );
}

function MindIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4a6 6 0 0 0-6 6c0 2.3 1.2 3.4 2.2 4.3.8.7 1.3 1.2 1.3 2.2V18h5v-1.5c0-1 .5-1.5 1.3-2.2 1-.9 2.2-2 2.2-4.3a6 6 0 0 0-6-6Z" fill="currentColor" />
    </svg>
  );
}

function EqualIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 9h12M6 15h12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function MegaphoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12v-2.8L14 6v12l-10-3.2z" fill="currentColor" />
      <path d="M17 9.2a4.4 4.4 0 0 1 0 5.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 8v4.5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function QrIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M15 15h2v2h-2zM19 15h1v1h-1zM17 17h3v3h-3z" fill="currentColor" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m13 3-6 9h4l-1 9 7-10h-4z" fill="currentColor" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="9" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m9.5 13.2-1 6.3L12 17l3.5 2.5-1-6.3" fill="currentColor" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.5 5 7 12l7.5 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
