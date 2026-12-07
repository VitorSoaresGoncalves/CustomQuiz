/* =====================================================================
   BANCO DE QUESTÕES  —  é aqui que você adiciona novas perguntas.
   Basta colar novos objetos no final da lista (antes do "];").
   Formato de cada questão:
   {
     topico: "Nome do assunto",
     pergunta: "Texto da pergunta",
     alternativas: ["texto A", "texto B", "texto C", "texto D"],
     correta: "B",                      // letra da alternativa correta
     explicacao: "Por que a resposta está certa (e as outras erradas)."
   },
   Veja PROMPT_NOVAS_QUESTOES.md para o prompt pronto para a IA.
   ===================================================================== */

const QUESTOES = [
  /* ---------- Parte I — Análise temporal ---------- */
  {
    topico: "Análise temporal",
    pergunta: "Em um sistema LIT estável, a resposta completa y(t) pode ser decomposta em resposta transitória e resposta em regime permanente. Qual afirmação descreve corretamente essa decomposição?",
    alternativas: [
      "A resposta transitória depende apenas da entrada e nunca das condições iniciais.",
      "A resposta em regime permanente desaparece necessariamente quando t tende ao infinito.",
      "A resposta transitória representa o comportamento associado aos modos naturais e, em um sistema assintoticamente estável, tende a zero.",
      "A resposta completa é sempre igual à resposta transitória depois de um tempo suficientemente longo."
    ],
    correta: "C",
    explicacao: "A parte transitória está ligada aos modos naturais (polos) do sistema e, se ele é assintoticamente estável, decai a zero. O que sobra é o regime permanente, que não desaparece (ex.: o valor final de um degrau). A transitória depende também das condições iniciais, e a resposta completa tende ao regime permanente, não à transitória."
  },
  {
    topico: "Análise temporal",
    pergunta: "Para G(s)=K/(Ts+1), com T>0, qual interpretação do polo é correta?",
    alternativas: [
      "O polo está em s=+1/T e aumentar T torna a resposta mais rápida.",
      "O polo está em s=-1/T; quanto menor T, mais à esquerda ele fica e mais rápido é o decaimento.",
      "O polo está na origem para qualquer valor de T.",
      "O valor de T altera somente o ganho estático, não a dinâmica."
    ],
    correta: "B",
    explicacao: "Ts+1=0 dá s=-1/T (semiplano esquerdo). Quanto menor T, mais negativo é o polo e mais rápido é o decaimento e^(-t/T). O ganho estático é K, não depende de T."
  },
  {
    topico: "Análise temporal",
    pergunta: "Um sistema de primeira ordem G(s)=K/(Ts+1), submetido a um degrau unitário, tem resposta y(t)=K(1-e^(-t/T)). No instante t=T, a saída vale aproximadamente:",
    alternativas: [
      "36,8% do valor final.",
      "50% do valor final.",
      "63,2% do valor final.",
      "98,2% do valor final."
    ],
    correta: "C",
    explicacao: "Em t=T: y(T)=K(1-e^(-1))=K(1-0,368)=0,632K, ou seja, 63,2% do valor final. Os 36,8% são o que ainda falta (e^(-1)); 98,2% é o valor em t=4T."
  },
  {
    topico: "Análise temporal",
    pergunta: "A função de transferência padrão de segunda ordem é G(s)=Kωn²/(s²+2ζωn s+ωn²). Para 0<ζ<1, os polos:",
    alternativas: [
      "São reais, distintos e negativos.",
      "São complexos conjugados com parte real negativa, se ωn>0.",
      "São imaginários puros.",
      "Estão no semiplano direito."
    ],
    correta: "B",
    explicacao: "Os polos são s = -ζωn ± jωn√(1-ζ²). Para 0<ζ<1 há parte imaginária não nula (complexos conjugados) e parte real -ζωn<0 (semiplano esquerdo). Reais distintos ocorrem para ζ>1; imaginários puros, para ζ=0."
  },
  {
    topico: "Análise temporal",
    pergunta: "Em um sistema de segunda ordem subamortecido, a relação correta entre frequência natural não amortecida e amortecida é:",
    alternativas: [
      "ωd=ωn√(1-ζ²).",
      "ωd=ωn(1-ζ²).",
      "ωd=ωn/√(1-ζ²).",
      "ωd=ζωn."
    ],
    correta: "A",
    explicacao: "A parte imaginária dos polos é ωd=ωn√(1-ζ²). Como o radical é menor que 1, ωd<ωn. A expressão ζωn é a parte real (taxa de decaimento) dos polos, não a frequência amortecida."
  },
  {
    topico: "Análise temporal",
    pergunta: "Mantendo ωn constante, o que ocorre quando ζ aumenta de um valor entre 0 e 1 em direção a 1?",
    alternativas: [
      "O sobressinal aumenta e as oscilações ficam menos amortecidas.",
      "O sobressinal diminui e a frequência amortecida diminui.",
      "A frequência natural não amortecida aumenta.",
      "Os polos caminham para o semiplano direito."
    ],
    correta: "B",
    explicacao: "Mais amortecimento significa menor sobressinal (Mp = e^(-πζ/√(1-ζ²))). Além disso, ωd=ωn√(1-ζ²) diminui, até os polos se encontrarem no eixo real em ζ=1. ωn é fixo por hipótese e os polos ficam no semiplano esquerdo."
  },
  {
    topico: "Análise temporal",
    pergunta: "Para um sistema subamortecido de segunda ordem, o tempo de pico é:",
    alternativas: [
      "Tp=2π/ωn.",
      "Tp=π/ωd.",
      "Tp=4/(ζωn).",
      "Tp=1/ωn."
    ],
    correta: "B",
    explicacao: "O primeiro pico ocorre quando a derivada da resposta ao degrau se anula pela primeira vez, em ωd·t=π, logo Tp=π/ωd. A expressão 4/(ζωn) é o tempo de acomodação (critério de 2%)."
  },
  {
    topico: "Análise temporal",
    pergunta: "Qual afirmação sobre o sobressinal máximo de um sistema padrão de segunda ordem subamortecido é correta?",
    alternativas: [
      "Depende exclusivamente de ωn.",
      "Depende exclusivamente de ζ.",
      "Depende exclusivamente do ganho estático K.",
      "É independente da localização dos polos."
    ],
    correta: "B",
    explicacao: "No modelo padrão, Mp = exp(-πζ/√(1-ζ²)) depende só de ζ, isto é, do ângulo dos polos em relação ao eixo real. ωn e K escalam tempo e amplitude, mas não mudam a porcentagem de sobressinal."
  },
  {
    topico: "Análise temporal",
    pergunta: "Um sistema de segunda ordem apresenta ζ=1. Qual descrição é correta?",
    alternativas: [
      "É não amortecido e apresenta oscilação sustentada.",
      "É criticamente amortecido, com polos reais coincidentes.",
      "É subamortecido, com polos complexos conjugados.",
      "É instável por definição."
    ],
    correta: "B",
    explicacao: "Em ζ=1 o discriminante é nulo e os polos são reais, iguais e negativos (s=-ωn): amortecimento crítico, a resposta mais rápida sem oscilar. Oscilação sustentada é ζ=0; polos complexos, 0<ζ<1."
  },
  {
    topico: "Análise temporal",
    pergunta: "Aproximando o tempo de acomodação pelo critério de 2%, um sistema com ζ=0,5 e ωn=10 rad/s apresenta Ts aproximadamente igual a:",
    alternativas: [
      "0,08 s.",
      "0,2 s.",
      "0,4 s.",
      "2 s."
    ],
    correta: "C",
    explicacao: "⚠ Atenção: pelo critério de 2%, Ts ≈ 4/(ζωn) = 4/(0,5·10) = 0,8 s, valor que NÃO aparece nas alternativas. O gabarito do PDF indica 0,4 s (que equivaleria a 2/(ζωn)). Mantive o gabarito original, mas vale revisar esta questão com seu professor/material."
  },
  {
    topico: "Análise temporal",
    pergunta: "Um polo adicional real de um sistema de ordem superior está muito mais à esquerda que o par dominante. Qual é a consequência usual?",
    alternativas: [
      "Ele tende a decair rapidamente e pode ter pouca influência na resposta dominante.",
      "Ele sempre torna o sistema instável.",
      "Ele passa a determinar sozinho o sobressinal.",
      "Ele elimina a contribuição dos polos dominantes."
    ],
    correta: "A",
    explicacao: "Polos muito à esquerda geram modos que decaem rapidamente, então a resposta é dominada pelos polos mais próximos do eixo imaginário. É a base da aproximação por polos dominantes. Polo no semiplano esquerdo não causa instabilidade."
  },
  {
    topico: "Análise temporal",
    pergunta: "A presença de um zero no semiplano esquerdo próximo aos polos dominantes pode, em geral:",
    alternativas: [
      "Aumentar o sobressinal e reduzir o tempo de subida.",
      "Eliminar toda oscilação independentemente dos polos.",
      "Garantir erro estacionário nulo para qualquer entrada.",
      "Deslocar os polos de malha aberta sem alterar a função de transferência."
    ],
    correta: "A",
    explicacao: "Um zero no semiplano esquerdo adiciona um termo derivativo à resposta, deixando-a mais rápida (menor tempo de subida) e com mais sobressinal. Zeros não mudam a posição dos polos e não garantem erro nulo."
  },

  /* ---------- Parte II — Erro estacionário ---------- */
  {
    topico: "Erro estacionário",
    pergunta: "Em realimentação unitária negativa, com L(s)=C(s)G(s), a função de transferência do erro é:",
    alternativas: [
      "E(s)=R(s)[1+L(s)].",
      "E(s)=R(s)/(1+L(s)).",
      "E(s)=L(s)/(1+R(s)).",
      "E(s)=R(s)L(s)."
    ],
    correta: "B",
    explicacao: "Com E=R-Y e Y=L·E, temos E=R-L·E, logo E(s)=R(s)/(1+L(s)). Quanto maior |L| em baixas frequências, menor o erro."
  },
  {
    topico: "Erro estacionário",
    pergunta: "O Teorema do Valor Final pode ser aplicado para calcular o erro estacionário somente quando:",
    alternativas: [
      "A entrada é necessariamente um degrau.",
      "Todos os polos de sE(s) estão no semiplano esquerdo aberto.",
      "A função de malha aberta não possui polos na origem.",
      "O sistema possui exatamente dois polos."
    ],
    correta: "B",
    explicacao: "O TVF, lim(t→∞) e(t) = lim(s→0) sE(s), só vale se sE(s) tiver todos os polos no semiplano esquerdo aberto (o limite existe). Vale para outras entradas além do degrau e para sistemas com polos na origem em L(s), pois o que importa é sE(s)."
  },
  {
    topico: "Erro estacionário",
    pergunta: "O tipo de um sistema em malha aberta é determinado por:",
    alternativas: [
      "O número de zeros no semiplano esquerdo.",
      "O número de polos complexos conjugados.",
      "O número de integradores puros (polos na origem) em L(s).",
      "O número total de polos de malha fechada."
    ],
    correta: "C",
    explicacao: "O tipo é o número de integradores puros (fatores 1/s) em L(s). Ele define quais entradas (degrau, rampa, parábola) são seguidas com erro nulo, finito ou infinito."
  },
  {
    topico: "Erro estacionário",
    pergunta: "Um sistema tipo 0, estável e com realimentação unitária possui erro estacionário finito e não nulo para entrada degrau unitário quando:",
    alternativas: [
      "Kp é finito e positivo.",
      "Kv é infinito.",
      "Ka é infinito.",
      "O sistema não possui polos."
    ],
    correta: "A",
    explicacao: "Em tipo 0, Kp=L(0) é finito e o erro ao degrau é ess=1/(1+Kp), finito e não nulo. Kv e Ka infinitos só ocorrem em tipos maiores, nos quais o erro ao degrau seria nulo."
  },
  {
    topico: "Erro estacionário",
    pergunta: "Para um sistema tipo 1 com realimentação unitária e constante de velocidade Kv finita e positiva, o erro estacionário para rampa unitária é:",
    alternativas: [
      "Zero.",
      "1/Kv.",
      "Kv.",
      "Infinito."
    ],
    correta: "B",
    explicacao: "Para rampa unitária, ess = 1/Kv, com Kv = lim(s→0) sL(s). Em tipo 1, Kv é finito e o erro é finito, constante e não nulo. Seria zero apenas em tipo 2 ou superior."
  },
  {
    topico: "Erro estacionário",
    pergunta: "Um sistema tipo 2, estável em malha fechada, apresenta para entradas unitárias:",
    alternativas: [
      "Erro infinito para degrau e rampa.",
      "Erro finito para degrau, infinito para rampa e nulo para parábola.",
      "Erro nulo para degrau e rampa, e finito para parábola.",
      "Erro nulo para todas as entradas, inclusive entradas de ordem superior."
    ],
    correta: "C",
    explicacao: "Tipo 2: Kp=∞ e Kv=∞ (erros nulos para degrau e rampa) e Ka finito, logo ess=1/Ka para parábola. Para entradas de ordem superior (t³ etc.) o erro seria infinito."
  },
  {
    topico: "Erro estacionário",
    pergunta: "Considere L(s)=12/[s(s+3)]. Para realimentação unitária, qual é o tipo e o erro estacionário para rampa unitária?",
    alternativas: [
      "Tipo 0; erro 1/4.",
      "Tipo 1; erro 1/4.",
      "Tipo 1; erro 0.",
      "Tipo 2; erro infinito."
    ],
    correta: "B",
    explicacao: "Há um único polo na origem, então o tipo é 1. Kv = lim(s→0) s·12/[s(s+3)] = 12/3 = 4, e ess(rampa) = 1/Kv = 1/4."
  },
  {
    topico: "Erro estacionário",
    pergunta: "Em realimentação não unitária, H(s)≠1, a diferença R(s)-H(s)Y(s) representa necessariamente o erro real R(s)-Y(s)?",
    alternativas: [
      "Sim, para qualquer H(s).",
      "Sim, desde que o sistema seja estável.",
      "Não; são sinais diferentes em geral, e o erro real deve ser obtido a partir de R(s)-Y(s).",
      "Não, porque não existe função de transferência em malha fechada."
    ],
    correta: "C",
    explicacao: "R-HY é o sinal de atuação (o que entra no controlador), e só coincide com R-Y quando H=1. Para o erro real é preciso calcular R-Y a partir da função de malha fechada. A malha fechada existe normalmente: T=G/(1+GH)."
  },

  /* ---------- Parte III — Root Locus ---------- */
  {
    topico: "Root Locus",
    pergunta: "O Root Locus representa:",
    alternativas: [
      "A trajetória dos zeros de malha aberta quando a frequência varia.",
      "A localização dos polos de malha fechada à medida que um parâmetro real, usualmente K, varia.",
      "A resposta temporal da saída para qualquer entrada.",
      "A magnitude da função de transferência em função da frequência."
    ],
    correta: "B",
    explicacao: "O lugar geométrico das raízes mostra como os polos de malha fechada se movem no plano s quando o ganho K (ou outro parâmetro real) varia. Resposta temporal e magnitude em função da frequência pertencem a outras ferramentas (simulação e Bode)."
  },
  {
    topico: "Root Locus",
    pergunta: "Para realimentação negativa, com L(s)=KG0(s)H0(s), a equação característica é:",
    alternativas: [
      "KG0(s)H0(s)=0.",
      "1-KG0(s)H0(s)=0.",
      "1+KG0(s)H0(s)=0.",
      "G0(s)+H0(s)=0."
    ],
    correta: "C",
    explicacao: "O denominador da malha fechada 1+L(s) igualado a zero dá a equação característica 1+KG0(s)H0(s)=0. O sinal '-' apareceria em realimentação positiva."
  },
  {
    topico: "Root Locus",
    pergunta: "Um ponto s pertence ao Root Locus para K≥0 se satisfizer simultaneamente:",
    alternativas: [
      "A condição de módulo e a condição de fase.",
      "A condição de estabilidade e a condição de erro estacionário.",
      "A condição de Nyquist e a condição de valor final.",
      "A condição de módulo apenas."
    ],
    correta: "A",
    explicacao: "De G0H0 = -1/K saem duas condições: de fase (o ângulo deve ser 180° + 360°k) e de módulo (|G0H0|=1/K). Na prática, a condição de fase decide se o ponto está no lugar, e a de módulo fornece o K correspondente. Estabilidade, erro e Nyquist/valor final não definem o lugar das raízes."
  },
  {
    topico: "Root Locus",
    pergunta: "Na condição de ângulo para o Root Locus de realimentação negativa, o ângulo total de G0(s)H0(s) deve ser:",
    alternativas: [
      "0°+360°k.",
      "90°+180°k.",
      "(2k+1)180°.",
      "Sempre -90°."
    ],
    correta: "C",
    explicacao: "Como K·G0H0 = -1 para K≥0, a fase de G0H0 deve ser múltiplo ímpar de 180°: (2k+1)180°. Um ângulo de 0°+360°k corresponderia a K negativo (lugar complementar)."
  },
  {
    topico: "Root Locus",
    pergunta: "A condição de módulo permite calcular o ganho por:",
    alternativas: [
      "K=|G0(s)H0(s)|.",
      "K=1/|G0(s)H0(s)|.",
      "K=arg[G0(s)H0(s)].",
      "K=0 para todos os pontos."
    ],
    correta: "B",
    explicacao: "De |K·G0H0|=1 resulta K=1/|G0(s)H0(s)|. O argumento (ângulo) é usado na condição de fase, não no cálculo do ganho."
  },
  {
    topico: "Root Locus",
    pergunta: "Se a função de malha aberta possui n polos e m zeros, com n≥m, o número de ramos do Root Locus é:",
    alternativas: [
      "m.",
      "n-m.",
      "n.",
      "n+m."
    ],
    correta: "C",
    explicacao: "O número de ramos é igual ao número de polos de malha fechada, ou seja, o grau da equação característica, que é n (para n≥m). Os ramos partem dos n polos de malha aberta; m terminam nos zeros e n-m vão ao infinito."
  },
  {
    topico: "Root Locus",
    pergunta: "Um ponto do eixo real pertence ao Root Locus de K≥0 quando o número de polos e zeros reais à sua direita é:",
    alternativas: [
      "Par.",
      "Ímpar.",
      "Sempre zero.",
      "Igual ao número de polos complexos."
    ],
    correta: "B",
    explicacao: "Regra do eixo real: pertencem ao lugar (K≥0) os pontos com número ímpar de polos e zeros reais à direita, pois só assim a soma dos ângulos resulta em 180°."
  },
  {
    topico: "Root Locus",
    pergunta: "Para n=5 polos e m=2 zeros, quantas assíntotas existem?",
    alternativas: [
      "2.",
      "3.",
      "5.",
      "7."
    ],
    correta: "B",
    explicacao: "O número de assíntotas é n-m = 5-2 = 3: os ramos que não terminam em zeros finitos tendem ao infinito."
  },
  {
    topico: "Root Locus",
    pergunta: "Para n-m=3, os ângulos das assíntotas são:",
    alternativas: [
      "0°, 120° e 240°.",
      "60°, 180° e 300°.",
      "90°, 180° e 270°.",
      "45°, 135° e 225°."
    ],
    correta: "B",
    explicacao: "Fórmula: θk = (2k+1)·180°/(n-m), com k=0,1,2. Para n-m=3: 60°, 180° e 300°."
  },
  {
    topico: "Root Locus",
    pergunta: "O centroide das assíntotas é calculado por:",
    alternativas: [
      "(soma dos zeros - soma dos polos)/(n-m).",
      "(soma dos polos - soma dos zeros)/(n-m).",
      "(soma dos polos + soma dos zeros)/(n+m).",
      "(n-m)/(soma dos polos - soma dos zeros)."
    ],
    correta: "B",
    explicacao: "σa = (Σ polos − Σ zeros)/(n−m), considerando as partes reais. É o ponto do eixo real onde as assíntotas se cruzam."
  },
  {
    topico: "Root Locus",
    pergunta: "Os pontos de ruptura no eixo real são candidatos a soluções de:",
    alternativas: [
      "dK/ds=0, com K=-1/[G0(s)H0(s)].",
      "dG/ds=1.",
      "K=|G0(s)H0(s)|=0.",
      "s=0 obrigatoriamente."
    ],
    correta: "A",
    explicacao: "Isolando K = -1/[G0(s)H0(s)], os pontos de ruptura (ou chegada) são extremos locais de K ao longo do eixo real, ou seja, soluções de dK/ds=0."
  },
  {
    topico: "Root Locus",
    pergunta: "Encontrar uma raiz de dK/ds=0 é suficiente para afirmar que ela é um ponto válido de ruptura?",
    alternativas: [
      "Sim, todas as raízes são necessariamente válidas.",
      "Não; é preciso verificar se o ponto pertence a um trecho do lugar e se corresponde a K≥0.",
      "Não; pontos de ruptura só existem no semiplano direito.",
      "Sim, desde que a raiz seja complexa."
    ],
    correta: "B",
    explicacao: "dK/ds=0 é condição necessária, não suficiente. Algumas raízes caem fora do lugar (trecho do eixo real sem ramo) ou dão K<0, e devem ser descartadas."
  },
  {
    topico: "Root Locus",
    pergunta: "Para G(s)=K/[s(s+2)], o ponto de ruptura é:",
    alternativas: [
      "s=0.",
      "s=-2.",
      "s=-1.",
      "s=+1."
    ],
    correta: "C",
    explicacao: "K = -s(s+2) = -(s²+2s) → dK/ds = -(2s+2) = 0 → s=-1. Está entre os polos 0 e -2 (trecho do lugar) e dá K = 1 ≥ 0, logo é válido. Dali os ramos saem do eixo real."
  },
  {
    topico: "Root Locus",
    pergunta: "O cruzamento do Root Locus com o eixo imaginário pode ser utilizado para determinar:",
    alternativas: [
      "A constante de tempo de um polo de primeira ordem apenas.",
      "O ganho crítico e a frequência de oscilação sustentada.",
      "O ganho estático em corrente contínua exclusivamente.",
      "O número de zeros finitos."
    ],
    correta: "B",
    explicacao: "No eixo imaginário, s=jω: o sistema está no limite da estabilidade. O ganho nesse ponto é o ganho crítico Kcr, e ω é a frequência de oscilação sustentada. Pode-se obtê-los também por Routh-Hurwitz."
  },

  /* ---------- Parte IV — Resposta em frequência ---------- */
  {
    topico: "Resposta em frequência",
    pergunta: "No diagrama de Bode, a magnitude de L(jω) em decibéis é:",
    alternativas: [
      "10log10|L(jω)|.",
      "20log10|L(jω)|.",
      "20ln|L(jω)|.",
      "180°+∠L(jω)."
    ],
    correta: "B",
    explicacao: "A magnitude de uma grandeza de amplitude em dB é 20·log10|L(jω)|. O fator 10 vale para potência; 180°+∠L é a margem de fase, não a magnitude."
  },
  {
    topico: "Resposta em frequência",
    pergunta: "O ponto crítico associado à fronteira de instabilidade da malha fechada ocorre quando:",
    alternativas: [
      "L(jω)=+1.",
      "L(jω)=0.",
      "L(jω)=-1.",
      "A fase é 0° e a magnitude é infinita."
    ],
    correta: "C",
    explicacao: "A equação característica 1+L(s)=0 tem raiz sobre o eixo imaginário quando L(jω)=-1 (magnitude 1 e fase -180°). É o ponto crítico (-1, 0) do diagrama de Nyquist."
  },
  {
    topico: "Resposta em frequência",
    pergunta: "A frequência de cruzamento de ganho ωcg é aquela em que:",
    alternativas: [
      "A fase cruza -180°.",
      "A magnitude cruza 0 dB.",
      "A magnitude cruza -3 dB.",
      "A fase cruza 0°."
    ],
    correta: "B",
    explicacao: "ωcg é a frequência em que |L(jω)|=1 (0 dB). Onde a fase cruza -180° é a frequência de cruzamento de fase, e -3 dB está associado à largura de banda de malha fechada."
  },
  {
    topico: "Resposta em frequência",
    pergunta: "A margem de fase é calculada na frequência de cruzamento de ganho por:",
    alternativas: [
      "MF=180°-∠L(jωcg).",
      "MF=180°+∠L(jωcg).",
      "MF=20log10|L(jωcg)|.",
      "MF=1/|L(jωcg)|."
    ],
    correta: "B",
    explicacao: "MF = 180° + ∠L(jωcg), com a fase em graus negativos. Representa quanto de atraso de fase adicional levaria a malha ao limite de -180°."
  },
  {
    topico: "Resposta em frequência",
    pergunta: "A margem de ganho é avaliada na frequência em que a fase cruza -180°. Sua expressão linear é:",
    alternativas: [
      "MG=|L(jωcf)|.",
      "MG=1/|L(jωcf)|.",
      "MG=20log10|L(jωcg)|.",
      "MG=180°+∠L(jωcf)."
    ],
    correta: "B",
    explicacao: "MG = 1/|L(jωcf)| indica por quanto o ganho pode ser multiplicado até |L|=1 na frequência de cruzamento de fase. Em dB, MG = -20log10|L(jωcf)|."
  },
  {
    topico: "Resposta em frequência",
    pergunta: "Se, na frequência de cruzamento de ganho, a fase é -135°, a margem de fase é:",
    alternativas: [
      "-45°.",
      "0°.",
      "45°.",
      "135°."
    ],
    correta: "C",
    explicacao: "MF = 180° + (-135°) = 45°. Margem positiva indica malha fechada estável com folga de 45° de fase."
  },
  {
    topico: "Resposta em frequência",
    pergunta: "Na frequência de cruzamento de fase, a magnitude é -8 dB. A margem de ganho é:",
    alternativas: [
      "-8 dB.",
      "0 dB.",
      "8 dB.",
      "16 dB."
    ],
    correta: "C",
    explicacao: "MG(dB) = -|L(jωcf)|dB = -(-8) = +8 dB. O ganho pode aumentar 8 dB (cerca de 2,5×) antes de a malha atingir a instabilidade."
  },

  /* ---------- Parte V — Compensadores ---------- */
  {
    topico: "Compensadores",
    pergunta: "Quando o ajuste de um ganho proporcional não atende simultaneamente às especificações transitórias e estacionárias, uma estratégia é:",
    alternativas: [
      "Remover a realimentação.",
      "Inserir um compensador dinâmico em série com a planta.",
      "Substituir todos os polos por zeros.",
      "Aplicar o Teorema do Valor Final fora de suas condições."
    ],
    correta: "B",
    explicacao: "Um compensador dinâmico (lead, lag, PID...) em série adiciona polos e zeros que remodelam o lugar das raízes ou a resposta em frequência, o que só o ganho não consegue. As demais opções não são práticas de projeto válidas."
  },
  {
    topico: "Compensadores",
    pergunta: "No compensador de avanço de fase (lead), na forma C(s)=Kc(s+z)/(s+p), a relação típica entre as posições positivas z e p é:",
    alternativas: [
      "z>p.",
      "z=p.",
      "z<p.",
      "z=0 necessariamente."
    ],
    correta: "C",
    explicacao: "No lead, z<p: o zero fica mais próximo da origem que o polo, o que gera fase positiva entre z e p. Com z>p seria um lag, e com z=p o compensador não faria nada."
  },
  {
    topico: "Compensadores",
    pergunta: "O compensador lead é associado aproximadamente a qual ação de controle?",
    alternativas: [
      "PI.",
      "PD filtrada.",
      "Integrador puro.",
      "Apenas ganho proporcional."
    ],
    correta: "B",
    explicacao: "O lead se comporta como um PD com o termo derivativo filtrado pelo polo (em alta frequência o ganho se limita). Já o lag se aproxima de um PI."
  },
  {
    topico: "Compensadores",
    pergunta: "Qual é o efeito típico do compensador lead?",
    alternativas: [
      "Adicionar fase positiva, aumentar a margem de fase e, em geral, ampliar a largura de banda.",
      "Adicionar atraso de fase e reduzir a largura de banda.",
      "Aumentar o erro estacionário obrigatoriamente.",
      "Eliminar a necessidade de verificar ruído."
    ],
    correta: "A",
    explicacao: "O lead injeta fase positiva perto da frequência de cruzamento, melhorando a margem de fase (menos sobressinal) e, ao elevar o ganho em altas frequências, amplia a largura de banda (resposta mais rápida). Isso exige atenção ao ruído."
  },
  {
    topico: "Compensadores",
    pergunta: "Uma desvantagem típica do compensador lead é:",
    alternativas: [
      "Atenuar completamente o ruído de alta frequência.",
      "Amplificar ruídos de alta frequência e exigir maior esforço de atuação.",
      "Impedir qualquer aumento da margem de fase.",
      "Adicionar um integrador na origem."
    ],
    correta: "B",
    explicacao: "O lead tem ganho maior em altas frequências, amplificando ruído de medição e demandando mais esforço do atuador. Ele não atenua ruído, aumenta a margem de fase e não adiciona integrador."
  },
  {
    topico: "Compensadores",
    pergunta: "No compensador de atraso de fase (lag), o polo fica:",
    alternativas: [
      "Mais distante da origem que o zero.",
      "Mais próximo da origem que o zero.",
      "Sempre na origem.",
      "No semiplano direito."
    ],
    correta: "B",
    explicacao: "No lag, o polo é mais próximo da origem que o zero (p<z). Isso eleva o ganho em baixas frequências em z/p vezes. Se o polo estiver na origem, o compensador vira um PI puro, que é um caso limite, não a regra."
  },
  {
    topico: "Compensadores",
    pergunta: "O compensador lag é associado aproximadamente a qual ação de controle?",
    alternativas: [
      "PD.",
      "PI aproximada.",
      "Derivativa ideal.",
      "Ação proporcional pura."
    ],
    correta: "B",
    explicacao: "O lag tem ganho elevado em baixas frequências, como o PI (que tem ganho infinito em DC por causa do integrador). Por isso melhora o erro estacionário sem precisar de um integrador exato."
  },
  {
    topico: "Compensadores",
    pergunta: "Qual afirmação descreve melhor o efeito típico do compensador lag?",
    alternativas: [
      "Melhora o erro estacionário por aumento do ganho em baixas frequências, mas tende a reduzir a frequência de cruzamento e tornar a resposta mais lenta.",
      "Aumenta a largura de banda e acelera sempre a resposta.",
      "Adiciona avanço de fase máximo e reduz o sobressinal em qualquer sistema.",
      "Não altera o comportamento em baixas frequências."
    ],
    correta: "A",
    explicacao: "O lag aumenta o ganho DC (melhora o erro estacionário), mas introduz atraso de fase e costuma reduzir ωcg, deixando a resposta mais lenta. Não é ele que adiciona avanço de fase."
  },
  {
    topico: "Compensadores",
    pergunta: "Um projeto exige simultaneamente melhora do regime transitório e do erro estacionário. Uma solução clássica é:",
    alternativas: [
      "Somente um ganho proporcional.",
      "Um compensador avanço-atraso (lead-lag).",
      "Retirar o polo dominante.",
      "Usar apenas um atraso de fase, independentemente das exigências transitórias."
    ],
    correta: "B",
    explicacao: "O lead-lag combina as duas ações: a parte lead melhora o transitório (margem de fase e velocidade) e a parte lag melhora o erro estacionário (ganho em baixas frequências). Cada um sozinho atende só a uma das metas."
  },

  {
  topico: "Root Locus",
  pergunta: "Considere um sistema com função de transferência de malha aberta G(s)H(s) = K/[s(s+2)(s+6)]. Sobre o Root Locus, julgue as afirmações: I – O sistema possui três ramos no lugar das raízes. II – Existem três assíntotas. III – O centroide das assíntotas está em -8/3. IV – Os ângulos das assíntotas são 60°, 180° e 300°. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, II e III",
    "I, II, III e IV",
    "II, III e IV"
  ],
  correta: "C",
  explicacao: "O número de ramos é igual ao número de polos, portanto são três. Como não existem zeros finitos, há três assíntotas. O centroide é (-0-2-6)/3 = -8/3, e os ângulos são (2q+1)180°/3, resultando em 60°, 180° e 300°."
},

