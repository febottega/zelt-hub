const PRICE_HISTORY = {
  "San Vito": {
   datas: ["2025-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11"],
   fontes: ["Tabela válida até 28/02/2025","Tabela válida até 30/03/2026","Tabela válida até 30/04/2026","Tabela válida até 31/05/2026","Tabela válida até 30/06/2026","Tabela válida até 31/07/2026","Tabela vigente em ago/2026","Tabela vigente em set/2026","Tabela vigente em out/2026","Tabela válida até 30/11/2026"],
   obs: "Tabela de preço fechado, sem indexação — cada mudança de valor aqui é decisão da HR Sul, não índice. São sete levantamentos, mas com um vão de 13 meses entre fev/2025 e mar/2026, e é dentro desse vão que todo o movimento de preço aconteceu: de março a agosto de 2026 nenhum dos nove valores mudou um real em seis tabelas seguidas. Ou seja, as datas exatas dos reajustes não são determináveis com o material disponível. E o movimento não foi uniforme — é essa a leitura do empreendimento. O apto 402, o maior tipo do bloco com 125,95 m², subiu 8,20% (R$ 915.000 → R$ 990.000). Já o 403 e o 404 CAÍRAM 5,80% cada, R$ 40.000 a menos (R$ 690.000 → R$ 650.000): são as duas únicas quedas de preço registradas neste empreendimento. As configurações de vaga não mudaram entre as duas épocas — a tabela de fev/2025 já trazia duas vagas no 402 (77-78), três no 1701 e duas no 1704 —, então isso é preço mesmo, não troca de pacote como aconteceu no Ed. Toulouse. O apto 1304 saiu da tabela de mar a jun/2026 e voltou em jul/2026 a R$ 590.000, 2,61% acima dos R$ 575.000 de fev/2025; daí o intervalo em branco na linha dele. O 1404, o 1701 e o 1704 estão com o mesmo preço há 18 meses. O estoque encolheu forte: a tabela de fev/2025 trazia 39 unidades com preço, a de ago/2026 tem 9, mais 6 reservadas. Sobre a entrega: a tabela de fev/2025 informava dez/2027, e as tabelas de 2026 deixaram de trazer essa linha — o card usou jul/2027 até 10/11/2026, quando o Felipe confirmou dez/2027. Em out/2026 seis unidades subiram (402 +0,91%; 403 e 404 +1,54%; 1204 +0,85%; 1304 +0,85%; 1404 +0,67%) e 1503, 1701 e 1704 ficaram iguais. Em nov/2026 nenhuma das nove mudou de preço.",
   unidades: {
    "402": [915000,990000,990000,990000,990000,990000,990000,990000,999000,999000],
    "403": [690000,650000,650000,650000,650000,650000,650000,650000,660000,660000],
    "404": [690000,650000,650000,650000,650000,650000,650000,650000,660000,660000],
    "1204": [566000,585000,585000,585000,585000,585000,585000,585000,590000,590000],
    "1304": [575000,null,null,null,null,590000,590000,590000,595000,595000],
    "1404": [595000,595000,595000,595000,595000,595000,595000,595000,599000,599000],
    "1503": [622000,630000,630000,630000,630000,630000,630000,630000,630000,630000],
    "1701": [2199000,2199000,2199000,2199000,2199000,2199000,2199000,2199000,2199000,2199000],
    "1704": [1745000,1745000,1745000,1745000,1745000,1745000,1745000,1745000,1745000,1745000]
   }
  },
  "Ed. Toulouse": {
   datas: ["2025-06","2025-09","2025-11","2025-12","2026-04","2026-06","2026-07","2026-09"],
   fontes: ["Tabela jun/2025 · Rev. 44 (23/06/2025)","Tabela set/2025 – Rev. 48 (01/09)","Tabela nov/2025 – Rev. 50 (04/11)","Tabela dez/2025 – Rev. 55 (03/12)","Tabela abr/2026 – Rev. 61 (02/04)","Tabela jun/2026 – Rev. 66 (22/06)","Tabela jul/2026 (03/07/2026)","Tabela set/2026 (08/09/2026)"],
   obs: "Tabela de preço fechado: o total não é indexado ao CUB (só as parcelas são corrigidas), então cada mudança de valor aqui é decisão de preço da Speranzini, não índice. ATENÇÃO na leitura da alta de 1,4%: os R$ 10.000 que separam R$ 709.000 de R$ 719.000 não são reajuste, são troca de vaga. Até a Rev. 55 (dez/2025) a tabela dizia \"preço dos apartamentos com vaga dupla\" e cobrava exatamente R$ 10.000 a mais para trocar por duas vagas simples; da Rev. 61 (abr/2026) em diante o preço passou a ser o das duas vagas simples. Em igualdade de configuração, o preço do 103 e do 104 ficou congelado de junho de 2025 a julho de 2026 — 13 meses. Em setembro de 2026 isso mudou: o 104 foi vendido e o 103, agora a última unidade, caiu de R$ 719.000 para R$ 630.000 (−12,38%) — a primeira redução nominal da série. Junto dela a condição afrouxou pela primeira vez: a entrada baixou de R$ 170.000 para R$ 160.000 e o parcelamento encurtou de 60x para 50x, com a parcela subindo de R$ 9.150 para R$ 9.400 (as duas contas fecham exatas no total, antes e depois). O que endureceu de verdade foi a entrada, que quase dobrou: R$ 90.000 até set/2025, R$ 110.000 em nov/2025, R$ 150.000 em abr/2026 e R$ 170.000 desde a Rev. 66; junto disso o parcelamento encurtou de 75x para 60x em 22/06/2026 e os reforços desapareceram (eram dois de R$ 38.000 em 2025, virou um de R$ 50.000, depois nenhum). Ou seja: mesmo preço, muito mais caixa antecipado. A entrega em novembro/2026 é a única coisa que não mudou nos oito levantamentos. O estoque encolheu de 7 unidades em jun/2025 para 1: saíram 504, 604, 704, 804, 902 e, em setembro de 2026, o 104. O apto 902 repetiu o padrão de distrato com reprecificação: saiu a R$ 805.000 em jun/2025, voltou a R$ 830.000 em nov/2025 (+3,11%) e foi vendido antes de abr/2026. Há duas revisões em junho/2026 — a 65 (11/06) e a 66 (22/06); a série usa a 66 porque os totais são idênticos nas duas e só a condição de pagamento muda. Não há tabela de out/2025, de jan a mar/2026, de mai/2026 nem de ago/2026.",
   unidades: {
    "103": [709000,709000,709000,709000,719000,719000,719000,630000],
    "104": [760000,760000,760000,760000,770000,770000,770000,null]
   }
  },
  "Alameda Giardini": {
   datas: ["2025-01","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12"],
   fontes: ["Tabela jan/2025 · CUB R$ 2.887,91","Tabela jan/2026 · CUB R$ 3.012,64","Tabela fev/2026 · CUB R$ 3.019,26","Tabela mar/2026 · CUB R$ 3.028,45","Tabela abr/2026 · CUB R$ 3.037,72","Tabela mai/2026 · CUB R$ 3.064,10 (Semana 1)","Tabela jun/2026 · CUB R$ 3.096,25 (Semana 1)","Tabela jul/2026 · CUB R$ 3.121,62 (Semana 1)","Tabela ago/2026 · CUB R$ 3.151,24 (Semana 2)","Tabela set/2026 · CUB R$ 3.158,88","Tabela out/2026 · CUB R$ 3.171,96","Tabela nov/2026 · CUB R$ 3.171,96 (CUB de outubro)","Tabela dez/2026 · CUB R$ 3.195,36"],
   obs: "Vinte meses de série, com um salto de jan/2025 para jan/2026 porque não há tabela intermediária. A base é o total da condição principal, que é comparável em todos os meses (sempre CUBs × CUB do mês), mesmo tendo mudado de 60x para 24x e depois para 12x no caminho. As duas unidades contam histórias opostas. O apto 401 ficou em 951 CUBs nos nove primeiros levantamentos, com o nominal subindo exatamente o que o CUB subia — reprecificação real zero em 19 meses — até setembro/2026, quando a contagem caiu para 930 CUBs (−2,21%) e o preço recuou 1,97% mesmo com o índice em alta. No acumulado ele sai em +6,97% nominais contra +9,38% do CUB (R$ 2.887,91 → R$ 3.158,88). O apto 701 é o oposto e o único caso de reprecificação real registrado até agora na ferramenta: estava disponível a 968 CUBs em jan/2025, saiu da tabela de jan/2026 a mai/2026 e voltou em jun/2026 a 1.028 CUBs — +6,20% acima da inflação do CUB — e em set/2026 devolveu um pedaço, caindo para 1.025 CUBs. Somando índice e reprecificação, o 701 subiu 15,82% nominais contra 6,97% do 401. O intervalo em branco na linha do 701 é essa ausência. O apto 901 também foi reprecificado antes de vender, de 977 para 985 CUBs (+0,82%), e consta como vendido desde fev/2026 — não entra na série porque não está mais disponível. O empreendimento está perto de esgotar: a tabela de jan/2025 trazia 12 unidades, entre elas o garden 301, os duplex 1101 e 1201 e a cobertura 1301 (1.500 CUBs, R$ 4.331.865,00), e hoje restam duas. Também mudaram, fora do preço: o parcelamento encurtou de 60x para 24x em mar/2026 (e a condição alternativa de 36x virou 12x, depois desapareceu em mai/2026) e de 24x para 12x em set/2026, quando a tabela também estreou 15% de desconto à vista e 10% para financiamento bancário com entrada de 35%; e o juro pós-chaves subiu de INPC + 0,30% a.m. para 0,45% em abril e 0,75% em maio. Em out/2026 (CUB R$ 3.171,96) as duas contagens se repetiram (930 e 1.025 CUBs) e os valores subiram 0,4141%, só o índice. Em nov/2026 o empreendimento já estava entregue (outubro/2026) e o 701 foi vendido; o 401 passou de 930 para 1.028 CUBs, ainda com o CUB de outubro, e subiu 10,54% — a segunda reprecificação real da série, desta vez para cima. O parcelamento voltou a 36x e os descontos à vista e no financiamento saíram da tabela. Em dez/2026 (CUB R$ 3.195,36) o 401 seguiu com 1.028 CUBs e subiu 0,7377%, que é a variação do CUB de outubro para dezembro: a tabela de novembro ainda usava o índice de outubro.",
   unidades: {
    "401": [2746402.41,2865020.64,2871316.26,2880055.95,2888871.72,2913959.1,2944533.75,2968660.62,2996829.24,2937758.4,2949922.8,3260774.88,3284830.08],
    "701": [2795496.88,null,null,null,null,null,3182945,3209025.36,3239474.72,3237852,3251259,null,null]
   }
  },
  "Lisbon": {
   datas: ["2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12"],
   fontes: ["Tabela abr/2026 · CUB R$ 3.037,72","Tabela mai/2026 · CUB R$ 3.064,10","Tabela jun/2026 – CUB R$ 3.096,25","Tabela jul/2026 – CUB R$ 3.121,62","Tabela ago/2026 – CUB R$ 3.151,24","Tabela set/2026 – CUB R$ 3.158,88","Tabela out/2026 – CUB R$ 3.171,96","Tabela nov/2026 – CUB R$ 3.182,95","Tabela dez/2026 – CUB R$ 3.195,36"],
   obs: "Série de nove unidades em seis tabelas mensais consecutivas, sem lacuna. Os valores subiram 3,99% de abril a setembro, mas isso é apenas a indexação do CUB (R$ 3.037,72 → R$ 3.158,88): a contagem de CUBs de cada unidade não mudou uma vez em seis meses, então a Idea Quattro não reprecificou nenhum apartamento no período — todos os 54 pontos da série conferem como CUB inteiro. A disponibilidade também ficou parada: as mesmas 9 unidades à venda e as mesmas 5 vendidas (502, 601, 701, 902 e cobertura 1001) de abril a setembro. A série usa o total da condição de 60x, a mesma base dos cards. Três mudanças reais aconteceram fora do preço em CUB: (1) abril era PRÉ-LANÇAMENTO, com desconto de 12% no 36x e de 20% nos aptos 602 e 901; de maio em diante virou LANÇAMENTO com 10% para todos, ou seja, quem compra em 36x paga mais agora — o 602 e o 901 encareceram cerca de 12,5% nessa condição; (2) o juro pós-chaves subiu de INPC + 0,45% a.m. em abril para INPC + 0,75% a.m. de maio em diante; (3) a entrega prevista era dezembro/2028 nas tabelas de abril a julho e passou para julho/2029 na de agosto. A cobertura 1002 manteve desconto de 5% no 36x em todos os meses. Em out/2026 (CUB R$ 3.171,96) as nove cotas se repetiram e os valores subiram 0,4141%, só o índice. Em nov/2026 (CUB R$ 3.182,95) as nove cotas se repetiram e os valores subiram 0,3465%, só o índice; a entrega prevista passou de julho/2029 para abril/2030. Em dez/2026 (CUB R$ 3.195,36) as nove cotas se repetiram de novo e os valores subiram 0,3899%, só o índice; a entrega prevista voltou de abril/2030 para dezembro/2029.",
   unidades: {
    "401": [2339044.4,2359357,2384112.5,2403647.4,2426454.8,2432337.6,2442409.2,2450871.5,2460427.2],
    "402": [2764325.2,2788331,2817587.5,2840674.2,2867628.4,2874580.8,2886483.6,2896484.5,2907777.6],
    "501": [1807443.4,1823139.5,1842268.75,1857363.9,1874987.8,1879533.6,1887316.2,1893855.25,1901239.2],
    "602": [1822632,1838460,1857750,1872972,1890744,1895328,1903176,1909770,1917216],
    "702": [1843896.04,1859908.7,1879423.75,1894823.34,1912802.68,1917440.16,1925379.72,1932050.65,1939583.52],
    "801": [1704160.92,1718960.1,1736996.25,1751228.82,1767845.64,1772131.68,1779469.56,1785634.95,1792596.96],
    "802": [1685934.6,1700575.5,1718418.75,1732499.1,1748938.2,1753178.4,1760437.8,1766537.25,1773424.8],
    "901": [1616067.04,1630101.2,1647205,1660701.84,1676459.68,1680524.16,1687482.72,1693329.4,1699931.52],
    "1002": [2992154.2,3018138.5,3049806.25,3074795.7,3103971.4,3111496.8,3124380.6,3135205.75,3147429.6]
   }
  },
  "Balsini 195": {
    "datas": [
      "2026-01",
      "2026-02",
      "2026-03",
      "2026-04",
      "2026-05",
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12"
    ],
    "fontes": [
      "Lançamento jan/2026 (22/01)",
      "Lançamento fev/2026 (25/02)",
      "Vendas mar/2026 (05/03)",
      "Vendas abr/2026 (13/04)",
      "Vendas mai/2026 (08/05)",
      "Vendas jun/2026 (05/06)",
      "Vendas jul/2026 (13/07)",
      "Vendas ago/2026 (05/08)",
      "Vendas set/2026",
      "Tabela out/2026",
      "Tabela nov/2026",
      "Tabela dez/2026"
    ],
    "obs": "Série mensal completa de jan a set/2026, nove pontos sem falha. A tabela é indexada, então cada degrau aqui é correção e não decisão de preço: no acumulado de janeiro a setembro as três unidades que restam fizeram exatamente os mesmos +5,08%, e o reajuste de setembro foi de 0,2424% em todas. Em set/2026 saíram a 802, a 1005, a 1205 e a 1301 — a série guarda os números delas, mas a aba Investimentos só mostra o que ainda está na tabela de vendas. A 1501 trocou a vaga 14 pela 45 no mesmo mês, as duas duplas, e o preço não se moveu além do índice. Em nov/2026 as três subiram 0,3465%, só o CUB de novembro. Em dez/2026, 0,3899%, o CUB de dezembro.",
    "unidades": {
      "802": [
        499352.62,
        500449.9,
        502999.43,
        504539.1,
        508920.59,
        514063.19,
        518275.31,
        523458.06,
        null,
        null,
        null,
        null
      ],
      "1005": [
        508087.38,
        509203.86,
        511797.99,
        513364.59,
        517822.72,
        523055.28,
        527341.08,
        532614.49,
        null,
        null,
        null,
        null
      ],
      "1205": [
        523444.32,
        524594.54,
        527267.08,
        528881.03,
        533473.91,
        538864.62,
        543279.96,
        548712.76,
        null,
        null,
        null,
        null
      ],
      "1301": [
        571638.97,
        572895.09,
        575813.7,
        577576.25,
        582592.01,
        588479.06,
        593300.93,
        599233.94,
        null,
        null,
        null,
        null
      ],
      "1305": [
        531296.0,
        532463.47,
        535176.1,
        536814.26,
        541476.03,
        546947.6,
        551429.17,
        556943.46,
        558293.74,
        563876.68,
        565830.36,
        568036.48
      ],
      "1401": [
        578682.03,
        579953.63,
        582908.19,
        584692.46,
        589770.01,
        595729.59,
        600610.87,
        606616.98,
        608087.69,
        614168.57,
        616296.5,
        618699.38
      ],
      "1501": [
        586890.74,
        588180.38,
        591176.86,
        592986.44,
        598136.02,
        604180.14,
        609130.66,
        615221.97,
        616713.54,
        622880.68,
        625038.8,
        627475.76
      ]
    }
  },
  "Wissen": {
    "datas": [
      "2025-12",
      "2026-01",
      "2026-02",
      "2026-03",
      "2026-04",
      "2026-05",
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12"
    ],
    "fontes": [
      "Studios dez/2025 (03/12)",
      "2D jan/2026 (19/01)",
      "2D fev/2026 (25/02)",
      "2D mar/2026 (05/03)",
      "2D abr/2026 (17/04)",
      "2D mai/2026 (08/05)",
      "2D jun/2026 (05/06)",
      "2D jul/2026 (02/07)",
      "2D e Studios ago/2026 (05/08)",
      "2D set/2026 (10/09)",
      "Tabela out/2026",
      "Tabela nov/2026",
      "Tabela dez/2026"
    ],
    "obs": "Em abril/2026 as unidades 1201 e 1301 trocaram de vaga e box entre si, e o preço acompanhou a troca — o degrau nesse mês é realocação de garagem, não desvalorização. Em maio voltaram à configuração original. Os 2 dormitórios ficaram congelados de junho a agosto/2026 e em setembro subiram exatamente 0,2424%, o mesmo índice que a Novo Rumo aplicou no Balsini 195 e no N Studios no mesmo mês; a 1101 saiu da tabela nesse mês. O studio 1003 saiu da tabela entre janeiro e julho e voltou em agosto, por isso a lacuna; em setembro ele não acompanhou o reajuste dos 2 dormitórios e segue no valor de agosto, então a linha reta nesse mês é isso, não falta de dado. Em nov/2026 os dois subiram 0,3465%, só o CUB de novembro. Em dez/2026, 0,3899%, o CUB de dezembro.",
    "unidades": {
      "1003": [
        332741.16,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        345213.26,
        345213.26,
        null,
        null,
        null
      ],
      "1101": [
        null,
        531116.05,
        532284.51,
        533904.67,
        535538.94,
        540189.64,
        545648.22,
        545648.22,
        545648.22,
        null,
        null,
        null,
        null
      ],
      "1201": [
        null,
        550162.41,
        551372.77,
        553051.03,
        567243.9,
        553064.97,
        558653.65,
        558653.65,
        558653.65,
        560008.07,
        562326.9,
        564275.21,
        566475.26
      ],
      "1301": [
        null,
        556171.88,
        557395.46,
        559092.06,
        548303.42,
        572169.93,
        577951.66,
        577951.66,
        577951.66,
        579352.87,
        581751.8,
        583767.42,
        586043.47
      ]
    }
  },
  "N Studios": {
    "datas": [
      "2026-06-18",
      "2026-07-02",
      "2026-07-14",
      "2026-08-05",
      "2026-09-09",
      "2026-10",
      "2026-11",
      "2026-12"
    ],
    "fontes": [
      "Lançamento jun/2026 (18/06)",
      "Lançamento jul/2026 (02/07)",
      "Lançamento jul/2026 – 2ª revisão (14/07)",
      "Lançamento ago/2026 (05/08)",
      "Lançamento set/2026 (09/09)",
      "Tabela out/2026",
      "Tabela nov/2026",
      "Tabela dez/2026"
    ],
    "obs": "Leia primeiro: as linhas da 107, da 203 e da 207 caem cerca de 15% em set/2026 e isso NÃO é queda de preço — as três perderam a vaga de garagem (a 03, a 06 e a 09) e passaram a ser um produto diferente. Aplicando o índice do mês no valor de agosto e descontando o de setembro, a diferença é de R$ 60.145,46 nas três, ao centavo: é o preço da vaga nesta tabela. A valorização média do empreendimento fica em −4,08% por causa delas; nas outras doze unidades, que não mudaram de configuração, é −1,13%. Fora isso: a Novo Rumo reajustou a tabela em 02/07 (+0,82% em todas as unidades) e depois fez uma revisão em 14/07 que reduziu o preço da maior parte das unidades — algumas voltaram para abaixo do valor de junho. Os valores de agosto são iguais aos dessa 2ª revisão de julho, e setembro é o primeiro reajuste desde então: +0,2424% em todas. As unidades 305, 403 e 405 entraram na tabela depois de junho, por isso as lacunas; em set/2026 entraram a 602, a 604 e a 802 e saíram 101, 106, 206, 301, 303, 305 e 1003. Em out/2026 todas subiram 0,4141% (CUB de outubro) e saíram a 306, a 307 e a 901. Em nov/2026 todas subiram 0,3465% (CUB de novembro), sem entrada nem saída de unidade. Em dez/2026, 0,3899% (CUB de dezembro), de novo com as mesmas 15 unidades.",
    "unidades": {
      "101": [
        322530.39,
        325173.13,
        310223.04,
        310223.04,
        null,
        null,
        null,
        null
      ],
      "106": [
        325418.75,
        328085.16,
        311913.67,
        311913.67,
        null,
        null,
        null,
        null
      ],
      "107": [
        404987.56,
        408305.94,
        396018.77,
        396018.77,
        336833.43,
        338228.16,
        339400.03,
        340723.32
      ],
      "201": [
        329690.64,
        332392.05,
        317441.27,
        317441.27,
        318210.89,
        319528.51,
        320635.59,
        321885.72
      ],
      "203": [
        412203.74,
        415581.25,
        403075.15,
        403075.15,
        343906.92,
        345330.94,
        346527.42,
        347878.5
      ],
      "204": [
        340948.07,
        343741.72,
        328789.85,
        328789.85,
        329586.98,
        330951.7,
        332098.36,
        333393.18
      ],
      "206": [
        307640.01,
        310160.75,
        295212.1,
        295212.1,
        null,
        null,
        null,
        null
      ],
      "207": [
        394855.94,
        398091.3,
        398091.3,
        398091.3,
        338910.98,
        340314.31,
        341493.41,
        342824.86
      ],
      "301": [
        336997.02,
        339758.3,
        324806.8,
        324806.8,
        null,
        null,
        null,
        null
      ],
      "303": [
        420616.06,
        424062.5,
        424062.5,
        424062.5,
        null,
        null,
        null,
        null
      ],
      "304": [
        348484.18,
        351339.58,
        336386.99,
        336386.99,
        337202.54,
        338598.8,
        339771.96,
        341096.7
      ],
      "305": [
        null,
        303200.78,
        293327.14,
        293327.14,
        null,
        null,
        null,
        null
      ],
      "306": [
        314496.37,
        317073.28,
        302123.98,
        302123.98,
        302856.46,
        null,
        null,
        null
      ],
      "307": [
        402561.41,
        405859.91,
        405859.91,
        405859.91,
        406843.89,
        null,
        null,
        null
      ],
      "401": [
        344452.5,
        347274.87,
        332322.66,
        332322.66,
        333128.36,
        334507.75,
        335666.73,
        336975.46
      ],
      "403": [
        null,
        null,
        324126.91,
        324126.91,
        324912.74,
        326258.11,
        327388.51,
        328664.96
      ],
      "405": [
        null,
        null,
        null,
        419137.08,
        420153.25,
        421892.98,
        423354.73,
        425005.35
      ],
      "501": [
        342402.0,
        345207.57,
        339578.44,
        339578.44,
        340401.73,
        341811.23,
        342995.52,
        344332.82
      ],
      "601": [
        331032.6,
        333745.01,
        341745.01,
        341745.01,
        342573.55,
        343992.05,
        345183.89,
        346529.73
      ],
      "602": [
        null,
        null,
        null,
        null,
        382124.27,
        383706.54,
        385035.98,
        386537.2
      ],
      "604": [
        null,
        null,
        null,
        null,
        367930.54,
        369454.03,
        370734.09,
        372179.54
      ],
      "802": [
        null,
        null,
        null,
        null,
        397562.09,
        399208.28,
        400591.43,
        402153.3
      ],
      "901": [
        424807.63,
        428288.41,
        415071.49,
        415071.49,
        416077.81,
        null,
        null,
        null
      ],
      "1001": [
        609285.37,
        614277.72,
        614277.72,
        614277.72,
        615767.0,
        618316.71,
        620459.01,
        622878.12
      ],
      "1003": [
        589321.99,
        594150.77,
        594150.77,
        594150.77,
        null,
        null,
        null,
        null
      ]
    }
  },
  "Villa Toscana": {
   datas: ["2026-01","2026-04","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12"],
   fontes: ["Tabela jan/2026","Tabela abr/2026","Tabela jul/2026 (13/07)","Tabela ago/2026","Tabela set/2026","Tabela out/2026","Tabela nov/2026","Tabela dez/2026"],
   obs: "Série pela coluna Parcelado até 30x, a mesma condição usada nos cards. Parcelas corrigidas pela variação do INPC-IBGE acrescida de 0,90% a.m. De jul para ago/2026 as três unidades subiram exatamente 0,95% e de ago para set/2026 exatamente 0,24%, tanto no à vista quanto no parcelado — indexação pura, sem nenhuma reprecificação em nenhum dos dois meses. A unidade 501 saiu da tabela depois de abril. Em nov/2026 as três subiram 0,35%.",
   unidades: {
    "1201": [991459.27,1026331.99,1054709.59,1064729.33,1067284.69,1071660.55,1075411.36,1079605.47],
    "1203": [1072492.06,1086813.35,1116863.24,1127473.44,1130179.38,1134813.11,1138784.96,1143226.22],
    "1402": [3476344.4,3630932.43,3731326.04,3766773.63,3775813.89,3791294.73,3804564.26,3819402.06]
   }
  },
  "Grand Park": {
   datas: ["2025-03","2025-04","2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12"],
   fontes: ["Tabela mar/2025","Tabela abr/2025","Tabela mai/2025","Tabela jun/2025","Tabela jul/2025","Tabela ago/2025","Tabela set/2025","Tabela out/2025","Tabela nov/2025","Tabela dez/2025","Tabela jan/2026","Tabela fev/2026","Tabela mar/2026","Tabela abr/2026","Tabela mai/2026","Tabela jun/2026","Tabela jul/2026","Tabela ago/2026","Tabela set/2026","Tabela out/2026","Tabela nov/2026","Tabela dez/2026"],
   obs: "Série pela coluna \"Valor parcelado até 30x\", a mesma condição usada nos cards. Histórico mensal completo de mar/2025 a set/2026, sem nenhuma falha — 19 pontos, o mais longo da ferramenta. A 1803, apartamento tipo em revenda, fez +15,80% no período. Ressalva importante para uso comercial: a taxa de correção das parcelas subiu de 0,75% para 0,80% ao mês em jun/25 e para 0,90% em out/25, então parte do avanço do parcelado é custo de financiamento, não preço do imóvel — na coluna à vista, que não sofre esse efeito, a 1803 havia feito +14,20% até jul/2026, ganhou 0,95% em agosto e 0,24% em setembro. A cobertura 1801 foi VENDIDA em agosto/2026 e saiu da série, seguindo a regra de a aba Investimentos mostrar apenas o que o cliente pode comprar. Ficam registrados os números dela, que eram o destaque do comparativo: entrou em mar/2025 a R$ 2.127.976,78 no parcelado e saiu vendida a R$ 3.029.057,87 em jul/2026, +42.34% em 16 meses (+35,53% na coluna à vista), com saltos de +8,82% em nov/25 e +5,80% em jan/26. A unidade 1704 havia sido vendida entre jun e jul/26. Vagas inalteradas: 1803 com duas, 1801 com três. Em nov/2026 subiu 0,35%.",
   unidades: {
    "1803": [1001120.41,1003923.55,1006433.36,1010257.8,1020966.54,1025254.59,1030380.87,1032544.67,1033783.72,1035747.91,1100087.74,1108008.37,1111332.4,1114777.53,1124476.09,1136283.09,1145600.61,1156483.82,1159259.38,1164012.34,1168086.39,1172641.92]
   }
  },
  "Carbono": {
   datas: ["2026-01","2026-04","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12"],
   fontes: ["Tabela jan/2026","Tabela abr/2026","Tabela jul/2026 (13/07)","Tabela ago/2026","Tabela set/2026","Tabela out/2026","Tabela nov/2026","Tabela dez/2026"],
   obs: "Tabela de investidores. Série pela coluna Parcelado até 30x, a mesma condição usada nos cards. Parcelas corrigidas pela variação do INPC-IBGE acrescida de 0,90% a.m. A unidade 905 entrou na tabela depois de janeiro, por isso a lacuna; a 909 saiu. Em set/2026 saíram a 1102, a 903 e a 905 — a série guarda os números delas, mas a aba Investimentos só mostra o que ainda está na tabela de vendas. De jul para ago/2026 a coluna à vista subiu exatamente 0,95% nas dez unidades — indexação pura, sem reprecificação. No parcelado a variação ficou entre 0,916% e 0,951%, porque a Andraus recalibrou o acréscimo do parcelamento em cinco unidades (509, 1002, 1003, 1006 e 1101) na casa dos centésimos de ponto; é arredondamento da planilha de origem, não decisão de preço. De ago para set/2026 o à vista subiu exatamente 0,24% nas sete unidades que ficaram, e o parcelado repetiu o padrão: 0,24% em três delas e entre 0,2314% e 0,2378% na 509, na 1002, na 1003 e na 1101. O desconto do à vista sobre o parcelado varia muito por unidade, de 4,62% na 1006 a 8,17% na 509 — vale conferir unidade por unidade em vez de assumir um percentual único. Em nov/2026 saiu a 1108; as demais subiram ~0,75%, e a 509 1,90% (reprecificada). Em dez/2026 saiu a 509 e voltaram a 903 e a 905 (mobiliadas); as demais subiram 0,39%.",
   unidades: {
    "509": [849259.88,864301.47,887314.22,895439.71,897511.96,901060.56,918177.89,null],
    "807": [509570.8,518949.4,533298.11,538364.44,539656.52,541869.11,545995.09,548124.47],
    "903": [607929.26,619118.14,636236.47,642280.72,null,null,null,651254.5],
    "905": [null,622262.03,639467.29,645542.22,null,null,null,654561.58],
    "1002": [721065.64,734207.95,754314.91,761414.4,763225,766325.52,772107.29,775091.21],
    "1003": [504110.6,513278.27,527304.29,532256.68,533519.69,535682.52,539715.71,541797.2],
    "1006": [632755.73,644419.94,662265.5,668566.52,670173.48,672925.29,678056.8,680705.12],
    "1101": [828720.26,843751.92,866749.47,874869.59,876940.48,880486.74,887099.7,890512.59],
    "1102": [507124.47,516458.04,530737.87,535779.88,null,null,null,null],
    "1108": [480800.31,489649.39,503187.97,507968.25,509187.38,511275.04,null,null]
   }
  },
  "DUO - Torre 1": {"datas": ["2025-12", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"], "fontes": ["Tabela dez/2025", "Tabela mar/2026", "Tabela abr/2026 (rev. 426.2, 20/04)", "Tabela mai/2026 (13/05)", "Tabela jun/2026 (02/06)", "Tabela jul/2026 (10/07)", "Tabela ago/2026 (04/08)", "Tabela set/2026", "Tabela out/2026", "Tabela nov/2026", "Tabela dez/2026 e jan/2027"], "obs": "Série pela coluna de 60 meses, a mesma condição dos cards. Três fases distintas: de dez/25 a mar/26 o preço ficou praticamente parado (+0,65% em três meses, só CUB); em abr/26 a Cetor fez uma reprecificação comercial para baixo, unidade por unidade (a 1702 caiu 4,25% e a 2802 caiu 6,61%, enquanto a 2101 não foi tocada); de abr/26 em diante volta a subir pelo CUB, cerca de 0,9% ao mês. As unidades 2802 e 2902 ganharam uma terceira vaga entre jun e ago/26, entao parte da diferença nessas duas é composição de garagem e não preço. A 2101 trocou de vagas (94/95 para 137/138) mantendo duas. A 1502 voltou à tabela em ago/26 só na condição à vista e por isso não entra na série. Em out/2026 todas subiram 0,4141% (CUB do mês). Em nov/2026 todas subiram 0,3465% (CUB do mês); a 1502 (DUO EXTRA) seguiu pelo mesmo valor. Em dez/2026 e jan/2027 (mesma tabela) as quatro unidades em 60 meses subiram 5,91% sobre novembro, reprecificação comercial; a 1502 (DUO EXTRA) segue fora da série.", "unidades": {"1702": [1950620.26, 1963333.35, 1879827.47, 1896152.16, 1916047.5, 1931747.17, 1950076.87, 1954804.72, 1962899, 1969699.92, 2086076.73], "2101": [2659936.72, 2677272.76, 2685467.81, 2708788.8, 2737210.71, 2759638.82, 2785824.1, 2792578.17, 2804141.42, 2813857.03, 2980109.62], "2802": [2571272.16, 2588030.33, 2416921.03, 2419851.33, 2445241.57, 2465277.35, 2488669.53, 2494703.17, 2505033, 2513712.28, 2662231.26], "2902": [2659936.72, 2677272.76, 2595952.22, 2618495.84, 2645970.35, 2667650.86, 2692963.3, 2699492.23, 2710670.04, 2720061.79, 2880772.63]}},
  "DUO - Torre 2": {"datas": ["2025-12", "2026-03", "2026-04", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"], "fontes": ["Tabela dez/2025", "Tabela mar/2026", "Tabela abr/2026 (rev. 426.2, 20/04)", "Tabela jun/2026 (02/06)", "Tabela jul/2026 (10/07)", "Tabela ago/2026 (04/08)", "Tabela set/2026", "Tabela out/2026", "Tabela nov/2026", "Tabela dez/2026 e jan/2027"], "obs": "Série pela coluna de 60 meses, a mesma condição dos cards. Mesmo movimento da Torre 1: parada de dez/25 a mar/26 (+0,65%, só CUB), reprecificação comercial para baixo em abr/26 (a 1203 caiu 9,21% e a 1503 caiu 8,95%) e alta pelo CUB de abr/26 em diante. Três unidades escaparam do corte e subiram direto do início ao fim: 304, 1903 e 3004, todas +4,73% em oito meses. Maio/26 foi excluído da série: naquela tabela a coluna da Torre 2 traz todos os valores multiplicados por um fator constante de 0,8057, o que é troca de base e não movimento de preço - abril e junho fecham entre si sem ela. As unidades 2703 e 2804 ganharam uma terceira vaga entre jun e ago/26, entao parte da diferença nessas duas é garagem e não preço. Em out/2026 doze unidades subiram 0,4141% (CUB) e a 2804 baixou 0,33%, para o mesmo valor da 2802 da torre 1. Em nov/2026 todas subiram 0,3465% (CUB do mês). Em dez/2026 e jan/2027 (mesma tabela) as treze unidades subiram 5,91% sobre novembro, o mesmo reajuste da Torre 1.", "unidades": {"304": [3040261.35, 3060076.14, 3069442.94, 3128584.17, 3154219.11, 3184148.43, 3191868.22, 3205084.81, 3216189.58, 3406213.39], "1203": [2057017.73, 2070424.26, 1879827.47, 1916047.5, 1931747.17, 1950076.87, 1973421.91, 1981593.27, 1988458.97, 2105944.13], "1403": [2163415.2, 2177515.18, 1969343.06, 2007287.85, 2023735.13, 2042937.67, 2047890.66, 2056370.38, 2063495.15, 2185413.72], "1503": [2305278.49, 2320303.06, 2112568.01, 2153272.42, 2170915.87, 2191514.96, 2196828.16, 2205924.59, 2213567.53, 2344352.9], "1903": [2589005.07, 2605878.82, 2613855.34, 2664218.42, 2686048.45, 2711535.46, 2718109.42, 2729364.32, 2738820.84, 2900640.03], "2004": [2092483.55, 2106121.24, 1969343.06, 2007287.85, 2023735.13, 2042937.67, 2047890.66, 2056370.38, 2063495.15, 2185413.72], "2103": [2659936.72, 2677272.76, 2506436.63, 2554730.0, 2575662.9, 2600102.49, 2792578.17, 2804141.42, 2813857.03, 2980109.62], "2703": [2872731.66, 2891454.58, 2685467.81, 2737210.71, 2759638.82, 2785824.1, 2792578.17, 2804141.42, 2813857.03, 2980109.62], "2803": [2943663.3, 2962848.52, 2774983.41, 2828451.07, 2851626.78, 2878684.91, 2885664.11, 2897612.8, 2907652.26, 3079446.6], "2804": [2571272.16, 2588030.33, 2416921.03, 2463489.64, 2483674.94, 2507241.69, 2513320.35, 2505033, 2513712.28, 2662231.26], "2903": [3014594.95, 3034242.46, 2954014.59, 3010931.78, 3035602.7, 3064406.51, 3071835.99, 3084555.57, 3095242.73, 3278120.58], "2904": [2659936.72, 2677272.76, 2595952.22, 2645970.35, 2667650.86, 2692963.3, 2699492.23, 2710670.04, 2720061.79, 2880772.63], "3004": [5492058.54, 5527852.82, 5544773.42, 5651608.68, 5697916.73, 5751982.34, 5765927.69, 5789802.72, 5809862.85, 6153130.02]}},
  "Terraço Sky": {
    "datas": [
      "2026-01",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12"
    ],
    "fontes": [
      "Tabela jan/2026",
      "Tabela jul/2026 (10/07)",
      "Tabela ago/2026 (04/08)",
      "Tabela set/2026",
      "Tabela out/2026",
      "Tabela nov/2026",
      "Tabela dez/2026 e jan/2027"
    ],
    "obs": "Série pela coluna de 60 meses, a mesma condição usada nos cards. A cobertura 2101 é reajustada pelo CUB; os aptos 604 e 704 têm preço fechado em reais e não subiram. Em janeiro só a cobertura estava na tabela, por isso os aptos começam em julho. Em out/2026 o à vista da 2101 ficou parado em R$ 2.999.000,00 e as condições parceladas subiram 0,4141% (CUB). Em nov/2026 a 2101 subiu 0,3465% (CUB do mês) nas duas condições parceladas; a tabela não trouxe mais o à vista de R$ 2.999.000,00. Em dez/2026 e jan/2027 (mesma tabela) a 2101 subiu 0,9127% nas duas condições parceladas, o mesmo fator do Bothanic e do Imperial Park.",
    "unidades": {
      "2101": [
        3499512.74,
        3626104.99,
        3660511.88,
        3551019.27,
        3565723.01,
        3578077.29,
        3610733.52
      ],
      "604": [
        null,
        880000.0,
        880000.0,
        880000.0,
        null,
        null,
        null
      ],
      "704": [
        null,
        900000.0,
        900000.0,
        null,
        null,
        null,
        null
      ]
    }
  },
  "Malta": {
    "datas": [
      "2026-01",
      "2026-05",
      "2026-06",
      "2026-10"
    ],
    "fontes": [
      "Tabela de preços jan/2026 (06/01)",
      "Planilha de vendas mai/2026",
      "Planilha de vendas jun/2026 (23/06)",
      "Tabela out/2026 (Hill: só a 1201; demais pela Torresani)"
    ],
    "obs": "Série pela coluna Em 60x com vaga, a mesma condição usada nos cards. A Hill não emite tabela nova desde junho/2026, então o último ponto é o valor ainda vigente. As unidades 908 e 1103 constavam como vendidas em janeiro e voltaram à tabela por distrato, por isso começam a série em maio. Em out/2026 908 e 1103 saíram (vendidas) e entraram 302, 406, 1203 e 1204, comercializadas pela Torresani (entrada de 25% + 60x, total sem reforços); a 1201 continua no valor de junho.",
    "unidades": {
      "302": [
        null,
        null,
        null,
        704799.36
      ],
      "406": [
        null,
        null,
        null,
        675643.43
      ],
      "908": [
        null,
        553705.68,
        563773.06,
        null
      ],
      "1103": [
        null,
        758757.12,
        758757.12,
        null
      ],
      "1201": [
        1610749.8,
        1610749.8,
        1610749.8,
        1610749.8
      ],
      "1203": [
        null,
        null,
        null,
        1581412.7
      ],
      "1204": [
        null,
        null,
        null,
        1438255.2
      ]
    }
  },
  "Cipriani Tower": {"datas": ["2026-05", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"], "fontes": ["Disponibilidade mai/2026 (06/05)", "Disponibilidade jul/2026 (06/07)", "Disponibilidade ago/2026 (06/08)", "Disponibilidade set/2026 (valores de agosto mantidos)", "Tabela out/2026", "Tabela nov/2026 (valores de outubro mantidos)", "Tabela dez/2026 (valores de outubro mantidos)"], "obs": "A Cipriani não indexa nada, e o que a tabela mostra como valorização é zero porque realmente é zero. Comparei as tabelas de fev/2025, jul/2025, jan/2026, abr/2026 e mai/2026: o preço base das unidades está congelado há dezoito meses. A 601 subiu de R$ 866.000 para R$ 868.000 entre fev e jul/2025 (+0,23%) e parou; todas as outras — 602, 902, 1002, 504, 604, 804, 904, 1004, 1204, 1304, 1404, 1604, 701, 1101, 1201, 1301 — estão no mesmo valor desde fev/2025. O que mudou não foi preço, foi condição de pagamento, e mudou contra o cliente. Até jan/2026 a OMA vendia em 60x sem juro: a 601 saía por R$ 868.000 (entrada de R$ 382.000 + 60 × R$ 6.100 + 4 reforços de R$ 30.000). Em abr e mai/2026 a tabela passou a oferecer duas opções, 36x sem juro pelos mesmos R$ 868.000 ou 84x a 1,00% ao mês por R$ 927.744,88. De jul/2026 em diante a coluna sem juro desapareceu e sobrou só o 84x. Ou seja, quem compra hoje paga 6,88% mais em termos nominais que quem comprou em janeiro, e essa diferença é juro de financiamento, não valorização do imóvel. A série do gráfico está na coluna de 84x, a mesma dos cards, e por isso só cobre de mai/2026 em diante: antes disso essa coluna não existia na tabela. A 1503 entrou na tabela em ago/2026. Em out/2026 a O.M.A. arredondou os valores para milhares redondos, quase todos para baixo (até −2,03% no 1604; só o 504 subiu, +0,24%), saíram 1201, 1204, 1301, 1304 e 1503 e entrou a 2501 (150,06 m², R$ 2.100.000,00), que fica na série desde então. Em nov/2026 e dez/2026 os valores de outubro foram mantidos.", "unidades": {"504": [912783.56, 912783.56, 912783.56, 912783.56, 915000, 915000, 915000], "601": [927744.88, 927744.88, 927744.88, 927744.88, 925000, 925000, 925000], "602": [927744.88, 927744.88, 927744.88, 927744.88, 925000, 925000, 925000], "604": [925443.14, 925443.14, 925443.14, 925443.14, 925000, 925000, 925000], "701": [936650.11, 936650.11, 936650.11, 936650.11, 935000, 935000, 935000], "804": [949611.43, 949611.43, 949611.43, 949611.43, 945000, 945000, 945000], "902": [960460.56, 960460.56, 960460.56, 960460.56, 955000, 955000, 955000], "904": [962271.01, 962271.01, 962271.01, 962271.01, 955000, 955000, 955000], "1002": [971365.78, 971365.78, 971365.78, 971365.78, 965000, 965000, 965000], "1004": [973779.72, 973779.72, 973779.72, 973779.72, 965000, 965000, 965000], "1101": [983271.01, 983271.01, 983271.01, 983271.01, 975000, 975000, 975000], "1201": [994176.24, 994176.24, 994176.24, 994176.24, null, null, null], "1204": [997948.01, 997948.01, 997948.01, 997948.01, null, null, null], "1301": [1006081.46, 1006081.46, 1006081.46, 1006081.46, null, null, null], "1304": [1010607.59, 1010607.59, 1010607.59, 1010607.59, null, null, null], "1404": [1022116.3, 1022116.3, 1022116.3, 1022116.3, 1005000, 1005000, 1005000], "1604": [1046284.59, 1046284.59, 1046284.59, 1046284.59, 1025000, 1025000, 1025000], "2501": [null, null, null, null, 2100000, 2100000, 2100000]}},
  "San Blas": {
   datas: ["2023-06","2023-08","2023-11","2023-12","2024-02","2024-05","2026-01","2026-03","2026-05","2026-08","2026-09","2026-10","2026-11","2026-12"],
   fontes: ["Disponibilidade jun/2023","Disponibilidade ago/2023","Tabela de preços nov/2023","Disponibilidade dez/2023","Disponibilidade fev/2024","Disponibilidade mai/2024 (07/05)","Disponibilidade jan/2026","Disponibilidade mar/2026","Disponibilidade mai/2026 (28/05)","Disponibilidade ago/2026 (06/08)","Disponibilidade set/2026 (valores de agosto mantidos)","Tabela out/2026 (valores mantidos)","Tabela nov/2026 (valores mantidos)","Tabela dez/2026 (valores mantidos)"],
   obs: "Preço nominal congelado em treze tabelas seguidas: o apto 2006 está em R$ 795.000,00 desde junho/2023 — 42 meses sem reajuste. O que mudou foi só a forma de pagamento (96 parcelas até nov/2023, 84 em 2024, 60 desde jan/2026); o valor total nominal é idêntico em todas as tabelas, e é essa a base da série e dos cards. O apto 2205 estava disponível a R$ 815.000,00 em jun/2023, constou como vendido de ago/2023 a mai/2024 e voltou à tabela em jan/2026 pelo mesmo valor — daí o intervalo em branco na linha. O apto 1701 de hoje (219,25 m², 4 suítes) é a união do antigo 1701 com o 1702: 105,76 + 113,49 m². Antes da união os dois somavam R$ 2.000.000,00 de jun/2023 a mai/2024, e a unidade unificada entrou na tabela em mai/2026 a R$ 2.006.498,04 — +0,32% nominal em dois anos. A série dele começa em mai/2026 porque antes não existia como unidade; ela usa a condição de 84 parcelas, e as demais a de 60. Não há tabela entre mai/2024 e jan/2026. As unidades 1602, 2005 e 2206 saíram da tabela depois de maio/2026.",
   unidades: {
    "1701": [null,null,null,null,null,null,null,null,2006498.04,2006498.04,2006498.04,2006498.04,2006498.04,2006498.04],
    "2205": [815000,null,null,null,null,null,815000,815000,815000,815000,815000,null,null,null],
    "2006": [795000,795000,795000,795000,795000,795000,795000,795000,795000,795000,795000,795000,795000,795000]
   }
  },
  "Gard": {"datas": ["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"], "fontes": ["Tabela jan/2025 · CUB 2887,91", "Tabela fev/2025 · CUB 2901,09 (CUB publicado)", "Tabela mar/2025 · CUB 2907,85 (CUB publicado)", "Tabela abr/2025 · CUB 2916,12 (CUB publicado)", "Tabela mai/2025 · CUB 2923,52 (CUB publicado)", "Tabela jun/2025 · CUB 2934,53 (CUB publicado)", "Tabela jul/2025 · CUB 2965,54 (CUB publicado)", "Tabela ago/2025 · CUB 2978,02 (CUB publicado)", "Tabela set/2025 · CUB 2993,04 (CUB publicado)", "Tabela out/2025 · CUB 2999,38", "Tabela nov/2025 · CUB 3.003,02", "Tabela jan/2026 · CUB 3012,64 (CUB publicado)", "Tabela fev/2026 · CUB 3019,26 (CUB publicado)", "Tabela mar/2026 · CUB 3028,45 (CUB publicado)", "Tabela abr/2026 · CUB 3037,72 (CUB publicado)", "Tabela mai/2026 · CUB 3064,10 (CUB publicado)", "Tabela jun/2026 · CUB 3096,25", "Tabela jul/2026 · CUB 3121,62", "Tabela ago/2026 · CUB 3151,24", "Tabela set/2026 · CUB 3158,88", "Tabela out/2026 · CUB 3171,96", "Tabela nov/2026 · CUB 3182,95", "Tabela dez/2026 · CUB 3195,36"], "obs": "A Castelo precifica a Gard em cotas de CUB, não em reais. Conferi as cotas em quatro tabelas espalhadas pelo período — jan/2025, out/2025, jun/2026 e jul/2026 — e elas são idênticas até a quarta decimal: a 3004 vale 517,3454 CUB em todas. Ou seja, a Castelo não reprecificou a Gard uma única vez em 20 meses, e toda a valorização em reais é o CUB/SC subindo. Por isso as 25 unidades dão exatamente o mesmo percentual, +9,38% de jan/2025 a set/2026. O parcelamento mudou de 72x para 65x e depois para 60x no período, mas o total em CUB não se alterou. Como cada ponto é cota × CUB do mês, seis meses vêm do CUB declarado na própria tabela da Castelo (jan/25, out/25, jun, jul, ago e set/26) e o restante do CUB/SC publicado pelo Sinduscon — os CUB de set/2025 a set/2026 foram todos confirmados nas tabelas da Castelo, inclusive nov/2025 (3.003,02), que na lista publicada aparecia deslocado um mês. Dez/2025 não entra: a pasta não tem tabela desse mês. Nov e dez/2024 existem na pasta e podem ser acrescentados depois de eu conferir as cotas neles. Em set/2026 a 1502 aparece reservada no PDF — o fundo verde da linha é o mesmo do rótulo \"Unidade Reservada\" da legenda —, mas segue na série: reserva vale poucos dias e não é venda. Em out/2026 (CUB 3.171,96, +0,41%) as 25 cotas se repetiram — a alta foi só o índice. Em nov/2026 (CUB 3.182,95, +0,35%) as 25 cotas se repetiram outra vez; a 2303 aparece reservada (fundo verde) e a 1502, reservada desde setembro, voltou a ficar disponível. Em dez/2026 (CUB 3.195,36, +0,39%) as 25 cotas se repetiram de novo e a 2303 segue reservada.", "unidades": {"1502": [1132584.04, 1137752.99, 1140404.14, 1143647.47, 1146549.61, 1150867.53, 1163029.07, 1167923.49, 1173814.05, 1176300.48, 1177728.03, 1181500.8, 1184097.04, 1187701.19, 1191336.71, 1201682.45, 1214291.08, 1224240.71, 1235857.12, 1238853.39, 1243983.12, 1248293.19, 1253160.16], "1802": [1204876.64, 1210375.52, 1213195.89, 1216646.25, 1219733.64, 1224327.16, 1237264.97, 1242471.8, 1248738.36, 1251383.49, 1252902.15, 1256915.75, 1259677.71, 1263511.91, 1267379.48, 1278385.59, 1291799.02, 1302383.74, 1314741.62, 1317929.14, 1323386.3, 1327971.48, 1333149.11], "2002": [1253071.71, 1258790.55, 1261723.73, 1265312.11, 1268522.99, 1273300.25, 1286755.57, 1292170.68, 1298687.9, 1301438.84, 1303018.25, 1307192.39, 1310064.82, 1314052.39, 1318074.66, 1329521.02, 1343470.98, 1354479.09, 1367331.29, 1370646.3, 1376321.75, 1381090.34, 1386475.07], "2104": [1277169.24, 1282998.06, 1285987.65, 1289645.03, 1292917.66, 1297786.79, 1311500.87, 1317020.11, 1323662.66, 1326466.51, 1328076.28, 1332330.7, 1335258.37, 1339322.62, 1343422.25, 1355088.73, 1369306.96, 1380526.77, 1393626.12, 1397004.89, 1402789.47, 1407649.77, 1413138.05], "2204": [1301266.77, 1307205.57, 1310251.56, 1313977.95, 1317312.33, 1322273.34, 1336246.17, 1341869.55, 1348637.43, 1351494.17, 1353134.33, 1357469.01, 1360451.93, 1364592.86, 1368769.84, 1380656.43, 1395142.94, 1406574.44, 1419920.95, 1423363.47, 1429257.2, 1434209.2, 1439801.03], "2302": [1325364.31, 1331413.07, 1334515.48, 1338310.87, 1341707, 1346759.88, 1360991.47, 1366718.98, 1373612.19, 1376521.84, 1378192.37, 1382607.33, 1385645.48, 1389863.09, 1394117.43, 1406224.14, 1420978.92, 1432622.11, 1446215.78, 1449722.05, 1455724.93, 1460768.63, 1466464.02], "2303": [1464065.23, 1470747.01, 1474174.08, 1478366.67, 1482118.2, 1487699.87, 1503420.81, 1509747.72, 1517362.31, 1520576.46, 1522421.8, 1527298.8, 1530654.9, 1535313.89, 1540013.44, 1553387.14, 1569686.02, 1582547.69, 1597563.95, 1601437.15, 1608068.23, 1613639.76, 1619931.18], "2304": [1325364.31, 1331413.07, 1334515.48, 1338310.87, 1341707, 1346759.88, 1360991.47, 1366718.98, 1373612.19, 1376521.84, 1378192.37, 1382607.33, 1385645.48, 1389863.09, 1394117.43, 1406224.14, 1420978.92, 1432622.11, 1446215.78, 1449722.05, 1455724.93, 1460768.63, 1466464.02], "2402": [1349461.85, 1355620.59, 1358779.4, 1362643.81, 1366101.68, 1371246.43, 1385736.77, 1391568.42, 1398586.96, 1401549.52, 1403250.41, 1407745.65, 1410839.04, 1415133.34, 1419465.02, 1431791.86, 1446814.91, 1458669.79, 1472510.62, 1476080.63, 1482192.65, 1487328.06, 1493127], "2404": [1349461.85, 1355620.59, 1358779.4, 1362643.81, 1366101.68, 1371246.43, 1385736.77, 1391568.42, 1398586.96, 1401549.52, 1403250.41, 1407745.65, 1410839.04, 1415133.34, 1419465.02, 1431791.86, 1446814.91, 1458669.79, 1472510.62, 1476080.63, 1482192.65, 1487328.06, 1493127], "2503": [1517303.96, 1524228.71, 1527780.41, 1532125.45, 1536013.4, 1541798.04, 1558090.65, 1564647.63, 1572539.12, 1575870.14, 1577782.6, 1582836.93, 1586315.07, 1591143.48, 1596013.93, 1609873.94, 1626765.51, 1640094.87, 1655657.18, 1659671.23, 1666543.44, 1672317.57, 1678837.77], "2504": [1373559.38, 1379828.1, 1383043.32, 1386976.73, 1390496.35, 1395732.97, 1410482.07, 1416417.86, 1423561.73, 1426577.19, 1428308.46, 1432883.96, 1436032.59, 1440403.58, 1444812.61, 1457359.57, 1472650.88, 1484717.47, 1498805.45, 1502439.22, 1508660.38, 1513887.49, 1519789.98], "2602": [1397656.91, 1404035.61, 1407307.23, 1411309.65, 1414891.02, 1420219.51, 1435227.37, 1441267.29, 1448536.49, 1451604.85, 1453366.49, 1458022.27, 1461226.14, 1465673.81, 1470160.2, 1482927.28, 1498486.86, 1510765.14, 1525100.28, 1528797.8, 1535128.1, 1540446.92, 1546452.96], "2603": [1543923.33, 1550969.57, 1554583.57, 1559004.85, 1562961.01, 1568847.13, 1585425.58, 1592097.59, 1600127.52, 1603516.99, 1605462.99, 1610606, 1614145.16, 1619058.28, 1624014.17, 1638117.35, 1655305.26, 1668868.47, 1684703.8, 1688788.27, 1695781.05, 1701656.48, 1708291.06], "2604": [1397656.91, 1404035.61, 1407307.23, 1411309.65, 1414891.02, 1420219.51, 1435227.37, 1441267.29, 1448536.49, 1451604.85, 1453366.49, 1458022.27, 1461226.14, 1465673.81, 1470160.2, 1482927.28, 1498486.86, 1510765.14, 1525100.28, 1528797.8, 1535128.1, 1540446.92, 1546452.96], "2702": [1421754.44, 1428243.12, 1431571.15, 1435642.58, 1439285.69, 1444706.05, 1459972.66, 1466116.72, 1473511.26, 1476632.52, 1478424.54, 1483160.59, 1486419.7, 1490944.05, 1495507.79, 1508494.99, 1524322.84, 1536812.81, 1551395.11, 1555156.38, 1561595.83, 1567006.35, 1573115.94], "2703": [1570542.7, 1577710.43, 1581386.74, 1585884.25, 1589908.62, 1595896.22, 1612760.51, 1619547.55, 1627715.93, 1631163.84, 1633143.4, 1638375.07, 1641975.25, 1646973.08, 1652014.42, 1666360.75, 1683845.01, 1697642.07, 1713750.42, 1717905.31, 1725018.65, 1730995.38, 1737744.36], "2704": [1421754.44, 1428243.12, 1431571.15, 1435642.58, 1439285.69, 1444706.05, 1459972.66, 1466116.72, 1473511.26, 1476632.52, 1478424.54, 1483160.59, 1486419.7, 1490944.05, 1495507.79, 1508494.99, 1524322.84, 1536812.81, 1551395.11, 1555156.38, 1561595.83, 1567006.35, 1573115.94], "2802": [1445851.98, 1452450.63, 1455835.07, 1459975.51, 1463680.37, 1469192.6, 1484717.97, 1490966.17, 1498486.03, 1501660.2, 1503482.59, 1508298.91, 1511613.26, 1516214.29, 1520855.38, 1534062.71, 1550158.83, 1562860.49, 1577689.95, 1581514.96, 1588063.56, 1593565.78, 1599778.93], "2803": [1597162.06, 1604451.27, 1608189.9, 1612763.63, 1616856.21, 1622945.31, 1640095.42, 1646997.5, 1655304.33, 1658810.68, 1660823.78, 1666144.14, 1669805.33, 1674887.87, 1680014.66, 1694604.15, 1712384.75, 1726415.65, 1742797.03, 1747022.34, 1754256.25, 1760334.29, 1767197.65], "2804": [1445851.98, 1452450.63, 1455835.07, 1459975.51, 1463680.37, 1469192.6, 1484717.97, 1490966.17, 1498486.03, 1501660.2, 1503482.59, 1508298.91, 1511613.26, 1516214.29, 1520855.38, 1534062.71, 1550158.83, 1562860.49, 1577689.95, 1581514.96, 1588063.56, 1593565.78, 1599778.93], "2902": [1469949.51, 1476658.14, 1480098.99, 1484308.43, 1488075.04, 1493679.14, 1509463.27, 1515815.6, 1523460.8, 1526687.87, 1528540.63, 1533437.22, 1536806.81, 1541484.53, 1546202.97, 1559630.42, 1575994.81, 1588908.17, 1603984.78, 1607873.55, 1614531.28, 1620125.2, 1626441.91], "2903": [1623781.43, 1631192.13, 1634993.07, 1639643.03, 1643803.82, 1649994.4, 1667430.35, 1674447.46, 1682892.74, 1686457.52, 1688504.19, 1693913.21, 1697635.43, 1702802.68, 1708014.91, 1722847.55, 1740924.49, 1755189.25, 1771843.65, 1776139.38, 1783493.86, 1789673.19, 1796650.95], "2904": [1469949.51, 1476658.14, 1480098.99, 1484308.43, 1488075.04, 1493679.14, 1509463.27, 1515815.6, 1523460.8, 1526687.87, 1528540.63, 1533437.22, 1536806.81, 1541484.53, 1546202.97, 1559630.42, 1575994.81, 1588908.17, 1603984.78, 1607873.55, 1614531.28, 1620125.2, 1626441.91], "3004": [1494047.04, 1500865.65, 1504362.91, 1508641.35, 1512469.71, 1518165.68, 1534208.56, 1540665.03, 1548435.56, 1551715.53, 1553598.67, 1558575.53, 1562000.36, 1566754.76, 1571550.56, 1585198.13, 1601830.78, 1614955.84, 1630279.61, 1634232.13, 1640999.01, 1646684.63, 1653104.89]}},
  "Kaisergarten": {"datas": ["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"], "fontes": ["Tabela jan/2025 · CUB 2887,91", "Tabela fev/2025 · CUB 2901,09 (CUB publicado)", "Tabela mar/2025 · CUB 2907,85 (CUB publicado)", "Tabela abr/2025 · CUB 2916,12 (CUB publicado)", "Tabela mai/2025 · CUB 2923,52 (CUB publicado)", "Tabela jun/2025 · CUB 2934,53 (CUB publicado)", "Tabela jul/2025 · CUB 2965,54 (CUB publicado)", "Tabela ago/2025 · CUB 2978,02 (CUB publicado)", "Tabela set/2025 · CUB 2993,04", "Tabela out/2025 · CUB 2999,38", "Tabela nov/2025 · CUB 3003,02", "Tabela dez/2025 · CUB 3008,84", "Tabela jan/2026 · CUB 3012,64", "Tabela fev/2026 · CUB 3019,26", "Tabela mar/2026 · CUB 3028,45", "Tabela abr/2026 · CUB 3037,72", "Tabela mai/2026 · CUB 3064,10", "Tabela jun/2026 · CUB 3096,25", "Tabela jul/2026 · CUB 3121,62", "Tabela ago/2026 · CUB 3151,24", "Tabela set/2026 · CUB 3158,88", "Tabela out/2026 · CUB 3171,96", "Tabela nov/2026 · CUB 3182,95", "Tabela dez/2026 · CUB 3195,36"], "obs": "As duas unidades se comportam de forma oposta, e isso é o ponto do gráfico. A 301, vendida pela construtora, tem cota fixa de 808,6220 CUB desde jan/2025 e por isso só acompanha o índice: +9,38% em 20 meses, igual à Gard. A cobertura 1301 é a revenda — quem vende é o proprietário, e o preço dela é em reais, não em cotas de CUB, o que explica o resto deste parágrafo. Ela ficou com cota fixa de 1.008,3992 até mai/2026 e então a Castelo acrescentou exatamente R$ 100.000,00 nela em jun/2026 — de R$ 3.089.835,99 para R$ 3.189.835,99, um salto de 3,24% acima do CUB. Desde então ela está travada nesse mesmo valor em reais: a cota vem caindo de mês a mês (1.030,2256 em jun, 1.021,8528 em jul, 1.012,2479 em ago, 1.009,7997 em set) exatamente para segurar o número em reais. Ou seja, a 1301 acumula +9,53% no período, mas está perdendo do CUB desde junho, e quem comprar agora entra num valor que já não é reajustado há quatro meses. Sete meses de 2025 (fev a ago) usam o CUB/SC publicado; os outros catorze vêm do CUB declarado na própria tabela da Castelo. O parcelamento encurtou de 30 para 29 parcelas em set/2026. Out/2024 e nov/2024 existem na pasta e podem ser acrescentados. Em out/2026 a trava do 1301 acabou: a cota subiu para 1.088,1528 e o total para R$ 3.451.577,16 (+8,21% sobre setembro); o 301 seguiu só o CUB (3.171,96) e o 1201, de 309 m², entrou na tabela já reservado, por isso só tem um ponto. O parcelamento foi para 28 parcelas. Em nov/2026 (CUB 3.182,95, +0,35%) a cota do 301 se repetiu, o 1201 saiu da tabela, o 301 aparece reservado e o parcelamento foi para 27 parcelas. O 1301 foi reprecificado de novo: cota de 1.088,1528 para 1.119,5702 e total de R$ 3.563.535,97 (+3,25% sobre outubro). Em dez/2026 (CUB 3.195,36, +0,39%) as duas cotas se repetiram, o 301 voltou a ficar disponível e o parcelamento foi para 26 parcelas.", "unidades": {"301": [2335227.56, 2345885.2, 2351351.48, 2358038.79, 2364022.59, 2372925.52, 2398000.89, 2408092.49, 2420237.99, 2425364.65, 2428308.04, 2433014.22, 2436086.98, 2441440.06, 2448871.3, 2456367.22, 2477698.67, 2503695.87, 2524210.61, 2548161.99, 2554339.86, 2564916.64, 2573803.39, 2583838.39], "1201": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 3270387.82, null, null], "1301": [2912166.13, 2925456.84, 2932273.61, 2940613.08, 2948075.23, 2959177.7, 2990448.16, 3003032.99, 3018179.14, 3024572.39, 3028242.97, 3034111.85, 3037943.77, 3044619.37, 3053886.56, 3063234.42, 3089835.99, 3189835.99, 3189835.99, 3189835.99, 3189835.99, 3451577.16, 3563535.97, 3577429.83]}},
  "Egon Belz": {"datas": ["2024-10", "2024-11", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-10", "2025-11", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"], "fontes": ["Tabela out/2024 · CUB 2846,12", "Tabela nov/2024 · CUB 2863,73 (CUB publicado)", "Tabela fev/2025 · CUB 2901,09 (CUB publicado)", "Tabela mar/2025 · CUB 2907,85 (CUB publicado)", "Tabela abr/2025 · CUB 2916,12 (CUB publicado)", "Tabela mai/2025 · CUB 2923,52 (CUB publicado)", "Tabela jun/2025 · CUB 2934,53 (CUB publicado)", "Tabela jul/2025 · CUB 2965,54 (CUB publicado)", "Tabela ago/2025 · CUB 2978,02 (CUB publicado)", "Tabela out/2025 · CUB 2999,38", "Tabela nov/2025 · CUB 3003,02", "Tabela mar/2026 · CUB 3028,45", "Tabela abr/2026 · CUB 3037,72", "Tabela mai/2026 · CUB 3064,10", "Tabela jun/2026 · CUB 3096,25", "Tabela jul/2026 · CUB 3121,62", "Tabela ago/2026 · CUB 3151,24", "Tabela set/2026 · CUB 3158,88", "Tabela out/2026 · CUB 3171,96", "Tabela nov/2026 · CUB 3182,95", "Tabela dez/2026 · CUB 3195,36"], "obs": "Mesmo caso da Gard: a Castelo precifica o EB em cotas de CUB e nunca reprecificou. As cotas da 1402 (157,6826), da 1202 (153,0899) e da 1011 (142,4184) são idênticas na tabela de out/2024 e na de set/2026 — 23 meses sem um único reajuste comercial. Toda a valorização é o CUB/SC subindo de R$ 2.846,12 para R$ 3.158,88, então as três unidades dão exatamente +10,99%. A 1412 (70 m², cota 152,1499) entrou na tabela em set/2026 e por isso só tem um ponto na série. A 1011 saiu da tabela em jul/2026 e voltou em ago/2026, provavelmente distrato, mas a cota dela não mudou nesse ida e volta. A série tem só os meses em que existe tabela na pasta: faltam dez/2024, jan/2025, set/2025, dez/2025, jan/2026 e fev/2026, que a construtora não nos enviou. Nove meses usam o CUB/SC publicado e nove usam o CUB declarado na própria tabela da Castelo. O parcelamento encurtou de 14 para 13 parcelas em set/2026: a integralização vai até a entrega, então some uma parcela por mês que passa. Em out/2026 (CUB 3.171,96) as quatro cotas se repetiram e entrou a 1111 (70 m², cota 150,3698), em revenda, com um ponto só. A condição passou a 40% de entrada + 12 parcelas + 2 reforços de 20% cada. Em nov/2026 (CUB 3.182,95, +0,35%) as cinco cotas se repetiram e o parcelamento foi para 11 parcelas. Em dez/2026 (CUB 3.195,36, +0,39%) as quatro cotas restantes se repetiram, a 1111 saiu da tabela e o parcelamento foi para 10 parcelas.", "unidades": {"1011": [405339.88, 407847.86, 413168.62, 414131.36, 415309.16, 416363.06, 417931.09, 422347.48, 424124.86, 427166.92, 427685.32, 431307.02, 432627.24, 436384.24, 440962.99, 444576.15, 448794.58, 449882.66, 451745.49, 453310.67, 455078.08], "1111": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 476966.99, 478619.55, null], "1202": [435712.34, 438408.25, 444127.69, 445162.58, 446428.63, 447561.5, 449247.02, 453994.34, 455904.9, 459174.9, 459732.15, 463625.23, 465044.37, 469082.88, 474004.72, 477888.62, 482423.14, 483592.75, 485595.17, 487277.63, 489177.47], "1402": [448783.71, 451560.5, 457451.53, 458517.46, 459821.5, 460988.35, 462724.44, 467614.17, 469582.05, 472950.15, 473524.12, 477533.99, 478995.71, 483155.37, 488224.87, 492225.28, 496895.84, 498100.53, 500163.02, 501895.95, 503852.8], "1412": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 480623.32, 482613.44, 484285.57, 486173.75]}},
  "Bothanic - torre A": {
    "datas": [
      "2025-11",
      "2026-03",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12"
    ],
    "fontes": [
      "Tabela nov/2025",
      "Tabela mar/2026",
      "Tabela jul/2026 (10/07)",
      "Tabela ago/2026 (04/08)",
      "Tabela set/2026",
      "Tabela out/2026",
      "Tabela nov/2026",
      "Tabela dez/2026 e jan/2027"
    ],
    "obs": "Série pela coluna de 60 meses, a mesma condição usada nos cards. Valores contratuais em CUB, reajustados pela variação positiva do CUB/SC — a evolução acompanha o índice, sem reprecificação comercial. As vagas do apto 1602 mudaram de 96 e 97 para 112 e 113 entre março e julho, sem efeito no preço. Em out/2026 todas subiram 0,4141% (CUB do mês). Em nov/2026 todas subiram 0,3465% (CUB do mês). Em dez/2026 e jan/2027 (mesma tabela) todas subiram 0,9127% sobre novembro.",
    "unidades": {
      "201": [
        1578698.72,
        1592067.36,
        1641047.18,
        1656618.52,
        1660634.9,
        1667511.1,
        1673288.58,
        1688560.28
      ],
      "1501": [
        1955997.78,
        1972561.45,
        2033247.13,
        2052539.93,
        2057516.19,
        2066035.77,
        2073194.03,
        2092115.56
      ],
      "1602": [
        1744101.45,
        1758870.75,
        1812982.26,
        1830185.03,
        1834622.21,
        1842218.85,
        1848601.65,
        1865473.38
      ],
      "1702": [
        1833542.55,
        1849069.25,
        1905955.71,
        1924040.68,
        1928705.4,
        1936691.61,
        1943401.73,
        1961138.68
      ],
      "1802": [
        1900623.38,
        1916718.13,
        1975685.79,
        1994432.41,
        1999267.8,
        2007546.18,
        2014501.79,
        2032887.66
      ],
      "1901": [
        4858950.98,
        4900097.27,
        5050848.34,
        5098774.13,
        5111135.82,
        5132299.54,
        5150081.6,
        5197085.12
      ]
    }
  },
  "Bothanic - torre B": {
    "datas": [
      "2026-03",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12"
    ],
    "fontes": [
      "Tabela mar/2026",
      "Tabela jul/2026 (10/07)",
      "Tabela ago/2026 (04/08)",
      "Tabela set/2026",
      "Tabela out/2026",
      "Tabela nov/2026",
      "Tabela dez/2026 e jan/2027"
    ],
    "obs": "Série pela coluna de 60 meses, a mesma condição usada nos cards. Valores contratuais em CUB, reajustados pela variação positiva do CUB/SC — a evolução acompanha o índice, sem reprecificação comercial. Usada a coluna de preço cheio; as colunas promocionais da planilha original (JAN-FEV-MAR e ABR-MAI-JUN) já venceram e não entram na série. Em out/2026 todas subiram 0,4141% (CUB do mês). Em nov/2026 todas subiram 0,3465% (CUB do mês) e a 203 saiu da tabela. Em dez/2026 e jan/2027 (mesma tabela) as 16 disponíveis subiram 0,9127% sobre novembro; a 203 segue fora.",
    "unidades": {
      "203": [
        1486930.84,
        1532676.14,
        1547219.18,
        1550970.33,
        1557392.44,
        null,
        null
      ],
      "204": [
        1767995.46,
        1822387.69,
        1839679.71,
        1844139.91,
        1851775.95,
        1858191.87,
        1875151.12
      ],
      "303": [
        1516969.85,
        1563639.29,
        1578476.14,
        1582303.06,
        1588854.92,
        1594359.88,
        1608911.21
      ],
      "403": [
        1531989.35,
        1579120.87,
        1594104.61,
        1597969.43,
        1604586.15,
        1610145.62,
        1624841.02
      ],
      "503": [
        1547008.85,
        1594602.44,
        1609733.09,
        1613635.79,
        1620317.39,
        1625931.36,
        1640770.83
      ],
      "603": [
        1562028.36,
        1610084.02,
        1625361.57,
        1629302.16,
        1636048.63,
        1641717.1,
        1656700.65
      ],
      "703": [
        1577047.86,
        1625565.6,
        1640990.04,
        1644968.53,
        1651779.86,
        1657502.84,
        1672630.46
      ],
      "803": [
        1592067.36,
        1641047.18,
        1656618.52,
        1660634.9,
        1667511.1,
        1673288.58,
        1688560.28
      ],
      "1203": [
        1802340.41,
        1857789.26,
        1875417.19,
        1879964.03,
        1887748.42,
        1894288.96,
        1911577.67
      ],
      "1303": [
        1802340.41,
        1857789.26,
        1875417.19,
        1879964.03,
        1887748.42,
        1894288.96,
        1911577.67
      ],
      "1304": [
        1623573.0,
        1673522.08,
        1689401.57,
        1693497.43,
        1700509.71,
        1706401.52,
        1721975.43
      ],
      "1504": [
        1731811.2,
        1785090.22,
        1802028.34,
        1806397.25,
        1813877.02,
        1820161.62,
        1836773.79
      ],
      "1603": [
        1952535.44,
        2012605.03,
        2031701.96,
        2036627.7,
        2045060.78,
        2052146.38,
        2070875.81
      ],
      "1604": [
        1758870.75,
        1812982.26,
        1830185.03,
        1834622.21,
        1842218.85,
        1848601.65,
        1865473.38
      ],
      "1704": [
        1826519.63,
        1882712.34,
        1900576.77,
        1905184.6,
        1913073.42,
        1919701.71,
        1937222.35
      ],
      "1803": [
        2102730.48,
        2167420.8,
        2187986.72,
        2193291.37,
        2202373.15,
        2210003.79,
        2230173.95
      ],
      "1804": [
        1894168.5,
        1952442.43,
        1970968.5,
        1975747.0,
        1983927.99,
        1990801.77,
        2008971.33
      ]
    }
  },
  "Imperial Park": {
    "datas": [
      "2025-10",
      "2025-12",
      "2026-02",
      "2026-04",
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12"
    ],
    "fontes": [
      "Tabela out/2025",
      "Tabela dez/2025",
      "Tabela fev/2026",
      "Tabela abr/2026",
      "Tabela jun/2026 (02/06)",
      "Tabela jul/2026 (10/07)",
      "Tabela ago/2026 (04/08)",
      "Tabela set/2026",
      "Tabela out/2026",
      "Tabela nov/2026",
      "Tabela dez/2026 e jan/2027"
    ],
    "obs": "Série pela coluna à vista, a mesma usada nos cards. O preço ficou praticamente parado entre outubro/2025 e abril/2026, subiu levemente em junho e julho, e caiu forte em agosto, quando a Cetor passou a rotular a coluna como \"ESPECIAL\". A queda leva os lotes 19, 20 e 21 para abaixo do valor de outubro/2025 — não é devolução de valorização acumulada, é redução real. A planilha traz \"fim: 31/06/2026\" como validade dessa condição, data inválida e já vencida: confirmar com a construtora se o preço reduzido segue valendo. Os lotes 7, 12, 22, 23 e 28 saíram da tabela ao longo do período. Em out/2026 todas subiram 0,4141% (CUB do mês). Em nov/2026 todos subiram 0,3465% (CUB do mês). Em dez/2026 e jan/2027 (mesma tabela) todos subiram 0,9127% sobre novembro, nas três condições.",
    "unidades": {
      "19": [
        500780.83,
        499165.43,
        498894.63,
        499428.06,
        509050.91,
        513221.96,
        422721.63,
        406709.55,
        408393.61,
        409808.59,
        413548.81
      ],
      "20": [
        500780.83,
        499165.43,
        498894.63,
        499428.06,
        509050.91,
        513221.96,
        422721.63,
        406709.55,
        408393.61,
        409808.59,
        413548.81
      ],
      "21": [
        500780.83,
        499165.43,
        498894.63,
        499428.06,
        499428.06,
        499428.06,
        422721.63,
        406709.55,
        408393.61,
        409808.59,
        413548.81
      ],
      "31": [
        500780.83,
        499165.43,
        498894.63,
        499428.06,
        509050.91,
        513221.96,
        489738.47,
        482967.59,
        484967.41,
        486647.7,
        491089.21
      ],
      "32": [
        500780.83,
        499165.43,
        498894.63,
        499428.06,
        509050.91,
        513221.96,
        489738.47,
        482967.59,
        484967.41,
        486647.7,
        491089.21
      ]
    }
  },
  "Villaggio di Fiori": {"datas": ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"], "fontes": ["Tabela jun/2026 – CUB R$ 3.096,25", "Tabela jul/2026 – CUB R$ 3.121,62", "Tabela ago/2026 – CUB R$ 3.151,24", "Tabela set/2026 – CUB R$ 3.158,88", "Tabela out/2026 – CUB R$ 3.171,96", "Tabela nov/2026 – CUB R$ 3.182,95"], "obs": "A Sforza precifica os lotes em cotas de CUB, não em reais: valor = Qt. CUB × CUB do mês. Então quase todo o movimento aqui é índice, e o que interessa são as duas exceções. O CUB/SC subiu de R$ 3.096,25 (jun/2026) para R$ 3.121,62 (jul, +0,82%) e R$ 3.151,24 (ago, +0,95%) — os mesmos valores usados nas séries da Gard, da Kaisergarten e do Egon Belz. Nove dos onze lotes mantiveram a cota idêntica nos três levantamentos e por isso dão exatamente +1,78% de jun a ago, puro CUB. Os dois que a Sforza reprecificou para baixo em julho foram o lote 17, cuja cota caiu de 180,950 para 167,950 (−7,18%), e o lote 38, de 194,784 para 171,180 (−12,12%); em reais isso deu −5,54% e −10,56% no período, na contramão do índice. São as duas únicas decisões de preço do trimestre. E não é aleatório quais foram: o 38 é o maior lote do estoque (690,34 m²) e já era o mais barato por metro, R$ 874/m² em junho contra R$ 1.210 a R$ 1.318 dos demais, e depois do corte está em R$ 781/m²; o 17 era o segundo mais barato por metro. Ou seja, o desconto foi nos dois lotes que o mercado não absorveu, não uma correção geral de tabela. Ressalvas: a série tem só três pontos, todos dentro do mesmo trimestre, e não há tabela de lotes de 2025 na pasta — não dá para medir valorização de médio prazo aqui. O cabeçalho da coluna de CUB vem escrito \"CUB 05/26\" nas tabelas de junho e de julho, mas em ambas o valor confere com o CUB do próprio mês, então é rótulo desatualizado e não erro de cálculo. O ponto de ago/2026 não vem de PDF: é a tabela de vendas que já estava na base do comparativo, e ela fecha exatamente com a cota de julho multiplicada pelo CUB de agosto. O PDF de casas de jan/2025 não entra nesta série — são as casas do Condomínio Residencial Villaggio di Fiori, produto diferente dos lotes, e este empreendimento está cadastrado como Terreno. O quarto ponto, set/2026, entra com o CUB a R$ 3.158,88: alta de 0,24% sobre agosto, a menor variação da série (jun→jul +0,82%, jul→ago +0,95%), e nenhuma cota mexida — os onze lotes escalaram exatamente pelo índice, então setembro não trouxe nenhuma decisão de preço. Os nove lotes de cota estável acumulam +2,02% de junho a setembro. O cabeçalho da tabela de setembro vem escrito \"CUB 08/26\", repetindo o rótulo atrasado de junho e julho. Gard, Kaisergarten e Egon Belz seguem no CUB de agosto porque as tabelas de setembro desses empreendimentos ainda não chegaram. O quinto ponto, out/2026, entra com o CUB a R$ 3.171,96 (+0,41% sobre setembro) e de novo nenhuma cota mexida: os onze lotes subiram só o índice. Os nove lotes de cota estável acumulam +2,45% de junho a outubro. O sexto ponto, nov/2026, entra com o CUB a R$ 3.182,95 (ref. 10/26, +0,35% sobre outubro) e outra vez nenhuma cota mexida: os onze lotes subiram só o índice. Os nove lotes de cota estável acumulam +2,80% de junho a novembro.", "unidades": {"17": [560265.03, 524276.08, 529250.76, 530533.90, 532730.68, 534576.45], "18": [504361.39, 508494.02, 513318.95, 514563.46, 516694.12, 518484.33], "20": [517960.44, 522204.5, 527159.52, 528437.59, 530625.70, 532464.17], "36": [464889.41, 468698.61, 473145.93, 474293.05, 476256.96, 477907.06], "37": [495895.76, 499959.02, 504702.96, 505926.59, 508021.48, 509781.64], "38": [603101.4, 534358.91, 539429.26, 540737.08, 542976.11, 544857.38], "39": [444420.07, 448061.55, 452313.06, 453409.66, 455287.10, 456864.55], "41": [416784.53, 420199.58, 424186.71, 425215.12, 426975.82, 428455.17], "42": [511656.25, 515848.65, 520743.36, 522005.87, 524167.35, 525983.45], "43": [444330.01, 447970.75, 452221.4, 453317.78, 455194.84, 456771.97], "44": [462509.25, 466298.95, 470723.51, 471864.75, 473818.60, 475460.26]}},
  "Sunset Boulevard": {"datas": ["2025-07", "2025-08", "2025-10", "2025-11", "2025-12", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-09", "2026-11", "2026-12"], "fontes": ["Tabela jul/2025 – Rev. 20 (18/07)", "Tabela ago/2025 – Rev. 20 (29/08)", "Tabela out/2025 – Rev. 21 (07/10)", "Tabela nov/2025 – Rev. 23 (04/11)", "Tabela dez/2025 – Rev. 29 (17/12)", "Tabela mar/2026 – Rev. 37 (27/03)", "Tabela abr/2026 – Rev. 45 (20/04)", "Tabela mai/2026 – Rev. 47 (20/05)", "Tabela jun/2026 – Rev. 53 (22/06)", "Tabela jul/2026 – Rev. 55 (22/07)", "Tabela set/2026", "Tabela nov/2026", "Tabela dez/2026"], "obs": "Tabela de preço fechado: o total não é indexado (só as parcelas são corrigidas pelo CUB), então cada mudança de valor aqui é decisão de preço da Speranzini. ATENÇÃO na leitura da queda de 2025 — ela é real em valor nominal, mas parte dela é reestruturação do plano de pagamento e não desconto no imóvel. A Speranzini mexeu no plano três vezes em doze meses: jul e ago/2025 tinham entrada + quatro reforços de R$ 95.000 + 80x; de out a dez/2025 passou a três reforços de R$ 80.000 + 80x; em mar/2026 encurtou o parcelamento para 70x; e de abr/2026 em diante ficou em dois reforços de R$ 100.000 + 70x. O apto 101 ilustra bem: R$ 180.000 + 4 × 95.000 + 80 × 9.250 = R$ 1.300.000 em jul/2025, contra R$ 180.000 + 3 × 80.000 + 80 × 8.500 = R$ 1.100.000 em out/2025 — o comprador paga R$ 200.000 menos, mas um reforço inteiro desapareceu da conta. Com essa ressalva, o desenho da série é claro e igual para todas as unidades: pico em jul-ago/2025, piso em nov/2025 (o 202 caiu 22,2%, de R$ 1.350.000 para R$ 1.050.000), recuperação parcial até abr/2026 e congelamento absoluto de abr a jul/2026 — quatro tabelas seguidas sem um real de diferença em nenhuma unidade. E ninguém voltou ao preço de 2025: de jul/2025 a jul/2026 todas as unidades estão abaixo, entre −4,2% (1302 e 1702) e −13,8% (402). Houve ainda dois descontos pontuais em jun/2026, os dois em unidades que saíram da tabela no mês seguinte: o 101 caiu de R$ 1.100.000 para R$ 930.000 (−15,45%) e o 301 de R$ 1.250.000 para R$ 1.170.000 (−6,40%) — queima dos dois andares mais baixos. O estoque encolheu de 27 unidades em jul/2025 para 19 em jul/2026, mas com movimento nos dois sentidos: cinco unidades entraram na tabela só em abr/2026 (602, 901, 1001, 1401 e 1601), provavelmente distratos, e por isso a linha delas começa vazia. Sobre as fontes: são dez tabelas, Rev. 20 a 55. Onde havia mais de uma tabela do mesmo mês usei sempre a revisão mais alta, descartando as Rev. 28 (dez/2025), 33 (mar/2026), 39 e 43 (abr/2026), 46 (mai/2026), 49 e 50 (jun/2026) e 54 (jul/2026). As tabelas de jul e ago/2025 trazem as duas o número Rev. 20 com datas de revisão diferentes (18/07 e 29/08), e os valores são idênticos nas duas. Faltam set/2025, jan/2026, fev/2026 e ago/2026; set/2025 é a mais importante, porque é dentro desse vão que a queda começou e sem ela não há como datá-la. A série foi conferida de duas formas independentes: as 160 linhas das dez tabelas fecham todas em entrada + reforços + N × parcela = total, e a coluna de jul/2026 bate unidade por unidade com a tabela de vendas que já estava na base do comparativo. Em set/2026 os preços das 14 unidades restantes se repetiram — o congelamento já vai de abril a setembro — e a condição mudou: entrada de R$ 250.000 e 65 parcelas no lugar de 70. Saíram 202, 501 e 502. Ago/2026 não tem tabela na pasta. Em nov/2026 os preços das 15 unidades se repetiram de novo (congelados desde abril) e mudou só a condição: entrada de R$ 280.000 + um reforço de R$ 130.000 em jun/27 + 65 parcelas, no lugar de R$ 250.000 + dois reforços de R$ 100.000 (dez/26 e jun/27). Em dez/2026 os 14 preços restantes seguem os mesmos e a condição também; saiu a 502.", "unidades": {"101": [1300000, 1300000, 1100000, 990000, 1050000, 1050000, 1100000, 1100000, 930000, null, null, null, null], "102": [1300000, 1300000, 1100000, 990000, 1050000, 1050000, 1100000, 1100000, null, null, null, null, null], "201": [1350000, 1350000, 1150000, 1050000, null, null, null, null, null, null, null, null, null], "202": [1350000, 1350000, 1150000, 1050000, 1110000, 1110000, 1170000, 1170000, 1170000, 1170000, null, null, null], "301": [1400000, 1400000, 1200000, 1100000, 1170000, 1170000, 1250000, 1250000, 1170000, null, null, null, null], "402": [1450000, 1450000, 1200000, 1100000, 1170000, 1170000, 1250000, 1250000, 1250000, 1250000, null, null, null], "501": [1480000, 1480000, 1200000, 1200000, 1270000, 1270000, 1360000, 1360000, 1360000, 1360000, null, null, null], "502": [1480000, 1480000, 1200000, 1200000, 1270000, 1270000, 1360000, 1360000, 1360000, 1360000, null, 1360000, null], "601": [1500000, 1500000, 1200000, 1200000, 1270000, 1270000, 1360000, 1360000, 1360000, 1360000, null, null, null], "602": [null, null, null, null, null, null, 1360000, 1360000, 1360000, 1360000, 1360000, 1360000, 1360000], "701": [1500000, 1500000, 1200000, 1200000, null, null, null, null, null, null, null, null, null], "702": [1500000, 1500000, 1200000, 1200000, 1270000, 1270000, null, null, null, null, null, null, null], "801": [1550000, 1550000, 1250000, 1250000, 1330000, 1330000, 1420000, 1420000, 1420000, 1420000, 1420000, 1420000, 1420000], "802": [1550000, 1550000, 1250000, 1250000, 1330000, 1330000, 1420000, 1420000, 1420000, 1420000, 1420000, 1420000, 1420000], "901": [null, null, null, null, null, null, 1463000, 1463000, 1463000, 1463000, 1463000, 1463000, 1463000], "902": [1570000, 1570000, 1250000, 1250000, 1330000, 1330000, 1463000, 1463000, 1463000, 1463000, 1463000, 1463000, 1463000], "1001": [null, null, null, null, null, null, 1463000, 1463000, 1463000, 1463000, 1463000, 1463000, 1463000], "1002": [1600000, 1600000, 1250000, 1250000, 1330000, 1330000, null, null, null, null, null, null, null], "1101": [1650000, 1650000, 1250000, 1250000, 1330000, 1330000, 1463000, 1463000, 1463000, 1463000, 1463000, 1463000, 1463000], "1102": [1650000, 1650000, 1250000, 1250000, 1330000, 1330000, null, null, null, null, null, null, null], "1201": [1700000, 1700000, 1250000, 1250000, 1330000, null, null, null, null, null, null, null, null], "1301": [1700000, 1700000, 1400000, 1400000, 1480000, 1480000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000], "1302": [1700000, 1700000, 1400000, 1400000, 1480000, 1480000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000], "1401": [null, null, null, null, null, null, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000], "1402": [1700000, 1700000, 1400000, 1400000, 1480000, 1480000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000], "1501": [1700000, 1700000, 1400000, 1400000, 1480000, 1480000, null, null, null, null, null, null, null], "1502": [1700000, 1700000, 1400000, 1400000, 1480000, 1480000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000, 1628000], "1601": [null, null, null, null, null, null, 1660000, 1660000, 1660000, 1660000, 1660000, 1660000, 1660000], "1602": [1750000, 1750000, 1400000, 1400000, null, null, null, null, null, null, null, null, null], "1701": [1770000, 1770000, 1450000, 1450000, null, null, null, null, null, null, null, null, null], "1702": [1770000, 1770000, 1450000, 1450000, 1540000, 1540000, 1694000, 1694000, 1694000, 1694000, 1694000, 1694000, 1694000], "1802": [1780000, 1780000, 1450000, 1450000, 1540000, null, null, null, null, null, null, null, null]}},
  "Ed. Edimburgo": {"datas": ["2025-09", "2025-11", "2025-12", "2026-04-02", "2026-04-10", "2026-10", "2026-11"], "fontes": ["Tabela set/2025 – Rev. 31 (01/09)", "Tabela nov/2025 – Rev. 35 (07/11)", "Tabela dez/2025 – Rev. 36 (03/12)", "Tabela abr/2026 – Rev. 41 (02/04)", "Tabela abr/2026 – Rev. 42 (10/04)", "Tabela out/2026", "Tabela nov/2026"], "obs": "Tabela de preço fechado, não indexada (só as parcelas são corrigidas pelo CUB), então cada mudança aqui é decisão de preço da Speranzini. Este é o reajuste mais precisamente datável de todo o material que temos: o preço ficou parado sete meses, de set/2025 até a Rev. 41 de 02/04/2026, e subiu cerca de 10% na Rev. 42 de 10/04/2026 — uma janela de oito dias. Por isso os dois pontos de abril entram na série com data completa em vez de só o mês; sem eles o salto pareceria diluído entre dezembro e abril, quando na verdade foi de uma vez. O aumento foi praticamente linear em toda a tabela, de +9,85% (702 e 705) a +10,11% (o 102), sem tratamento diferente por unidade ou por andar. E enquanto o total ficava congelado, a condição de pagamento endureceu três vezes: set/2025 era entrada de R$ 80.000 + três reforços de R$ 15.000 + 85x de R$ 3.764,71; nov e dez/2025 passaram a entrada de R$ 85.000 + dois reforços de R$ 20.000 + 80x de R$ 4.000; e abr/2026 encurtou para 75x de R$ 4.266,67. Os três dão o mesmo total de R$ 445.000 no apto 102, mas a parcela mensal subiu 13% e um reforço desapareceu — mesmo preço, mais caixa antecipado, exatamente o padrão que a tabela do Ed. Toulouse já mostrava. O estoque caiu de 16 unidades em set/2025 para 10 em abr/2026: saíram 101, 103, 202, 502, 604 e 706. Hoje a tabela de vendas na base do comparativo tem sete, e os valores dela são idênticos aos da Rev. 42 — ou seja, o preço se manteve nos quatro meses seguintes ao reajuste. Ressalvas: as tabelas do Edimburgo não trazem linha de \"mês de referência\" como as do Sunset, só a data da revisão, e foi dela que derivei as datas da série. Faltam out/2025 e jan a mar/2026, mas isso não prejudica a leitura porque a Rev. 41 prova que o preço não se moveu nesse vão; o que falta de verdade é de mai/2026 em diante. Uma correção para o card: o cadastro em DATA traz condicao \"Entrada + 85x\", que era a condição de set/2025 — a tabela vigente é 75x. A série foi conferida de duas formas: as 49 linhas das cinco tabelas fecham todas em entrada + reforços + N × parcela = total, e a Rev. 42 bate unidade por unidade com a tabela de vendas nas sete unidades que restam. Em out/2026 a tabela repetiu os preços da Rev. 44 e só perdeu o apto 702. Em nov/2026 os preços se repetiram; o 705 saiu e o 805, que tinha saído vendido em 23/10, voltou à tabela pelo mesmo preço. A condição mudou: entrada de R$ 100.000 + reforço de R$ 25.000 em jun/27 + 60 parcelas.", "unidades": {"101": [445000, 445000, 445000, null, null, null, null], "102": [445000, 445000, 445000, 445000, 490000, null, null], "103": [445000, null, null, null, null, null, null], "202": [489000, null, null, null, null, null, null], "205": [489000, 489000, 489000, 489000, 538000, 538000, 538000], "206": [489000, 489000, 489000, 489000, 538000, 538000, 538000], "305": [500000, 500000, 500000, 500000, 550000, 550000, 550000], "502": [511000, 511000, 511000, null, null, null, null], "505": [511000, 511000, 511000, 511000, 562000, null, null], "604": [523000, 523000, null, null, null, null, null], "605": [523000, 523000, 523000, 523000, 575000, 575000, 575000], "702": [528000, 528000, 528000, 528000, 580000, null, null], "705": [528000, 528000, 528000, 528000, 580000, 580000, null], "706": [528000, null, null, null, null, null, null], "802": [533000, 533000, 533000, 533000, 586000, null, null], "805": [533000, 533000, 533000, 533000, 586000, 586000, 586000]}},
  "Princess Tower": {"datas": ["2025-08", "2025-10", "2025-11", "2026-02", "2026-04", "2026-11", "2026-12"], "fontes": ["Tabela ago/2025 – Rev. 00 (20/08)", "Tabela out/2025 – Rev. 05 (28/10)", "Tabela nov/2025 – Rev. 07 (25/11)", "Tabela fev/2026 – Rev. 10 (11/02)", "Tabela abr/2026 – Rev. 14 (10/04)", "Tabela nov/2026", "Tabela dez/2026"], "obs": "Tabela de preço fechado, não indexada (só as parcelas são corrigidas pelo CUB). A descoberta mais importante aqui só aparece cruzando com o Ed. Edimburgo: a Rev. 14 do Princess Tower é datada de 10/04/2026, exatamente a mesma data da Rev. 42 do Edimburgo, e as duas trazem o mesmo aumento linear de 10%. Não é coincidência de leitura — foi uma reprecificação de carteira da Speranzini naquele dia. No Princess o +10% é exato em praticamente toda a tabela: 1.200.000 para 1.320.000, 860.000 para 946.000, 750.000 para 825.000, 950.000 para 1.045.000, 1.050.000 para 1.155.000. Antes disso, porém, o movimento tinha sido para baixo, e é aí que a leitura fica interessante. De ago para out/2025 quase toda a tabela caiu: os aptos de final 01 e 02 foram de 870.000 para 800.000 (−8,0%), os de final 03 e 04 de 800.000 para 750.000 (−6,3%) e o 703 caiu 9,5%, de 840.000 para 760.000. Ficou tudo parado em nov/2025, houve recuperação parcial em fev/2026 concentrada nos finais 01 e 02 e nos andares acima do oitavo, e então veio o +10% de abril. O resultado líquido de ago/2025 a abr/2026 é muito desigual e vale olhar unidade por unidade: as coberturas 101 e 102 e os aptos 1503 e 1504 fizeram exatamente +10,0%, porque não participaram da queda de outubro; os finais 01 e 02 dos andares 8 a 14 fizeram entre +11,7% e +17,3%; e os finais 03 e 04 dos andares baixos ficaram de lado ou negativos — o 703 está em −0,5%, o 903 em −1,1% e o 1003 em −1,7%. Ou seja, quem comprou em agosto de 2025 um final 03 de andar baixo tem hoje o mesmo preço de tabela ou menos, enquanto quem comprou um final 01 de andar alto acumulou 17%. Três tipologias convivem na mesma tabela: o grosso é de 118 m², e os aptos 101 (183,91 m²) e 102 (177,93 m²) são as unidades com cobertura aberta adicional, o que explica partirem de 1.200.000 enquanto o resto começa entre 750.000 e 950.000. O parcelamento encurtou de 80x para 75x na Rev. 14 e o cronograma de reforços foi antecipado em seis meses: na Rev. 00 os seis reforços iam de jun/2027 a dez/2029, na Rev. 14 vão de dez/2026 a jun/2029. Somado ao +10%, é mais dinheiro e mais cedo. O estoque caiu de 50 unidades em ago/2025 para 38 em abr/2026, e a tabela de vendas atual tem 37 — saiu o 204. O apto 1402 saiu da tabela entre ago e out/2025 e voltou em fev/2026 pelo mesmo preço do 1401, daí o vão na linha dele. Sobre as fontes: foram oito arquivos, sete únicos, porque a Rev. 02 veio duas vezes (arquivos idênticos byte a byte). Descartei a Rev. 02 de 07/10 em favor da Rev. 05 de 28/10 — mesmo mês, valores idênticos, só com unidades vendidas a menos — e a Rev. 10 de 02/02 em favor da Rev. 10 de 11/02, cuja única diferença é a volta do 1402. Faltam set/2025, dez/2025, jan/2026, mar/2026 e tudo de mai/2026 em diante; como a tabela de vendas vigente é idêntica à Rev. 14, o preço não se moveu nos quatro meses seguintes ao reajuste. A série foi conferida de duas formas: as 190 linhas das sete tabelas fecham em entrada + reforços + N × parcela = total, e a coluna de abr/2026 bate 37 de 37 unidades com a tabela de vendas do comparativo. Em nov/2026 (a série pula de abr para nov, porque as tabelas de jul e set/2026 repetiram os preços de abril) os 32 preços restantes continuam os de abril; desde abril saíram 204, 804, 1202 e 1402 e, de set para nov, 701 e 1003. A condição passou de 6 reforços semestrais (dez/26 a jun/29) para 5 (jun/27 a jun/29), maiores — R$ 36.000 nos finais 01 e 02, R$ 30.000 nos 03 e 04 —, com a mesma soma. Em dez/2026 os 30 preços restantes seguem os mesmos; saíram a 703 e a 1302.", "unidades": {"101": [1200000, 1200000, 1200000, 1200000, 1320000, 1320000, 1320000], "102": [1200000, 1200000, 1200000, 1200000, 1320000, 1320000, 1320000], "201": [870000, 800000, 800000, 860000, 946000, 946000, 946000], "202": [870000, 800000, 800000, 860000, 946000, 946000, 946000], "203": [800000, 750000, 750000, 750000, 825000, 825000, 825000], "204": [800000, 750000, 750000, 750000, 825000, null, null], "301": [872000, 800000, 800000, 860000, 946000, 946000, 946000], "302": [872000, 800000, 800000, 860000, 946000, 946000, 946000], "303": [805000, 760000, 760000, 760000, 836000, 836000, 836000], "304": [805000, 760000, 760000, 760000, 836000, 836000, 836000], "401": [875000, 800000, 800000, 860000, 946000, 946000, 946000], "403": [807000, 760000, 760000, 760000, 836000, 836000, 836000], "404": [807000, 760000, 760000, 760000, 836000, 836000, 836000], "501": [877000, 800000, 800000, 860000, 946000, 946000, 946000], "502": [877000, 800000, 800000, 860000, null, null, null], "504": [809000, null, null, null, null, null, null], "601": [889000, 800000, 800000, 860000, 946000, 946000, 946000], "602": [889000, 800000, 800000, null, null, null, null], "603": [815000, 760000, 760000, 760000, 836000, 836000, 836000], "604": [815000, null, null, null, null, null, null], "701": [890000, 800000, 800000, 860000, 946000, null, null], "702": [890000, null, null, null, null, null, null], "703": [840000, 760000, 760000, 760000, 836000, 836000, null], "704": [840000, 760000, null, null, null, null, null], "802": [891000, 850000, 850000, 950000, 1045000, 1045000, 1045000], "803": [850000, 800000, 800000, 800000, 880000, 880000, 880000], "804": [850000, 800000, 800000, 800000, 880000, null, null], "901": [900000, 850000, 850000, 950000, 1045000, 1045000, 1045000], "902": [900000, 850000, 850000, null, null, null, null], "903": [890000, 800000, 800000, 800000, 880000, 880000, 880000], "904": [890000, 800000, null, null, null, null, null], "1001": [905000, 850000, 850000, 950000, 1045000, 1045000, 1045000], "1002": [905000, null, null, null, null, null, null], "1003": [895000, 800000, 800000, 800000, 880000, null, null], "1004": [895000, null, null, null, null, null, null], "1101": [910000, 910000, 910000, 970000, 1067000, 1067000, 1067000], "1103": [905000, 850000, 850000, 850000, 935000, 935000, 935000], "1104": [905000, 850000, 850000, 850000, null, null, null], "1201": [920000, 920000, 920000, 980000, 1078000, 1078000, 1078000], "1202": [920000, 920000, 920000, 980000, 1078000, null, null], "1203": [910000, 850000, 850000, 850000, 935000, 935000, 935000], "1301": [950000, 950000, 950000, 990000, 1089000, 1089000, 1089000], "1302": [950000, 950000, 950000, 990000, 1089000, 1089000, null], "1303": [920000, 850000, 850000, 850000, 935000, 935000, 935000], "1304": [920000, 850000, 850000, null, null, null, null], "1401": [980000, 980000, 980000, 995000, 1095000, 1095000, 1095000], "1402": [980000, null, null, 995000, 1095000, null, null], "1403": [940000, 950000, 950000, 950000, 1045000, 1045000, 1045000], "1503": [1050000, 1050000, 1050000, 1050000, 1155000, 1155000, 1155000], "1504": [1050000, 1050000, 1050000, 1050000, 1155000, 1155000, 1155000]}},
  "Lago di Garda": {"datas": ["2025-01", "2026-06"], "fontes": ["Lista de lotes jan/2025", "Lista de lotes jun/2026"], "obs": "ATENÇÃO: esta é a única série do comparativo com só dois pontos, e é de propósito. Recebi cinco listas do Lago di Garda (jan/2025, out/2025, mar/2026, abr/2026 e jun/2026) e só consegui validar duas delas; as outras três entrariam com preço errado por lote, então ficaram fora. O que valida jan/2025: a soma dos 97 lotes que extraí dá R$ 58.731.557,00, exatamente o total impresso no próprio documento, sem um centavo de diferença. O que valida jun/2026: ela é a base da tabela de vendas que já está no comparativo, e obedece à regra de preço R$ 1.250,00 por m² com piso de R$ 450.000,00 em 85 dos 86 lotes (a única exceção é o lote 32, que ficou em R$ 449.650 sem o piso). Por que descartei out/2025, mar/2026 e abr/2026: nenhuma das três traz total declarado, logo não há como conferir, e as três têm a coluna de valor desalinhada em relação ao número do lote na extração do PDF. Em abr/2026 dá para ver os valores trocando de lugar comparando com mar/2026 — o lote 20 aparece com R$ 621.200 e o 23 com R$ 706.500, exatamente invertidos entre as duas tabelas — e o lote 1 exibe o texto \"ABR.26\" no lugar do valor. Em out/2025 o lote 64 aparece com R$ 686.800, que é o valor do lote 63 em janeiro, e o lote 86 (1.005,87 m²) sai a R$ 582 por m², um terço do resto da tabela. Usar esses meses seria atribuir a cada lote o preço do vizinho, e num material que vai para cliente isso não é aceitável. Agora o que os dois pontos válidos mostram, que é a informação importante: o preço CAIU cerca de 20% em dezessete meses. Um lote padrão de 350 m² saiu de R$ 565.600 para R$ 450.000, −20,0% na média dos 47 lotes dessa faixa; entre 356 e 420 m² a queda média é de 21,3% em 32 lotes; e acima de 420 m², onde o piso não pega, 21,1% em 7 lotes. O 53, de 480,38 m², foi de R$ 767.600 para R$ 600.475. A mediana do R$/m² caiu de 1.616 para 1.286. E não foi só o número que mudou, foi a lógica de precificação: até mar/2026 as listas traziam valores em faixas por área, com a matrícula de cada lote e coluna \"VALOR TOTAL\" ou \"VALOR LOTE\"; o documento de jun/2026 se chama \"LOTES LAGO Di GARDA\", a coluna virou \"Investimento\", a matrícula desapareceu e o preço passou a ser uma conta única de R$ 1.250 por m². Junto disso o financiamento direto foi de 60x em jan/2025 para até 120x, que é o que o card já registra. Ou seja, a leitura não é reajuste negativo: é liquidação de estoque, com preço menor e prazo dobrado. Para melhorar esta série basta qualquer lista do Lago que traga total declarado, como a de jan/2025 — ou as mesmas de out/2025, mar e abr/2026 em Excel ou CSV em vez de PDF, porque o problema está na extração, não nos dados.", "unidades": {"1": [565600, 450000], "2": [565600, 450000], "3": [565600, 450000], "4": [565600, 450000], "5": [565600, 450000], "6": [565600, 450000], "7": [565600, 450000], "8": [565600, 450000], "9": [565600, 450000], "10": [565600, null], "11": [643370, null], "12": [626200, 480562], "13": [585800, 453812], "14": [565600, 450000], "15": [565600, 450000], "16": [565600, 450000], "17": [565600, 450000], "18": [565600, 450000], "19": [565600, 450000], "20": [656500, 535162], "21": [666600, 515187], "22": [565600, 450000], "23": [565600, 450000], "24": [565600, 450000], "25": [565600, 450000], "26": [565600, 450000], "27": [565600, 450000], "28": [565600, 450000], "29": [545400, 450000], "30": [531502, null], "31": [535300, 450000], "32": [565600, 449650], "33": [565600, 462250], "34": [666600, 516750], "35": [676700, null], "36": [676700, 525000], "37": [676700, 525000], "38": [676700, 525000], "39": [676700, 525000], "40": [656500, 508950], "41": [531260, 450000], "42": [757500, 581625], "43": [565600, 450000], "44": [560000, 450000], "45": [565600, 450000], "46": [565600, 450000], "47": [565600, 450000], "48": [565600, 450000], "49": [565600, 450000], "50": [565600, 450000], "51": [545400, 468000], "52": [595900, 467500], "53": [767600, 600475], "54": [565600, 450000], "55": [565600, 450000], "56": [565600, 450000], "57": [565600, null], "58": [560000, null], "59": [565600, 450000], "60": [565600, 450000], "61": [549440, 450000], "62": [545400, 487500], "63": [686800, 545187], "64": [565600, 450000], "65": [565600, 450000], "66": [565600, 450000], "67": [757500, 612500], "68": [676700, 525000], "69": [565600, null], "70": [727200, 563625], "71": [565600, 450000], "72": [565600, 450000], "73": [560000, null], "74": [565600, 450000], "75": [565600, 450000], "76": [545400, null], "77": [606000, 490000], "78": [600000, null], "79": [606000, 490000], "80": [606000, 490000], "81": [585800, 455000], "82": [585800, 455000], "83": [585800, 455000], "84": [585800, 453075], "85": [686800, 535562], "86": [1625485, null], "87": [535300, 450000], "88": [606000, 470475], "89": [626200, 486150], "90": [626200, 486150], "91": [626200, 486150], "92": [626200, 486150], "93": [626200, 486150], "94": [626200, 486150], "95": [626200, 486150], "96": [626200, 486150], "97": [626200, 486150]}},
   "Vista 43 - 2 dormitórios": {
      "datas": [
        "2026-09",
        "2026-10",
        "2026-11",
        "2026-12"
      ],
      "fontes": [
        "Tabela zero 09-26 (lista de espera)",
        "Tabela 09-26 com o CUB de out/2026 (+0,41%)",
        "Tabela 09-26 com o CUB de nov/2026 (+0,35%)",
        "Tabela de lançamento dez/2026 (17/12)"
      ],
      "obs": "Unidades de 2 dormitórios do Vista 43, 8 das 59 da tabela — uma de cada área distinta, para a amostra cobrir a planta inteira (79,02 m², 79,27 m², 79,81 m², 80,06 m², 80,10 m², 86,57 m², 86,80 m², 88,32 m²). Base: o valor total da condição padrão, a mesma dos cards e a mesma regra das outras séries. O segundo ponto, out/2026, é a mesma tabela com o CUB de outubro: todas as unidades subiram exatamente 0,4141%, sem reprecificação. As da amostra que saíram da tabela ficam sem valor nesse mês. Vale lembrar que são preços referenciais: o empreendimento ainda não está disponível para comercialização. O terceiro ponto, nov/2026, é a mesma tabela com o CUB de novembro: todas subiram exatamente 0,3465%, de novo sem reprecificação. O quarto, dez/2026, é a tabela zero de dezembro: todas subiram exatamente 0,3899%, o CUB do mês, sem reprecificação; a L1003 saiu da tabela. Em 17/12/2026 o ponto de dez/2026 passou a ser a tabela de lançamento, que substituiu a tabela zero do mês: as unidades que já estavam subiram 3,5% (algumas 6,605%), e as que voltaram à tabela ganharam o valor de dezembro.",
      "unidades": {
        "L3103": [
          972081.73,
          976106.84,
          979488.79,
          1017723.49
        ],
        "L1003": [
          886988.05,
          890660.81,
          893746.71,
          928634.44
        ],
        "L3102": [
          978886.1,
          982939.38,
          986345,
          1024847.33
        ],
        "L1002": [
          893163.57,
          896861.9,
          899969.29,
          935099.92
        ],
        "L1001": [
          895123.54,
          898829.99,
          901944.2,
          937151.92
        ],
        "L1004": [
          956845.75,
          960807.77,
          964136.71,
          1001772.13
        ],
        "L1901": [
          1028887.97,
          1033148.29,
          1036727.87,
          1077196.92
        ],
        "L3404": [
          1077429.58,
          null,
          null,
          null
        ]
      }
    },
   "Vista 43 - Studios": {
      "datas": [
        "2026-09",
        "2026-10",
        "2026-11",
        "2026-12"
      ],
      "fontes": [
        "Tabela zero 09-26 (lista de espera)",
        "Tabela 09-26 com o CUB de out/2026 (+0,41%)",
        "Tabela 09-26 com o CUB de nov/2026 (+0,35%)",
        "Tabela de lançamento dez/2026 (17/12)"
      ],
      "obs": "Studios do Vista 43, 5 dos 55 do tipo — uma unidade de cada área distinta (26,85 m², 27,67 m², 29,53 m², 37,14 m², 40,26 m²). Base: o valor total da condição padrão, a mesma dos cards. As unidades com terraço ficam de fora, como nos cards. O segundo ponto, out/2026, é a mesma tabela com o CUB de outubro: todas as unidades subiram exatamente 0,4141%, sem reprecificação. As da amostra que saíram da tabela ficam sem valor nesse mês. Em nov/2026 nenhuma das cinco estava mais na tabela, então a amostra ganhou a S1205 (26,85 m², com vaga) e a S1311 (40,26 m²), com os valores de outubro e novembro. O terceiro ponto, nov/2026, é a mesma tabela com o CUB de novembro: todas subiram exatamente 0,3465%, de novo sem reprecificação. O quarto, dez/2026, é a tabela zero de dezembro: todas subiram exatamente 0,3899%, o CUB do mês, sem reprecificação. Em 17/12/2026 o ponto de dez/2026 passou a ser a tabela de lançamento, que substituiu a tabela zero do mês: as unidades que já estavam subiram 3,5% (algumas 6,605%), e as que voltaram à tabela ganharam o valor de dezembro.",
      "unidades": {
        "S1004": [
          288402.51,
          null,
          null,
          null
        ],
        "S1002": [
          297210.33,
          298440.99,
          null,
          311165.12
        ],
        "S3005": [
          402312.93,
          null,
          null,
          null
        ],
        "S1112": [
          407467.89,
          null,
          null,
          null
        ],
        "S1010": [
          433729.18,
          null,
          null,
          454093.89
        ],
        "S1205": [
          null,
          352205.23,
          353425.53,
          378238.27
        ],
        "S1311": [
          null,
          446393.15,
          447939.78,
          479388.03
        ]
      }
    },
   "Vista 43 - Loft Duplex": {
      "datas": [
        "2026-09",
        "2026-10",
        "2026-11",
        "2026-12"
      ],
      "fontes": [
        "Tabela zero 09-26 (lista de espera)",
        "Tabela 09-26 com o CUB de out/2026 (+0,41%)",
        "Tabela 09-26 com o CUB de nov/2026 (+0,35%)",
        "Tabela de lançamento dez/2026 (17/12)"
      ],
      "obs": "Loft duplex do Vista 43, 4 dos 28 do tipo — uma unidade de cada área distinta (46,84 m², 48,83 m², 50,32 m², 50,64 m²). Base: o valor total da condição padrão, a mesma dos cards. As unidades com terraço ficam de fora, como nos cards. O segundo ponto, out/2026, é a mesma tabela com o CUB de outubro: todas as unidades subiram exatamente 0,4141%, sem reprecificação. As da amostra que saíram da tabela ficam sem valor nesse mês. O terceiro ponto, nov/2026, é a mesma tabela com o CUB de novembro: todas subiram exatamente 0,3465%, de novo sem reprecificação. O quarto, dez/2026, é a tabela zero de dezembro: todas subiram exatamente 0,3899%, o CUB do mês, sem reprecificação; a S2208 voltou à tabela com o valor da tabela zero corrigido pelo CUB (+1,15% sobre setembro). Em 17/12/2026 o ponto de dez/2026 passou a ser a tabela de lançamento, que substituiu a tabela zero do mês: as unidades que já estavam subiram 3,5% (algumas 6,605%), e as que voltaram à tabela ganharam o valor de dezembro.",
      "unidades": {
        "S1804": [
          504237.73,
          506325.63,
          508079.91,
          527912.99
        ],
        "S1802": [
          523323.62,
          525490.55,
          527311.24,
          547895.02
        ],
        "S2208": [
          547678.05,
          null,
          null,
          573392.95
        ],
        "S1801": [
          541655.49,
          null,
          null,
          null
        ]
      }
    },
  "Tulum - Studios": {
   datas: ["2026-09","2026-10","2026-11","2026-12"],
   fontes: ["Tabela set/2026 · tabela 00 (lançamento)","Tabela out/2026 · situação de 19/10","Tabela nov/2026","Tabelas de 30/11 e 11/12/2026"],
   obs: "Studios de 1 dormitório do Tulum, 9 das 42 disponíveis. Base: o total em 72x, a mesma dos cards e a mesma regra das outras séries (o total da condição principal). Só existe um levantamento até agora — a tabela 00, de lançamento, de setembro/2026 —, então ainda não há variação para medir: a aba compara a mesma unidade entre tabelas e precisa de dois pontos. O empreendimento entra na comparação quando chegar a tabela de outubro. A amostra não é a tabela inteira: são unidades escolhidas para cobrir todas as áreas do tipo, os extremos de preço e o maior espalhamento de andares, do jeito que as outras séries longas fazem. Preço de tabela fechada com uma vaga inclusa; o total não é indexado ao CUB, só as parcelas. Em out/2026 (situação de 19/10) os preços se repetiram em todas as unidades. Em nov/2026 nenhum studio mudou de preço, e na tabela de 30/11/2026 também não (só saiu a 1402, que estava reservada).",
   unidades: {
    "504": [368501.4,368501.4,368501.4,368501.4],
    "505": [523307.96,523307.96,523307.96,523307.96],
    "609": [388108.26,388108.26,388108.26,388108.26],
    "709": [391950.91,391950.91,391950.91,391950.91],
    "809": [395793.57,395793.57,395793.57,395793.57],
    "1009": [399636.22,399636.22,399636.22,399636.22],
    "1103": [398146.56,398146.56,398146.56,398146.56],
    "1302": [518255.84,518255.84,518255.84,518255.84],
    "1408": [415006.85,415006.85,415006.85,415006.85]
   }
  },
  "Tulum - 2 dormitórios": {
   datas: ["2026-09","2026-10","2026-11","2026-12"],
   fontes: ["Tabela set/2026 · tabela 00 (lançamento)","Tabela out/2026 · situação de 19/10","Tabela nov/2026","Tabelas de 30/11 e 11/12/2026"],
   obs: "Apartamentos de 2 dormitórios do Tulum, 5 dos 14 disponíveis. Base: o total em 72x, a mesma dos cards e a mesma regra das outras séries (o total da condição principal). Só existe um levantamento até agora — a tabela 00, de lançamento, de setembro/2026 —, então ainda não há variação para medir: a aba compara a mesma unidade entre tabelas e precisa de dois pontos. O empreendimento entra na comparação quando chegar a tabela de outubro. A amostra não é a tabela inteira: são unidades escolhidas para cobrir todas as áreas do tipo, os extremos de preço e o maior espalhamento de andares, do jeito que as outras séries longas fazem. Preço de tabela fechada com uma vaga inclusa; o total não é indexado ao CUB, só as parcelas. Em out/2026 (situação de 19/10) entraram na série 506, 602 e 607, as três que subiram de preço (+10,84%, +10,84% e +2,41%), e a 1401, que entrou na tabela; as cinco originais ficaram iguais e a 707 saiu da tabela em 30/09. Em nov/2026 só a 701 mudou: +10,84%, a mesma alta que a 506 e a 602 tiveram em outubro — por isso ela entrou na amostra, com o valor de outubro. Na tabela de 30/11/2026 só a 1102, reservada, mudou: +2,41% (R$ 653.350,48 para R$ 669.093,86); entrou na amostra pelo mesmo motivo, com o valor de novembro.",
   unidades: {
    "507": [630213.8,630213.8,630213.8,630213.8],
    "707": [588758.03,null,null,null],
    "806": [656349.22,656349.22,656349.22,656349.22],
    "1007": [600302.3,600302.3,600302.3,600302.3],
    "1406": [688210.83,688210.83,688210.83,688210.83],
    "506": [700221.2,776148.8,776148.8,776148.8],
    "602": [628460.94,696607.3,696607.3,696607.3],
    "607": [569268.57,582985.89,582985.89,582985.89],
    "1401": [null,674728.92,674728.92,674728.92],
    "701": [null,574904.9,637243.98,637243.98],
    "1102": [null,null,653350.48,669093.86]
   }
  },
  "Amani 53": {
   datas: ["2026-08"],
   fontes: ["Planilha de reservas r01 (27/08/2026)"],
   obs: "Os oito apartamentos disponíveis ou reservados do Amani 53, do 401 ao 1101 — a tabela inteira, porque é pequena. Base: o valor de venda, que é o mesmo à vista ou financiado. Só existe um levantamento até agora — a planilha r01 de 27/08/2026 —, então ainda não há variação para medir: a aba compara a mesma unidade entre tabelas e precisa de dois pontos. O empreendimento entra na comparação quando chegar a próxima tabela.",
   unidades: {
    "401": [2359710.83],
    "501": [2379710.83],
    "601": [2389710.83],
    "701": [2399710.83],
    "801": [2409710.83],
    "901": [2419710.83],
    "1001": [2515419.01],
    "1101": [2535419.01]
   }
  },
  "Villaggio Treviso": {
   datas: ["2026-09"],
   fontes: ["Tabela de lotes set/2026 (site da Alfablu)"],
   obs: "Os 38 lotes disponíveis do Villaggio Treviso — a tabela inteira. Base: o valor de tabela, que é o do parcelamento (a mesma regra das outras séries: o total da condição principal). Só existe um levantamento até agora — a tabela de setembro/2026 —, então ainda não há variação para medir: a aba compara o mesmo lote entre tabelas e precisa de dois pontos. O empreendimento entra na comparação quando chegar a próxima tabela.",
   unidades: {
    "1": [525000],
    "2": [525000],
    "3": [525000],
    "4": [525000],
    "6": [525000],
    "7": [705500],
    "8": [705500],
    "11": [454500],
    "12": [449500],
    "13": [444000],
    "16": [477000],
    "17": [536500],
    "18": [550000],
    "21": [550000],
    "22": [550000],
    "23": [550000],
    "24": [550000],
    "27": [536500],
    "28": [536500],
    "29": [550000],
    "32": [550000],
    "33": [550000],
    "34": [550000],
    "37": [550000],
    "38": [536500],
    "39": [565500],
    "42": [560500],
    "43": [558500],
    "44": [556500],
    "48": [548500],
    "49": [548000],
    "50": [546000],
    "53": [541000],
    "54": [549000],
    "55": [837500],
    "58": [440500],
    "59": [454000],
    "60": [488500]
   }
  },
  "Criatto - 2 suítes": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela de vendas out/2026"
    ],
    "obs": "Apartamentos de 2 suítes do Criatto, todas as unidades da tabela de outubro/2026. Base: o valor até as chaves, a mesma dos cards. Só existe um levantamento até agora, então ainda não há variação para medir: a aba compara a mesma unidade entre tabelas e precisa de dois pontos. O empreendimento entra na comparação quando chegar a próxima tabela.",
    "unidades": {
      "501": [
        1068108.43
      ],
      "503": [
        1030414.91
      ],
      "504": [
        1051443.78
      ],
      "603": [
        1038658.23
      ],
      "703": [
        1046967.49
      ],
      "704": [
        1068334.18
      ],
      "803": [
        1055343.23
      ],
      "804": [
        1076880.85
      ],
      "903": [
        1063785.98
      ],
      "1104": [
        1102933.3
      ],
      "1203": [
        1089521.63
      ],
      "1204": [
        1111756.77
      ],
      "1303": [
        1098237.81
      ],
      "1304": [
        1120650.82
      ],
      "1403": [
        1107023.71
      ],
      "1404": [
        1129616.03
      ],
      "1503": [
        1115879.9
      ],
      "1504": [
        1138652.96
      ],
      "1603": [
        1124806.94
      ],
      "1604": [
        1147762.18
      ],
      "1704": [
        1156944.28
      ],
      "1803": [
        1142875.84
      ],
      "1804": [
        1166199.83
      ],
      "1903": [
        1152018.84
      ],
      "1904": [
        1175529.43
      ],
      "2004": [
        1184933.67
      ],
      "2103": [
        1170524.87
      ],
      "2104": [
        1194413.14
      ],
      "2203": [
        1191636.29
      ],
      "2204": [
        1191636.29
      ],
      "2303": [
        1219674.79
      ],
      "2304": [
        1219674.79
      ],
      "2401": [
        1256598.15
      ],
      "2403": [
        1261732.54
      ],
      "2404": [
        1219674.79
      ],
      "2501": [
        1326409.16
      ],
      "2503": [
        1331828.79
      ],
      "2504": [
        1331828.79
      ]
    }
  },
  "Criatto - 3 suítes": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela de vendas out/2026"
    ],
    "obs": "Apartamentos de 3 suítes do Criatto, todas as unidades da tabela de outubro/2026. Base: o valor até as chaves, a mesma dos cards. Só existe um levantamento até agora, então ainda não há variação para medir: a aba compara a mesma unidade entre tabelas e precisa de dois pontos. O empreendimento entra na comparação quando chegar a próxima tabela.",
    "unidades": {
      "602": [
        1386006.04
      ],
      "702": [
        1397094.09
      ]
    }
  },
  "Estanislau Park": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela Marini out/2026 · Torre B"
    ],
    "obs": "As 13 unidades da Torre B do Estanislau Park na tabela de outubro/2026. Base: o valor de tabela, o mesmo do card. Só existe um levantamento até agora, então ainda não há variação para medir: a aba compara a mesma unidade entre tabelas e precisa de dois pontos.",
    "unidades": {
      "203": [
        432000
      ],
      "208": [
        432000
      ],
      "304": [
        435000
      ],
      "403": [
        441000
      ],
      "404": [
        441000
      ],
      "407": [
        441000
      ],
      "508": [
        445000
      ],
      "607": [
        450000
      ],
      "701": [
        617000
      ],
      "703": [
        457000
      ],
      "704": [
        457000
      ],
      "705": [
        577000
      ],
      "706": [
        577000
      ]
    }
  },
  "Hannover": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela Marini out/2026"
    ],
    "obs": "As 6 unidades do Residencial Hannover na tabela de outubro/2026. Base: o valor de tabela, o mesmo do card. Só existe um levantamento até agora, então ainda não há variação para medir: a aba compara a mesma unidade entre tabelas e precisa de dois pontos.",
    "unidades": {
      "1402": [
        450000
      ],
      "1403": [
        450000
      ],
      "1406": [
        448000
      ],
      "1408": [
        579000
      ],
      "1503": [
        453000
      ],
      "1507": [
        454000
      ]
    }
  },
  "Scire Fortaleza": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela Scire out/2026"
    ],
    "obs": "As 11 unidades do Scire Fortaleza (Blocos A e B) na tabela de outubro/2026; a chave de cada série é o apto seguido do bloco (1506A, 1506B). Base: o valor de tabela, o mesmo do card. Só existe um levantamento até agora, então ainda não há variação para medir: a aba compara a mesma unidade entre tabelas e precisa de dois pontos.",
    "unidades": {
      "1405B": [
        449000
      ],
      "1506B": [
        520000
      ],
      "1508B": [
        429000
      ],
      "1301A": [
        557000
      ],
      "1401A": [
        560000
      ],
      "1501A": [
        563000
      ],
      "1505A": [
        466000
      ],
      "1506A": [
        520000
      ],
      "1606A": [
        520000
      ],
      "1706A": [
        474000
      ],
      "1708A": [
        439000
      ]
    }
  },
  "Norden": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela Scire out/2026"
    ],
    "obs": "As 14 unidades do Norden (Blocos B e C) na tabela de outubro/2026; a chave de cada série é o apto seguido do bloco (602B, 602C). Base: o valor de tabela, o mesmo do card. Só existe um levantamento até agora, então ainda não há variação para medir.",
    "unidades": {
      "602B": [
        459000
      ],
      "702B": [
        514000
      ],
      "706B": [
        513000
      ],
      "102C": [
        439000
      ],
      "202C": [
        443000
      ],
      "302C": [
        500000
      ],
      "402C": [
        503000
      ],
      "502C": [
        506000
      ],
      "503C": [
        497000
      ],
      "602C": [
        509000
      ],
      "603C": [
        500000
      ],
      "702C": [
        512000
      ],
      "703C": [
        503000
      ],
      "803C": [
        527000
      ]
    }
  },
  "Solare - 1 dormitório": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela Scire out/2026"
    ],
    "obs": "Unidades de 1 dormitório do Solare na tabela de outubro/2026, inclusive as reservadas. Base: o valor de tabela, o mesmo do card. Só existe um levantamento até agora, então ainda não há variação para medir.",
    "unidades": {
      "407": [
        299000
      ],
      "705": [
        338000
      ],
      "707": [
        340000
      ],
      "805": [
        343000
      ],
      "807": [
        343000
      ],
      "905": [
        349000
      ],
      "907": [
        349000
      ],
      "1005": [
        354000
      ],
      "1105": [
        360000
      ],
      "1107": [
        360000
      ],
      "1205": [
        365000
      ],
      "1207": [
        365000
      ]
    }
  },
  "Solare - 2 dormitórios": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela Scire out/2026"
    ],
    "obs": "Unidades de 2 dormitórios do Solare na tabela de outubro/2026, inclusive as reservadas. Base: o valor de tabela, o mesmo do card. Só existe um levantamento até agora, então ainda não há variação para medir.",
    "unidades": {
      "101": [
        458000
      ],
      "201": [
        463000
      ],
      "202": [
        463000
      ],
      "211": [
        463000
      ],
      "212": [
        463000
      ],
      "412": [
        500000
      ],
      "501": [
        504000
      ],
      "502": [
        504000
      ],
      "508": [
        429000
      ],
      "601": [
        507000
      ],
      "602": [
        507000
      ],
      "608": [
        439000
      ],
      "611": [
        507000
      ],
      "612": [
        507000
      ],
      "701": [
        510000
      ],
      "702": [
        510000
      ],
      "706": [
        457000
      ],
      "708": [
        457000
      ],
      "709": [
        396000
      ],
      "712": [
        510000
      ],
      "803": [
        399000
      ],
      "804": [
        432000
      ],
      "806": [
        462000
      ],
      "809": [
        416000
      ],
      "1203": [
        451000
      ],
      "1204": [
        457000
      ],
      "1206": [
        482000
      ],
      "1208": [
        482000
      ],
      "1209": [
        452000
      ]
    }
  },
  "Terrasse - 1 dormitório": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela Scire out/2026"
    ],
    "obs": "Unidades de 1 dormitório do Terrasse na tabela de outubro/2026. Base: o valor de tabela, o mesmo do card. Só existe um levantamento até agora, então ainda não há variação para medir.",
    "unidades": {
      "1408": [
        359000
      ]
    }
  },
  "Terrasse - 2 dormitórios": {
    "datas": [
      "2026-10"
    ],
    "fontes": [
      "Tabela Scire out/2026"
    ],
    "obs": "Unidades de 2 dormitórios do Terrasse na tabela de outubro/2026. Base: o valor de tabela, o mesmo do card. Só existe um levantamento até agora, então ainda não há variação para medir.",
    "unidades": {
      "104": [
        419000
      ],
      "506": [
        439000
      ],
      "606": [
        538000
      ],
      "806": [
        544000
      ],
      "1002": [
        520000
      ],
      "1004": [
        530000
      ],
      "1006": [
        548000
      ],
      "1010": [
        548000
      ],
      "1101": [
        550000
      ],
      "1102": [
        536000
      ],
      "1104": [
        536000
      ],
      "1110": [
        550000
      ],
      "1202": [
        541000
      ],
      "1204": [
        541000
      ],
      "1205": [
        561000
      ],
      "1304": [
        544000
      ],
      "1305": [
        564000
      ],
      "1306": [
        564000
      ],
      "1405": [
        567000
      ],
      "1406": [
        567000
      ],
      "1410": [
        567000
      ],
      "1502": [
        560000
      ],
      "1504": [
        562000
      ],
      "1505": [
        572000
      ],
      "1506": [
        572000
      ],
      "1510": [
        572000
      ],
      "1602": [
        566000
      ],
      "1610": [
        575000
      ]
    }
  },
  "Vangard - Studio": {
    "datas": [
      "2026-11"
    ],
    "fontes": [
      "Tabela Scire nov/2026 (tabela zero)"
    ],
    "obs": "Unidades do Vangard (studio) na tabela de novembro/2026, a tabela zero do lançamento. Base: o valor de tabela, o mesmo do card e das duas condições. Só existe um levantamento até agora, então ainda não há variação para medir.",
    "unidades": {
      "106": [
        257000
      ],
      "109": [
        257000
      ],
      "206": [
        257000
      ],
      "209": [
        257000
      ],
      "306": [
        260000
      ],
      "309": [
        260000
      ],
      "406": [
        260000
      ],
      "409": [
        260000
      ],
      "506": [
        263000
      ],
      "509": [
        263000
      ],
      "606": [
        263000
      ],
      "609": [
        263000
      ],
      "706": [
        266000
      ],
      "709": [
        266000
      ],
      "806": [
        266000
      ],
      "809": [
        266000
      ],
      "906": [
        269000
      ],
      "909": [
        269000
      ],
      "1006": [
        269000
      ],
      "1009": [
        269000
      ],
      "1106": [
        272000
      ],
      "1109": [
        272000
      ],
      "1206": [
        272000
      ],
      "1209": [
        272000
      ],
      "1306": [
        272000
      ],
      "1309": [
        272000
      ],
      "1406": [
        282000
      ],
      "1506": [
        285000
      ],
      "1509": [
        285000
      ],
      "1606": [
        285000
      ],
      "1609": [
        285000
      ],
      "1706": [
        287000
      ],
      "1709": [
        287000
      ],
      "1806": [
        287000
      ],
      "1809": [
        287000
      ],
      "1904": [
        297000
      ]
    }
  },
  "Vangard - 1 dormitório": {
    "datas": [
      "2026-11"
    ],
    "fontes": [
      "Tabela Scire nov/2026 (tabela zero)"
    ],
    "obs": "Unidades do Vangard (1 quarto) na tabela de novembro/2026, a tabela zero do lançamento. Base: o valor de tabela, o mesmo do card e das duas condições. Só existe um levantamento até agora, então ainda não há variação para medir.",
    "unidades": {
      "107": [
        316000
      ],
      "108": [
        326000
      ],
      "207": [
        319000
      ],
      "208": [
        329000
      ],
      "307": [
        322000
      ],
      "308": [
        332000
      ],
      "407": [
        325000
      ],
      "408": [
        335000
      ],
      "507": [
        328000
      ],
      "508": [
        328000
      ],
      "607": [
        331000
      ],
      "608": [
        330000
      ],
      "707": [
        334000
      ],
      "807": [
        337000
      ],
      "1007": [
        349000
      ],
      "1008": [
        355000
      ],
      "1107": [
        353000
      ],
      "1108": [
        358000
      ],
      "1207": [
        355000
      ],
      "1208": [
        360000
      ],
      "1307": [
        357000
      ],
      "1308": [
        362000
      ],
      "1407": [
        359000
      ],
      "1408": [
        364000
      ],
      "1507": [
        361000
      ],
      "1508": [
        366000
      ],
      "1607": [
        363000
      ],
      "1608": [
        368000
      ],
      "1707": [
        365000
      ],
      "1708": [
        370000
      ],
      "1807": [
        367000
      ],
      "1808": [
        372000
      ],
      "1903": [
        377000
      ]
    }
  },
  "Vangard - 2 dormitórios": {
    "datas": [
      "2026-11"
    ],
    "fontes": [
      "Tabela Scire nov/2026 (tabela zero)"
    ],
    "obs": "Unidades do Vangard (2 quartos (1 suíte)) na tabela de novembro/2026, a tabela zero do lançamento. Base: o valor de tabela, o mesmo do card e das duas condições. Só existe um levantamento até agora, então ainda não há variação para medir.",
    "unidades": {
      "101": [
        535000
      ],
      "102": [
        515000
      ],
      "103": [
        490000
      ],
      "104": [
        525000
      ],
      "105": [
        525000
      ],
      "110": [
        525000
      ],
      "201": [
        538000
      ],
      "202": [
        518000
      ],
      "203": [
        493000
      ],
      "204": [
        528000
      ],
      "205": [
        528000
      ],
      "210": [
        528000
      ],
      "301": [
        541000
      ],
      "302": [
        521000
      ],
      "303": [
        496000
      ],
      "304": [
        531000
      ],
      "305": [
        531000
      ],
      "310": [
        531000
      ],
      "401": [
        544000
      ],
      "402": [
        524000
      ],
      "403": [
        499000
      ],
      "404": [
        534000
      ],
      "405": [
        534000
      ],
      "410": [
        534000
      ],
      "501": [
        537000
      ],
      "502": [
        527000
      ],
      "503": [
        502000
      ],
      "504": [
        537000
      ],
      "505": [
        537000
      ],
      "510": [
        537000
      ],
      "601": [
        540000
      ],
      "602": [
        530000
      ],
      "603": [
        505000
      ],
      "604": [
        540000
      ],
      "605": [
        540000
      ],
      "610": [
        540000
      ],
      "701": [
        553000
      ],
      "702": [
        543000
      ],
      "703": [
        515000
      ],
      "704": [
        553000
      ],
      "705": [
        553000
      ],
      "710": [
        543000
      ],
      "801": [
        556000
      ],
      "802": [
        546000
      ],
      "803": [
        518000
      ],
      "804": [
        556000
      ],
      "805": [
        556000
      ],
      "810": [
        556000
      ],
      "901": [
        559000
      ],
      "902": [
        549000
      ],
      "903": [
        521000
      ],
      "904": [
        559000
      ],
      "905": [
        559000
      ],
      "910": [
        559000
      ],
      "1001": [
        562000
      ],
      "1002": [
        552000
      ],
      "1003": [
        524000
      ],
      "1004": [
        562000
      ],
      "1005": [
        562000
      ],
      "1010": [
        562000
      ],
      "1101": [
        565000
      ],
      "1102": [
        555000
      ],
      "1103": [
        527000
      ],
      "1104": [
        565000
      ],
      "1105": [
        565000
      ],
      "1110": [
        565000
      ],
      "1201": [
        568000
      ],
      "1202": [
        558000
      ],
      "1203": [
        530000
      ],
      "1204": [
        568000
      ],
      "1205": [
        568000
      ],
      "1210": [
        568000
      ],
      "1301": [
        571000
      ],
      "1302": [
        561000
      ],
      "1303": [
        533000
      ],
      "1304": [
        571000
      ],
      "1305": [
        571000
      ],
      "1310": [
        571000
      ],
      "1401": [
        574000
      ],
      "1402": [
        564000
      ],
      "1403": [
        536000
      ],
      "1404": [
        574000
      ],
      "1405": [
        574000
      ],
      "1410": [
        574000
      ],
      "1501": [
        577000
      ],
      "1502": [
        567000
      ],
      "1503": [
        539000
      ],
      "1504": [
        577000
      ],
      "1505": [
        577000
      ],
      "1510": [
        577000
      ],
      "1602": [
        570000
      ],
      "1603": [
        542000
      ],
      "1605": [
        580000
      ],
      "1610": [
        580000
      ],
      "1702": [
        573000
      ],
      "1703": [
        545000
      ],
      "1704": [
        583000
      ],
      "1705": [
        583000
      ],
      "1710": [
        583000
      ],
      "1801": [
        586000
      ],
      "1802": [
        576000
      ],
      "1803": [
        548000
      ],
      "1804": [
        586000
      ],
      "1805": [
        586000
      ],
      "1810": [
        586000
      ],
      "1902": [
        579000
      ]
    }
  },
  "Palazzo Fontana": {
    "datas": [
      "2026-11"
    ],
    "fontes": [
      "Tabela nov/2026 – CUB R$ 3.182,95"
    ],
    "obs": "Unidades do Palazzo Fontana na tabela de novembro/2026, a primeira levantada. Os valores são cotas de CUB × CUB do mês, então a variação daqui em diante vai ser quase toda índice; o que interessa é quando a cota de alguma unidade mudar.",
    "unidades": {
      "301": [
        2243979.75
      ],
      "401": [
        1846111
      ],
      "501": [
        1909770
      ],
      "601": [
        1973429
      ],
      "701": [
        2005258.5
      ],
      "801": [
        2021173.25
      ],
      "901": [
        2037088
      ],
      "1001": [
        2053002.75
      ],
      "1101": [
        2068917.5
      ],
      "1201": [
        2084832.25
      ],
      "1301": [
        2100747
      ],
      "1401": [
        2132576.5
      ],
      "1501": [
        2148491.25
      ],
      "1601": [
        2164406
      ]
    }
  },
  "Alameda Sky": {
    "datas": [
      "2026-11"
    ],
    "fontes": [
      "Tabela nov/2026 – CUB R$ 3.182,95"
    ],
    "obs": "Unidades do Alameda Sky na tabela de novembro/2026, a primeira levantada. Os valores são cotas de CUB × CUB do mês, então a variação daqui em diante vai ser quase toda índice; o que interessa é quando a cota de alguma unidade mudar.",
    "unidades": {
      "102": [
        1480071.75
      ],
      "201": [
        1368668.5
      ],
      "202": [
        1336839
      ],
      "302": [
        1355936.7
      ],
      "401": [
        1406863.9
      ],
      "402": [
        1375034.4
      ],
      "501": [
        1425961.6
      ],
      "502": [
        1394132.1
      ],
      "802": [
        1463838.71
      ]
    }
  },
  "Ponta da Vila": {
   datas: ["2024-06", "2026-07", "2026-12"],
   fontes: ["Planilha de vendas 18/06/2024 (R$ 1.575/m²)", "Tabela jul/2026 (R$ 1.803/m²)", "Mapa de disponibilidade 08/12/2026 (R$ 1.900/m²)"],
   obs: "Lotes de áreas diferentes do Ponta da Vila, da menor faixa à maior. A incorporadora cobra o mesmo R$/m² em todos os lotes, então cada ponto é a área vezes o R$/m² daquela tabela: R$ 1.575 em jun/2024, R$ 1.803 em jul/2026 e R$ 1.900 em dez/2026 (as tabelas antigas estão na pasta do Drive). Alguns destes lotes podem não estar mais disponíveis.",
   unidades: {
    "1": [870628.5, 996662.34, 1050282],
    "2": [951930, 1089733.2, 1148360],
    "3": [1077804, 1233828.96, 1300208],
    "46": [2018283.75, 2310454.35, 2434755]
   }
  }
};