// Dados que entram automaticamente no banco do navegador (uma vez).
// Se questoes.js / questoesMetodos.js estiverem carregados no index.html,
// elas são convertidas e importadas. Depois você pode apagar esses arquivos.
window.DADOS_INICIAIS = (function () {
  const questoes = [];
  const importar = (lista, materia) => {
    (lista || []).forEach((q) => questoes.push(Object.assign({ materia: materia }, q)));
  };
  if (typeof QUESTOES !== "undefined") importar(QUESTOES, "Controle de Sistemas Dinâmicos");
  if (typeof QUESTOES_METODOS !== "undefined") importar(QUESTOES_METODOS, "Métodos");
  return { questoes: questoes, flashcards: [] };
})();