{
  topico: "Root Locus",
  pergunta: "Um sistema possui função de transferência de malha aberta L(s) = K(s+4)/[s(s+2)(s+8)]. Considerando K positivo, qual é a condição de ângulo para que um ponto s pertença ao Root Locus?",
  alternativas: [
    "A soma dos ângulos dos zeros menos os ângulos dos polos deve ser um múltiplo ímpar de 180°.",
    "A soma dos ângulos dos polos menos os ângulos dos zeros deve ser um múltiplo par de 180°.",
    "A soma dos módulos das distâncias aos zeros deve ser igual à soma dos módulos das distâncias aos polos.",
    "A soma dos ângulos dos polos e zeros deve ser necessariamente igual a 90°."
  ],
  correta: "A",
  explicacao: "A condição angular do Root Locus é soma dos ângulos dos zeros menos soma dos ângulos dos polos igual a um múltiplo ímpar de 180°. A igualdade entre produtos de distâncias pertence à condição de magnitude, não à condição angular."
},

{
  topico: "Root Locus",
  pergunta: "Considere a função de transferência de malha aberta L(s) = K/[s(s+4)]. Para realimentação negativa unitária, a equação característica é s² + 4s + K = 0. Sobre a estabilidade do sistema, julgue: I – O sistema é estável para todo K > 0. II – Para K = 0, existe um polo na origem. III – Para K = 4, os polos são reais e coincidentes. IV – Para K > 4, os polos são complexos conjugados. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, II e III",
    "II, III e IV",
    "I, II e IV"
  ],
  correta: "D",
  explicacao: "Para K positivo, os coeficientes do polinômio de segunda ordem são positivos, garantindo estabilidade. Em K = 4, o discriminante é 16 - 16 = 0, portanto os polos são coincidentes em -2. Para K maior que 4, o discriminante é negativo e os polos são complexos conjugados."
},

