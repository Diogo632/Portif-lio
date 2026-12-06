/* ==========================================================================
   DADOS DO PORTFÓLIO
   --------------------------------------------------------------------------
   Este é o único arquivo que você precisa editar para personalizar o site.
   - Campos vazios ("") são simplesmente escondidos na página.
   - Para adicionar um item (projeto, experiência...), copie um bloco { ... },
     cole na lista e troque os valores.
   ========================================================================== */

const PERFIL = {
  nome: "Diogo Albuquerque",
  titulo: "Dados, IA & Automação",
  localizacao: "Guarulhos, SP",

  // Frase principal do topo. O trecho entre *asteriscos* ganha a cor de destaque.
  // Também aceita uma lista de frases: ["frase 1", "frase 2"].
  manchete: "*Análise de dados* que orienta decisões e *IA* que se sustenta na operação.",

  intro:
    "Crio automações, treino agentes de IA em produção e analiso dados que realmente auxiliam na tomada de decisão. Atualmente atuo como analista de suporte na Active Corp, empresa que desenvolve sistemas para operações logísticas. Como vim de uma trajetória em logística, compreendo todos os processos de supply chain e transporte. Hoje uso esse conhecimento, aliado à tecnologia, para criar soluções internas e melhorar a experiência do cliente.",

  // Indicadores da faixa do topo.
  numeros: [
    { valor: "3 anos", rotulo: "na Active Corp, de trainee a analista júnior II" },
    { valor: "5 anos", rotulo: "em logística e transportes antes da tecnologia" },
    { valor: "N1", rotulo: "atendimento feito por agentes de IA que eu treino e avalio" },
  ],

  // Seção "Quem sou". Cada item vira um parágrafo.
  sobre: [
    "Estou na Active Corp desde 2023, quando entrei como trainee. Hoje trabalho com os agentes de IA que atendem clientes pelo WhatsApp e pelo Bitrix24: avalio as respostas, ajusto prompts e base de conhecimento e acompanho os indicadores em dashboards de Power BI.",
    "Antes disso, passei por transportadoras e operadores logísticos, planejando cargas, negociando fretes, emitindo CT-e e MDF-e e lidando com gerenciadoras de risco. Conhecer a operação por dentro me ajuda a fazer as perguntas certas antes de automatizar qualquer coisa.",
    "Estudo na UNINTER e uso este espaço para documentar os projetos que desenvolvo.",
  ],

  formacao: [
    {
      curso: "", // ex.: "Análise e Desenvolvimento de Sistemas"
      instituicao: "UNINTER, Centro Universitário Internacional",
      periodo: "", // ex.: "2023 – 2026"
    },
  ],

  // Seção "O que eu faço hoje".
  frentes: [
    {
      titulo: "Agentes de IA",
      texto: "Treino, valido e evoluo agentes que fazem o atendimento N1, cuidando dos prompts e da base de conhecimento.",
      ferramentas: ["Engenharia de prompts", "RAG", "Embeddings"],
    },
    {
      titulo: "Dados e BI",
      texto: "Extraio e analiso os dados dos atendimentos para medir a assertividade da IA e encontrar onde melhorar.",
      ferramentas: ["SQL Server", "Power BI", "Python"],
    },
    {
      titulo: "Automação",
      texto: "Construo fluxos que tiram o trabalho manual do caminho e deixam a operação mais rápida.",
      ferramentas: ["n8n", "Python", "Webhooks"],
    },
    {
      titulo: "Integrações",
      texto: "Conecto sistemas por APIs REST e SOAP, do mapeamento do processo ao teste do payload.",
      ferramentas: ["APIs REST", "SOAP", "JSON / XML", "Postman"],
    },
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/diogo-albuquerque-5312811b8",
    github: "https://github.com/Diogo632",
    email: "", // ex.: "voce@email.com"
    curriculo: "", // ex.: "assets/curriculo.pdf"
  },
};

/* --------------------------------------------------------------------------
   EXPERIÊNCIA (da mais recente para a mais antiga)
   - area:      "Tecnologia" ou "Logística e transportes" (define a cor do marcador)
   - cargos:    um ou mais cargos na mesma empresa, do mais recente ao mais antigo.
                Use o formato "mês. ano – mês. ano" (ex.: "out. 2022 – mar. 2023")
                e "atual" para o cargo de hoje.
   - resumo:    uma frase sobre o trabalho (opcional)
   - destaques: lista de realizações (opcional)
   - tags:      ferramentas e competências (opcional)
   -------------------------------------------------------------------------- */
