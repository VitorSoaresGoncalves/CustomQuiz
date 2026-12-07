(function () {
  const $ = (id) => document.getElementById(id);
  const LETRAS = ["A", "B", "C", "D", "E", "F"];
  const KEY = "trivia-estudo.v2";

  // ---------- utilidades ----------
  function h(tag, cls, texto, filhos) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null && texto !== "") e.textContent = texto;
    (filhos || []).forEach((f) => f && e.appendChild(f));
    return e;
  }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  const embaralhar = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  let toastT;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => (t.hidden = true), 2400);
  }
  async function copiar(texto) {
    try { await navigator.clipboard.writeText(texto); }
    catch (e) {
      const ta = document.createElement("textarea");
      ta.value = texto; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e2) {}
      ta.remove();
    }
    toast("Copiado!");
  }

  // ---------- armazenamento ----------
  let db = { questoes: [], flashcards: [], ultima: null, seed: 0 };
  function carregar() {
    try {
      localStorage.setItem(KEY + ".t", "1"); localStorage.removeItem(KEY + ".t");
      const raw = localStorage.getItem(KEY);
      if (raw) Object.assign(db, JSON.parse(raw));
    } catch (e) { $("aviso-storage").hidden = false; }
  }
  function salvar() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) { $("aviso-storage").hidden = false; }
  }

  // ---------- validação / normalização ----------
  const PREFIXO = /^\s*(?:[A-Fa-f][\)\.\:\-]|\([A-Fa-f]\))\s+/;
  const listaTexto = (p) => {
    if (Array.isArray(p)) return p.map((x) => String(x).trim()).filter(Boolean);
    if (typeof p === "string") return p.split(/\n+/).map((x) => x.trim()).filter(Boolean);
    return [];
  };

  function normQuestao(r, mat) {
    const avisos = [];
    const materia = String((r && r.materia) || mat || "").trim();
    if (!materia) return { erro: "sem matéria (preencha o campo Matéria)" };
    const pergunta = String(r.pergunta || "").trim();
    if (!pergunta) return { erro: "sem pergunta" };
    if (!Array.isArray(r.alternativas) || r.alternativas.length < 2 || r.alternativas.length > 6)
      return { erro: "alternativas inválidas (precisa de 2 a 6)" };
    const alts = r.alternativas.map((a) => String(a).replace(PREFIXO, "").trim());
    if (alts.some((a) => !a)) return { erro: "há alternativa vazia" };
    if (new Set(alts.map(norm)).size < alts.length) return { erro: "alternativas repetidas" };
    const letra = String(r.correta == null ? "" : r.correta).trim().toUpperCase().charAt(0);
    const idx = LETRAS.indexOf(letra);
    if (idx < 0 || idx >= alts.length) return { erro: 'gabarito inválido em "correta"' };
    const explicacao = String(r.explicacao || "").trim();
    if (!explicacao) avisos.push("sem explicação");
    return {
      item: { id: uid(), materia, topico: String(r.topico || "Geral").trim() || "Geral", pergunta, alternativas: alts, correta: idx, explicacao, passos: listaTexto(r.passos) },
      avisos
    };
  }
  function normCard(r, mat) {
    const materia = String((r && r.materia) || mat || "").trim();
    if (!materia) return { erro: "sem matéria (preencha o campo Matéria)" };
    const frente = String(r.frente || "").trim(), verso = String(r.verso || "").trim();
    if (!frente || !verso) return { erro: "faltou frente ou verso" };
    return { item: { id: uid(), materia, topico: String(r.topico || "Geral").trim() || "Geral", frente, verso, passos: listaTexto(r.passos) }, avisos: [] };
  }
  const chave = (tipo, it) => norm(it.materia) + "|" + norm(tipo === "questao" ? it.pergunta : it.frente);

  function parseTexto(txt) {
    let t = String(txt || "").replace(/```[a-zA-Z]*\s*/g, "").replace(/```/g, "").trim();
    if (!t) return { erro: "Nada para verificar: cole a resposta da IA." };
    const i = Math.min(...["{", "["].map((c) => (t.indexOf(c) < 0 ? Infinity : t.indexOf(c))));
    const j = Math.max(t.lastIndexOf("}"), t.lastIndexOf("]"));
    if (!isFinite(i) || j < i) return { erro: "Não encontrei um JSON na resposta. Peça à IA para responder só com o bloco JSON." };
    t = t.slice(i, j + 1).replace(/,\s*([}\]])/g, "$1");
    try { return { obj: JSON.parse(t) }; }
    catch (e) { return { erro: "O JSON está inválido: " + e.message + "\nPeça à IA para corrigir e reenviar só o JSON." }; }
  }

  function processar(tipo, txt, matPadrao) {
    const p = parseTexto(txt);
    if (p.erro) return { erroGeral: p.erro };
    const o = p.obj;
    const campo = tipo === "questao" ? "questoes" : "flashcards";
    const lista = Array.isArray(o) ? o : o[campo] || o.itens;
    if (!Array.isArray(lista) || !lista.length) return { erroGeral: `Não encontrei a lista "${campo}" no JSON.` };
    const mat = (!Array.isArray(o) && o.materia) || matPadrao || "";
    const vistos = new Set((tipo === "questao" ? db.questoes : db.flashcards).map((x) => chave(tipo, x)));
    const resultados = lista.map((r, n) => {
      const res = (tipo === "questao" ? normQuestao : normCard)(r || {}, mat);
      res.n = n + 1;
      if (res.item) {
        const k = chave(tipo, res.item);
        if (vistos.has(k)) res.dup = true; else vistos.add(k);
      }
      return res;
    });
    return { resultados };
  }

  function inserir(tipo, itens) {
    const alvo = tipo === "questao" ? db.questoes : db.flashcards;
    const vistos = new Set(alvo.map((x) => chave(tipo, x)));
    let add = 0;
    itens.forEach((it) => { const k = chave(tipo, it); if (!vistos.has(k)) { vistos.add(k); alvo.push(it); add++; } });
    return add;
  }

  // ---------- navegação ----------
  const SECOES = ["s-home", "s-escolha", "s-setup", "s-quiz", "s-flash", "s-result", "s-add"];
  function ir(id) {
    SECOES.forEach((s) => ($(s).hidden = s !== id));
    $("stats").hidden = !(id === "s-quiz" || id === "s-flash");
    window.scrollTo(0, 0);
  }
  const materias = (tipo) => [...new Set((tipo === "questao" ? db.questoes : db.flashcards).map((x) => x.materia))];
  function atualizarDatalist() {
    const dl = $("dl-materias"); dl.innerHTML = "";
    [...new Set([...db.questoes, ...db.flashcards].map((x) => x.materia))].forEach((m) => {
      const o = document.createElement("option"); o.value = m; dl.appendChild(o);
    });
  }
  const fmtTempo = (ms) => (ms < 60000 ? Math.round(ms / 1000) + "s" : Math.floor(ms / 60000) + "min " + Math.round((ms % 60000) / 1000) + "s");

  function irHome() {
    atualizarDatalist();
    const nm = new Set([...db.questoes, ...db.flashcards].map((x) => x.materia)).size;
    $("home-resumo").textContent = `${db.questoes.length} questões · ${db.flashcards.length} flashcards · ${nm} matéria(s) no seu banco`;
    const u = db.ultima, box = $("home-ultima");
    if (u) {
      const d = new Date(u.data);
      let t = `Último estudo (${u.tipo === "quiz" ? "quiz" : "flashcards"} de ${u.materia}): ${u.acertos}/${u.total} (${Math.round((u.acertos / u.total) * 100)}%)`;
      if (u.melhor) t += ` · melhor: ${u.melhor}`;
      if (u.pior && u.pior !== u.melhor) t += ` · atenção: ${u.pior}`;
      t += ` · ${d.toLocaleDateString("pt-BR")}`;
      box.textContent = t; box.hidden = false;
    } else box.hidden = true;
    ir("s-home");
  }

  // ---------- escolha de matéria ----------
  let modo = "quiz", matSel = null;
  function abrirEscolha(m) {
    modo = m;
    const tipo = m === "quiz" ? "questao" : "card";
    const lista = tipo === "questao" ? db.questoes : db.flashcards;
    const ms = materias(tipo);
    if (!ms.length) {
      toast(m === "quiz" ? "Nenhuma questão ainda. Adicione na tela de adicionar." : "Nenhum flashcard ainda. Adicione na tela de adicionar.");
      abrirAdd(m === "quiz" ? "questoes" : "flash");
      return;
    }
    $("esc-titulo").textContent = m === "quiz" ? "🎯 Quiz — escolha a matéria" : "🗂️ Flashcards — escolha a matéria";
    const box = $("esc-lista"); box.innerHTML = "";
    ms.forEach((mat) => {
      const its = lista.filter((x) => x.materia === mat);
      const tops = new Set(its.map((x) => x.topico)).size;
      const b = h("button", "materia", "", [
        h("strong", "", mat),
        h("span", "", `${tops} assunto(s)`),
        h("em", "", `${its.length} ${m === "quiz" ? "questões" : "flashcards"}`)
      ]);
      b.addEventListener("click", () => abrirSetup(mat));
      box.appendChild(b);
    });
    ir("s-escolha");
  }

  // ---------- configuração ----------
  let rows = [];
  function abrirSetup(mat) {
    matSel = mat;
    const pool = (modo === "quiz" ? db.questoes : db.flashcards).filter((x) => x.materia === mat);
    $("set-titulo").textContent = (modo === "quiz" ? "🎯 " : "🗂️ ") + mat;
    $("set-emb-alt-box").hidden = modo !== "quiz";
    $("set-lim").value = "";
    const box = $("set-linhas"); box.innerHTML = ""; rows = [];
    [...new Set(pool.map((x) => x.topico))].forEach((t) => {
      const total = pool.filter((x) => x.topico === t).length;
      const chk = h("input"); chk.type = "checkbox"; chk.checked = true;
      const lim = h("input", "inp curto"); lim.type = "number"; lim.min = 1; lim.placeholder = "todas";
      const linha = h("div", "linha", "", [
        h("label", "", "", [chk, h("span", "", t), h("small", "", `${total} disponível(is)`)]),
        h("div", "lim", "máx.", [lim])
      ]);
      chk.addEventListener("change", resumo); lim.addEventListener("input", resumo);
      rows.push({ topico: t, total, chk, lim });
      box.appendChild(linha);
    });
    resumo();
    ir("s-setup");
  }
  const qtdDe = (r) => { const l = parseInt(r.lim.value, 10); return l > 0 ? Math.min(l, r.total) : r.total; };
  function resumo() {
    const sel = rows.filter((r) => r.chk.checked);
    const n = sel.reduce((s, r) => s + qtdDe(r), 0);
    $("set-resumo").textContent = n ? `${n} ${modo === "quiz" ? "questões" : "cartões"} em ${sel.length} assunto(s)` : "Selecione ao menos um assunto.";
    $("set-iniciar").disabled = n === 0;
  }
  function montarFila() {
    const pool = (modo === "quiz" ? db.questoes : db.flashcards).filter((x) => x.materia === matSel);
    const emb = $("set-emb").checked;
    let fila = [];
    rows.filter((r) => r.chk.checked).forEach((r) => {
      let l = pool.filter((x) => x.topico === r.topico);
      const lim = parseInt(r.lim.value, 10);
      if (lim > 0) l = (emb ? embaralhar(l) : l).slice(0, lim);
      fila = fila.concat(l);
    });
    return emb ? embaralhar(fila) : fila;
  }

  // ---------- resultado (análise) ----------
  function mostrarResultado(ctx) {
    const { tipo, materia, itens } = ctx;
    const total = itens.length, ac = itens.filter((i) => i.ok).length, er = total - ac;
    const pct = Math.round((ac / total) * 100);
    const mapa = new Map();
    itens.forEach((i) => {
      if (!mapa.has(i.topico)) mapa.set(i.topico, { topico: i.topico, n: 0, ac: 0, ms: 0 });
      const t = mapa.get(i.topico); t.n++; if (i.ok) t.ac++; t.ms += i.ms || 0;
    });
    const por = [...mapa.values()].map((t) => Object.assign(t, { pct: Math.round((t.ac / t.n) * 100), tm: t.ms / t.n }));
    const nivel = (t) => (t.n < 3 ? ["poucos", "Poucos dados"] : t.pct >= 80 ? ["forte", "Forte"] : t.pct >= 60 ? ["medio", "Médio"] : ["fraco", "Fraco"]);
    const ordenado = por.slice().sort((a, b) => b.pct - a.pct || b.n - a.n);
    const melhor = ordenado[0], pior = ordenado[ordenado.length - 1];
    let maiorSeq = 0, s = 0; itens.forEach((i) => { s = i.ok ? s + 1 : 0; maiorSeq = Math.max(maiorSeq, s); });
    const tempoTotal = itens.reduce((x, i) => x + (i.ms || 0), 0);

    db.ultima = { tipo: tipo === "quiz" ? "quiz" : "flash", materia, data: Date.now(), acertos: ac, total, melhor: por.length > 1 ? melhor.topico : "", pior: por.length > 1 ? pior.topico : "" };
    salvar();

    const box = $("res-conteudo"); box.innerHTML = "";
    const emoji = pct >= 80 ? "🏆" : pct >= 60 ? "👍" : "📚";
    box.appendChild(h("h2", "", `${emoji} Resultado — ${materia}`));
    box.appendChild(h("p", "lead", pct >= 80 ? "Muito bem! Veja os detalhes por assunto abaixo." : pct >= 60 ? "Bom caminho. Há pontos a reforçar." : "Vale revisar os assuntos marcados como fracos."));

    const tiles = h("div", "tiles");
    const tm = (rot, val) => h("div", "tilemini", "", [h("b", "", val), h("small", "", rot)]);
    tiles.append(tm(tipo === "quiz" ? "acertos" : "sabia", `${ac}/${total}`), tm("aproveitamento", pct + "%"), tm(tipo === "quiz" ? "erros" : "revisar", String(er)), tm("maior sequência", String(maiorSeq)));
    if (tipo === "quiz" && tempoTotal) tiles.append(tm("tempo médio/questão", fmtTempo(tempoTotal / total)));
    box.appendChild(tiles);

    const dest = h("div", "destaques");
    const dz = (cls, rot, val) => h("div", "dest " + cls, "", [h("small", "", rot), h("b", "", val)]);
    if (por.length > 1) {
      dest.appendChild(dz("bom", "💪 Seu melhor assunto", `${melhor.topico} — ${melhor.pct}% (${melhor.ac}/${melhor.n})`));
      dest.appendChild(dz("ruim", "⚠️ Precisa de mais atenção", `${pior.topico} — ${pior.pct}% (${pior.ac}/${pior.n})`));
      if (tipo === "quiz" && tempoTotal) {
        const lento = por.slice().sort((a, b) => b.tm - a.tm)[0];
        dest.appendChild(dz("neutro", "⏱️ Assunto mais demorado", `${lento.topico} — ${fmtTempo(lento.tm)} por questão`));
      }
    } else dest.appendChild(dz("neutro", "Assunto", `${por[0].topico} — ${por[0].pct}%`));
    box.appendChild(dest);

    const fracos = por.filter((t) => nivel(t)[0] === "fraco").map((t) => t.topico);
    if (fracos.length) box.appendChild(h("p", "resumo", "Priorize revisar: " + fracos.join(", ") + "."));

    box.appendChild(h("h3", "", "Desempenho por assunto"));
    const tab = h("table"), thead = h("thead", "", "", [h("tr", "", "", ["Assunto", "Acertos", "Aproveitamento"].concat(tipo === "quiz" ? ["Tempo médio"] : [], ["Nível"]).map((x) => h("th", "", x)))]);
    const tbody = h("tbody");
    ordenado.forEach((t) => {
      const [cls, rot] = nivel(t);
      const cor = t.pct >= 80 ? "var(--ok)" : t.pct >= 60 ? "var(--warn)" : "var(--err)";
      const barra = h("span", "bar", "", [h("i")]); barra.firstChild.style.width = t.pct + "%"; barra.firstChild.style.background = cor;
      const tds = [h("td", "", t.topico), h("td", "", `${t.ac}/${t.n}`), h("td", "", "", [barra, document.createTextNode(t.pct + "%")])];
      if (tipo === "quiz") tds.push(h("td", "", fmtTempo(t.tm)));
      tds.push(h("td", "", "", [h("span", "nv " + cls, rot)]));
      tbody.appendChild(h("tr", "", "", tds));
    });
    tab.append(thead, tbody); box.appendChild(h("div", "tabwrap", "", [tab]));

    const erradas = itens.filter((i) => !i.ok);
    if (erradas.length) {
      box.appendChild(h("h3", "", `Revisão do que errou (${erradas.length})`));
      erradas.forEach((i) => {
        const r = h("div", "rev", "", [h("p", "", "", [h("b", "", i.titulo)]), h("p", "", i.topico)]);
        i.linhas.forEach(([c, t]) => r.appendChild(h("p", c, t)));
        if (i.explicacao) r.appendChild(h("p", "", i.explicacao));
        if (i.passos && i.passos.length) {
          const ol = h("ol"); i.passos.forEach((p) => ol.appendChild(h("li", "", p)));
          r.appendChild(h("details", "passos", "", [h("summary", "", "📝 Passo a passo"), ol]));
        }
        box.appendChild(r);
      });
    }

    const bt = h("div", "linha-btn");
    if (erradas.length) { const b = h("button", "btn primario", "🔁 Refazer só as erradas"); b.addEventListener("click", () => ctx.refazer(erradas)); bt.appendChild(b); }
    const novo = h("button", "btn", "⚙️ Novo estudo (mesma matéria)"); novo.addEventListener("click", () => abrirSetup(materia));
    const home = h("button", "btn", "🏠 Início"); home.addEventListener("click", irHome);
    bt.append(novo, home); box.appendChild(bt);
    ir("s-result");
  }

  // ---------- quiz ----------
  let qFila = [], qAtual = 0, qAcertos = 0, qErros = 0, qSeq = 0, qResp = false, qT0 = 0, qRes = [], qOrdem = [];
  function iniciarQuiz(fila) {
    qFila = fila; qAtual = 0; qAcertos = 0; qErros = 0; qSeq = 0; qRes = [];
    statsQuiz(); ir("s-quiz"); renderQuestao();
  }
  function statsQuiz(a = qAcertos, e = qErros, s = qSeq) {
    $("st-acertos").textContent = a; $("st-erros").textContent = e; $("st-seq").textContent = s;
    $("st-perc").textContent = a + e ? Math.round((a / (a + e)) * 100) + "%" : "0%";
  }
  function renderQuestao() {
    const q = qFila[qAtual]; qResp = false; qT0 = Date.now();
    $("barra").style.width = (qAtual / qFila.length) * 100 + "%";
    $("meta-num").textContent = `Questão ${qAtual + 1} de ${qFila.length}`;
    $("meta-topico").textContent = q.topico;
    $("pergunta").textContent = q.pergunta;
    $("feedback").hidden = true; $("btn-proxima").hidden = true;
    let ops = q.alternativas.map((texto, i) => ({ texto, original: i }));
    if ($("set-emb-alt").checked) ops = embaralhar(ops);
    qOrdem = ops;
    const box = $("alternativas"); box.innerHTML = "";
    ops.forEach((op, pos) => {
      const b = h("button", "alt", "", [h("span", "letra", LETRAS[pos]), h("span", "", op.texto)]);
      b.dataset.original = op.original;
      b.addEventListener("click", () => responder(b, op.original));
      box.appendChild(b);
    });
  }
  function responder(botao, esc) {
    if (qResp) return; qResp = true;
    const q = qFila[qAtual], ok = esc === q.correta;
    document.querySelectorAll("#alternativas .alt").forEach((b) => {
      b.disabled = true;
      if (Number(b.dataset.original) === q.correta) b.classList.add("certa");
    });
    if (ok) { qAcertos++; qSeq++; } else { qErros++; qSeq = 0; botao.classList.add("errada"); }
    statsQuiz();
    qRes.push({
      q, topico: q.topico, ok, ms: Date.now() - qT0, titulo: q.pergunta, explicacao: q.explicacao, passos: q.passos,
      linhas: [["errou", "✘ Sua resposta: " + q.alternativas[esc]], ["acertou", "✔ Correta: " + q.alternativas[q.correta]]]
    });
    const fb = $("feedback");
    fb.className = "feedback " + (ok ? "ok" : "no");
    $("fb-titulo").textContent = ok ? "✔ Acertou!" : "✘ Errou.";
    $("fb-texto").textContent = q.explicacao || "Sem explicação cadastrada.";
    const tem = q.passos && q.passos.length;
    $("fb-passos").hidden = !tem; $("fb-passos").open = !ok;
    const ol = $("fb-lista"); ol.innerHTML = "";
    if (tem) q.passos.forEach((p) => ol.appendChild(h("li", "", p)));
    fb.hidden = false;
    $("btn-proxima").textContent = qAtual === qFila.length - 1 ? "Ver resultado" : "Próxima →";
    $("btn-proxima").hidden = false; $("btn-proxima").focus();
  }
  function proximaQ() {
    if (!qResp) return;
    if (qAtual < qFila.length - 1) { qAtual++; renderQuestao(); return; }
    $("barra").style.width = "100%";
    mostrarResultado({ tipo: "quiz", materia: matSel, itens: qRes, refazer: (err) => iniciarQuiz(embaralhar(err.map((e) => e.q))) });
  }

  // ---------- flashcards ----------
  let fFila = [], fAtual = 0, fSabia = 0, fErrei = 0, fSeq = 0, fVirado = false, fRes = [];
  function iniciarFlash(fila) {
    fFila = fila; fAtual = 0; fSabia = 0; fErrei = 0; fSeq = 0; fRes = [];
    statsQuiz(0, 0, 0); ir("s-flash"); renderCard(true);
  }
  function renderCard(imediato) {
    const c = fFila[fAtual]; fVirado = false;
    $("fl-barra").style.width = (fAtual / fFila.length) * 100 + "%";
    $("fl-num").textContent = `Cartão ${fAtual + 1} de ${fFila.length}`;
    $("fl-topico").textContent = c.topico;
    $("fl-acoes").hidden = true; $("fl-card").classList.remove("virado");
    const preencher = () => {
      $("fl-frente").textContent = c.frente; $("fl-verso").textContent = c.verso;
      const tem = c.passos && c.passos.length;
      $("fl-passos").hidden = !tem;
      const ol = $("fl-lista"); ol.innerHTML = "";
      if (tem) c.passos.forEach((p) => ol.appendChild(h("li", "", p)));
    };
    imediato ? preencher() : setTimeout(preencher, 280);
  }
  function virar() {
    fVirado = !fVirado;
    $("fl-card").classList.toggle("virado", fVirado);
    $("fl-acoes").hidden = !fVirado;
  }
  function marcarCard(sabia) {
    if (!fVirado) return;
    const c = fFila[fAtual];
    if (sabia) { fSabia++; fSeq++; } else { fErrei++; fSeq = 0; }
    statsQuiz(fSabia, fErrei, fSeq);
    fRes.push({ c, topico: c.topico, ok: sabia, titulo: c.frente, linhas: [["acertou", "✔ Resposta: " + c.verso]], explicacao: "", passos: c.passos });
    if (fAtual < fFila.length - 1) { fAtual++; renderCard(false); }
    else {
      $("fl-barra").style.width = "100%";
      mostrarResultado({ tipo: "flash", materia: matSel, itens: fRes, refazer: (err) => iniciarFlash(embaralhar(err.map((e) => e.c))) });
    }
  }

  // ---------- adicionar / gerenciar ----------
  const pane = (n) => $("pane-" + n);
  function montarAdd(tipo, el) {
    const q = tipo === "questao";
    el.innerHTML = `
      <details class="caixa" open>
        <summary>1 · Gerar o prompt para a IA</summary>
        <div class="grade">
          <label class="campo">Matéria<input class="inp" list="dl-materias" data-r="materia" placeholder="ex.: Controle de Sistemas"></label>
          <label class="campo">Assunto(s)<input class="inp" data-r="assunto" placeholder="ex.: Root Locus"></label>
          <label class="campo">Quantidade<input class="inp" type="number" min="1" data-r="qtd" value="${q ? 10 : 15}"></label>
          <label class="campo">Dificuldade<select class="inp" data-r="nivel"><option>fácil</option><option selected>médio</option><option>difícil</option></select></label>
          ${q ? '<label class="campo">Alternativas<select class="inp" data-r="nalt"><option>4</option><option>5</option></select></label>' : ""}
        </div>
        <div class="acoes">
          <button class="btn peq primario" data-a="copiar">📋 Copiar prompt</button>
          <button class="btn peq" data-a="ver">👁️ Ver prompt</button>
        </div>
        <textarea class="inp" rows="14" readonly hidden data-r="prompt"></textarea>
      </details>
      <details class="caixa" open>
        <summary>2 · Colar a resposta da IA</summary>
        <textarea class="inp" rows="10" data-r="cola" placeholder="Cole aqui o JSON que a IA devolveu…"></textarea>
        <div class="acoes">
          <button class="btn peq primario" data-a="verificar">🔍 Verificar</button>
          <button class="btn peq" data-a="limpar">Limpar</button>
        </div>
        <div data-r="saida"></div>
      </details>`;
    const g = (r) => el.querySelector(`[data-r="${r}"]`);
    const prompt = () => (q ? PROMPTS.questoes : PROMPTS.flashcards)({ materia: g("materia").value, assunto: g("assunto").value, qtd: g("qtd").value, nivel: g("nivel").value, nalt: q ? g("nalt").value : 4 });
    el.querySelector('[data-a="copiar"]').addEventListener("click", () => copiar(prompt()));
    el.querySelector('[data-a="ver"]').addEventListener("click", () => { const p = g("prompt"); p.value = prompt(); p.hidden = !p.hidden; });
    el.querySelector('[data-a="limpar"]').addEventListener("click", () => { g("cola").value = ""; g("saida").innerHTML = ""; });
    el.querySelector('[data-a="verificar"]').addEventListener("click", () => {
      const saida = g("saida"); saida.innerHTML = "";
      const r = processar(tipo, g("cola").value, g("materia").value.trim());
      if (r.erroGeral) { saida.appendChild(h("div", "erroBox", r.erroGeral)); return; }
      const novos = r.resultados.filter((x) => x.item && !x.dup), dups = r.resultados.filter((x) => x.dup).length, rej = r.resultados.filter((x) => x.erro).length;
      saida.appendChild(h("div", rej ? "erroBox" : "okBox", `${novos.length} válido(s) para adicionar · ${dups} já existente(s) · ${rej} rejeitado(s)`));
      r.resultados.forEach((x) => {
        if (x.erro) { saida.appendChild(h("div", "pv", "", [h("p", "rj", `Item ${x.n} rejeitado: ${x.erro}`)])); return; }
        const it = x.item, d = h("div", "pv" + (x.dup ? " dup" : ""));
        d.appendChild(h("b", "", q ? it.pergunta : it.frente));
        if (q) {
          const ul = h("ul", "alts");
          it.alternativas.forEach((a, i) => ul.appendChild(h("li", i === it.correta ? "c" : "", `${LETRAS[i]}) ${a}${i === it.correta ? "  ✔" : ""}`)));
          d.appendChild(ul);
        } else d.appendChild(h("p", "", "➜ " + it.verso));
        d.appendChild(h("small", "", `${it.materia} · ${it.topico}${it.passos.length ? " · " + it.passos.length + " passo(s)" : ""}${x.dup ? " · JÁ EXISTE" : ""}`));
        (x.avisos || []).forEach((a) => d.appendChild(h("p", "av", "⚠ " + a)));
        saida.appendChild(d);
      });
      if (novos.length) {
        const b = h("button", "btn primario", `➕ Adicionar ${novos.length} ${q ? "questão(ões)" : "flashcard(s)"}`);
        b.addEventListener("click", () => {
          const n = inserir(tipo, novos.map((x) => x.item)); salvar(); atualizarDatalist();
          saida.innerHTML = ""; saida.appendChild(h("div", "okBox", `✔ ${n} adicionado(s) ao banco.`));
          g("cola").value = ""; toast(`${n} adicionado(s)!`);
        });
        saida.appendChild(b);
      }
    });
  }

  const abertas = new Set();
  function montarGerenciar() {
    const el = pane("gerenciar"); el.innerHTML = "";
    const mats = [...new Set([...db.questoes, ...db.flashcards].map((x) => x.materia))];
    if (!mats.length) { el.appendChild(h("p", "lead", "O banco está vazio.")); return; }
    mats.forEach((m) => {
      const qs = db.questoes.filter((x) => x.materia === m), fs = db.flashcards.filter((x) => x.materia === m);
      const det = h("details", "ger-mat"); det.open = abertas.has(m);
      det.addEventListener("toggle", () => (det.open ? abertas.add(m) : abertas.delete(m)));
      det.appendChild(h("summary", "", `${m} — ${qs.length} questões · ${fs.length} flashcards`));
      const topicos = [...new Set([...qs, ...fs].map((x) => x.topico))];
      topicos.forEach((t) => {
        const bloco = h("div", "ger-top", "", [h("b", "", t)]);
        const linha = (it, tipo) => {
          const b = h("button", "", "✕"); b.title = "Apagar";
          b.addEventListener("click", () => {
            if (!confirm("Apagar este item?")) return;
            const arr = tipo === "q" ? db.questoes : db.flashcards;
            arr.splice(arr.indexOf(it), 1); salvar(); montarGerenciar(); irHomeResumo();
          });
          return h("div", "ger-it", "", [h("span", "", (tipo === "q" ? "❓ " : "🗂️ ") + (tipo === "q" ? it.pergunta : it.frente)), b]);
        };
        qs.filter((x) => x.topico === t).forEach((it) => bloco.appendChild(linha(it, "q")));
        fs.filter((x) => x.topico === t).forEach((it) => bloco.appendChild(linha(it, "f")));
        det.appendChild(bloco);
      });
      const ap = h("button", "btn peq perigo", "🗑️ Apagar matéria inteira");
      ap.addEventListener("click", () => {
        if (!confirm(`Apagar a matéria "${m}" com todas as questões e flashcards?`)) return;
        db.questoes = db.questoes.filter((x) => x.materia !== m); db.flashcards = db.flashcards.filter((x) => x.materia !== m);
        salvar(); montarGerenciar(); irHomeResumo();
      });
      det.appendChild(h("div", "acoes", "", [ap]));
      el.appendChild(det);
    });
  }
  function irHomeResumo() {
    const nm = new Set([...db.questoes, ...db.flashcards].map((x) => x.materia)).size;
    $("home-resumo").textContent = `${db.questoes.length} questões · ${db.flashcards.length} flashcards · ${nm} matéria(s) no seu banco`;
    atualizarDatalist();
  }

  function montarBackup() {
    const el = pane("backup");
    el.innerHTML = `
      <p class="lead">Exporte um arquivo para guardar ou levar a outro aparelho. O banco fica salvo neste navegador.</p>
      <div class="acoes">
        <button class="btn peq primario" data-a="baixar">💾 Baixar backup</button>
        <button class="btn peq" data-a="copiar">📋 Copiar backup</button>
      </div>
      <h3>Restaurar</h3>
      <input type="file" accept=".json,application/json" data-r="arq" class="inp">
      <label class="campo">…ou cole o conteúdo do backup<textarea class="inp" rows="6" data-r="cola"></textarea></label>
      <label class="campo">Modo<select class="inp" data-r="modo"><option value="mesclar">Mesclar (mantém o que já tenho)</option><option value="substituir">Substituir tudo</option></select></label>
      <div class="acoes"><button class="btn peq primario" data-a="importar">⬆️ Importar</button></div>
      <div data-r="saida"></div>`;
    const g = (r) => el.querySelector(`[data-r="${r}"]`);
    const exportar = () => JSON.stringify({
      questoes: db.questoes.map((x) => ({ materia: x.materia, topico: x.topico, pergunta: x.pergunta, alternativas: x.alternativas, correta: LETRAS[x.correta], explicacao: x.explicacao, passos: x.passos })),
      flashcards: db.flashcards.map((x) => ({ materia: x.materia, topico: x.topico, frente: x.frente, verso: x.verso, passos: x.passos }))
    }, null, 2);
    el.querySelector('[data-a="copiar"]').addEventListener("click", () => copiar(exportar()));
    el.querySelector('[data-a="baixar"]').addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([exportar()], { type: "application/json" }));
      a.download = "trivia-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    g("arq").addEventListener("change", (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader(); r.onload = () => (g("cola").value = r.result); r.readAsText(f);
    });
    el.querySelector('[data-a="importar"]').addEventListener("click", () => {
      const saida = g("saida"); saida.innerHTML = "";
      const p = parseTexto(g("cola").value);
      if (p.erro) { saida.appendChild(h("div", "erroBox", p.erro)); return; }
      if (g("modo").value === "substituir") {
        if (!confirm("Isso apaga todo o banco atual. Continuar?")) return;
        db.questoes = []; db.flashcards = [];
      }
      const o = p.obj; let nq = 0, nf = 0;
      nq = inserir("questao", (o.questoes || []).map((r) => normQuestao(r, "")).filter((r) => r.item).map((r) => r.item));
      nf = inserir("card", (o.flashcards || []).map((r) => normCard(r, "")).filter((r) => r.item).map((r) => r.item));
      salvar(); irHomeResumo();
      saida.appendChild(h("div", "okBox", `✔ Importado: ${nq} questão(ões) e ${nf} flashcard(s).`));
    });
  }

  function abrirAdd(aba) {
    montarAdd("questao", pane("questoes")); montarAdd("card", pane("flash"));
    montarGerenciar(); montarBackup(); trocarAba(aba || "questoes");
    atualizarDatalist(); ir("s-add");
  }
  function trocarAba(n) {
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("ativo", t.dataset.tab === n));
    ["questoes", "flash", "gerenciar", "backup"].forEach((p) => (pane(p).hidden = p !== n));
  }

  // ---------- eventos ----------
  $("btn-home").addEventListener("click", irHome);
  $("h-quiz").addEventListener("click", () => abrirEscolha("quiz"));
  $("h-flash").addEventListener("click", () => abrirEscolha("flash"));
  $("h-add").addEventListener("click", () => abrirAdd("questoes"));
  $("h-prompt").addEventListener("click", () => copiar(PROMPTS.questoes({})));
  $("h-prompt2").addEventListener("click", () => abrirAdd("questoes"));
  $("esc-voltar").addEventListener("click", irHome);
  $("add-voltar").addEventListener("click", irHome);
  $("set-voltar").addEventListener("click", () => abrirEscolha(modo));
  $("set-todos").addEventListener("click", () => { rows.forEach((r) => (r.chk.checked = true)); resumo(); });
  $("set-nenhum").addEventListener("click", () => { rows.forEach((r) => (r.chk.checked = false)); resumo(); });
  $("set-aplicar").addEventListener("click", () => { rows.forEach((r) => (r.lim.value = $("set-lim").value)); resumo(); });
  $("set-iniciar").addEventListener("click", () => { const f = montarFila(); if (!f.length) return; modo === "quiz" ? iniciarQuiz(f) : iniciarFlash(f); });
  $("btn-proxima").addEventListener("click", proximaQ);
  $("fl-card").addEventListener("click", virar);
  $("fl-sabia").addEventListener("click", () => marcarCard(true));
  $("fl-errei").addEventListener("click", () => marcarCard(false));
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => trocarAba(t.dataset.tab)));

  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (!$("s-quiz").hidden) {
      if (qResp && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); proximaQ(); return; }
      if (qResp) return;
      const k = e.key.toUpperCase();
      let pos = LETRAS.indexOf(k);
      if (pos < 0 && /^[1-6]$/.test(k)) pos = Number(k) - 1;
      const bs = document.querySelectorAll("#alternativas .alt");
      if (pos >= 0 && bs[pos]) bs[pos].click();
    } else if (!$("s-flash").hidden) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); virar(); }
      else if (e.key === "ArrowLeft") marcarCard(false);
      else if (e.key === "ArrowRight") marcarCard(true);
    }
  });

  // ---------- início ----------
  carregar();
  const S = window.DADOS_INICIAIS || { questoes: [], flashcards: [] };
  const totalSeed = S.questoes.length + S.flashcards.length;
  if (totalSeed && db.seed !== totalSeed) {
    inserir("questao", S.questoes.map((r) => normQuestao(r, "")).filter((r) => r.item).map((r) => r.item));
    inserir("card", S.flashcards.map((r) => normCard(r, "")).filter((r) => r.item).map((r) => r.item));
    db.seed = totalSeed; salvar();
  }
  irHome();
})();