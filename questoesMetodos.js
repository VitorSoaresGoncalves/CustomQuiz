/* =====================================================================
   BANCO DE QUESTÕES — MÉTODOS
   Cole as questões dentro da lista abaixo, no mesmo formato de questoes.js:
   {
     topico: "Nome do assunto",
     pergunta: "Texto da pergunta",
     alternativas: ["texto A", "texto B", "texto C", "texto D"],
     correta: "B",
     explicacao: "Por que a resposta está certa."
   },
   Enquanto a lista estiver vazia, o botão de Métodos fica desabilitado.
   ===================================================================== */

const QUESTOES_METODOS = [

    {
  topico: "Espaços de Hilbert",
  pergunta: "No espaço C² com produto interno <u,v> = u1·conj(v1) + u2·conj(v2), sejam u = (1+i, 2) e v = (i, 1-i). Qual é o valor de <u,v>?",
  alternativas: [
    "3 - i",
    "1 + 3i",
    "3 + i",
    "1 - i"
  ],
  correta: "C",
  explicacao: "Calcula-se (1+i)·conj(i) + 2·conj(1-i) = (1+i)(-i) + 2(1+i) = (-i + 1) + (2 + 2i) = 3 + i. As outras opções vêm de esquecer o conjugado na segunda entrada ou de erros de sinal na multiplicação."
},
{
  topico: "Desigualdade de Cauchy–Schwarz",
  pergunta: "Em um espaço com produto interno, a desigualdade de Cauchy–Schwarz diz que |<u,v>| ≤ ||u||·||v||. Quando vale a igualdade?",
  alternativas: [
    "Se e somente se u e v são linearmente dependentes, isto é, um é múltiplo escalar do outro",
    "Se e somente se u e v são ortogonais",
    "Se e somente se u e v têm a mesma norma",
    "Se e somente se o produto interno <u,v> é nulo"
  ],
  correta: "A",
  explicacao: "A igualdade ocorre exatamente quando os vetores são colineares (linearmente dependentes). Vetores ortogonais dão <u,v> = 0, que é o oposto do caso extremo. Ter a mesma norma não implica colinearidade."
},
{
  topico: "Lei do paralelogramo",
  pergunta: "Em um espaço com produto interno, sejam ||u|| = 3, ||v|| = 4 e ||u+v|| = 6. Qual é o valor de ||u-v||?",
  alternativas: [
    "√26",
    "√14",
    "2",
    "√50"
  ],
  correta: "B",
  explicacao: "Pela lei do paralelogramo, ||u+v||² + ||u-v||² = 2||u||² + 2||v||². Logo 36 + ||u-v||² = 18 + 32 = 50, então ||u-v||² = 14 e ||u-v|| = √14. Os demais valores resultam de erros ao aplicar a identidade."
},
{
  topico: "Projeção ortogonal",
  pergunta: "Em R² com o produto interno usual, qual é a projeção ortogonal de u = (3,4) sobre a reta gerada por v = (1,1)?",
  alternativas: [
    "(7, 7)",
    "(3, 4)",
    "(1/2, 1/2)",
    "(7/2, 7/2)"
  ],
  correta: "D",
  explicacao: "A projeção é (<u,v>/<v,v>)·v. Aqui <u,v> = 7 e <v,v> = 2, então o coeficiente é 7/2 e o resultado é (7/2, 7/2). Esquecer de dividir por <v,v> daria (7,7), e (3,4) é o próprio vetor, não sua projeção."
},
{
  topico: "Desigualdade de Bessel",
  pergunta: "Seja {e1, e2, e3} um conjunto ortonormal em um espaço de Hilbert e x um vetor com <x,e1> = 2, <x,e2> = -1 e <x,e3> = 2. Qual dos valores seguintes é incompatível com a norma de x?",
  alternativas: [
    "||x|| = 3",
    "||x|| = 7/2",
    "||x|| = 5/2",
    "||x|| = 5"
  ],
  correta: "C",
  explicacao: "Pela desigualdade de Bessel, a soma dos quadrados dos coeficientes (4 + 1 + 4 = 9) não pode exceder ||x||², logo ||x|| ≥ 3. O valor 5/2 viola essa condição. O valor 3 é possível quando x está no subespaço gerado pelos três vetores, e os valores maiores também são permitidos."
},
{
  topico: "Distância entre vetores",
  pergunta: "No espaço L²[0,1] com produto interno <f,g> = ∫ f(t)g(t) dt de 0 a 1, qual é a distância entre f(t) = 1 e g(t) = t?",
  alternativas: [
    "1/3",
    "1/√3",
    "1/2",
    "√3"
  ],
  correta: "B",
  explicacao: "A distância é a raiz de ∫(1-t)² dt de 0 a 1, que vale 1/3. Portanto d = √(1/3) = 1/√3. O valor 1/3 é o quadrado da distância, e os demais não correspondem ao cálculo."
},
{
  topico: "Série de Fourier trigonométrica",
  pergunta: "O sinal x(t) = 3 + 2cos(2t) - 4sen(3t) é periódico com período 2π. Qual é a sua potência média?",
  alternativas: [
    "29",
    "15",
    "19",
    "13"
  ],
  correta: "C",
  explicacao: "A potência média é a soma da potência do nível DC com as potências de cada harmônica: 3² + 2²/2 + 4²/2 = 9 + 2 + 8 = 19. Somar as amplitudes ao quadrado sem dividir por 2 nas senoides daria 29."
},
{
  topico: "Série de Fourier complexa",
  pergunta: "Seja x(t) = 2cos(ω0·t) + sen(2ω0·t). Usando a série de Fourier complexa x(t) = Σ cn·e^(jnω0t), qual é o coeficiente c2?",
  alternativas: [
    "j/2",
    "1/2",
    "1",
    "-j/2"
  ],
  correta: "D",
  explicacao: "Como sen(2ω0t) = (e^(j2ω0t) - e^(-j2ω0t))/(2j), o coeficiente de e^(j2ω0t) é 1/(2j) = -j/2. O valor j/2 corresponde a c-2, e os outros ignoram o fator 1/(2j)."
},
{
  topico: "Relação entre coeficientes trigonométricos e complexos",
  pergunta: "Uma série de Fourier tem forma trigonométrica x(t) = a0 + Σ [an·cos(nω0t) + bn·sen(nω0t)]. Se a3 = 4 e b3 = -6, qual é o coeficiente complexo c3?",
  alternativas: [
    "2 - 3j",
    "2 + 3j",
    "4 + 6j",
    "4 - 6j"
  ],
  correta: "B",
  explicacao: "Para n > 0, cn = (an - j·bn)/2. Substituindo, c3 = (4 - j·(-6))/2 = (4 + 6j)/2 = 2 + 3j. Trocar o sinal de bn dá o conjugado, e esquecer a divisão por 2 dobra o valor."
},
{
  topico: "Fenômeno de Gibbs",
  pergunta: "Qual afirmação sobre o fenômeno de Gibbs está correta?",
  alternativas: [
    "O sobressinal desaparece quando o número de harmônicas tende ao infinito",
    "O fenômeno ocorre apenas em sinais contínuos",
    "O fenômeno se deve a erros numéricos de arredondamento",
    "Perto de uma descontinuidade de salto, o sobressinal permanece em cerca de 9% do salto, embora fique cada vez mais estreito e próximo da descontinuidade"
  ],
  correta: "D",
  explicacao: "Ao somar mais harmônicas, a oscilação se concentra mais perto do salto, mas sua altura relativa não diminui e fica em torno de 9% do salto. Ela surge justamente em sinais com descontinuidades, e não é um problema numérico, e sim uma propriedade das somas parciais."
},
{
  topico: "Propriedades das séries de Fourier",
  pergunta: "Um sinal periódico x(t) de período T = 2 tem coeficientes complexos cn, com c2 = 3 - j. O sinal y(t) = x(t - 1/2) tem coeficientes dn. Qual é d2?",
  alternativas: [
    "-3 + j",
    "3 - j",
    "3 + j",
    "-3 - j"
  ],
  correta: "A",
  explicacao: "Um deslocamento no tempo multiplica cn por e^(-jnω0t0). Aqui ω0 = π, n = 2 e t0 = 1/2, então o fator é e^(-jπ) = -1. Logo d2 = -(3 - j) = -3 + j."
},
{
  topico: "Espectro de frequência",
  pergunta: "O coeficiente complexo de Fourier de uma harmônica é cn = 3 - 4j. Quais são a amplitude e a fase do espectro nessa frequência?",
  alternativas: [
    "amplitude 5 e fase -53,1°",
    "amplitude 7 e fase -53,1°",
    "amplitude 5 e fase 53,1°",
    "amplitude 5 e fase -36,9°"
  ],
  correta: "A",
  explicacao: "O módulo é √(3² + 4²) = 5 e a fase é arctg(-4/3) ≈ -53,1°, pois a parte real é positiva e a imaginária negativa. Somar as partes dá 7 (errado), trocar o sinal da fase ignora o quadrante, e -36,9° vem de inverter a razão."
},
{
  topico: "Relação de Parseval",
  pergunta: "Um sinal periódico tem coeficientes complexos c0 = 1, c1 = 1 + j, c-1 = 1 - j, c2 = 1/2 e c-2 = 1/2 (os demais são nulos). Qual é a sua potência média?",
  alternativas: [
    "5",
    "6",
    "7/2",
    "11/2"
  ],
  correta: "D",
  explicacao: "Pela relação de Parseval, P = Σ|cn|² = 1 + 2 + 2 + 1/4 + 1/4 = 11/2. Os demais valores resultam de omitir termos ou de usar o módulo em vez do módulo ao quadrado."
},
{
  topico: "Sistemas LIT",
  pergunta: "Qual dos sistemas abaixo é linear e invariante no tempo?",
  alternativas: [
    "y(t) = t·x(t)",
    "y(t) = 3x(t - 2) + dx(t)/dt",
    "y(t) = x(t)²",
    "y(t) = x(t) + 1"
  ],
  correta: "B",
  explicacao: "Atraso, derivada e combinação linear com coeficientes constantes preservam linearidade e invariância no tempo. O sistema com t·x(t) é variante no tempo, o que eleva ao quadrado viola a aditividade e a homogeneidade, e o que soma 1 não é linear porque a resposta à entrada nula não é nula."
},
{
  topico: "Convolução",
  pergunta: "Um sistema LIT tem resposta ao impulso h(t) = e^(-2t)·u(t). Qual é a saída y(t) quando a entrada é o degrau unitário x(t) = u(t)?",
  alternativas: [
    "y(t) = 1 - e^(-2t) para t ≥ 0, e 0 para t < 0",
    "y(t) = e^(-2t) para t ≥ 0, e 0 para t < 0",
    "y(t) = (1 - e^(-2t))/2 para t ≥ 0, e 0 para t < 0",
    "y(t) = (1 + e^(-2t))/2 para t ≥ 0, e 0 para t < 0"
  ],
  correta: "C",
  explicacao: "Para t ≥ 0, y(t) = ∫ e^(-2τ) dτ de 0 até t = (1 - e^(-2t))/2. Para t < 0 as funções não se sobrepõem e a saída é nula. Esquecer o fator 1/2 da integral dá a primeira opção, e as outras não satisfazem y(0) = 0 ou o valor final 1/2."
},
{
  topico: "Resposta ao impulso",
  pergunta: "Dois sistemas LIT são ligados em cascata, com h1(t) = δ(t - 1) e h2(t) = e^(-t)·u(t). Qual é a resposta ao impulso equivalente?",
  alternativas: [
    "h(t) = e^(-t)·u(t) + δ(t - 1)",
    "h(t) = e^(-t)·u(t - 1)",
    "h(t) = e^(-(t+1))·u(t+1)",
    "h(t) = e^(-(t-1))·u(t-1)"
  ],
  correta: "D",
  explicacao: "Em cascata, a resposta equivalente é a convolução h1*h2. Convoluir com δ(t - 1) apenas atrasa o outro sinal em 1, então h(t) = e^(-(t-1))·u(t-1), e o atraso afeta tanto o expoente quanto o degrau. A soma seria uma ligação em paralelo, e o sinal avançado violaria o atraso."
},
{
  topico: "Propriedade de amostragem do impulso",
  pergunta: "Qual é o valor da integral de -∞ a +∞ de (t² + 1)·δ(t - 2) dt?",
  alternativas: [
    "5",
    "9",
    "4",
    "1"
  ],
  correta: "A",
  explicacao: "Pela propriedade de amostragem, a integral de f(t)·δ(t - t0) vale f(t0). Aqui f(2) = 2² + 1 = 5. Os outros valores vêm de avaliar a função em outro ponto ou de ignorar parte dela."
},
{
  topico: "Escalonamento do impulso",
  pergunta: "Qual é o valor da integral de -∞ a +∞ de t²·δ(3t - 6) dt?",
  alternativas: [
    "4",
    "12",
    "4/3",
    "2/3"
  ],
  correta: "C",
  explicacao: "Como δ(3t - 6) = δ(3(t - 2)) = (1/3)·δ(t - 2), a integral vale (1/3)·2² = 4/3. O valor 4 ignora o fator 1/3 do escalonamento e o valor 12 o multiplica por 3 em vez de dividir."
},
{
  topico: "Convolução com impulso",
  pergunta: "Seja p(t) = u(t) - u(t - 2), um pulso de altura 1 entre t = 0 e t = 2. Qual é o resultado de p(t) * δ(t + 1)?",
  alternativas: [
    "Pulso de altura 1 entre t = -1 e t = 1",
    "Pulso de altura 1 entre t = 1 e t = 3",
    "Pulso de altura 1 entre t = 0 e t = 2",
    "Pulso de altura 2 entre t = -1 e t = 1"
  ],
  correta: "A",
  explicacao: "Convoluir com δ(t - t0) desloca o sinal em t0, e aqui t0 = -1, então o pulso é adiantado em uma unidade e passa a ocupar o intervalo de -1 a 1. A altura não muda, e deslocar para a direita corresponderia a um impulso em t = +1."
},
{
  topico: "Transformada de Fourier",
  pergunta: "Seja x(t) um pulso retangular de altura 3 para |t| < 2 e nulo fora desse intervalo. Sua transformada é X(ω) = 6·sen(2ω)/ω. Quais são X(0) e o primeiro zero positivo de X(ω)?",
  alternativas: [
    "X(0) = 12 e primeiro zero em ω = π/2",
    "X(0) = 6 e primeiro zero em ω = π/2",
    "X(0) = 12 e primeiro zero em ω = π",
    "X(0) = 12 e primeiro zero em ω = π/4"
  ],
  correta: "A",
  explicacao: "O limite de sen(2ω)/ω quando ω tende a 0 é 2, então X(0) = 12, que é a área do pulso (3 × 4). O primeiro zero ocorre quando 2ω = π, isto é, ω = π/2. As outras opções erram o valor em zero ou a posição do zero."
},
{
  topico: "Transformada do impulso unitário",
  pergunta: "Qual é a transformada de Fourier de x(t) = 2δ(t) + δ(t - 1)?",
  alternativas: [
    "2 + e^(-jω)",
    "2 + e^(jω)",
    "2δ(ω) + e^(-jω)",
    "2 + 2π·δ(ω - 1)"
  ],
  correta: "A",
  explicacao: "Pela linearidade, a transformada de δ(t) é 1 e a de δ(t - 1) é e^(-jω), pois o atraso de t0 multiplica por e^(-jωt0). A soma é 2 + e^(-jω). O sinal do expoente estaria trocado na segunda opção, e as demais confundem o impulso no tempo com o impulso em frequência."
},
{
  topico: "Teorema da convolução",
  pergunta: "Qual é a transformada de Fourier de y(t) = e^(-t)·u(t) * e^(-2t)·u(t), onde * indica convolução?",
  alternativas: [
    "1/(3 + jω)",
    "1/(1 + jω) + 1/(2 + jω)",
    "2/((1 + jω)(2 + jω))",
    "1/((1 + jω)(2 + jω))"
  ],
  correta: "D",
  explicacao: "Pelo teorema da convolução, a convolução no tempo corresponde ao produto das transformadas. Como e^(-at)·u(t) tem transformada 1/(a + jω), o resultado é 1/((1 + jω)(2 + jω)). Somar as transformadas corresponderia à soma dos sinais, e as outras opções alteram o produto."
},
{
  topico: "Transformada inversa de Fourier",
  pergunta: "Qual é a transformada inversa de Fourier de X(ω) = e^(-j3ω)/(2 + jω)?",
  alternativas: [
    "e^(-2t)·u(t - 3)",
    "e^(-2(t+3))·u(t+3)",
    "e^(-2(t-3))·u(t-3)",
    "e^(-2t)·u(t) - 3"
  ],
  correta: "C",
  explicacao: "O termo 1/(2 + jω) corresponde a e^(-2t)·u(t), e o fator e^(-j3ω) representa um atraso de 3 unidades. Logo x(t) = e^(-2(t-3))·u(t-3), com o atraso aplicado ao sinal inteiro. Atrasar apenas o degrau ou avançar o sinal contradiz o sinal do expoente de fase."
},
{
  topico: "Diferença entre série e transformada de Fourier",
  pergunta: "Qual afirmação descreve corretamente a diferença entre série e transformada de Fourier?",
  alternativas: [
    "A série de Fourier gera espectro contínuo e a transformada gera espectro discreto",
    "A série se aplica a sinais periódicos e produz espectro discreto; a transformada se aplica a sinais aperiódicos (de energia) e produz espectro contínuo",
    "Ambas só se aplicam a sinais periódicos",
    "A transformada de Fourier só existe para sinais discretos no tempo"
  ],
  correta: "B",
  explicacao: "Sinais periódicos têm componentes apenas em múltiplos da frequência fundamental, daí o espectro discreto da série. Sinais aperiódicos de energia exigem todas as frequências, e a transformada produz um espectro contínuo. As demais afirmações invertem ou restringem indevidamente os conceitos."
},
{
  topico: "Bases ortonormais",
  pergunta: "Em L²[-π, π] com produto interno <f,g> = ∫ f(t)g(t) dt de -π a π, qual é a norma da função cos(3t)?",
  alternativas: [
    "√(2π)",
    "π",
    "1",
    "√π"
  ],
  correta: "D",
  explicacao: "A norma ao quadrado é ∫ cos²(3t) dt de -π a π = π, pois cos² tem valor médio 1/2 em um intervalo de comprimento 2π. Logo a norma é √π, e por isso a base ortonormal usa cos(nt)/√π. O valor π é a norma ao quadrado."
},
{
  topico: "Espaços de Hilbert",
  pergunta: "Qual afirmação sobre espaços de Hilbert está correta?",
  alternativas: [
    "Todo espaço com produto interno é um espaço de Hilbert",
    "Um espaço de Hilbert é um espaço com produto interno que é completo na norma induzida por esse produto",
    "Em um espaço de Hilbert não faz sentido falar de ortogonalidade",
    "C[0,1] com o produto interno da integral de f·g é um espaço de Hilbert"
  ],
  correta: "B",
  explicacao: "A definição exige produto interno e completude, isto é, toda sequência de Cauchy converge dentro do espaço. Nem todo espaço com produto interno é completo, e o espaço das funções contínuas com esse produto não é, pois limites em L² podem ser descontínuos. A ortogonalidade é justamente o que o produto interno permite definir."
},
{
  topico: "Identidade de Parseval",
  pergunta: "A função f(t) = t em [-π, π] tem série de Fourier com bn = 2(-1)^(n+1)/n e an = 0. Aplicando a identidade de Parseval, ∫ t² dt de -π a π = π·Σ bn², qual é o valor de Σ 1/n² para n de 1 a ∞?",
  alternativas: [
    "π²/12",
    "π²/6",
    "π²/3",
    "π²/8"
  ],
  correta: "B",
  explicacao: "O lado esquerdo vale 2π³/3. O lado direito é π·Σ 4/n² = 4π·Σ 1/n². Igualando, Σ 1/n² = (2π³/3)/(4π) = π²/6. As outras opções resultam de erros de álgebra ao isolar a soma."
}

];
