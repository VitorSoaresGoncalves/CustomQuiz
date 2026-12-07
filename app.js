(function () {
  const $ = (id) => document.getElementById(id);
  const LETRAS = ["A", "B", "C", "D", "E", "F"];

  // ---------- Matérias disponíveis ----------
  // Para adicionar outra matéria: crie o arquivo .js, inclua no index.html
  // e acrescente uma linha aqui (nome, descrição e a variável do arquivo).
  const MATERIAS = [
    { id: "controle", nome: "Controle de Sistemas Dinâmicos", desc: "Análise temporal, erro estacionário, Root Locus, frequência e compensadores", fonte: () => (typeof QUESTOES !== "undefined" ? QUESTOES : []) },
    { id: "metodos",  nome: "Métodos",                        desc: "Questões do arquivo questoesMetodos.js",                                         fonte: () => (typeof QUESTOES_METODOS !== "undefined" ? QUESTOES_METODOS : []) }
  ];

  // ---------- Estado ----------
  let banco = [], materiaAtual = null;
  let fila = [], atual = 0, acertos = 0, erros = 0, seq = 0, respondeu = false;
  let erradas = [];

  const embaralhar = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const TELAS = ["tela-materia", "tela-inicio", "tela-quiz", "tela-fim"];
  const mostrar = (id) => {
    TELAS.forEach((t) => ($(t).hidden = t !== id));
    $("stats").hidden = id === "tela-materia" || id === "tela-inicio";
  };

  // ---------- Validação do banco ----------
  function validar(lista) {
    const problemas = [], ok = [];
    lista.forEach((q, i) => {
      const n = i + 1;
      const okAlt = Array.isArray(q.alternativas) && q.alternativas.length >= 2;
      const idx = okAlt ? LETRAS.indexOf(String(q.correta || "").trim().toUpperCase()) : -1;
      if (!q.pergunta || !okAlt || idx < 0 || idx >= q.alternativas.length) { problemas.push(n); return; }
      ok.push({
        num: n,
        topico: q.topico || "Geral",
        pergunta: q.pergunta,
        alternativas: q.alternativas,
        correta: idx,
        explicacao: q.explicacao || "Sem explicação cadastrada."
      });
    });
    return { ok, problemas };
  }

  // ---------- Tela de matéria ----------
  const listaMat = $("lista-materias");
  MATERIAS.forEach((m) => {
    const total = validar(m.fonte()).ok.length;
    const b = document.createElement("button");
    b.className = "materia";
    b.disabled = total === 0;
    const t = document.createElement("strong"); t.textContent = m.nome;
    const d = document.createElement("span"); d.textContent = m.desc;
    const c = document.createElement("em");
    c.textContent = total ? `${total} questões` : "Nenhuma questão cadastrada ainda";
    b.append(t, d, c);
    b.addEventListener("click", () => escolherMateria(m));
    listaMat.appendChild(b);
  });

  function escolherMateria(m) {
    materiaAtual = m;
    const { ok, problemas } = validar(m.fonte());
    banco = ok;

    $("titulo-materia").textContent = m.nome;
    const sel = $("sel-topico");
    sel.innerHTML = "";
    const addOpt = (valor, texto) => {
      const o = document.createElement("option");
      o.value = valor; o.textContent = texto; sel.appendChild(o);
    };
    addOpt("__todos", `Todos os assuntos (${banco.length} questões)`);
    [...new Set(banco.map((q) => q.topico))].forEach((t) =>
      addOpt(t, `${t} (${banco.filter((q) => q.topico === t).length})`)
    );

    $("aviso").hidden = problemas.length === 0;
    if (problemas.length)
      $("aviso").textContent = `Atenção: ${problemas.length} questão(ões) com formato inválido foram ignoradas (posição ${problemas.join(", ")} no arquivo de questões).`;
    mostrar("tela-inicio");
  }

  // ---------- Fluxo ----------
  function iniciar(lista) {
    fila = lista;
    atual = 0; acertos = 0; erros = 0; seq = 0; erradas = [];
    atualizarStats();
    mostrar("tela-quiz");
    renderQuestao();
  }

  function atualizarStats() {
    const total = acertos + erros;
    $("st-acertos").textContent = acertos;
    $("st-erros").textContent = erros;
    $("st-seq").textContent = seq;
    $("st-perc").textContent = total ? Math.round((acertos / total) * 100) + "%" : "0%";
  }

  function renderQuestao() {
    const q = fila[atual];
    respondeu = false;
    $("barra").style.width = (atual / fila.length) * 100 + "%";
    $("meta-num").textContent = `Questão ${atual + 1} de ${fila.length}`;
    $("meta-topico").textContent = q.topico;
    $("pergunta").textContent = q.pergunta;
    $("feedback").hidden = true;
    $("btn-proxima").hidden = true;

    let opcoes = q.alternativas.map((texto, i) => ({ texto, original: i }));
    if ($("chk-alternativas").checked) opcoes = embaralhar(opcoes);

    const box = $("alternativas");
    box.innerHTML = "";
    opcoes.forEach((op, pos) => {
      const b = document.createElement("button");
      b.className = "alt";
      b.dataset.original = op.original;
      const l = document.createElement("span");
      l.className = "letra"; l.textContent = LETRAS[pos];
      const t = document.createElement("span");
      t.textContent = op.texto;
      b.append(l, t);
      b.addEventListener("click", () => responder(b, op.original));
      box.appendChild(b);
    });
  }

  function responder(botao, escolhida) {
    if (respondeu) return;
    respondeu = true;
    const q = fila[atual];
    const acertou = escolhida === q.correta;

    document.querySelectorAll(".alt").forEach((b) => {
      b.disabled = true;
      if (Number(b.dataset.original) === q.correta) b.classList.add("certa");
    });
    if (acertou) { acertos++; seq++; }
    else { erros++; seq = 0; botao.classList.add("errada"); erradas.push(q); }
    atualizarStats();

    const fb = $("feedback");
    fb.className = "feedback " + (acertou ? "ok" : "no");
    $("fb-titulo").textContent = acertou ? "✔ Acertou!" : "✘ Errou.";
    $("fb-texto").textContent = q.explicacao;
    fb.hidden = false;

    const ultima = atual === fila.length - 1;
    $("btn-proxima").textContent = ultima ? "Ver resultado" : "Próxima →";
    $("btn-proxima").hidden = false;
    $("btn-proxima").focus();
  }

  function proxima() {
    if (!respondeu) return;
    if (atual < fila.length - 1) { atual++; renderQuestao(); }
    else fim();
  }

  function fim() {
    $("barra").style.width = "100%";
    mostrar("tela-fim");
    const pct = Math.round((acertos / fila.length) * 100);
    $("fim-pontos").textContent = `${acertos}/${fila.length}`;
    $("fim-texto").textContent = `${pct}% de aproveitamento · ${erros} erro(s)`;
    $("btn-erradas").hidden = erradas.length === 0;
  }

  // ---------- Eventos ----------
  $("btn-iniciar").addEventListener("click", () => {
    const t = $("sel-topico").value;
    let lista = t === "__todos" ? banco : banco.filter((q) => q.topico === t);
    if ($("chk-embaralhar").checked) lista = embaralhar(lista);
    iniciar(lista);
  });
  $("btn-proxima").addEventListener("click", proxima);
  $("btn-reiniciar").addEventListener("click", () => mostrar("tela-inicio"));
  $("btn-erradas").addEventListener("click", () => iniciar(embaralhar(erradas)));
  $("btn-trocar").addEventListener("click", () => mostrar("tela-materia"));
  $("btn-trocar-fim").addEventListener("click", () => mostrar("tela-materia"));

  // Atalhos: A-D / 1-4 escolhem; Enter ou espaço avançam
  document.addEventListener("keydown", (e) => {
    if ($("tela-quiz").hidden) return;
    if (respondeu && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); proxima(); return; }
    if (respondeu) return;
    const k = e.key.toUpperCase();
    let pos = LETRAS.indexOf(k);
    if (pos < 0 && /^[1-6]$/.test(k)) pos = Number(k) - 1;
    const botoes = document.querySelectorAll(".alt");
    if (pos >= 0 && botoes[pos]) botoes[pos].click();
  });

  mostrar("tela-materia");
})();