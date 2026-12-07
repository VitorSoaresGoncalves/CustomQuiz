(function () {
  const $ = (id) => document.getElementById(id);

  // saudação pelo horário
  const hora = new Date().getHours();
  $("home-saudacao").textContent =
    hora < 5 ? "Boa madrugada 🌙" : hora < 12 ? "Bom dia ☀️" : hora < 18 ? "Boa tarde 🌤️" : "Boa noite 🌙";

  // contador animado
  function contar(el, alvo) {
    const ini = Number(el.textContent) || 0;
    if (ini === alvo) { el.textContent = alvo; return; }
    const t0 = performance.now(), dur = 700;
    (function passo(t) {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(ini + (alvo - ini) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(passo);
    })(t0);
  }

  // o app.js escreve "127 questões · 0 flashcards · 2 matéria(s) ..." em #home-resumo;
  // aqui os números viram os cartões grandes
  const resumo = $("home-resumo");
  function atualizar() {
    const n = (resumo.textContent.match(/\d+/g) || []).map(Number);
    if (n.length < 3) return;
    contar($("chip-q"), n[0]); contar($("chip-f"), n[1]); contar($("chip-m"), n[2]);
  }
  new MutationObserver(atualizar).observe(resumo, { childList: true, characterData: true, subtree: true });
  atualizar();

  // brilho que segue o mouse nos cartões
  document.querySelectorAll(".tile").forEach((t) =>
    t.addEventListener("pointermove", (e) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", e.clientX - r.left + "px");
      t.style.setProperty("--my", e.clientY - r.top + "px");
    })
  );
})();