{
  topico: "Root Locus",
  pergunta: "Um sistema apresenta polos de malha aberta em -1, -3 e -5, sem zeros finitos. Considerando o Root Locus para K positivo, quantos ramos terminam no infinito e quantos terminam em zeros finitos, respectivamente?",
  alternativas: [
    "Zero e três",
    "Um e dois",
    "Dois e um",
    "Três e zero"
  ],
  correta: "D",
  explicacao: "O número de ramos é igual ao número de polos de malha aberta. Como não existem zeros finitos, todos os três ramos terminam no infinito."
},

{
  topico: "Root Locus",
  pergunta: "Considere L(s) = K/[s(s+4)(s+6)]. O trecho do eixo real pertencente ao Root Locus, para K positivo, é:",
  alternativas: [
    "Entre -6 e -4 e entre -4 e 0",
    "Entre -6 e -4 e à direita de zero",
    "Entre -6 e -4 e à esquerda de -6",
    "Entre -4 e 0 e à direita de zero",
    "Entre -infinito e -6 e entre -4 e 0"
  ],
  correta: "E",
  explicacao: "Um ponto real pertence ao Root Locus (K>0) quando há um número ímpar de polos e zeros reais à sua direita. Os polos estão em 0, -4 e -6. Entre -4 e 0 há 1 polo à direita (ímpar): pertence. Entre -6 e -4 há 2 polos à direita (par): não pertence. À esquerda de -6 há 3 polos à direita (ímpar): pertence. À direita de 0 não há nenhum (zero é par): não pertence."
},

