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
    { valor: "3 anos", rotulo: "atuando com tecnologia" },
    { valor: "5 anos", rotulo: "em logística e transportes antes da tecnologia" },
    { valor: "N1/N2", rotulo: "atuando no N1 e N2, acompanhando performance e treinamento dos agentes de IA no N1" },
  ],

  // Seção "Como eu trabalho": princípios com título e texto.
  // (Também aceita texto simples: cada item vira um parágrafo.)
  sobre: [
    {
      titulo: "Primeiro o processo, depois a ferramenta.",
      texto: "Antes de automatizar ou colocar IA em algo, entendo como a operação funciona de verdade. Foi isso que a logística me ensinou.",
    },
    {
      titulo: "O que não é medido não melhora.",
      texto: "Acompanho a performance dos agentes com dados e dashboards, e são esses números que guiam cada ajuste.",
    },
    {
      titulo: "IA precisa se sustentar no dia a dia.",
      texto: "Prefiro soluções que a equipe entende e de fato são viáveis de se manter, a protótipos que impressionam e não duram.",
    },
  ],

  formacao: [
    {
      curso: "", // ex.: "Análise e Desenvolvimento de Sistemas"
      instituicao: "UNINTER, Centro Universitário Internacional",
      periodo: "", // ex.: "2023 – 2026"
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
   - descricao: o que ele faz e qual foi o seu papel (aparece no card)
   - detalhes:  lista de pontos que aparecem no painel aberto (opcional)
   - tags:      ferramentas usadas
   - imagem:    imagem principal, ex.: "assets/projetos/arion.webp" (opcional)
   - legenda:   legenda da imagem principal (opcional)
   - galeria:   mais imagens para o painel: [{ src: "...", legenda: "..." }] (opcional)
   - destaque:  true para o projeto que aparece grande no topo (só um);
                os outros aparecem em lista, na ordem em que estão aqui
   - area:      ex.: "IA", "Dados", "Automação". Com 4 ou mais projetos em
                2 ou mais áreas, aparece um filtro por área (opcional)
   - status:    ex.: "Em produção", "Em desenvolvimento" (opcional)
   - codigo:    link do repositório (só se for público)
   - demo:      link do projeto publicado (opcional)
   - ano:       opcional
   -------------------------------------------------------------------------- */
const PROJETOS = [
  {
    titulo: "ARION",
    destaque: true,
    area: "IA",
    status: "Projeto pessoal",
    descricao:
      "Assistente pessoal de IA em português que roda no próprio computador, com as camadas gratuitas do Gemini e do Groq. Tem memória em notas do Obsidian, voz e um app Android.",
    detalhes: [
      "Conversa com memória: lembra fatos e preferências e mostra quais memórias usou em cada resposta.",
      "Fala e ouve, com um modo de conversa sem as mãos.",
      "Lembretes, tarefas com cobrança, rotinas em horários marcados e check-in da noite.",
      "Pesquisa na internet e lê imagens, PDF, áudio, Word, Excel e PowerPoint.",
      "App Android que funciona com o PC desligado e sincroniza depois.",
    ],
    tags: ["Python", "FastAPI", "Gemini", "Groq", "SQLite", "React Native", "Obsidian"],
    imagem: "assets/projetos/arion-conversa.webp",
    legenda: "Conversa no tema escuro: plano de estudos montado com base nas memórias.",
    galeria: [
      { src: "assets/projetos/arion-inicio-claro.webp", legenda: "Tela inicial com sugestões e as tarefas do dia." },
      { src: "assets/projetos/arion-tarefas.webp", legenda: "Tarefas com cobrança e acompanhamento da semana." },
      { src: "assets/projetos/arion-memorias.webp", legenda: "Memórias: cada uma é uma nota no Obsidian." },
      { src: "assets/projetos/arion-celular.webp", legenda: "App Android, tema escuro." },
    ],
    codigo: "https://github.com/Diogo632/arion",
    demo: "",
    ano: "",
  },
];
