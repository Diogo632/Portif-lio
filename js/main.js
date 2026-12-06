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

  /* ---------------- Atuação ---------------- */
  function montarFrentes() {
    const alvo = $("[data-frentes]");
    const frentes = PERFIL.frentes || [];
    if (!frentes.length) return esconderSecao("atuacao");
    for (const f of frentes) {
      alvo.append(el("li", { class: "frente" },
        el("h3", {}, f.titulo),
        f.texto ? el("p", {}, f.texto) : null,
        f.ferramentas && f.ferramentas.length ? el("p", { class: "ferramentas" }, f.ferramentas.join(" · ")) : null));
    }
  }

  /* ---------------- Projetos ---------------- */
  function montarProjetos() {
    const alvo = $("[data-projetos]");
    if (!PROJ.length) return esconderSecao("projetos");

    for (const p of PROJ) {
      const links = [];
      if (p.demo) links.push(el("a", { href: p.demo, target: "_blank", rel: "noopener" }, "Ver projeto ↗"));
      if (p.codigo) links.push(el("a", { href: p.codigo, target: "_blank", rel: "noopener" }, "Código ↗"));

      alvo.append(el("li", { class: "projeto" },
        el("div", { class: "proj-cab" },
          el("h3", {}, p.titulo),
          p.ano ? el("p", { class: "proj-ano" }, p.ano) : null),
        el("div", { class: "proj-corpo" },
          p.descricao ? el("p", { class: "proj-desc" }, p.descricao) : null,
          p.tags && p.tags.length ? el("p", { class: "ferramentas" }, p.tags.join(" · ")) : null,
          links.length ? el("p", { class: "proj-links" }, links) : null),
        p.imagem ? el("figure", { class: "proj-imagem" }, el("img", { src: p.imagem, alt: `Imagem do projeto ${p.titulo}`, loading: "lazy" })) : null));
    }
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
  montarFrentes();
  montarProjetos();
  montarContato();
  montarTema();
  montarMenu();
})();