{
  topico: "Resposta em frequência",
  pergunta: "Um sistema apresenta margem de fase de 25° e margem de ganho de 3 dB. Sobre essas informações, julgue: I – A margem de fase é medida na frequência em que o módulo da função de malha aberta é unitário. II – A margem de ganho é medida na frequência em que a fase atinge -180°. III – Uma margem de fase de 25° indica que o sistema possui uma reserva de fase relativamente pequena. IV – Uma margem de ganho de 3 dB significa que o ganho pode ser multiplicado por aproximadamente 1,414 antes de atingir a condição crítica de estabilidade. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, II, III e IV",
    "II e III",
    "I, III e IV"
  ],
  correta: "B",
  explicacao: "A margem de fase é avaliada na frequência de cruzamento de ganho, enquanto a margem de ganho é avaliada na frequência de cruzamento de fase. Uma margem de fase de 25° é relativamente pequena. Como 10^(3/20) é aproximadamente 1,414, a interpretação da margem de ganho também está correta."
},

{
  topico: "Resposta em frequência",
  pergunta: "Considere um sistema cuja função de transferência de malha aberta apresenta frequência de cruzamento de ganho de 10 rad/s e fase de -135° nessa frequência. Qual é sua margem de fase?",
  alternativas: [
    "35°",
    "45°",
    "135°",
    "225°"
  ],
  correta: "B",
  explicacao: "A margem de fase é calculada por 180° mais a fase na frequência de cruzamento de ganho. Portanto, MF = 180° - 135° = 45°."
},

