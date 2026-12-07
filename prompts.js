(function () {
  const v = (x, padrao) => (x && String(x).trim()) || padrao;

  const REVISAO = `
REVISÃO OBRIGATÓRIA (faça antes de responder, em silêncio, para CADA item):
1. Resolva o item do zero, sem olhar o gabarito que você pretendia usar.
2. Compare o seu resultado com o texto da alternativa marcada em "correta". A letra deve apontar exatamente para essa alternativa (A = 1ª da lista, B = 2ª, e assim por diante).
3. Confirme que existe UMA única alternativa correta e que as outras são realmente erradas (nenhuma equivalente, nenhuma "também certa").
4. Refaça as contas passo a passo e confirme que o resultado final bate com a alternativa correta.
5. Varie a posição da resposta correta ao longo da lista (não deixe quase todas na mesma letra).
6. Se ficar em dúvida sobre qualquer item, descarte-o e crie outro no lugar.`;

  function questoes(c = {}) {
    const materia = v(c.materia, "[NOME DA MATÉRIA]");
    const assunto = v(c.assunto, "[ASSUNTO(S) — ou escreva 'variados']");
    const qtd = v(c.qtd, "10");
    const nivel = v(c.nivel, "médio");
    const nalt = Number(c.nalt) || 4;
    const letras = "ABCDEF".slice(0, nalt).split("").join(", ");
    return `Você é um professor experiente criando questões de múltipla escolha para eu estudar.

PEDIDO
- Matéria: ${materia}
- Assunto(s): ${assunto}
- Quantidade: ${qtd} questões
- Dificuldade: ${nivel}
- Alternativas por questão: ${nalt} (${letras})
- Idioma: português do Brasil

FORMATO DE SAÍDA
Responda SOMENTE com um único bloco de código JSON válido, sem nenhum texto antes ou depois, exatamente neste formato:

{
  "materia": "${materia}",
  "questoes": [
    {
      "topico": "nome curto do assunto (use sempre o mesmo nome para o mesmo assunto)",
      "pergunta": "enunciado completo",
      "alternativas": ["texto da A", "texto da B", "texto da C", "texto da D"],
      "correta": "B",
      "explicacao": "por que a correta está certa e qual é o erro típico das outras",
      "passos": ["Passo 1 ...", "Passo 2 ...", "Passo 3 ... resposta final"]
    }
  ]
}

REGRAS DO JSON
- "alternativas": apenas o texto, SEM prefixos como "A)" ou "a.".
- "correta": uma única letra (${letras}) que aponta para a alternativa certa.
- Não use quebras de linha reais dentro das strings (use espaço) e escape aspas internas com \\".
- Não deixe vírgula sobrando no final de listas ou objetos.

QUANDO USAR "passos"
- Se a questão envolver contas, fórmulas, derivações ou etapas matemáticas mais complexas, preencha "passos" com um passo a passo DIDÁTICO de como chegar à resposta, como um professor explicando para quem está aprendendo:
  • cada passo é uma string curta e autocontida;
  • diga o que está sendo feito e por quê (ex.: "Identifique o tipo do sistema: há 1 polo na origem, logo é tipo 1");
  • escreva a fórmula usada, depois substitua os números e mostre o resultado parcial;
  • o último passo deve concluir com a resposta final, igual à alternativa correta.
- Se a questão for puramente conceitual, use "passos": [] (lista vazia).
- Use texto simples para a matemática (ex.: Kv = lim s→0 de s·G(s) = 10/2 = 5).
${REVISAO}

Depois da revisão, entregue apenas o bloco JSON final.`;
  }

  function flashcards(c = {}) {
    const materia = v(c.materia, "[NOME DA MATÉRIA]");
    const assunto = v(c.assunto, "[ASSUNTO(S) — ou escreva 'variados']");
    const qtd = v(c.qtd, "15");
    const nivel = v(c.nivel, "médio");
    return `Você é um professor experiente criando flashcards para eu estudar por repetição.

PEDIDO
- Matéria: ${materia}
- Assunto(s): ${assunto}
- Quantidade: ${qtd} flashcards
- Dificuldade: ${nivel}
- Idioma: português do Brasil

FORMATO DE SAÍDA
Responda SOMENTE com um único bloco de código JSON válido, sem nenhum texto antes ou depois:

{
  "materia": "${materia}",
  "flashcards": [
    {
      "topico": "nome curto do assunto (sempre o mesmo nome para o mesmo assunto)",
      "frente": "pergunta, conceito ou problema curto",
      "verso": "resposta direta e objetiva",
      "passos": ["Passo 1 ...", "Passo 2 ..."]
    }
  ]
}

REGRAS
- Um conceito por cartão; frente curta, verso objetivo (no máximo 3 linhas).
- Se o cartão envolver contas ou etapas matemáticas, preencha "passos" com um passo a passo didático (o que fazer, a fórmula, a substituição dos números e a conclusão). Caso contrário use "passos": [].
- Não use quebras de linha reais dentro das strings, escape aspas internas com \\" e não deixe vírgula sobrando.

REVISÃO OBRIGATÓRIA (antes de responder, em silêncio, para CADA cartão):
1. Resolva ou confira o conteúdo do zero e compare com o "verso".
2. Refaça as contas e confirme que o resultado final dos "passos" é igual ao "verso".
3. Remova cartões ambíguos, duplicados ou de que você não tenha certeza.

Depois da revisão, entregue apenas o bloco JSON final.`;
  }

  window.PROMPTS = { questoes, flashcards };
})();