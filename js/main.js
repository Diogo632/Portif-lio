/* Monta a página a partir de PERFIL, EXPERIENCIA e PROJETOS (js/dados.js). */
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

  const EXP = typeof EXPERIENCIA !== "undefined" ? EXPERIENCIA : [];
  const PROJ = typeof PROJETOS !== "undefined" ? PROJETOS : [];

  /* ---------------- Datas ---------------- */
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const hoje = new Date();
  const AGORA = hoje.getFullYear() + (hoje.getMonth() + hoje.getDate() / 31) / 12;

  // "out. 2022 – mar. 2023" -> { ini: 2022.75, fim: 2023.25, atual: false }  (fim inclui o mês final)
  function lerPeriodo(txt) {
    const t = String(txt || "").toLowerCase();
    const datas = [...t.matchAll(/(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-zç]*\.?\s*(?:de\s+)?(\d{4})/g)]
      .map((m) => Number(m[2]) + MESES.indexOf(m[1]) / 12);
    if (!datas.length) return null;
    const atual = /atual|hoje|presente/.test(t);
    const fim = atual ? AGORA : (datas[1] ?? datas[0]) + 1 / 12;
    return { ini: datas[0], fim: Math.max(fim, datas[0] + 1 / 12), atual };
  }

  function mesAno(v) {
    const ano = Math.floor(v + 1e-6);
    const mes = Math.min(11, Math.round((v - ano) * 12));
    return `${MESES[mes]}. ${ano}`;
  }

  // Período total de uma experiência, a partir dos cargos.
  function periodoEmpresa(x) {
    const ps = (x.cargos || []).map((c) => lerPeriodo(c.periodo)).filter(Boolean);
    if (!ps.length) return null;
    return {
      ini: Math.min(...ps.map((p) => p.ini)),
      fim: Math.max(...ps.map((p) => p.fim)),
      atual: ps.some((p) => p.atual),
    };
  }

  // Área -> série de cor (a primeira área da lista, a mais recente, ganha o destaque).
  const AREAS = [...new Set(EXP.map((x) => x.area || ""))];
  const serie = (area) => "serie-" + Math.min(AREAS.indexOf(area || ""), 2);

  /* ---------------- Capa ---------------- */
  function montarCapa() {
    $("[data-nome]").textContent = PERFIL.nome;
    $("[data-nome-rodape]").textContent = PERFIL.nome;
    $("[data-titulo]").textContent = PERFIL.titulo || "";
    $("[data-local-topo]").textContent = PERFIL.localizacao || "";
    $("[data-ano]").textContent = hoje.getFullYear();
    document.title = `${PERFIL.nome} · ${PERFIL.titulo || "Portfólio"}`;

    // *trecho* vira destaque
    const manchete = $("[data-manchete]");
    String(PERFIL.manchete || PERFIL.nome).split(/(\*[^*]+\*)/).forEach((parte) => {
      if (/^\*[^*]+\*$/.test(parte)) manchete.append(el("em", {}, parte.slice(1, -1)));
      else if (parte) manchete.append(parte);
    });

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
    const sobre = $("[data-sobre]");
    for (const p of PERFIL.sobre || []) sobre.append(el("p", {}, p));

    const linhas = [];
    if (PERFIL.localizacao) linhas.push(["Base", PERFIL.localizacao]);
    const atual = EXP.find((x) => (x.cargos || []).some((c) => /atual/i.test(c.periodo || "")));
    if (atual) {
      const cargo = atual.cargos.find((c) => /atual/i.test(c.periodo || ""));
      linhas.push(["Atualmente", `${cargo.titulo}, ${atual.empresa}`]);
    }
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

  /* ---------------- Gráfico da trajetória ---------------- */
  function montarGrafico() {
    const linhas = EXP.map((x) => {
      const segs = (x.cargos || [])
        .map((c) => ({ ...lerPeriodo(c.periodo), cargo: c }))
        .filter((s) => s.ini != null)
        .sort((a, b) => a.ini - b.ini);
      // cargos seguidos não se sobrepõem
      for (let i = 1; i < segs.length; i++) if (segs[i].ini < segs[i - 1].fim) segs[i - 1].fim = segs[i].ini;
      return { x, segs };
    }).filter((l) => l.segs.length).reverse(); // mais antiga em cima

    const figura = $("[data-grafico]");
    if (!linhas.length) { figura.remove(); return; }

    const inicio = Math.floor(Math.min(...linhas.map((l) => l.segs[0].ini)));
    const fim = Math.ceil(Math.max(...linhas.map((l) => l.segs[l.segs.length - 1].fim)) + 0.01);
    const pos = (v) => ((v - inicio) / (fim - inicio)) * 100;

    const area = $("[data-grafico-area]");
    const plano = el("div", { class: "g-plano" });

    // grade de anos e eixo
    const eixo = el("div", { class: "g-eixo" });
    for (let ano = inicio; ano <= fim; ano++) {
      const x = pos(ano);
      plano.append(el("span", { class: "g-grade", style: `left:${x}%` }));
      const borda = ano === inicio ? " g-ano-ini" : ano === fim ? " g-ano-fim" : "";
      eixo.append(el("span", { class: "g-ano" + borda + ((ano - inicio) % 2 ? " g-ano-impar" : ""), style: `left:${x}%` }, String(ano)));
    }

    // marcos: virada de área e hoje
    if (AREAS.length > 1) {
      const recentes = EXP.filter((x) => (x.area || "") === AREAS[0]).map(periodoEmpresa).filter(Boolean);
      if (recentes.length) {
        const virada = Math.min(...recentes.map((p) => p.ini));
        plano.append(el("span", { class: "g-marco g-marco-virada", style: `left:${pos(virada)}%` },
          el("span", { class: "g-marco-rotulo" }, `virada para ${AREAS[0].toLowerCase()} · ${mesAno(virada)}`)));
      }
    }
    if (AGORA <= fim) {
      plano.append(el("span", { class: "g-marco g-marco-hoje", style: `left:${pos(AGORA)}%` },
        el("span", { class: "g-marco-rotulo" }, "hoje")));
    }

    const corpo = el("div", { class: "g-linhas" });
    linhas.forEach(({ x, segs }, i) => {
      const a = pos(segs[0].ini);
      const b = pos(segs[segs.length - 1].fim);
      const rotulo = a > 55
        ? el("span", { class: "g-rotulo", style: `right:${100 - b}%; text-align:right` }, x.empresa)
        : el("span", { class: "g-rotulo", style: `left:${a}%` }, x.empresa);
      corpo.append(el("div", { class: "g-linha", style: `--i:${i}` },
        rotulo,
        segs.map((s) => el("span", {
          class: "g-barra " + serie(x.area),
          style: `left:${pos(s.ini)}%; width:${pos(s.fim) - pos(s.ini)}%`,
          title: `${s.cargo.titulo} · ${s.cargo.periodo}`,
        }))));
    });

    plano.append(corpo, eixo);
    area.append(plano);

    // legenda
    $("[data-legenda]").append(...AREAS.filter(Boolean).map((nome) =>
      el("span", { class: "legenda-item" }, el("i", { class: serie(nome) }), nome)));

    // anima as barras quando o gráfico aparece
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((ents) => {
        if (ents.some((e) => e.isIntersecting)) { figura.classList.add("visivel"); obs.disconnect(); }
      }, { threshold: 0.25 });
      obs.observe(figura);
    } else figura.classList.add("visivel");
  }

  /* ---------------- Registros de experiência ---------------- */
  function montarExperiencia() {
    const alvo = $("[data-experiencia]");
    if (!EXP.length) return esconderSecao("trajetoria");

    for (const x of EXP) {
      const p = periodoEmpresa(x);
      const periodo = p ? `${mesAno(p.ini)} – ${p.atual ? "hoje" : mesAno(p.fim - 1 / 12)}` : x.periodo || "";
      const cargos = x.cargos || [];

      alvo.append(el("li", { class: "registro" + (p && p.atual ? " registro-atual" : "") },
        el("div", { class: "reg-lado" },
          el("p", { class: "reg-periodo" }, periodo),
          x.area ? el("p", { class: "reg-area" }, el("i", { class: serie(x.area) }), x.area) : null),
        el("div", { class: "reg-principal" },
          el("h3", {}, x.empresa),
          x.local ? el("p", { class: "reg-local" }, x.local) : null,
          cargos.length ? el("ul", { class: "reg-cargos" }, cargos.map((c) =>
            el("li", {}, el("span", { class: "reg-cargo" }, c.titulo), el("span", { class: "reg-cargo-periodo" }, c.periodo)))) : null),
        el("div", { class: "reg-texto" },
          x.resumo ? el("p", {}, x.resumo) : null,
          x.destaques && x.destaques.length ? el("ul", { class: "reg-destaques" }, x.destaques.map((d) => el("li", {}, d))) : null,
          x.tags && x.tags.length ? el("p", { class: "ferramentas" }, x.tags.join(" · ")) : null)));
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
  montarGrafico();
  montarExperiencia();
  montarProjetos();
  montarContato();
  montarTema();
  montarMenu();
})();