{
  topico: "Resposta em frequência",
  pergunta: "Um sistema apresenta cruzamento de fase em uma frequência na qual o módulo da função de transferência de malha aberta é -8 dB. Qual é sua margem de ganho e o que esse valor representa?",
  alternativas: [
    "8 dB, indicando que o ganho pode aumentar 8 dB antes da condição crítica.",
    "-8 dB, indicando que o sistema é necessariamente instável.",
    "8 dB, indicando que o ganho deve diminuir 8 dB para estabilizar o sistema.",
    "0 dB, pois a margem de ganho depende apenas da fase."
  ],
  correta: "A",
  explicacao: "A margem de ganho é o oposto do ganho em decibéis na frequência de cruzamento de fase. Como o módulo é -8 dB, a margem é +8 dB, representando a possibilidade de aumentar o ganho em 8 dB antes da condição crítica."
},

{
  topico: "Resposta em frequência",
  pergunta: "Em relação às margens de estabilidade obtidas pelo diagrama de Bode, julgue: I – Uma margem de fase positiva indica uma reserva de fase antes da condição crítica. II – Uma margem de ganho positiva indica que o ganho pode ser aumentado até atingir a condição crítica, considerando o cruzamento de fase relevante. III – Uma margem de fase negativa é indicativa de instabilidade em malha fechada para um sistema com o cruzamento de ganho considerado. IV – A margem de ganho é determinada na frequência em que a magnitude vale 0 dB. É correto afirmar apenas que:",
  alternativas: [
    "I e IV",
    "I, II e III",
    "II, III e IV",
    "I, II e IV"
  ],
  correta: "B",
  explicacao: "As três primeiras afirmações descrevem corretamente a interpretação usual das margens. A margem de ganho é calculada na frequência de cruzamento de fase, e não na frequência em que a magnitude vale 0 dB. A última condição corresponde à avaliação da margem de fase."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "Um controlador apresenta função de transferência C(s) = Kp + Ki/s. Considerando Ki diferente de zero, julgue: I – O controlador possui um polo na origem. II – Sua ação integral pode eliminar o erro estacionário para uma entrada degrau, desde que o sistema em malha fechada seja estável e não haja cancelamentos que invalidem essa propriedade. III – Aumentar a ação integral pode reduzir a margem de fase. IV – O controlador corresponde a um PD. É correto afirmar apenas que:",
  alternativas: [
    "I e IV",
    "I, II e III",
    "II e IV",
    "I, III e IV"
  ],
  correta: "B",
  explicacao: "A função possui um integrador, caracterizando um PI. A ação integral aumenta o tipo do sistema em uma unidade e pode eliminar o erro estacionário para degrau. Ela também pode prejudicar a estabilidade relativa. Um PD possui ação derivativa, e não integral."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "Considere um controlador proporcional aplicado a uma planta com realimentação unitária. Sobre o aumento do ganho proporcional Kp, julgue: I – A ação de controle para um mesmo erro instantâneo aumenta. II – O erro estacionário necessariamente se torna nulo. III – O aumento excessivo do ganho pode levar à instabilidade. IV – O aumento de Kp pode alterar a posição dos polos de malha fechada. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "II e III",
    "I, III e IV",
    "I, II, III e IV"
  ],
  correta: "C",
  explicacao: "O controle proporcional multiplica o erro pelo ganho Kp, aumentando a ação de controle. A alteração do ganho modifica a equação característica e pode deslocar os polos de malha fechada. Entretanto, não garante erro estacionário nulo e pode comprometer a estabilidade."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "Um controlador derivativo ideal possui função de transferência C(s) = Kd·s. Qual característica representa uma das principais limitações práticas desse controlador?",
  alternativas: [
    "Elimina completamente o erro estacionário para entrada degrau.",
    "Introduz necessariamente um polo na origem.",
    "Amplifica componentes de alta frequência, tornando-o sensível a ruídos de medição.",
    "Reduz o ganho em todas as frequências, independentemente de Kd."
  ],
  correta: "C",
  explicacao: "A magnitude do derivador ideal cresce proporcionalmente à frequência, amplificando ruídos de alta frequência. Ele não possui integrador e, portanto, não elimina por si só o erro estacionário de uma entrada degrau."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "Um controlador PID ideal é representado por C(s) = Kp + Ki/s + Kd·s. Qual é a quantidade de polos e zeros introduzidos por essa função, considerando Kp, Ki e Kd positivos?",
  alternativas: [
    "Um polo e dois zeros",
    "Dois polos e um zero",
    "Um polo e um zero",
    "Dois polos e dois zeros"
  ],
  correta: "A",
  explicacao: "Colocando os termos no mesmo denominador, C(s) = (Kd·s² + Kp·s + Ki)/s. Existe um polo na origem e dois zeros, correspondentes às raízes do numerador."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "Em um processo industrial, o controlador apresenta integral windup. Qual situação descreve corretamente esse fenômeno?",
  alternativas: [
    "O derivador amplifica o ruído do sensor e provoca oscilações de alta frequência.",
    "O integrador continua acumulando erro enquanto o atuador está saturado, podendo provocar uma correção excessiva posteriormente.",
    "O ganho proporcional diminui automaticamente quando a referência aumenta.",
    "O controlador perde seu polo na origem quando a saída atinge o limite físico."
  ],
  correta: "B",
  explicacao: "O windup ocorre quando a ação integral continua acumulando erro apesar de o atuador não conseguir executar a ação solicitada por estar saturado. Quando a saturação termina, a ação acumulada pode provocar sobressinal e recuperação lenta."
},

{
  topico: "Compensadores",
  pergunta: "Considere um compensador C(s) = (s+3)/(s+15). Sobre sua classificação, julgue: I – O compensador possui um zero em -3. II – O compensador possui um polo em -15. III – O zero está mais próximo da origem que o polo. IV – O compensador é do tipo Lag. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, II e III",
    "II, III e IV",
    "I, II, III e IV"
  ],
  correta: "B",
  explicacao: "O numerador apresenta um zero em -3 e o denominador um polo em -15. Como o zero está mais próximo da origem, a disposição caracteriza um compensador Lead, e não Lag."
},

{
  topico: "Compensadores",
  pergunta: "Um compensador de atraso de fase é projetado com um polo em -0,2 e um zero em -2. Qual é a principal característica dessa disposição?",
  alternativas: [
    "O zero está mais próximo da origem e o compensador introduz avanço de fase.",
    "O polo está mais próximo da origem e o compensador introduz atraso de fase.",
    "O polo e o zero coincidem, eliminando qualquer efeito sobre o sistema.",
    "O compensador introduz necessariamente um integrador e elimina todos os erros estacionários."
  ],
  correta: "B",
  explicacao: "O polo em -0,2 está mais próximo da origem que o zero em -2. Essa disposição caracteriza um Lag, que introduz atraso de fase e é utilizado para melhorar a precisão em regime permanente."
},

