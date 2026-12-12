/* Monta a página a partir de PERFIL e PROJETOS (js/dados.js). */
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);

  // Cria um elemento com atributos e filhos (texto é sempre escapado).
  function el(tag, attrs, ...filhos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "style") n.style.cssText = v;
      else n.setAttribute(k, v);
    }
    for (const f of filhos.flat(Infinity)) {
      if (f == null || f === false) continue;
      n.append(f instanceof Node ? f : document.createTextNode(String(f)));
    }
    return n;
  }

  const PROJ = typeof PROJETOS !== "undefined" ? PROJETOS : [];

  const hoje = new Date();

  /* ---------------- Capa ---------------- */
  function montarCapa() {
    $("[data-nome]").textContent = PERFIL.nome;
    $("[data-nome-rodape]").textContent = PERFIL.nome;
    $("[data-titulo]").textContent = PERFIL.titulo || "";
    $("[data-local-topo]").textContent = PERFIL.localizacao || "";
    $("[data-ano]").textContent = hoje.getFullYear();
    document.title = `${PERFIL.nome} · ${PERFIL.titulo || "Portfólio"}`;

    // Uma frase ou uma lista de frases; *trecho* vira destaque
    const manchete = $("[data-manchete]");
    const frases = [].concat(PERFIL.manchete || PERFIL.nome);
    for (const frase of frases) {
      const linha = el("span", { class: "manchete-frase" });
      String(frase).split(/(\*[^*]+\*)/).forEach((parte) => {
        if (/^\*[^*]+\*$/.test(parte)) linha.append(el("em", {}, parte.slice(1, -1)));
        else if (parte) linha.append(parte);
      });
      manchete.append(linha);
    }

    $("[data-intro]").textContent = PERFIL.intro || "";

    const li = PERFIL.links && PERFIL.links.linkedin;
    if (li) {
      const a = $("[data-linkedin-topo]");
      a.href = li;
      a.hidden = false;
    }

    const numeros = $("[data-numeros]");
    for (const n of PERFIL.numeros || []) {
      numeros.append(el("div", { class: "numero" }, el("dt", {}, n.valor), el("dd", {}, n.rotulo)));
    }
    if (!numeros.children.length) numeros.remove();
  }

  /* ---------------- Sobre ---------------- */
  function montarSobre() {
    // Itens com título viram princípios; textos simples viram parágrafos.
    const sobre = $("[data-sobre]");
    for (const item of PERFIL.sobre || []) {
      if (typeof item === "string") sobre.append(el("p", {}, item));
      else sobre.append(el("div", { class: "principio" }, el("h3", {}, item.titulo), item.texto ? el("p", {}, item.texto) : null));
    }

    const linhas = [];
    if (PERFIL.localizacao) linhas.push(["Base", PERFIL.localizacao]);
    if (PERFIL.atualmente) linhas.push(["Atualmente", PERFIL.atualmente]);
    if (PERFIL.titulo) linhas.push(["Foco", PERFIL.titulo]);
    for (const f of PERFIL.formacao || []) {
      const txt = [f.curso, f.instituicao, f.periodo].filter(Boolean).join(", ");
      if (txt) linhas.push(["Formação", txt]);
    }

    const ficha = $("[data-ficha]");
    for (const [k, v] of linhas) ficha.append(el("div", { class: "ficha-linha" }, el("dt", {}, k), el("dd", {}, v)));
  }

  /* ---------------- Projetos ---------------- */
  // O projeto com "destaque: true" (ou o primeiro da lista) abre a seção com
  // a imagem grande. Os outros viram linhas de um índice, que comporta muitos
  // projetos. Clicar em qualquer um abre o painel com descrição e telas.
  // Com 4 ou mais projetos em 2 ou mais áreas, aparece um filtro por área.
  function imagensDe(p) {
    const lista = [];
    if (p.imagem) lista.push({ src: p.imagem, legenda: p.legenda || "" });
    for (const g of p.galeria || []) {
      lista.push(typeof g === "string" ? { src: g, legenda: "" } : g);
    }
    return lista;
  }

  function etiquetas(tags) {
    if (!tags || !tags.length) return null;
    return el("ul", { class: "etiquetas", "aria-label": "Tecnologias" }, tags.map((t) => el("li", {}, t)));
  }

  function linksDe(p) {
    const links = [];
    if (p.demo) links.push(el("a", { class: "btn btn-linha", href: p.demo, target: "_blank", rel: "noopener" }, "Ver projeto ", el("span", { "aria-hidden": "true" }, "↗")));
    if (p.codigo) links.push(el("a", { class: "btn btn-linha", href: p.codigo, target: "_blank", rel: "noopener" }, "Código ", el("span", { "aria-hidden": "true" }, "↗")));
    return links;
  }

  // Linha pequena acima do título: número, área, status e ano.
  function metaDe(p, num) {
    return el("p", { class: "proj-meta" },
      num ? el("span", { class: "proj-meta-num" }, num) : null,
      [p.area, p.status, p.ano].filter(Boolean).map((t) => el("span", {}, t)));
  }

  // O item todo abre o painel, menos os links de fora.
  function clicavel(item, abrir) {
    item.addEventListener("click", (e) => { if (!e.target.closest("a")) abrir(); });
  }

  function cardDestaque(p, num, abrirPainel) {
    const imgs = imagensDe(p);
    const capa = imgs[0];
    const botao = el("button", { class: "btn btn-cheio", type: "button", "aria-label": `Ver detalhes de ${p.titulo}` },
      "Ver detalhes", el("span", { "aria-hidden": "true" }, "→"));

    const li = el("li", { class: "proj-destaque", "data-area": p.area || "" },
      capa ? el("figure", { class: "proj-capa" },
        el("div", { class: "proj-capa-img" },
          el("img", { src: capa.src, alt: capa.legenda || `Tela do projeto ${p.titulo}`, decoding: "async" })),
        el("figcaption", {},
          el("span", {}, `Fig. ${num}${capa.legenda ? " · " + capa.legenda : ""}`),
          imgs.length > 1 ? el("span", { class: "proj-capa-qtd" }, `${imgs.length} telas`) : null)) : null,
      el("div", { class: "proj-destaque-info" },
        el("div", { class: "proj-destaque-texto" },
          metaDe(p, num),
          el("h3", {}, p.titulo),
          p.descricao ? el("p", { class: "proj-desc" }, p.descricao) : null),
        el("div", { class: "proj-destaque-lado" },
          etiquetas(p.tags),
          el("div", { class: "acoes" }, botao, linksDe(p)))));

    clicavel(li, () => abrirPainel(p, botao));
    return li;
  }

  function linhaProjeto(p, num, abrirPainel) {
    const capa = imagensDe(p)[0];
    const botao = el("button", { type: "button" }, p.titulo);
    const iniciais = p.titulo.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

    const li = el("li", { class: "proj-linha", "data-area": p.area || "" },
      el("span", { class: "proj-num", "aria-hidden": "true" }, num),
      el("div", { class: "proj-mini" },
        capa ? el("img", { src: capa.src, alt: "", loading: "lazy", decoding: "async" }) : el("span", { "aria-hidden": "true" }, iniciais)),
      el("div", { class: "proj-linha-texto" },
        metaDe(p),
        el("h3", {}, botao),
        p.descricao ? el("p", { class: "proj-desc" }, p.descricao) : null,
        p.tags && p.tags.length ? el("p", { class: "ferramentas" }, p.tags.join(" · ")) : null),
      el("span", { class: "proj-seta", "aria-hidden": "true" }, "→"));

    clicavel(li, () => abrirPainel(p, botao));
    return li;
  }

  function montarFiltro(lista) {
    const areas = [...new Set(PROJ.map((p) => p.area).filter(Boolean))];
    if (PROJ.length < 4 || areas.length < 2) return;

    const barra = $("[data-filtro]");
    const total = (a) => PROJ.filter((p) => !a || p.area === a).length;
    const botoes = ["", ...areas].map((a) =>
      el("button", { type: "button", "data-area": a, "aria-pressed": String(!a) }, a || "Todos", el("span", {}, total(a))));
    barra.append(...botoes);
    barra.hidden = false;

    barra.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const a = b.dataset.area;
      botoes.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      for (const li of lista.children) li.hidden = Boolean(a) && li.dataset.area !== a;
    });
  }

  function montarProjetos() {
    const lista = $("[data-projetos]");
    if (!PROJ.length) return esconderSecao("projetos");

    const painel = montarPainel();
    const i = Math.max(0, PROJ.findIndex((p) => p.destaque));
    const ordem = [PROJ[i], ...PROJ.filter((_, k) => k !== i)];
    ordem.forEach((p, k) => {
      const num = String(k + 1).padStart(2, "0");
      lista.append(k === 0 ? cardDestaque(p, num, painel.abrir) : linhaProjeto(p, num, painel.abrir));
    });
    montarFiltro(lista);
  }

  function montarPainel() {
    const fechar = el("button", { class: "painel-fechar", type: "button", "aria-label": "Fechar" },
      el("span", { "aria-hidden": "true" }, "×"));
    const corpo = el("div", { class: "painel-corpo" });
    const dlg = el("dialog", { class: "painel", "aria-labelledby": "painel-titulo" }, fechar, corpo);
    document.body.append(dlg);

    let origem = null;
    const sair = () => dlg.close();
    fechar.addEventListener("click", sair);
    // clicar fora do conteúdo (no fundo escuro) fecha
    dlg.addEventListener("click", (e) => { if (e.target === dlg) sair(); });
    dlg.addEventListener("close", () => {
      document.documentElement.classList.remove("travado");
      if (origem) origem.focus();
    });

    function abrir(p, botao) {
      origem = botao;
      const imgs = imagensDe(p);
      corpo.replaceChildren();

      if (imgs.length) {
        const grande = el("img", { src: imgs[0].src, alt: imgs[0].legenda || `Tela do projeto ${p.titulo}` });
        const legenda = el("figcaption", {}, imgs[0].legenda || "");
        const mostrar = (k) => {
          grande.src = imgs[k].src;
          grande.alt = imgs[k].legenda || `Tela do projeto ${p.titulo}`;
          legenda.textContent = imgs[k].legenda || "";
          miniaturas.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(j === k)));
        };
        const miniaturas = el("div", { class: "painel-miniaturas" },
          imgs.length > 1 ? imgs.map((im, k) =>
            el("button", { type: "button", "aria-pressed": String(k === 0), "aria-label": im.legenda || `Imagem ${k + 1}` },
              el("img", { src: im.src, alt: "", loading: "lazy" }))) : null);
        miniaturas.addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (b) mostrar([...miniaturas.children].indexOf(b));
        });
        corpo.append(el("figure", { class: "painel-galeria" },
          el("div", { class: "painel-tela" }, grande), legenda, imgs.length > 1 ? miniaturas : null));
      }

      corpo.append(el("div", { class: "painel-texto" },
        metaDe(p),
        el("h3", { id: "painel-titulo" }, p.titulo),
        p.descricao ? el("p", { class: "painel-desc" }, p.descricao) : null,
        p.detalhes && p.detalhes.length ? el("ul", { class: "painel-lista" }, p.detalhes.map((d) => el("li", {}, d))) : null,
        p.tags && p.tags.length ? el("p", { class: "painel-rotulo" }, "Tecnologias") : null,
        etiquetas(p.tags),
        linksDe(p).length ? el("div", { class: "acoes" }, linksDe(p)) : null));

      document.documentElement.classList.add("travado");
      dlg.showModal();
      corpo.scrollTop = 0;
      fechar.focus();
    }

    return { abrir };
  }

  /* ---------------- Contato ---------------- */
  function montarContato() {
    const ROTULOS = { linkedin: "LinkedIn", github: "GitHub", email: "E-mail", curriculo: "Currículo" };
    const alvo = $("[data-contatos]");
    for (const [tipo, valor] of Object.entries(PERFIL.links || {})) {
      if (!valor) continue;
      const href = tipo === "email" ? "mailto:" + valor : valor;
      const texto = tipo === "email" ? valor
        : tipo === "curriculo" ? "Baixar em PDF"
        : valor.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
      const externo = tipo === "email" ? {} : { target: "_blank", rel: "noopener" };
      alvo.append(el("li", {},
        el("a", { class: "canal", href, ...externo },
          el("span", { class: "canal-tipo" }, ROTULOS[tipo] || tipo),
          el("span", { class: "canal-valor" }, texto),
          el("span", { class: "canal-seta", "aria-hidden": "true" }, tipo === "email" ? "→" : "↗"))));
    }
  }

  function esconderSecao(id) {
    $("#" + id).hidden = true;
    const link = document.querySelector(`.menu a[href="#${id}"]`);
    if (link) link.parentElement.remove();
  }

  /* ---------------- Interface ---------------- */
  function montarTema() {
    const raiz = document.documentElement;
    $("[data-tema-btn]").addEventListener("click", () => {
      const escuro = raiz.dataset.theme
        ? raiz.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches;
      const novo = escuro ? "light" : "dark";
      raiz.dataset.theme = novo;
      try { localStorage.setItem("tema", novo === "light" ? "claro" : "escuro"); } catch (e) {}
    });
  }

  function montarMenu() {
    const btn = $("[data-menu-btn]");
    const menu = $("#menu");
    const definir = (aberto) => {
      menu.classList.toggle("aberto", aberto);
      btn.setAttribute("aria-expanded", String(aberto));
      btn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    };
    btn.addEventListener("click", () => definir(!menu.classList.contains("aberto")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) definir(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") definir(false); });

    // destaca no menu a seção visível
    if (!("IntersectionObserver" in window)) return;
    const links = [...menu.querySelectorAll("a")];
    const obs = new IntersectionObserver((ents) => {
      for (const e of ents) {
        if (e.isIntersecting) links.forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === "#" + e.target.id));
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const s = $(a.getAttribute("href")); if (s) obs.observe(s); });
  }

  montarCapa();
  montarSobre();
  montarProjetos();
  montarContato();
  montarTema();
  montarMenu();
})();
