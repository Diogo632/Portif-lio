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
  atualmente: "Analista de Suporte Júnior II, Active Corp",

  // Frase principal do topo. O trecho entre *asteriscos* ganha a cor de destaque.
  // Também aceita uma lista de frases: ["frase 1", "frase 2"].
  manchete: "*Análise de dados* que orienta decisões e *IA* que se sustenta na operação.",

  intro:
    "Crio automações, treino agentes de IA em produção e analiso dados que realmente auxiliam na tomada de decisão. Atualmente atuo como analista de suporte na Active Corp, empresa que desenvolve sistemas para operações logísticas. Como vim de uma trajetória em logística, compreendo todos os processos de supply chain e transporte. Hoje uso esse conhecimento, aliado à tecnologia, para criar soluções internas e melhorar a experiência do cliente.",

  // Indicadores da faixa do topo.
  numeros: [
    { valor: "3 anos", rotulo: "na Active Corp, de trainee a analista júnior II" },
    { valor: "5 anos", rotulo: "em logística e transportes antes da tecnologia" },
    { valor: "N1/N2", rotulo: "atuando no N1 e N2, acompanhando performance e treinamento dos agentes de IA no N1" },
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