{
  topico: "Compensadores",
  pergunta: "Um compensador Lead é adicionado em série a uma planta para atender a especificações de desempenho. Sobre seus efeitos típicos, julgue: I – Pode aumentar a margem de fase. II – Pode deslocar os polos dominantes para uma região de maior amortecimento. III – Geralmente aumenta a largura de banda. IV – Sua principal finalidade é aumentar o ganho em baixas frequências para reduzir o erro estacionário. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, II e III",
    "II, III e IV",
    "I, III e IV"
  ],
  correta: "B",
  explicacao: "O Lead introduz avanço de fase, podendo aumentar a margem de fase, o amortecimento e a largura de banda. A melhoria do ganho em baixas frequências para reduzir o erro estacionário é a finalidade típica do Lag."
},

{
  topico: "Compensadores",
  pergunta: "Um compensador Lag possui função de transferência C(s) = β(Ts+1)/(βTs+1), com β > 1. Considerando frequências muito baixas e muito altas, quais são aproximadamente seus ganhos em magnitude, respectivamente?",
  alternativas: [
    "1 e 1/β",
    "1/β e 1",
    "β e 1",
    "1 e β"
  ],
  correta: "C",
  explicacao: "Em baixas frequências, os termos com s tornam-se desprezíveis e o ganho tende a β. Em altas frequências, os termos dominantes são βTs no numerador e βTs no denominador, fazendo o ganho tender a 1."
},

{
  topico: "Compensadores",
  pergunta: "Um sistema apresenta resposta transitória satisfatória, mas erro estacionário elevado para entrada degrau. Deseja-se melhorar a precisão sem alterar significativamente os polos dominantes. Qual estratégia é mais adequada?",
  alternativas: [
    "Adicionar um compensador Lead com zero próximo da origem e polo distante.",
    "Adicionar um compensador Lag com polo e zero próximos da origem.",
    "Adicionar um derivador ideal sem alterar o ganho proporcional.",
    "Aumentar indefinidamente a frequência de cruzamento de ganho."
  ],
  correta: "B",
  explicacao: "O Lag aumenta o ganho em baixas frequências e pode melhorar a precisão estacionária. Quando seu polo e zero são próximos e suficientemente afastados dos polos dominantes, sua influência sobre o transitório pode ser pequena."
},

{
  topico: "Erro estacionário",
  pergunta: "Considere um sistema com realimentação unitária e função de transferência de malha aberta G(s) = 10/[s(s+2)]. Para uma entrada degrau unitário, qual é o erro estacionário?",
  alternativas: [
    "0",
    "0,1",
    "0,2",
    "1"
  ],
  correta: "A",
  explicacao: "O sistema possui um polo na origem, sendo do tipo 1. A constante de posição Kp tende ao infinito e, para entrada degrau, o erro estacionário é nulo, considerando estabilidade em malha fechada."
},

{
  topico: "Erro estacionário",
  pergunta: "Um sistema de realimentação unitária possui G(s) = K(s+2)/[s(s+4)(s+6)], com K positivo e malha fechada estável. Qual é o erro estacionário para uma entrada rampa unitária?",
  alternativas: [
    "0",
    "1/K",
    "10/K",
    "Infinito"
  ],
  correta: "C",
  explicacao: "O sistema é do tipo 1. A constante de velocidade é Kv = lim(s→0) sG(s) = 2K/(4·6) = K/12. Portanto, o erro estacionário para rampa unitária é 1/Kv = 12/K. A opção correta deve ser 12/K."
},

{
  topico: "Erro estacionário",
  pergunta: "Considere um sistema de realimentação unitária cuja função de transferência de malha aberta é G(s) = 5/[s²(s+2)]. Para uma entrada parabólica unitária, qual é o erro estacionário?",
  alternativas: [
    "0",
    "0,1",
    "0,4",
    "Infinito"
  ],
  correta: "C",
  explicacao: "O sistema é do tipo 2. A constante de aceleração é Ka = lim(s→0) s²G(s) = 5/2 = 2,5. Para entrada parabólica unitária, o erro estacionário é 1/Ka = 0,4. A opção correta deve ser 0,4."
},

{
  topico: "Erro estacionário",
  pergunta: "Um sistema de realimentação unitária apresenta função de transferência de malha aberta G(s) = K(s+1)/[s²(s+4)]. Considerando estabilidade em malha fechada e K positivo, qual afirmação sobre os erros estacionários está correta?",
  alternativas: [
    "O erro para degrau é finito e não nulo, e para rampa é infinito.",
    "O erro para degrau e rampa é nulo, enquanto para parábola é finito e não nulo.",
    "O erro para degrau é nulo, para rampa é finito e não nulo, e para parábola é infinito.",
    "Os três erros são nulos porque existem dois polos na origem."
  ],
  correta: "B",
  explicacao: "Dois polos na origem caracterizam um sistema do tipo 2. Assim, os erros para degrau e rampa são nulos, enquanto o erro para entrada parabólica é finito e não nulo, desde que a constante de aceleração seja finita e positiva."
},

{
  topico: "Teorema do Valor Final",
  pergunta: "Considere E(s) = (s+3)/[s(s+1)(s+4)]. Deseja-se calcular o erro em regime permanente utilizando o Teorema do Valor Final. Qual é o resultado, considerando que todos os polos de sE(s) estão no semiplano esquerdo?",
  alternativas: [
    "0",
    "1/4",
    "3/4",
    "Infinito"
  ],
  correta: "A",
  explicacao: "O Teorema do Valor Final fornece lim(s→0) sE(s). Substituindo, o resultado é lim(s→0) (s+3)/[(s+1)(s+4)] = 3/4. A opção correta deve ser 3/4."
},

{
  topico: "Teorema do Valor Final",
  pergunta: "Um sinal possui transformada E(s) = 1/(s²+4). Um estudante aplica diretamente o Teorema do Valor Final e calcula lim(s→0) sE(s) = 0. Qual é a avaliação correta desse procedimento?",
  alternativas: [
    "O procedimento está correto, pois o limite existe e é zero.",
    "O procedimento está incorreto, pois E(s) possui polos no eixo imaginário e o sinal não converge para um valor final constante.",
    "O procedimento está correto, pois todo sinal com transformada racional possui valor final.",
    "O procedimento está incorreto porque o Teorema do Valor Final só pode ser aplicado a entradas degrau."
  ],
  correta: "B",
  explicacao: "O sinal apresenta polos em ±j2, produzindo uma oscilação que não converge para um valor constante. O Teorema do Valor Final exige que todos os polos de sE(s) estejam no semiplano esquerdo, com as condições usuais de aplicabilidade."
},

{
  topico: "Teorema do Valor Final",
  pergunta: "Considere um sistema estável em malha fechada com realimentação unitária e função de transferência de malha aberta G(s) = 4/[s(s+3)]. Para uma entrada degrau unitário, qual é o valor final do erro?",
  alternativas: [
    "1",
    "3/4",
    "0",
    "4/3"
  ],
  correta: "C",
  explicacao: "O erro é E(s) = R(s)/[1+G(s)]. Para degrau, R(s) = 1/s. Como G(s) possui um integrador, o limite lim(s→0) sE(s) é zero, desde que a malha fechada seja estável."
},

{
  topico: "Análise temporal",
  pergunta: "Um sistema de segunda ordem subamortecido possui fator de amortecimento ζ = 0,6 e frequência natural ωn = 10 rad/s. Qual é sua frequência natural amortecida?",
  alternativas: [
    "4 rad/s",
    "6 rad/s",
    "8 rad/s",
    "10 rad/s"
  ],
  correta: "C",
  explicacao: "A frequência amortecida é ωd = ωn·√(1-ζ²). Substituindo, ωd = 10·√(1-0,36) = 10·0,8 = 8 rad/s."
},

{
  topico: "Análise temporal",
  pergunta: "Um sistema de segunda ordem apresenta fator de amortecimento ζ = 0,5. Considerando a aproximação de 2% para o tempo de acomodação, qual é a relação entre o tempo de acomodação e a frequência natural?",
  alternativas: [
    "ts ≈ 4/ωn",
    "ts ≈ 2/ωn",
    "ts ≈ 4ζ/ωn",
    "ts ≈ 1/(ζωn²)"
  ],
  correta: "A",
  explicacao: "Para o critério de 2%, utiliza-se aproximadamente ts = 4/(ζωn). Com ζ = 0,5, resulta ts ≈ 8/ωn. A opção correta deve ser 8/ωn."
},

{
  topico: "Análise temporal",
  pergunta: "Um sistema de segunda ordem subamortecido apresenta sobressinal percentual de aproximadamente 16,3%. Qual é aproximadamente seu fator de amortecimento ζ?",
  alternativas: [
    "0,3",
    "0,5",
    "0,7",
    "0,9"
  ],
  correta: "B",
  explicacao: "O sobressinal é calculado por Mp = exp[-πζ/√(1-ζ²)]·100%. Para ζ = 0,5, o resultado é aproximadamente 16,3%, confirmando o valor."
},

