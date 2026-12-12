# Portfólio · Diogo Albuquerque

Portfólio pessoal com foco em dados, IA e automação. Feito com HTML, CSS e JavaScript puros, sem frameworks e sem etapa de build: basta abrir o `index.html`.

## Estrutura

```
index.html          → estrutura da página e títulos das seções
css/style.css       → visual (cores, fontes, layout)
js/dados.js         → SEUS DADOS: perfil e projetos  ← edite aqui
js/main.js          → monta a página a partir de dados.js
assets/             → favicon, imagens e (opcional) currículo em PDF
assets/projetos/    → imagens dos projetos
```

## Como personalizar

Quase tudo se faz no arquivo **`js/dados.js`**. Campos vazios (`""`) não aparecem no site.

- **`PERFIL`**
  - `manchete`: a frase grande do topo (ou uma lista de frases, uma por linha). O trecho entre `*asteriscos*` ganha a cor de destaque.
  - `intro`: o parágrafo de apresentação.
  - `numeros`: os indicadores da faixa do topo (valor + rótulo).
  - `sobre`: os princípios da seção "Como eu trabalho" (título + texto).
  - `atualmente`: o cargo atual, que aparece na ficha da seção "Como eu trabalho".
  - `formacao` e `links`: formação, LinkedIn, GitHub, e-mail e currículo.
- **`PROJETOS`**: os projetos. Cada um vira um card compacto (3 por linha no computador); o que tiver `destaque: true` aparece primeiro e os outros seguem a ordem do arquivo. Para adicionar um, copie um bloco `{ ... }`, cole na lista e preencha:

```js
{
  titulo: "Meu Projeto",
  area: "Dados",                             // usada no filtro (aparece com 4+ projetos)
  descricao: "O que o projeto faz e qual foi o meu papel.",
  tags: ["n8n", "Python", "Power BI"],
  imagem: "assets/projetos/meu-projeto.webp", // opcional
  codigo: "https://github.com/Diogo632/meu-projeto", // só se o repositório for público
  demo: "",                                  // opcional
  ano: "2026",                               // opcional
},
```

Para mudar a **cor de destaque**, altere `--sinal` e `--sinal-texto` no topo de `css/style.css` (há um valor para o tema claro e outro para o escuro).

## Ver localmente

Abra o `index.html` no navegador, ou rode um servidor simples:

```bash
python3 -m http.server 8000
```

e acesse http://localhost:8000.

## Publicar no GitHub Pages (grátis)

1. No GitHub, vá em **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e clique em **Save**.
3. Em alguns minutos o site estará em `https://diogo632.github.io/Portif-lio/`.

## Recursos

- Tema claro/escuro (segue o sistema e lembra a escolha do visitante)
- Layout responsivo para celular, tablet e desktop
- Acessível: navegação por teclado, link "pular para o conteúdo", respeita "reduzir movimento"