const EXPERIENCIA = [
  {
    area: "Tecnologia",
    empresa: "Active Corp",
    local: "Guarulhos, SP",
    cargos: [
      { titulo: "Analista de Suporte Júnior II", periodo: "jan. 2026 – atual" },
      { titulo: "Analista de Suporte Júnior", periodo: "jan. 2025 – jan. 2026" },
      { titulo: "Analista de Suporte Trainee", periodo: "dez. 2023 – jan. 2025" },
    ],
    resumo: "",
    destaques: [
      "Treinamento, validação e evolução de agentes de IA para atendimento N1 integrados ao WhatsApp e ao Bitrix24, com engenharia de prompts e evolução contínua da base de conhecimento.",
      "Análise dos atendimentos feitos pela IA (desempenho, assertividade e pontos de melhoria) e criação de dashboards de indicadores em Power BI.",
      "Automações e fluxos de trabalho com n8n e Python, reduzindo atividades manuais e aumentando a eficiência operacional.",
      "Integrações com sistemas de terceiros via APIs REST e SOAP: webhooks, payloads em XML e JSON e testes com Postman e Boomerang.",
      "Levantamento de requisitos e mapeamento de processos com clientes e equipes de TI, propondo melhorias junto aos times de produto e desenvolvimento.",
      "Suporte especializado aos sistemas ActiveTrans, OnSupply e TudoEntregue: análise de incidentes, reprodução de bugs, validação de correções e consultas em SQL Server.",
    ],
    tags: ["Agentes de IA", "Engenharia de prompts", "n8n", "Python", "Power BI", "SQL Server", "APIs REST/SOAP", "Postman"],
  },
  {
    area: "Logística e transportes",
    empresa: "TSA Cargo Transportes",
    local: "Guarulhos, SP",
    cargos: [{ titulo: "Analista de Logística", periodo: "mar. 2023 – dez. 2023" }],
    resumo: "Gestão e contratação de agregados para as filiais de Guarulhos, Campinas e São Vicente, negociação de fretes e controle de custos logísticos.",
  },
  {
    area: "Logística e transportes",
    empresa: "Novorumo Transportes",
    local: "Guarulhos, SP",
    cargos: [
      { titulo: "Analista de Logística", periodo: "out. 2022 – mar. 2023" },
      { titulo: "Assistente de Logística", periodo: "jun. 2021 – out. 2022" },
    ],
    resumo: "Planejamento de transportes e programação de frota, contratação de agregados, negociação de fretes e emissão de CT-e, MDF-e e CIOT.",
  },
  {
    area: "Logística e transportes",
    empresa: "GEFCO",
    local: "Guarulhos, SP",
    cargos: [{ titulo: "Auxiliar Administrativo", periodo: "set. 2018 – mai. 2019" }],
    resumo: "Análise de fretes, pedágios e rotas, cadastro na gerenciadora de riscos e abertura de viagens.",
  },
  {
    area: "Logística e transportes",
    empresa: "Grupo Prime Cargo",
    local: "São Paulo, SP",
    cargos: [{ titulo: "Auxiliar Administrativo", periodo: "mar. 2016 – set. 2017" }],
    resumo: "Controle de pagamentos de parceiros e agentes e acompanhamento de cargas perecíveis e secas.",
  },
];

/* --------------------------------------------------------------------------
   PROJETOS
   - titulo:    nome do projeto
   - descricao: o que ele faz e qual foi o seu papel
   - tags:      ferramentas usadas
   - imagem:    caminho de uma imagem, ex.: "assets/projetos/arion.png" (opcional)
   - codigo:    link do repositório (só se for público)
   - demo:      link do projeto publicado (opcional)
   - ano:       opcional
   -------------------------------------------------------------------------- */
const PROJETOS = [
  {
    titulo: "a.rion",
    descricao: "", // TODO: descreva o projeto
    tags: [], // ex.: ["n8n", "Python"]
    imagem: "",
    codigo: "",
    demo: "",
    ano: "",
  },
];