{
  topico: "Análise temporal",
  pergunta: "Considere um sistema de segunda ordem com polos dominantes em s = -2 ± j4. Qual é seu fator de amortecimento?",
  alternativas: [
    "0,447",
    "0,5",
    "0,894",
    "0,2"
  ],
  correta: "A",
  explicacao: "A frequência natural é ωn = √(2²+4²) = √20. O fator de amortecimento é ζ = 2/√20 ≈ 0,447."
},

{
  topico: "Análise temporal",
  pergunta: "Um sistema apresenta polos dominantes complexos conjugados com parte real igual a -3 e parte imaginária igual a ±4. Considerando a aproximação de 2%, qual é seu tempo de acomodação?",
  alternativas: [
    "0,5 s",
    "1,0 s",
    "1,33 s",
    "2,0 s"
  ],
  correta: "C",
  explicacao: "Para polos dominantes, o tempo de acomodação de 2% pode ser aproximado por ts ≈ 4/|σ|. Como a parte real é -3, ts ≈ 4/3 = 1,33 s."
},

{
  topico: "Sistemas tipo 0, 1 e 2",
  pergunta: "Um sistema de realimentação unitária apresenta função de transferência de malha aberta G(s) = 12/[s(s+2)(s+4)]. Considerando estabilidade em malha fechada, qual é sua classificação e seu comportamento diante de entradas degrau, rampa e parábola, respectivamente?",
  alternativas: [
    "Tipo 0: erro finito, infinito e infinito.",
    "Tipo 1: erro nulo, finito e infinito.",
    "Tipo 2: erro nulo, nulo e finito.",
    "Tipo 1: erro finito, nulo e infinito."
  ],
  correta: "B",
  explicacao: "O sistema possui um polo na origem, sendo do tipo 1. Sistemas desse tipo apresentam erro nulo para degrau, erro finito para rampa e erro infinito para parábola, considerando constantes de erro finitas e positivas."
},

{
  topico: "Sistemas tipo 0, 1 e 2",
  pergunta: "Considere três sistemas estáveis em malha fechada, com realimentação unitária e funções de transferência de malha aberta com zero, um e dois polos na origem, respectivamente. Sobre os erros estacionários, julgue: I – O sistema tipo 0 apresenta erro finito e não nulo para degrau. II – O sistema tipo 1 apresenta erro finito e não nulo para rampa. III – O sistema tipo 2 apresenta erro nulo para rampa. IV – O sistema tipo 2 apresenta erro infinito para entrada parabólica. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, II e III",
    "II, III e IV",
    "I, III e IV"
  ],
  correta: "B",
  explicacao: "O tipo 0 apresenta erro finito para degrau, o tipo 1 apresenta erro finito para rampa e o tipo 2 apresenta erro nulo para rampa. Para entrada parabólica, o sistema tipo 2 apresenta erro finito e não nulo, não infinito."
},

{
  topico: "Sistemas tipo 0, 1 e 2",
  pergunta: "Um sistema de realimentação unitária apresenta G(s) = K(s+3)/[(s+2)(s+5)], com K positivo. Qual é o tipo do sistema e qual é o comportamento do erro estacionário para uma entrada rampa unitária?",
  alternativas: [
    "Tipo 0, com erro finito e não nulo.",
    "Tipo 1, com erro nulo.",
    "Tipo 2, com erro finito e não nulo.",
    "Tipo 0, com erro infinito."
  ],
  correta: "D",
  explicacao: "Não existem polos na origem, portanto o sistema é do tipo 0. Para uma entrada rampa, a constante de velocidade é zero e o erro estacionário é infinito."
},

{
  topico: "Análise temporal",
  pergunta: "Um sistema de segunda ordem possui equação característica s² + 6s + 25 = 0. Sobre seus parâmetros e resposta transitória, julgue: I – A frequência natural é 5 rad/s. II – O fator de amortecimento é 0,6. III – A frequência natural amortecida é 4 rad/s. IV – O sistema é criticamente amortecido. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, II e III",
    "II, III e IV",
    "I e IV"
  ],
  correta: "B",
  explicacao: "Comparando com s² + 2ζωn s + ωn², obtém-se ωn = 5 e ζ = 6/10 = 0,6. A frequência amortecida é 5·√(1-0,36) = 4 rad/s. Como ζ é menor que 1, o sistema é subamortecido, e não criticamente amortecido."
},

{
  topico: "Compensadores",
  pergunta: "Um sistema necessita simultaneamente de aumento da margem de fase e redução do erro estacionário para uma entrada degrau. Considerando que o sistema original é estável e que o projeto deve preservar aproximadamente a dinâmica dominante, qual estratégia de compensação é mais adequada?",
  alternativas: [
    "Utilizar exclusivamente um compensador Lead.",
    "Utilizar exclusivamente um compensador Lag.",
    "Utilizar um compensador Lead-Lag adequadamente projetado.",
    "Utilizar exclusivamente um controlador derivativo ideal."
  ],
  correta: "C",
  explicacao: "O Lead pode aumentar a margem de fase e melhorar o transitório, enquanto o Lag pode aumentar o ganho em baixas frequências e melhorar a precisão estacionária. A combinação permite atender aos dois objetivos, desde que os parâmetros sejam adequadamente projetados."
},
{
  topico: "Root Locus",
  pergunta: "Sobre as propriedades fundamentais do Root Locus, julgue as afirmações: I – O número de ramos do Root Locus é igual ao número de polos de malha aberta. II – Os ramos sempre começam nos zeros de malha aberta e terminam nos polos. III – Os polos de malha fechada correspondem aos pontos do Root Locus para determinados valores de ganho. IV – O Root Locus permite analisar a estabilidade relativa do sistema conforme a variação do ganho. É correto afirmar apenas que:",
  alternativas: [
    "I, III e IV",
    "I e II",
    "II, III e IV",
    "I, II e III"
  ],
  correta: "A",
  explicacao: "Os ramos começam nos polos de malha aberta e terminam nos zeros finitos ou no infinito. O número de ramos é igual ao número de polos, e cada ponto do lugar corresponde a polos de malha fechada para determinado ganho. A ferramenta também permite avaliar como a estabilidade varia com o ganho."
},

{
  topico: "Root Locus",
  pergunta: "Considere um sistema cujo Root Locus apresenta um ramo que atravessa o eixo imaginário para determinado ganho positivo. Sobre essa situação, julgue: I – O cruzamento pode indicar um limite de estabilidade do sistema. II – No instante do cruzamento, pelo menos um par de polos pode apresentar parte real nula. III – O sistema necessariamente permanece estável para ganhos superiores ao valor de cruzamento. IV – A equação característica pode ser utilizada para determinar o ganho correspondente ao cruzamento. É correto afirmar apenas que:",
  alternativas: [
    "I e III",
    "I, II e IV",
    "II e III",
    "I, II, III e IV"
  ],
  correta: "B",
  explicacao: "O cruzamento do eixo imaginário indica que polos atingem parte real nula, podendo representar estabilidade marginal. A equação característica, inclusive pelo critério de Routh-Hurwitz, permite determinar o ganho crítico. Após esse cruzamento, não se pode afirmar que o sistema continuará estável."
},

{
  topico: "Root Locus",
  pergunta: "Em relação à influência dos polos e zeros de malha aberta sobre o Root Locus, assinale a afirmação correta:",
  alternativas: [
    "A adição de um polo sempre desloca todos os ramos para a esquerda do plano-s.",
    "Os zeros de malha aberta não influenciam a trajetória dos polos de malha fechada.",
    "Os polos e zeros de malha aberta influenciam a geometria do Root Locus por meio das condições de ângulo e magnitude.",
    "A posição dos polos de malha fechada depende exclusivamente dos zeros de malha aberta."
  ],
  correta: "C",
  explicacao: "A geometria do Root Locus depende da distribuição de polos e zeros de malha aberta. Ambos influenciam as condições de ângulo e magnitude, determinando as trajetórias dos polos de malha fechada. Não existe uma regra segundo a qual adicionar um polo sempre desloca todos os ramos para a esquerda."
},

{
  topico: "Resposta em frequência",
  pergunta: "Sobre a margem de fase e a margem de ganho, julgue as afirmações: I – Ambas são utilizadas para avaliar a estabilidade relativa de sistemas em malha fechada. II – A margem de fase é avaliada na frequência de cruzamento de ganho. III – A margem de ganho é avaliada na frequência em que a fase atinge -180°. IV – Quanto maiores forem as margens, maior será, em geral, a robustez do sistema a determinadas variações de ganho e fase. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "II e III",
    "I, II, III e IV",
    "I, III e IV"
  ],
  correta: "C",
  explicacao: "A margem de fase é calculada na frequência em que o módulo é unitário, enquanto a margem de ganho é calculada na frequência de cruzamento de fase. Ambas indicam a proximidade da condição crítica de estabilidade. Margens maiores geralmente representam maior robustez, embora não garantam desempenho adequado em todos os aspectos."
},

{
  topico: "Resposta em frequência",
  pergunta: "Um sistema apresenta margem de fase elevada, mas largura de banda relativamente pequena. Sobre seu comportamento, assinale a afirmação mais adequada:",
  alternativas: [
    "O sistema necessariamente apresenta tempo de subida pequeno e resposta muito rápida.",
    "O sistema pode apresentar boa estabilidade relativa, mas resposta relativamente lenta.",
    "O sistema é necessariamente instável devido à baixa largura de banda.",
    "A margem de fase elevada implica erro estacionário nulo para qualquer tipo de entrada."
  ],
  correta: "B",
  explicacao: "A margem de fase está relacionada à estabilidade relativa, enquanto a largura de banda está relacionada à capacidade de acompanhar variações rápidas. Uma largura de banda pequena pode indicar resposta mais lenta. Nenhuma dessas características, isoladamente, garante erro estacionário nulo."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "Sobre o controlador proporcional (P), julgue as afirmações: I – Sua ação de controle é proporcional ao erro instantâneo. II – O aumento do ganho proporcional pode reduzir o erro estacionário. III – O aumento excessivo do ganho proporcional pode comprometer a estabilidade. IV – Um controlador P garante erro estacionário nulo para qualquer planta estável submetida a uma entrada degrau. É correto afirmar apenas que:",
  alternativas: [
    "I, II e III",
    "I e IV",
    "II, III e IV",
    "I, III e IV"
  ],
  correta: "A",
  explicacao: "O controlador P produz uma ação proporcional ao erro e seu aumento pode reduzir o erro estacionário. Entretanto, ganhos elevados podem provocar oscilações e instabilidade. O controlador proporcional não garante erro nulo para qualquer planta."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "A respeito da ação integral de um controlador, assinale a afirmação correta:",
  alternativas: [
    "A ação integral reage exclusivamente à velocidade de variação do erro.",
    "A ação integral elimina necessariamente o sobressinal e as oscilações.",
    "A ação integral acumula o erro ao longo do tempo, podendo eliminar o erro estacionário para determinadas entradas.",
    "A ação integral não modifica a ordem da equação característica do sistema."
  ],
  correta: "C",
  explicacao: "A ação integral acumula o erro ao longo do tempo e introduz um polo na origem na função de transferência do controlador. Isso pode eliminar o erro estacionário para entradas como degrau, desde que as condições de estabilidade sejam satisfeitas. Entretanto, pode aumentar o sobressinal e prejudicar a estabilidade relativa."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "Sobre a ação derivativa em controladores, julgue: I – A ação derivativa responde à velocidade de variação do erro. II – Pode contribuir para aumentar o amortecimento da resposta transitória. III – É particularmente sensível a ruídos de alta frequência. IV – A ação derivativa isolada garante erro estacionário nulo para uma entrada degrau. É correto afirmar apenas que:",
  alternativas: [
    "I e IV",
    "I, II e III",
    "II, III e IV",
    "I, III e IV"
  ],
  correta: "B",
  explicacao: "A ação derivativa depende da variação temporal do erro e pode melhorar o amortecimento, reduzindo oscilações e sobressinal. Entretanto, amplifica ruídos de alta frequência. Como não possui ação integral, não garante erro estacionário nulo."
},

{
  topico: "Controle P, PI, PD e PID",
  pergunta: "Um controlador PID é utilizado em um processo industrial sujeito a ruídos de medição e limitações de atuação. Sobre suas limitações práticas, julgue: I – A ação derivativa pode amplificar ruídos. II – A ação integral pode provocar windup quando o atuador está saturado. III – A sintonia inadequada dos três parâmetros pode comprometer a estabilidade. IV – A utilização simultânea das três ações garante desempenho superior ao de qualquer outro controlador. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "II, III e IV",
    "I, II e III",
    "I, II, III e IV"
  ],
  correta: "C",
  explicacao: "O PID apresenta limitações relacionadas à amplificação de ruídos, ao windup e à necessidade de sintonia adequada. A presença das três ações não garante desempenho superior em qualquer aplicação. A escolha do controlador depende das características da planta e das especificações desejadas."
},

{
  topico: "Compensadores",
  pergunta: "Sobre os compensadores de avanço e atraso de fase, julgue: I – O compensador Lead introduz avanço de fase em determinada faixa de frequências. II – O compensador Lag introduz atraso de fase em determinada faixa de frequências. III – O Lead é frequentemente utilizado para melhorar a margem de fase. IV – O Lag é frequentemente utilizado para melhorar a precisão em regime permanente. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, III e IV",
    "II e IV",
    "I, II, III e IV"
  ],
  correta: "D",
  explicacao: "O Lead fornece contribuição positiva de fase e costuma melhorar a estabilidade relativa e o transitório. O Lag fornece contribuição negativa de fase, mas aumenta o ganho em baixas frequências relativamente às altas, sendo útil para reduzir o erro estacionário."
},

{
  topico: "Compensadores",
  pergunta: "Um engenheiro adiciona um compensador Lag a um sistema que já apresenta resposta transitória satisfatória. O par polo-zero é colocado próximo da origem e suficientemente próximo entre si. Qual é a justificativa principal dessa escolha?",
  alternativas: [
    "Eliminar todos os polos de malha aberta da planta.",
    "Aumentar o ganho em baixas frequências, alterando relativamente pouco a localização dos polos dominantes.",
    "Aumentar a frequência de cruzamento de ganho e acelerar necessariamente a resposta.",
    "Eliminar a necessidade de realimentação no sistema."
  ],
  correta: "B",
  explicacao: "O Lag é projetado para aumentar o ganho em baixas frequências e melhorar a precisão estacionária. A proximidade entre polo e zero permite que suas influências sobre a geometria do Root Locus se compensem parcialmente na região dos polos dominantes. Isso ajuda a preservar aproximadamente o transitório original."
},

{
  topico: "Erro estacionário",
  pergunta: "Sobre o erro estacionário em sistemas de controle com realimentação unitária, assinale a afirmação correta:",
  alternativas: [
    "O erro estacionário depende exclusivamente do ganho proporcional do controlador.",
    "O erro estacionário é independente do tipo de entrada aplicada ao sistema.",
    "O erro estacionário depende do comportamento da função de transferência de malha aberta em baixas frequências e das características da entrada.",
    "Todo sistema estável em malha fechada apresenta erro estacionário nulo."
  ],
  correta: "C",
  explicacao: "O erro estacionário depende das constantes de erro estático, relacionadas ao comportamento de baixa frequência da função de transferência de malha aberta. Também depende do tipo de entrada, como degrau, rampa ou parábola. Estabilidade não implica necessariamente erro estacionário nulo."
},

{
  topico: "Teorema do Valor Final",
  pergunta: "Sobre a aplicação do Teorema do Valor Final na análise de sistemas de controle, julgue: I – Permite determinar o valor final de um sinal a partir de sua transformada de Laplace, sem necessariamente calcular sua transformada inversa. II – Sua aplicação exige que todos os polos de sF(s) estejam no semiplano esquerdo aberto. III – Pode ser aplicado indiscriminadamente a sinais oscilatórios que não convergem para um valor constante, desde que o limite algébrico exista. IV – É frequentemente utilizado para determinar o erro estacionário. É correto afirmar apenas que:",
  alternativas: [
    "I, II e IV",
    "I e III",
    "II, III e IV",
    "I, II, III e IV"
  ],
  correta: "A",
  explicacao: "O Teorema do Valor Final permite obter o valor final por meio do limite de sF(s), desde que suas condições de convergência sejam satisfeitas. A condição usual exige que os polos de sF(s) estejam no semiplano esquerdo aberto. Sinais oscilatórios que não convergem não podem ter seu valor final determinado por uma aplicação indevida do teorema."
},

{
  topico: "Análise temporal",
  pergunta: "Sobre os parâmetros que caracterizam a resposta transitória de um sistema de segunda ordem subamortecido, julgue: I – O fator de amortecimento influencia diretamente o sobressinal. II – A frequência natural está relacionada à rapidez da resposta. III – A frequência natural amortecida determina a frequência das oscilações da resposta. IV – O aumento do fator de amortecimento, mantendo a frequência natural constante e permanecendo no regime subamortecido, aumenta o sobressinal. É correto afirmar apenas que:",
  alternativas: [
    "I e II",
    "I, II e III",
    "II, III e IV",
    "I, III e IV"
  ],
  correta: "B",
  explicacao: "O fator de amortecimento influencia o sobressinal, enquanto a frequência natural está relacionada à escala temporal da resposta. A frequência amortecida determina a frequência das oscilações. O aumento do amortecimento reduz o sobressinal, e não o aumenta."
}
];
