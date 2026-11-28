// ============================================================
// Banco de dados de componentes para PC — guia para iniciantes
// ============================================================

const pcComponents = {

  // ==================== Gabinete ====================
  case: {
    id: 'case',
    name: 'Gabinete',
    icon: 'monitor',
    shortName: 'Gabinete',
    position: { top: '5%', left: '5%', width: '88%', height: '85%' },
    description: 'O gabinete é a "casa" de todos os componentes. Além de definir a aparência do computador, ele influencia a refrigeração, o ruído e as possibilidades de upgrade. A escolha do gabinete é o primeiro passo da montagem, pois suas dimensões determinam o tamanho da placa-mãe, o comprimento da placa de vídeo e a altura do cooler que podem ser instalados.',
    specs: [
      ['Formato','ATX / M-ATX / ITX: determina quais tamanhos de placa-mãe são compatíveis'],
      ['Placas-mãe compatíveis','E-ATX / ATX / M-ATX / ITX, com compatibilidade retroativa'],
      ['Comprimento máximo da GPU','Comprimento máximo da placa de vídeo que cabe no gabinete (mm)'],
      ['Altura máxima do cooler','Altura máxima para air coolers (mm); em water coolers, verifique o espaço para o radiador'],
      ['Quantidade de posições para ventoinhas','Número de ventoinhas que podem ser instaladas, influenciando a refrigeração'],
      ['Material da estrutura','Aço laminado a frio SPCC / aço galvanizado SECC / aço galvanizado a quente SGCC / liga de alumínio e magnésio'],
      ['Espessura da chapa','Recomenda-se ≥ 0,6 mm; quanto mais espessa, mais rígida e silenciosa a estrutura'],
    ],
    knowledge: [
      {
        title: '1. Classificação por tamanho',
        text: 'Os gabinetes são divididos em quatro categorias por tamanho: full tower, mid-tower, mini-tower e mini-ITX.',
        example: 'Full tower: maior tamanho (altura acima de 55 cm), ampla compatibilidade; aceita placas E-ATX até ITX e radiadores de water cooler de 360/420 mm.\nMid-tower: tamanho mais comum (45 a 52 cm de altura), boa compatibilidade com a maioria das placas ATX/M-ATX. Cerca de 80% dos gabinetes vendidos pertencem a essa categoria.\nMini-tower (gabinete M-ATX): menor (35 a 40 cm de altura), exige atenção às dimensões dos componentes, especialmente ao comprimento da placa de vídeo.\nMini-ITX: o menor formato (menos de 35 cm de altura), geralmente aceita apenas placas ITX, coolers de perfil baixo e fontes SFX. Ideal para espaços limitados.'
      },
      {
        title: '2. Classificação por compatibilidade com placas-mãe',
        text: 'A especificação de um gabinete indica, essencialmente, quais tamanhos de placa-mãe ele comporta. Um gabinete ATX também aceita placas M-ATX e ITX. Já um gabinete M-ATX não comporta uma placa ATX, pois ela é grande demais.',
        example: 'Full tower e mid-tower → gabinete ATX (compatível com ATX/M-ATX/ITX)\nMini-tower → gabinete M-ATX (compatível com M-ATX/ITX)\nMini-ITX → gabinete ITX (somente ITX)'
      },
      {
        title: '3. O que considerar ao comprar um gabinete',
        text: '1. Orçamento: há bons gabinetes por menos de ¥200, como o Segotep Endless Pro e o SAMA Flathead. Entre ¥300 e ¥500 está a faixa intermediária, com modelos de entrada de marcas como Lian Li, Phanteks e NZXT.\n2. Material: SPCC (aço-carbono laminado a frio) é o mais comum; SECC/SGCC (aço galvanizado) oferece maior resistência à corrosão; modelos premium usam ligas de alumínio e magnésio, mais leves e elegantes.\n3. Espessura: recomenda-se pelo menos 0,6 mm. Chapas muito finas podem vibrar, gerar ruído e transmitir sensação de baixa qualidade.\n4. Compatibilidade de refrigeração: para air coolers, confira a altura máxima; para water coolers, verifique os espaços para radiadores de 240/280/360 mm.\n5. Fluxo de ar: lembre-se de que o ar quente sobe e o frio desce. Um bom fluxo costuma usar entrada frontal e exaustão traseira e superior. Compartimento inferior independente para a fonte é atualmente comum.\n6. Painel lateral: vidro temperado tem melhor acabamento, mas pode quebrar; acrílico é leve e resistente a impactos, porém risca com facilidade. Considere uma película protetora para o vidro.',
        example: 'Por exemplo: o Lian Li LANCOOL 216 (cerca de ¥499) é uma referência em refrigeração na faixa de ¥500. Vem com duas ventoinhas frontais de 16 cm e uma traseira de 14 cm, tem ótimo fluxo de ar e suporta placas de vídeo de até 392 mm. Já o Phanteks G360A (cerca de ¥399) aposta no visual ARGB e inclui três ventoinhas RGB.'
      }
    ],
    options: [
   { name: 'Segotep Endless Pro Preto', price: 199, specs: 'Mid-tower ATX / comprimento máximo da GPU 350 mm / painel lateral de vidro temperado / chapa SPCC de 0,6 mm', score: 40000, tier: 'Melhor custo-benefício na categoria econômica', shape: 'mid-tower-basic', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 350, coolerMaxHeight: 165, radiatorSupport: ['240', '280', '360'], material: 'SPCC', thickness: 0.6, sidePanel: 'tempered-glass', fanSlots: 6 } },
   { name: 'Phanteks G360A Branco', price: 399, specs: 'Mid-tower ATX / comprimento máximo da GPU 380 mm / 3 ventoinhas ARGB pré-instaladas / 0,7 mm de chapa', score: 55000, tier: 'Visual sofisticado com ARGB', shape: 'mid-tower-rgb', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 380, coolerMaxHeight: 170, radiatorSupport: ['240', '280', '360'], material: 'SPCC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 7 } },
   { name: 'Lian Li LANCOOL 216 Preto', price: 499, specs: 'Mid-tower ATX / comprimento máximo da GPU 392 mm / frontal: 2×16 cm+traseira 14 cm / ventoinhas / 0,8 mm de chapa', score: 60000, tier: 'Referência em refrigeração na faixa de ¥500', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 392, coolerMaxHeight: 180, radiatorSupport: ['240', '280', '360'], material: 'SPCC', thickness: 0.8, sidePanel: 'tempered-glass', fanSlots: 7 } },
   { name: 'NZXT H5 Flow Preto', price: 599, specs: 'Mid-tower ATX / comprimento máximo da GPU 365 mm / suporte exclusivo inferior para ventoinha / chapa SECC', score: 62000, tier: 'Qualidade NZXT', shape: 'mid-tower-nzxt', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 365, coolerMaxHeight: 170, radiatorSupport: ['240', '280'], material: 'SECC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 6 } },
   { name: 'Fractal Design Torrent Preto', price: 1299, specs: 'Full-tower E-ATX / comprimento máximo da GPU 461 mm / 2×18 cm+3×14 cm / ventoinhas / 0,8 mm de chapa', score: 70000, tier: 'Referência em refrigeração a ar', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'E-ATX', supportedMB: ['E-ATX', 'ATX', 'M-ATX', 'ITX'], gpuMaxLength: 461, coolerMaxHeight: 188, radiatorSupport: ['240', '280', '360', '420'], material: 'SECC', thickness: 0.8, sidePanel: 'tempered-glass', fanSlots: 9 } },
   { name: 'Lian Li O11 Dynamic EVO XL', price: 1899, specs: 'Full-tower E-ATX / comprimento máximo da GPU 460 mm / design de câmara dupla / suporta 3×420radiador', score: 75000, tier: 'Gabinete panorâmico topo de linha', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'E-ATX', supportedMB: ['E-ATX', 'ATX', 'M-ATX', 'ITX'], gpuMaxLength: 460, coolerMaxHeight: 167, radiatorSupport: ['240', '280', '360', '420'], material: 'alumínio e aço', thickness: 0.9, sidePanel: 'tempered-glass', fanSlots: 10 } },
   { name: 'Cooler Master TD500 Mesh Preto', price: 469, specs: 'Mid-tower ATX / comprimento máximo da GPU 410 mm / 3 ventoinhas ARGB pré-instaladas / 0,7 mm de chapa', score: 58000, tier: 'Alto fluxo de ar com ARGB', shape: 'mid-tower-rgb', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 410, coolerMaxHeight: 165, radiatorSupport: ['240', '280', '360'], material: 'SECC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 7 } },
   { name: 'Corsair 4000D Airflow Preto', price: 749, specs: 'Mid-tower ATX / comprimento máximo da GPU 360 mm / 2×ventoinhas pré-instaladas / 0,8 mm de chapa', score: 65000, tier: 'Gabinete Corsair com fluxo de ar otimizado', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 360, coolerMaxHeight: 170, radiatorSupport: ['240', '280', '360'], material: 'SECC', thickness: 0.8, sidePanel: 'tempered-glass', fanSlots: 6 } },
   { name: 'SAMA Luban 1 Preto', price: 199, specs: 'Mid-tower ATX / comprimento máximo da GPU 350 mm / painel lateral de vidro temperado / chapa SPCC de 0,6 mm', score: 42000, tier: 'Gabinete econômico de entrada', shape: 'mid-tower-basic', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 350, coolerMaxHeight: 160, radiatorSupport: ['240', '280'], material: 'SPCC', thickness: 0.6, sidePanel: 'tempered-glass', fanSlots: 5 } },
   { name: 'Antec Performance 1 FT Preto', price: 1199, specs: 'Full-tower E-ATX / comprimento máximo da GPU 400 mm / 4×ventoinhas pré-instaladas / painel de alumínio', score: 72000, tier: 'Gabinete Antec topo de linha', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'E-ATX', supportedMB: ['E-ATX', 'ATX', 'M-ATX', 'ITX'], gpuMaxLength: 400, coolerMaxHeight: 175, radiatorSupport: ['240', '280', '360', '420'], material: 'alumínio e aço', thickness: 0.8, sidePanel: 'tempered-glass', fanSlots: 8 } },
   { name: 'DeepCool CH560 Preto', price: 399, specs: 'Mid-tower ATX / comprimento máximo da GPU 380 mm / 4 ventoinhas ARGB pré-instaladas / 0,7 mm de chapa', score: 56000, tier: 'Alto fluxo de ar com ARGB', shape: 'mid-tower-rgb', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 380, coolerMaxHeight: 175, radiatorSupport: ['240', '280', '360'], material: 'SPCC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 7 } },
   { name: 'NZXT H6 Flow Preto', price: 799, specs: 'Mid-tower ATX / comprimento máximo da GPU 365 mm / vidro panorâmico em dois lados / chapa SECC', score: 64000, tier: 'Gabinete panorâmico intermediário', shape: 'mid-tower-nzxt', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 365, coolerMaxHeight: 163, radiatorSupport: ['240', '280', '360'], material: 'SECC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 8 } },
   { name: 'NZXT H9 Flow Preto', price: 1299, specs: 'Full-tower E-ATX / comprimento máximo da GPU 435 mm / vidro em três lados / design de câmara dupla / 0.8 mm', score: 70000, tier: 'Gabinete panorâmico avançado', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'E-ATX', supportedMB: ['E-ATX', 'ATX', 'M-ATX', 'ITX'], gpuMaxLength: 435, coolerMaxHeight: 165, radiatorSupport: ['240', '280', '360'], material: 'SECC', thickness: 0.8, sidePanel: 'tempered-glass', fanSlots: 10 } },
   { name: 'Lian Li O11 Vision Preto', price: 1199, specs: 'Mid-tower ATX / comprimento máximo da GPU 455 mm / vidro em três ladossem colunas / alumínio e aço0,9 mm', score: 70000, tier: 'Gabinete panorâmico sem colunas, nível máximo', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 455, coolerMaxHeight: 167, radiatorSupport: ['240', '280', '360'], material: 'alumínio e aço', thickness: 0.9, sidePanel: 'tempered-glass', fanSlots: 8 } },
   { name: 'JONSBO D41 Preto', price: 349, specs: 'M-ATXcompacto / comprimento máximo da GPU 330 mm / painel lateral de vidro / chapa SPCC de 0.7 mm', score: 48000, tier: 'Compacto com ótimo custo-benefício', shape: 'mid-tower-basic', structuredSpecs: { formFactor: 'M-ATX', supportedMB: ['M-ATX', 'ITX'], gpuMaxLength: 330, coolerMaxHeight: 168, radiatorSupport: ['240', '360'], material: 'SPCC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 5 } },
   { name: 'Corsair 5000D Airflow Preto', price: 1099, specs: 'Mid-tower ATX / comprimento máximo da GPU 420 mm / 2×ventoinhas pré-instaladas / chapa SECC de 0.8 mm', score: 66000, tier: 'Gabinete Corsair com espaço interno amplo', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'ATX', supportedMB: ['E-ATX', 'ATX', 'M-ATX', 'ITX'], gpuMaxLength: 420, coolerMaxHeight: 170, radiatorSupport: ['240', '280', '360'], material: 'SECC', thickness: 0.8, sidePanel: 'tempered-glass', fanSlots: 10 } },
   { name: 'Cougar MX600 Preto', price: 599, specs: 'Mid-tower ATX / comprimento máximo da GPU 400 mm / 4 ventoinhas ARGB pré-instaladas / extra grandemalha de entrada de ar', score: 58000, tier: 'Alto fluxo de ar com ARGB', shape: 'mid-tower-rgb', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 400, coolerMaxHeight: 175, radiatorSupport: ['240', '280', '360'], material: 'SPCC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 8 } },
   { name: 'SAMA New Vision Preto', price: 399, specs: 'Mid-tower ATX / comprimento máximo da GPU 400 mm / 270panorâmicovidro / chapa SPCC de 0.7 mm', score: 52000, tier: 'Gabinete panorâmico com ótimo custo-benefício', shape: 'mid-tower-rgb', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 400, coolerMaxHeight: 165, radiatorSupport: ['240', '280', '360'], material: 'SPCC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 7 } },
   { name: 'Jonsbo TK-1 Preto', price: 499, specs: 'M-ATX vidro curvo / comprimento máximo da GPU 280 mm / curvovidro temperado / SPCC+alumínio', score: 50000, tier: 'Gabinete ITX com vidro curvo', shape: 'mid-tower-basic', structuredSpecs: { formFactor: 'M-ATX', supportedMB: ['M-ATX', 'ITX'], gpuMaxLength: 280, coolerMaxHeight: 145, radiatorSupport: ['240'], material: 'SPCC+alumínio', thickness: 0.8, sidePanel: 'tempered-glass', fanSlots: 3 } },
   { name: 'Antec P20C Preto', price: 499, specs: 'Mid-tower ATX / comprimento máximo da GPU 375 mm / 3 ventoinhas ARGB pré-instaladas / 0,7 mm de chapa', score: 56000, tier: 'Gabinete Antec intermediário e equilibrado', shape: 'mid-tower-rgb', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 375, coolerMaxHeight: 170, radiatorSupport: ['240', '280', '360'], material: 'SPCC', thickness: 0.7, sidePanel: 'tempered-glass', fanSlots: 6 } },
   { name: 'Geometric Future Model 5 Preto', price: 599, specs: 'Mid-tower ATX / comprimento máximo da GPU 380 mm / exclusivopainel com design geométrico / SPCC 0.8 mm', score: 58000, tier: 'Gabinete com design diferenciado', shape: 'mid-tower-premium', structuredSpecs: { formFactor: 'ATX', supportedMB: ['ATX', 'M-ATX', 'ITX'], gpuMaxLength: 380, coolerMaxHeight: 170, radiatorSupport: ['240', '280', '360'], material: 'SPCC', thickness: 0.8, sidePanel: 'tempered-glass', fanSlots: 7 } }
    ]
  },

  // ==================== CPU ====================
  cpu: {
    id: 'cpu',
    name: 'Processador (CPU)',
    icon: 'cpu',
    shortName: 'CPU',
    position: { top: '18%', left: '42%', width: '14%', height: '12%' },
    description: 'A CPU é o "cérebro" do computador: todos os cálculos e o processamento de instruções passam por ela. Seu desempenho influencia diretamente a velocidade de resposta e a capacidade de executar várias tarefas ao mesmo tempo. O mercado de CPUs para consumidores é dominado principalmente por Intel e AMD, cada uma com vantagens e desvantagens.',
    specs: [
      ['Núcleos','Quantidade de núcleos físicos. Mais núcleos favorecem multitarefa: 4 para escritório, 6 a 8 para jogos e 12 ou mais para produtividade pesada'],
      ['Threads','Quantidade de processadores lógicos (tecnologia de multithreading); normalmente, o dobro do número de núcleos'],
      ['Frequência base / turbo','Frequência normal de operação e frequência máxima atingida automaticamente sob carga'],
      ['Processo de fabricação','Em geral, quanto menor o número em nanômetros, mais avançado o processo (4 nm é mais moderno que 7 nm); influencia consumo e temperatura'],
      ['Cache (L3)','Memória de alta velocidade integrada à CPU; maior capacidade pode beneficiar especialmente os jogos'],
      ['Consumo (TDP)','Referência para dimensionar a refrigeração necessária, expressa em watts (W)'],
      ['Soquete','Intel usa LGA1700 (12ª a 14ª geração); AMD usa AM5 (a partir da série 7000)'],
    ],
    knowledge: [
      {
        title: '1. Intel ou AMD: qual escolher?',
        text: 'Intel (linha Core): forte desempenho por núcleo, costuma apresentar taxas de quadros ligeiramente maiores em jogos e ampla compatibilidade de software. A linha principal inclui a 14ª geração (i3/i5/i7/i9).\nAMD (linha Ryzen): forte desempenho multicore, bom custo-benefício e menor consumo em vários modelos. A partir da série 7000, utiliza o soquete AM5. Os modelos X3D, como o 7800X3D, têm excelente desempenho em jogos.',
        example: 'Escritório e aulas on-line: i3-14100F (¥699) ou R5 7500F (¥899) são suficientes.\nPrincipalmente jogos: i5-14600KF (¥1.699) ou R7 7800X3D (¥2.899) são opções fortes para jogos.\nEdição de vídeo e renderização 3D: i7-14700KF (¥2.599) oferece ótimo desempenho multicore.\nEstação de trabalho profissional: i9-14900K (¥4.299) ou R9 7950X (¥3.599).'
      },
      {
        title: '2. Como interpretar os modelos de CPU?',
        text: 'Intel: usando "i5-14600KF" como exemplo, i5 indica a categoria (i3 entrada, i5 intermediária, i7 avançada, i9 topo de linha), 14 indica a 14ª geração, 600 identifica o modelo, K indica suporte a overclock e F indica ausência de vídeo integrado (exige placa de vídeo dedicada).\nAMD: em "R7 7800X3D", R7 indica a categoria (R5 intermediária, R7 avançada, R9 topo de linha), 7 indica a geração, 800 identifica o modelo, X indica uma versão de frequência elevada e 3D indica cache empilhado, otimizado para jogos.',
        example: 'Atenção: CPUs Intel com sufixo F não têm vídeo integrado. Sem uma placa de vídeo dedicada, não haverá imagem. Para uso de escritório, uma versão com vídeo integrado, como o i5-14600K sem F, pode dispensar a compra de uma GPU.'
      },
      {
        title: '3. Cuidados ao comprar uma CPU',
        text: '1. O soquete da CPU precisa ser compatível com a placa-mãe. Intel de 12ª a 14ª geração usa LGA1700 com placas das séries 600/700; AMD série 7000 usa AM5 com placas da série 600. Um soquete incompatível impede a instalação.\n2. Versão OEM (avulsa) ou box: a versão avulsa costuma ser ¥100 a ¥300 mais barata, mas não inclui cooler original nem garantia oficial do fabricante; a versão box é mais cara e geralmente tem três anos de garantia oficial.\n3. CPUs Intel com K combinam melhor com placas Z, que permitem overclock. Em placas B funcionam, mas o potencial de overclock não é aproveitado.\n4. CPUs de maior consumo exigem cooler e fonte adequados. Para modelos da categoria i9, considere water cooler de 360 mm e fonte de 850 W ou superior.'
      }
    ],
    options: [
   { name: 'Intel Core i5-14600KF', price: 1699, specs: '14núcleos / 20 threads / até 5.3 GHz / 24MB L3 / 125 W / LGA1700', score: 280000, tier: 'Recomendado para jogos intermediários', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1700', platform: 'intel', generation: 14, cores: 14, threads: 20, baseClock: 3.5, boostClock: 5.3, tdp: 125, hasIGPU: false, l3Cache: 24, memorySupport: ['DDR5', 'DDR4'] } },
   { name: 'Intel Core i7-14700KF', price: 2599, specs: '20núcleos / 28 threads / até 5.6 GHz / 33MB L3 / 125 W / LGA1700', score: 380000, tier: 'Alto desempenho em jogos e produtividade', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1700', platform: 'intel', generation: 14, cores: 20, threads: 28, baseClock: 3.4, boostClock: 5.6, tdp: 125, hasIGPU: false, l3Cache: 33, memorySupport: ['DDR5', 'DDR4'] } },
   { name: 'AMD Ryzen R5 7600X', price: 1399, specs: '6núcleos / 12 threads / até 5.3 GHz / 32MB L3 / 105 W / AM5', score: 250000, tier: 'Escolha AMD com ótimo custo-benefício', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 7000, cores: 6, threads: 12, baseClock: 4.7, boostClock: 5.3, tdp: 105, hasIGPU: true, l3Cache: 32, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R7 7800X3D', price: 2899, specs: '8núcleos / 16 threads / 96MB L3de cache / 120 W / AM5', score: 360000, tier: 'Processador de alto desempenho para jogos', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 7000, cores: 8, threads: 16, baseClock: 4.2, boostClock: 5.0, tdp: 120, hasIGPU: true, l3Cache: 96, memorySupport: ['DDR5'] } },
   { name: 'Intel Core i9-14900K', price: 4299, specs: '24núcleos / 32 threads / até 6.0 GHz / 36MB L3 / 150 W / LGA1700', score: 450000, tier: 'Desempenho extremo, topo de linha', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1700', platform: 'intel', generation: 14, cores: 24, threads: 32, baseClock: 3.2, boostClock: 6.0, tdp: 150, hasIGPU: true, l3Cache: 36, memorySupport: ['DDR5', 'DDR4'] } },
   { name: 'AMD Ryzen R9 7950X3D', price: 4599, specs: '16núcleos / 32 threads / 128MB L3 / 120 W / AM5', score: 480000, tier: 'Processador AMD topo de linha para jogos', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 7000, cores: 16, threads: 32, baseClock: 4.2, boostClock: 5.7, tdp: 120, hasIGPU: true, l3Cache: 128, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R9 9950X3D', price: 5699, specs: '16núcleos / 32 threads / 128MB L3 / 170 W / AM5 / Zen5', score: 550000, tier: 'Zen 5 topo de linha', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 9000, cores: 16, threads: 32, baseClock: 4.3, boostClock: 5.7, tdp: 170, hasIGPU: true, l3Cache: 128, memorySupport: ['DDR5'] } },
   { name: 'Intel Core i5-14400F', price: 1299, specs: '10núcleos / 16 threads / até 4.7 GHz / 20MB L3 / 65 W / LGA1700', score: 220000, tier: 'Excelente opção de entrada com ótimo custo-benefício', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1700', platform: 'intel', generation: 14, cores: 10, threads: 16, baseClock: 2.5, boostClock: 4.7, tdp: 65, hasIGPU: false, l3Cache: 20, memorySupport: ['DDR5', 'DDR4'] } },
   { name: 'Intel Core i7-13700KF', price: 2199, specs: '16núcleos / 24 threads / até 5.4 GHz / 30MB L3 / 125 W / LGA1700', score: 350000, tier: '13ª geração, topo de linha com ótimo custo-benefício', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1700', platform: 'intel', generation: 13, cores: 16, threads: 24, baseClock: 3.4, boostClock: 5.4, tdp: 125, hasIGPU: false, l3Cache: 30, memorySupport: ['DDR5', 'DDR4'] } },
   { name: 'Intel Core Ultra 7 265K', price: 3299, specs: '20núcleos / 20 threads / até 5.5 GHz / 30MB L3 / 125 W / LGA1851 / ArrowLake', score: 400000, tier: 'Nova plataforma Intel Core Ultra', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1851', platform: 'intel', generation: 'Ultra200', cores: 20, threads: 20, baseClock: 3.9, boostClock: 5.5, tdp: 125, hasIGPU: true, l3Cache: 30, memorySupport: ['DDR5'] } },
   { name: 'Intel Core Ultra 9 285K', price: 5499, specs: '24núcleos / 24 threads / até 5.7 GHz / 36MB L3 / 150 W / LGA1851', score: 520000, tier: 'Intel Core Ultra topo de linha', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1851', platform: 'intel', generation: 'Ultra200', cores: 24, threads: 24, baseClock: 3.7, boostClock: 5.7, tdp: 150, hasIGPU: true, l3Cache: 36, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R5 7500F', price: 899, specs: '6núcleos / 12 threads / até 5.0 GHz / 32MB L3 / 65 W / AM5', score: 200000, tier: 'Excelente opção de entrada para AM5', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 7000, cores: 6, threads: 12, baseClock: 3.7, boostClock: 5.0, tdp: 65, hasIGPU: false, l3Cache: 32, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R7 9700X', price: 2199, specs: '8núcleos / 16 threads / até 5.5 GHz / 32MB L3 / 65 W / AM5 / Zen5', score: 320000, tier: 'Zen 5 com ótimo custo-benefício', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 9000, cores: 8, threads: 16, baseClock: 3.8, boostClock: 5.5, tdp: 65, hasIGPU: true, l3Cache: 32, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R7 9800X3D', price: 3799, specs: '8núcleos / 16 threads / 104MB L3 / 120 W / AM5 / Zen5 3D', score: 430000, tier: 'Zen 5: processador mais potente para jogos', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 9000, cores: 8, threads: 16, baseClock: 4.3, boostClock: 5.2, tdp: 120, hasIGPU: true, l3Cache: 104, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R9 7900X', price: 2599, specs: '12núcleos / 24 threads / até 5.6 GHz / 64MB L3 / 170 W / AM5', score: 420000, tier: 'Topo de linha para produtividade multicore', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 7000, cores: 12, threads: 24, baseClock: 4.7, boostClock: 5.6, tdp: 170, hasIGPU: true, l3Cache: 64, memorySupport: ['DDR5'] } },
   { name: 'Intel Core i3-14100F', price: 699, specs: '4núcleos / 8 threads / até 4.7 GHz / 12MB L3 / 58 W / LGA1700', score: 150000, tier: 'Recomendado para escritório e uso econômico', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1700', platform: 'intel', generation: 14, cores: 4, threads: 8, baseClock: 3.5, boostClock: 4.7, tdp: 58, hasIGPU: false, l3Cache: 12, memorySupport: ['DDR5', 'DDR4'] } },
   { name: 'Intel Core i5-14500', price: 1699, specs: '14núcleos / 20 threads / até 5.0 GHz / 24MB L3 / 65 W / LGA1700 / com gráficos integrados', score: 250000, tier: '14ª geração, opção versátil', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1700', platform: 'intel', generation: 14, cores: 14, threads: 20, baseClock: 2.6, boostClock: 5.0, tdp: 65, hasIGPU: true, l3Cache: 24, memorySupport: ['DDR5', 'DDR4'] } },
   { name: 'Intel Core i9-14900KF', price: 3999, specs: '24núcleos / 32 threads / até 6.0 GHz / 36MB L3 / 125 W / LGA1700 / sem gráficos integrados', score: 455000, tier: '14ª geração topo de linha, sem gráficos integrados', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1700', platform: 'intel', generation: 14, cores: 24, threads: 32, baseClock: 3.2, boostClock: 6.0, tdp: 125, hasIGPU: false, l3Cache: 36, memorySupport: ['DDR5', 'DDR4'] } },
   { name: 'Intel Core Ultra 5 245K', price: 2299, specs: '14núcleos / 14 threads / até 5.2 GHz / 24MB L3 / 125 W / LGA1851 / ArrowLake', score: 310000, tier: 'Nova plataforma Intel Core Ultra 5', shape: 'cpu-intel', structuredSpecs: { socket: 'LGA1851', platform: 'intel', generation: 'Ultra200', cores: 14, threads: 14, baseClock: 4.2, boostClock: 5.2, tdp: 125, hasIGPU: true, l3Cache: 24, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R5 8400F', price: 999, specs: '6núcleos / 12 threads / até 4.7 GHz / 16MB L3 / 65 W / AM5 / sem gráficos integrados', score: 215000, tier: 'Série 8000 de entrada para AM5', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 8000, cores: 6, threads: 12, baseClock: 4.2, boostClock: 4.7, tdp: 65, hasIGPU: false, l3Cache: 16, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R7 7700', price: 1499, specs: '8núcleos / 16 threads / até 5.3 GHz / 32MB L3 / 65 W / AM5 / com gráficos integrados', score: 275000, tier: 'AM5: 8 núcleos com alta eficiência', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 7000, cores: 8, threads: 16, baseClock: 3.8, boostClock: 5.3, tdp: 65, hasIGPU: true, l3Cache: 32, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R9 7950X', price: 3299, specs: '16núcleos / 32 threads / até 5.7 GHz / 64MB L3 / 170 W / AM5', score: 440000, tier: 'AMD topo de linha para multitarefas', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 7000, cores: 16, threads: 32, baseClock: 4.5, boostClock: 5.7, tdp: 170, hasIGPU: true, l3Cache: 64, memorySupport: ['DDR5'] } },
   { name: 'AMD Ryzen R9 9900X', price: 3299, specs: '12núcleos / 24 threads / até 5.6 GHz / 64MB L3 / 120 W / AM5 / Zen5', score: 450000, tier: 'Zen 5 topo de linha para multitarefas', shape: 'cpu-amd', structuredSpecs: { socket: 'AM5', platform: 'amd', generation: 9000, cores: 12, threads: 24, baseClock: 4.4, boostClock: 5.6, tdp: 120, hasIGPU: true, l3Cache: 64, memorySupport: ['DDR5'] } }
    ]
  },

  // ==================== GPU ====================
  gpu: {
    id: 'gpu',
    name: 'Placa de vídeo (GPU)',
    icon: 'gamepad-2',
    shortName: 'Placa de vídeo',
    position: { top: '38%', left: '38%', width: '22%', height: '10%' },
    description: 'A placa de vídeo processa as imagens e gera a saída visual do computador. A fluidez e a qualidade gráfica dos jogos e a velocidade de renderização de vídeos dependem muito dela. É normalmente um dos componentes que mais consomem o orçamento da montagem (cerca de 30% a 50%) e também um dos que apresentam maior sobrepreço.',
    specs: [
      ['Memória de vídeo (VRAM)','Memória dedicada da GPU; maior capacidade ajuda a lidar com resoluções e qualidade gráfica mais altas'],
      ['Núcleos CUDA / processadores de fluxo','Unidades de processamento da GPU; quanto mais, maior a capacidade de processamento paralelo'],
      ['Frequência do núcleo','Velocidade de operação do chip gráfico; em geral, frequências maiores oferecem mais desempenho'],
      ['Largura do barramento de memória','Largura do caminho de dados da memória, que influencia o desempenho em resoluções elevadas'],
      ['Consumo (TGP)','Potência consumida sob carga máxima, importante para dimensionar a fonte'],
      ['Dimensões','Comprimento e espessura da placa de vídeo; verifique se cabem no gabinete'],
    ],
    knowledge: [
      {
        title: '1. NVIDIA ou AMD: qual placa de vídeo escolher?',
        text: 'NVIDIA (GeForce): líder de mercado. Seus pontos fortes incluem ray tracing, DLSS (geração de quadros com IA), ecossistema CUDA (muito usado em IA e renderização 3D) e drivers amplamente compatíveis. A série RTX 40 é uma das principais linhas do mercado.\nAMD (Radeon): costuma oferecer bom custo-benefício e mais VRAM na mesma faixa de preço. Destaca-se no desempenho de rasterização (jogos tradicionais). A série RX 7000 é uma das principais linhas.',
        example: 'Jogos em 1080p: RTX 4060 (¥2.399) é suficiente para muitos jogos em qualidade alta e acima de 60 FPS.\nJogos em 1440p: RTX 4060 Ti (¥3.299) ou RX 7700 XT (¥2.999).\nJogos em 4K: considere a partir da RTX 4070 Super (¥4.799), preferencialmente uma RTX 4070 Ti Super.\nIA generativa e renderização 3D: placas NVIDIA são frequentemente preferidas pela compatibilidade CUDA; a RTX 4060 Ti de 16 GB pode ser interessante.\nEscritório e vídeos: uma GPU dedicada pode ser desnecessária; o vídeo integrado da CPU pode ser suficiente.'
      },
      {
        title: '2. Como interpretar os modelos de placa de vídeo?',
        text: 'NVIDIA: em "RTX 4070 Super", RTX indica suporte a ray tracing, 40 identifica a geração, 70 indica a categoria (50 entrada, 60 intermediária, 70 avançada, 80 topo de linha e 90 entusiasta), e Super identifica uma versão aprimorada. Ti também indica uma versão aprimorada; Ti Super representa um nível adicional.\nAMD: em "RX 7700 XT", RX identifica a linha Radeon para consumidores, 7 indica a geração, 700 identifica o modelo e XT indica uma versão aprimorada.',
        example: 'Atenção: compare preços e desempenho antes de comprar modelos de gerações anteriores, como RTX 3050/3060; uma RTX 4060 pode ser melhor negócio dependendo do preço. Evite também versões muito limitadas, como a RX 6500 XT de 4 GB, cuja VRAM pode ser insuficiente em jogos atuais.'
      },
      {
        title: '3. Cuidados ao comprar uma placa de vídeo',
        text: '1. A quantidade de VRAM importa. Como referência para jogos em 2026, considere 8 GB ou mais para 1080p, 12 GB para 1440p e 16 GB ou mais para 4K.\n2. Placas com o mesmo chip, mas de fabricantes diferentes (ASUS, MSI, Gigabyte, Colorful etc.), costumam ter diferenças pequenas de desempenho; a variação de preço está mais ligada à refrigeração e à construção.\n3. Confira as dimensões: muitas placas com três ventoinhas passam de 33 cm e não cabem em gabinetes compactos. Consulte o comprimento máximo de GPU suportado.\n4. Dimensione a fonte com margem: consumo máximo da GPU + consumo máximo da CPU + cerca de 150 W de reserva.\n5. Verifique a garantia e a procedência. Placas usadas para mineração podem apresentar riscos; compradores iniciantes devem ter cautela com o mercado de usados.'
      }
    ],
    options: [
   { name: 'NVIDIA RTX 4060 8G', price: 2399, specs: '8 GB GDDR6 / 3072 CUDA / 115 W / duas ventoinhas / suporta DLSS3', score: 320000, tier: 'Opção de entrada para jogos em 1080p', shape: 'gpu-dual', structuredSpecs: { chipset: 'RTX 4060', vram: 8, vramType: 'GDDR6', tdp: 115, length: 240, slotWidth: 2, pcieGen: 4, hasDLSS3: true, powerConnector: '8-pin' } },
   { name: 'NVIDIA RTX 4060 Ti 8G', price: 3299, specs: '8 GB GDDR6 / 4352 CUDA / 160 W / duas/três ventoinhas / DLSS3', score: 380000, tier: 'Entrada para jogos em 1440p', shape: 'gpu-triple', structuredSpecs: { chipset: 'RTX 4060 Ti', vram: 8, vramType: 'GDDR6', tdp: 160, length: 270, slotWidth: 2, pcieGen: 4, hasDLSS3: true, powerConnector: '8-pin' } },
   { name: 'NVIDIA RTX 4070 Super 12G', price: 4799, specs: '12 GB GDDR6X / 7168 CUDA / 220 W / três ventoinhas / DLSS3', score: 520000, tier: 'Entrada para 4K e alto desempenho em 1440p', shape: 'gpu-triple', structuredSpecs: { chipset: 'RTX 4070 Super', vram: 12, vramType: 'GDDR6X', tdp: 220, length: 310, slotWidth: 2.5, pcieGen: 4, hasDLSS3: true, powerConnector: '12VHPWR' } },
   { name: 'AMD RX 7700 XT 12G', price: 2999, specs: '12 GB GDDR6 / 3456 processadores de fluxo / 245 W / três ventoinhas', score: 400000, tier: 'Placa AMD com ótimo custo-benefício para 1440p', shape: 'gpu-triple', structuredSpecs: { chipset: 'RX 7700 XT', vram: 12, vramType: 'GDDR6', tdp: 245, length: 300, slotWidth: 2.5, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'NVIDIA RTX 4080 Super 16G', price: 8499, specs: '16 GB GDDR6X / 10240 CUDA / 320 W / três ventoinhas / DLSS3', score: 680000, tier: 'Topo de linha para 4K com alta taxa de atualização', shape: 'gpu-triple', structuredSpecs: { chipset: 'RTX 4080 Super', vram: 16, vramType: 'GDDR6X', tdp: 320, length: 340, slotWidth: 3, pcieGen: 4, hasDLSS3: true, powerConnector: '12VHPWR' } },
   { name: 'NVIDIA RTX 4090 24G', price: 14999, specs: '24 GB GDDR6X / 16384 CUDA / 450 W / três ventoinhas / DLSS3', score: 850000, tier: 'Placa de vídeo topo de linha', shape: 'gpu-flagship', structuredSpecs: { chipset: 'RTX 4090', vram: 24, vramType: 'GDDR6X', tdp: 450, length: 356, slotWidth: 3.5, pcieGen: 4, hasDLSS3: true, powerConnector: '12VHPWR' } },
   { name: 'NVIDIA RTX 5090 32G', price: 21999, specs: '32 GB GDDR7 / 21760 CUDA / 575 W / três ventoinhas / DLSS4', score: 980000, tier: 'Placa de vídeo topo de linha de nova geração', shape: 'gpu-flagship', structuredSpecs: { chipset: 'RTX 5090', vram: 32, vramType: 'GDDR7', tdp: 575, length: 356, slotWidth: 3.5, pcieGen: 5, hasDLSS3: true, powerConnector: '12V-2x6' } },
   { name: 'AMD RX 7900 XTX 24G', price: 7499, specs: '24 GB GDDR6 / 6144 processadores de fluxo / 355 W / três ventoinhas', score: 620000, tier: 'Placa AMD topo de linha para 4K', shape: 'gpu-triple', structuredSpecs: { chipset: 'RX 7900 XTX', vram: 24, vramType: 'GDDR6', tdp: 355, length: 330, slotWidth: 2.5, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'NVIDIA RTX 4070 Ti Super 16G', price: 6499, specs: '16 GB GDDR6X / 8448 CUDA / 285 W / três ventoinhas / DLSS3', score: 590000, tier: 'Topo de linha com ótimo custo-benefício para 4K', shape: 'gpu-triple', structuredSpecs: { chipset: 'RTX 4070 Ti Super', vram: 16, vramType: 'GDDR6X', tdp: 285, length: 320, slotWidth: 3, pcieGen: 4, hasDLSS3: true, powerConnector: '12VHPWR' } },
   { name: 'NVIDIA RTX 5080 16G', price: 9999, specs: '16 GB GDDR7 / 10752 CUDA / 360 W / três ventoinhas / DLSS4 / Blackwell', score: 780000, tier: 'Blackwell, opção topo de linha', shape: 'gpu-triple', structuredSpecs: { chipset: 'RTX 5080', vram: 16, vramType: 'GDDR7', tdp: 360, length: 340, slotWidth: 3, pcieGen: 5, hasDLSS3: true, powerConnector: '12V-2x6' } },
   { name: 'NVIDIA RTX 5070 12G', price: 4599, specs: '12 GB GDDR7 / 6144 CUDA / 250 W / duas ventoinhas / DLSS4 / Blackwell', score: 550000, tier: 'Blackwell com ótimo custo-benefício', shape: 'gpu-dual', structuredSpecs: { chipset: 'RTX 5070', vram: 12, vramType: 'GDDR7', tdp: 250, length: 280, slotWidth: 2, pcieGen: 5, hasDLSS3: true, powerConnector: '12V-2x6' } },
   { name: 'AMD RX 7800 XT 16G', price: 4299, specs: '16 GB GDDR6 / 3840 processadores de fluxo / 263 W / três ventoinhas / FSR3', score: 500000, tier: 'Placa AMD para 1440p com alta taxa de atualização', shape: 'gpu-triple', structuredSpecs: { chipset: 'RX 7800 XT', vram: 16, vramType: 'GDDR6', tdp: 263, length: 310, slotWidth: 2.5, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'AMD RX 7900 GRE 16G', price: 4799, specs: '16 GB GDDR6 / 5120 processadores de fluxo / 260 W / três ventoinhas / custo-benefíciotopo de linha', score: 580000, tier: 'AMD topo de linha com ótimo custo-benefício', shape: 'gpu-triple', structuredSpecs: { chipset: 'RX 7900 GRE', vram: 16, vramType: 'GDDR6', tdp: 260, length: 320, slotWidth: 2.5, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'Intel Arc B580 12G', price: 2199, specs: '12 GB GDDR6 / 20 Xe2núcleosnúcleos / 180 W / duas ventoinhas / XeSS2', score: 350000, tier: 'Intel com ótimo custo-benefício para 1440p', shape: 'gpu-dual', structuredSpecs: { chipset: 'Arc B580', vram: 12, vramType: 'GDDR6', tdp: 180, length: 256, slotWidth: 2, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin' } },
   { name: 'NVIDIA RTX 4060 16G', price: 2899, specs: '16 GB GDDR6 / 3072 CUDA / 115 W / duas ventoinhas / DLSS3', score: 360000, tier: 'Placa de entrada com bastante VRAM', shape: 'gpu-dual', structuredSpecs: { chipset: 'RTX 4060', vram: 16, vramType: 'GDDR6', tdp: 115, length: 240, slotWidth: 2, pcieGen: 4, hasDLSS3: true, powerConnector: '8-pin' } },
   { name: 'NVIDIA RTX 4070 12G', price: 4299, specs: '12 GB GDDR6X / 5888 CUDA / 200 W / três ventoinhas / DLSS3', score: 480000, tier: 'Opção equilibrada com ótimo custo-benefício para 1440p', shape: 'gpu-triple', structuredSpecs: { chipset: 'RTX 4070', vram: 12, vramType: 'GDDR6X', tdp: 200, length: 300, slotWidth: 2, pcieGen: 4, hasDLSS3: true, powerConnector: '8-pin' } },
   { name: 'NVIDIA RTX 5070 Ti 16G', price: 6499, specs: '16 GB GDDR7 / 8960 CUDA / 300 W / três ventoinhas / DLSS4 / Blackwell', score: 650000, tier: 'Blackwell avançada para 4K', shape: 'gpu-triple', structuredSpecs: { chipset: 'RTX 5070 Ti', vram: 16, vramType: 'GDDR7', tdp: 300, length: 320, slotWidth: 3, pcieGen: 5, hasDLSS3: true, powerConnector: '12V-2x6' } },
   { name: 'AMD RX 7600 XT 16G', price: 2499, specs: '16 GB GDDR6 / 2048 processadores de fluxo / 190 W / três ventoinhas / FSR3', score: 370000, tier: 'AMD de entrada com bastante VRAM', shape: 'gpu-triple', structuredSpecs: { chipset: 'RX 7600 XT', vram: 16, vramType: 'GDDR6', tdp: 190, length: 280, slotWidth: 2, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'AMD RX 9070 16G', price: 4499, specs: '16 GB GDDR6 / 3584 processadores de fluxo / 220 W / três ventoinhas / FSR4 / RDNA4', score: 540000, tier: 'RDNA 4 topo de linha com ótimo custo-benefício', shape: 'gpu-triple', structuredSpecs: { chipset: 'RX 9070', vram: 16, vramType: 'GDDR6', tdp: 220, length: 310, slotWidth: 2.5, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'AMD RX 9070 XT 16G', price: 5499, specs: '16 GB GDDR6 / 4096 processadores de fluxo / 304 W / três ventoinhas / FSR4 / RDNA4', score: 630000, tier: 'RDNA 4 topo de linha para 4K', shape: 'gpu-triple', structuredSpecs: { chipset: 'RX 9070 XT', vram: 16, vramType: 'GDDR6', tdp: 304, length: 320, slotWidth: 2.5, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'Intel Arc A770 16G', price: 1999, specs: '16 GB GDDR6 / 4096 Xenúcleosnúcleos / 225 W / duas ventoinhas / XeSS', score: 340000, tier: 'Placa Intel com bastante VRAM', shape: 'gpu-dual', structuredSpecs: { chipset: 'Arc A770', vram: 16, vramType: 'GDDR6', tdp: 225, length: 270, slotWidth: 2, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'Intel Arc A580 8G', price: 1299, specs: '8 GB GDDR6 / 3072 Xenúcleosnúcleos / 185 W / duas ventoinhas / XeSS', score: 250000, tier: 'Intel de entrada para 1080p', shape: 'gpu-dual', structuredSpecs: { chipset: 'Arc A580', vram: 8, vramType: 'GDDR6', tdp: 185, length: 256, slotWidth: 2, pcieGen: 4, hasDLSS3: false, powerConnector: '8-pin x2' } },
   { name: 'NVIDIA RTX 4080 16G', price: 7999, specs: '16 GB GDDR6X / 9728 CUDA / 320 W / três ventoinhas / DLSS3', score: 650000, tier: 'Segunda opção topo de linha para 4K com alta taxa de atualização', shape: 'gpu-triple', structuredSpecs: { chipset: 'RTX 4080', vram: 16, vramType: 'GDDR6X', tdp: 320, length: 340, slotWidth: 3, pcieGen: 4, hasDLSS3: true, powerConnector: '12VHPWR' } }
    ]
  },

  // ==================== Placa-mãe ====================
  motherboard: {
    id: 'motherboard',
    name: 'Placa-mãe',
    icon: 'layout-template',
    shortName: 'Placa-mãe',
    position: { top: '25%', left: '25%', width: '48%', height: '50%' },
    description: 'A placa-mãe é a "base" que conecta todos os componentes: CPU, memória, placa de vídeo e unidades de armazenamento. Ela determina quais processadores podem ser usados, quantos módulos de memória e unidades podem ser instalados e quais possibilidades de expansão estarão disponíveis.',
    specs: [
      ['Chipset','Define os recursos e as possibilidades de expansão da placa-mãe; precisa ser compatível com a CPU'],
      ['Soquete da CPU','Intel usa LGA1700 (12ª a 14ª geração); AMD usa AM5 (série 7000)'],
      ['Slots de memória','Geralmente de 2 a 4; o suporte a DDR4 ou DDR5 depende do modelo'],
      ['Conectores M.2','Conectores para SSDs NVMe; quanto mais conectores, mais unidades podem ser instaladas'],
      ['Slots PCIe','Usados para placas de vídeo e expansão; PCIe 4.0 e 5.0 são os padrões mais comuns'],
      ['Formato','ATX (grande) / M-ATX (médio) / ITX (pequeno)'],
      ['Fases de alimentação','Influenciam a estabilidade da alimentação da CPU; processadores avançados exigem um circuito de alimentação robusto'],
    ],
    knowledge: [
      {
        title: '1. Como escolher o chipset de uma placa-mãe Intel?',
        text: 'Chipsets das séries 600/700 para CPUs Intel de 12ª a 14ª geração:\nH610: entrada, poucos recursos, indicado para i3 e alguns i5 básicos; não permite overclock.\nB660/B760: intermediário (recomendado para a maioria), permite overclock de memória, mas não de CPU; oferece conectividade suficiente.\nZ690/Z790: avançado, permite overclock de CPU e memória; indicado para modelos i7/i9 com sufixo K.',
        example: 'Combinações comuns: i5-14600KF + placa B760M (ótimo custo-benefício).\ni7-14700KF + placa Z790 (para aproveitar o potencial de overclock).\nUma placa H610 com i9? Embora o soquete seja compatível, a alimentação pode ser insuficiente e causar redução de frequência. Evite essa combinação.'
      },
      {
        title: '2. Como escolher o chipset de uma placa-mãe AMD?',
        text: 'Chipsets da série 600 para CPUs AMD Ryzen série 7000:\nA620: entrada, com menos recursos, indicado para modelos Ryzen 5.\nB650/B650M: intermediário (recomendado), boa conectividade e suporte a overclock de memória.\nX670/X670E: avançado, com mais pistas PCIe e conectores M.2; indicado para Ryzen 9.',
        example: 'Combinações comuns: R5 7600X + B650M.\nR7 7800X3D + B650/B650M (combinação excelente para jogos).\nAtenção: a plataforma AMD AM5 aceita somente memória DDR5. Não compre módulos DDR4 para ela.'
      },
      {
        title: '3. Cuidados ao comprar uma placa-mãe',
        text: '1. Escolha primeiro a CPU e depois a placa-mãe: o processador determina o soquete e o chipset compatíveis.\n2. M-ATX é uma escolha muito comum e costuma oferecer bom custo-benefício. Placas ATX maiores têm mais conectores, mas custam mais; ITX é compacta, porém cara e com menos expansão.\n3. Confira o tipo de memória: DDR4 e DDR5 não são compatíveis entre si. Verifique o padrão aceito pela placa.\n4. Versões com Wi-Fi costumam custar ¥100 a ¥200 a mais. Se usar rede cabeada, uma versão sem Wi-Fi pode economizar dinheiro.\n5. Dissipadores do circuito de alimentação são importantes, especialmente com CPUs i7/R7 ou superiores. O superaquecimento pode reduzir o desempenho.',
        example: 'Sugestões: MSI MAG B760M MORTAR WIFI (¥1.099) — placa intermediária popular para Intel, com alimentação robusta, conectividade completa e Wi-Fi 6.\nGigabyte B650M AORUS ELITE AX (¥1.199) — uma referência M-ATX para a plataforma AMD.'
      }
    ],
    options: [
   { name: 'MSI MAG B760M MORTAR WIFI', price: 1099, specs: 'B760 / LGA1700 / 4×DDR5 / 2×M.2 / M-ATX / WiFi6', score: 100000, tier: 'Placa Intel intermediária e popular', shape: 'mb-matx', structuredSpecs: { socket: 'LGA1700', chipset: 'B760', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7200, m2Slots: 2, pcieGen: 4, wifi: true, platform: 'intel' } },
   { name: 'ASUS TUF GAMING B760M-PLUS WIFI', price: 1299, specs: 'B760 / LGA1700 / 4×DDR5 / 2×M.2 / M-ATX / WiFi6', score: 105000, tier: 'Construção robusta de padrão militar', shape: 'mb-matx', structuredSpecs: { socket: 'LGA1700', chipset: 'B760', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7200, m2Slots: 2, pcieGen: 4, wifi: true, platform: 'intel' } },
   { name: 'Gigabyte B650M AORUS ELITE AX', price: 1199, specs: 'B650 / AM5 / 4×DDR5 / 2×M.2 / M-ATX / WiFi6E', score: 105000, tier: 'Referência intermediária da plataforma AMD', shape: 'mb-matx', structuredSpecs: { socket: 'AM5', chipset: 'B650', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 6400, m2Slots: 2, pcieGen: 4, wifi: true, platform: 'amd' } },
   { name: 'MSI PRO Z790-P WIFI', price: 1699, specs: 'Z790 / LGA1700 / 4×DDR5 / 4×M.2 / ATX / WiFi6E', score: 120000, tier: 'Placa-mãe Z790 de entrada para overclock', shape: 'mb-atx', structuredSpecs: { socket: 'LGA1700', chipset: 'Z790', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7600, m2Slots: 4, pcieGen: 5, wifi: true, platform: 'intel' } },
   { name: 'ASUS ROG STRIX Z790-A GAMING WIFI', price: 2699, specs: 'Z790 / LGA1700 / 4×DDR5 / 4×M.2 / ATX / WiFi6E / AURIluminação', score: 140000, tier: 'ROG avançada com PCB branco', shape: 'mb-atx', structuredSpecs: { socket: 'LGA1700', chipset: 'Z790', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7800, m2Slots: 4, pcieGen: 5, wifi: true, platform: 'intel' } },
   { name: 'ASRock Z790 PG Lightning', price: 1499, specs: 'Z790 / LGA1700 / 4×DDR5 / 3×M.2 / ATX / WiFi6E', score: 125000, tier: 'Z790 com ótimo custo-benefício', shape: 'mb-atx', structuredSpecs: { socket: 'LGA1700', chipset: 'Z790', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7200, m2Slots: 3, pcieGen: 5, wifi: true, platform: 'intel' } },
   { name: 'MSI MAG B650 TOMAHAWK WIFI', price: 1499, specs: 'B650 / AM5 / 4×DDR5 / 3×M.2 / ATX / WiFi6E', score: 115000, tier: 'Placa-mãe AMD intermediária/avançada', shape: 'mb-atx', structuredSpecs: { socket: 'AM5', chipset: 'B650', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 6600, m2Slots: 3, pcieGen: 4, wifi: true, platform: 'amd' } },
   { name: 'Maxsun MS-B760M GAMING WIFI', price: 699, specs: 'B760 / LGA1700 / 2×DDR5 / 2×M.2 / M-ATX / WiFi6', score: 90000, tier: 'Placa nacional com ótimo custo-benefício', shape: 'mb-matx', structuredSpecs: { socket: 'LGA1700', chipset: 'B760', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 2, memoryMaxSpeed: 6800, m2Slots: 2, pcieGen: 4, wifi: true, platform: 'intel' } },
   { name: 'Gigabyte X670E AORUS MASTER', price: 3299, specs: 'X670E / AM5 / 4×DDR5 / 4×M.2 / E-ATX / WiFi7', score: 150000, tier: 'Placa-mãe AMD topo de linha', shape: 'mb-atx', structuredSpecs: { socket: 'AM5', chipset: 'X670E', formFactor: 'E-ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 8000, m2Slots: 4, pcieGen: 5, wifi: true, platform: 'amd' } },
   { name: 'ASUS TUF GAMING B650-PLUS WIFI', price: 1399, specs: 'B650 / AM5 / 4×DDR5 / 2×M.2 / ATX / WiFi6 / componentes de padrão militar', score: 110000, tier: 'Placa-mãe AMD com construção robusta', shape: 'mb-atx', structuredSpecs: { socket: 'AM5', chipset: 'B650', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 6400, m2Slots: 2, pcieGen: 4, wifi: true, platform: 'amd' } },
   { name: 'ASUS TUF GAMING A620M-PLUS WIFI', price: 799, specs: 'A620 / AM5 / 2×DDR5 / 1×M.2 / M-ATX / WiFi6', score: 85000, tier: 'Placa-mãe AM5 de entrada', shape: 'mb-matx', structuredSpecs: { socket: 'AM5', chipset: 'A620', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 2, memoryMaxSpeed: 6400, m2Slots: 1, pcieGen: 4, wifi: true, platform: 'amd' } },
   { name: 'Maxsun MS-B760MTerminator WIFI6E', price: 799, specs: 'B760 / LGA1700 / 4×DDR5 / 3×M.2 / M-ATX / WiFi6E', score: 92000, tier: 'Placa-mãe nacional com componentes reforçados', shape: 'mb-matx', structuredSpecs: { socket: 'LGA1700', chipset: 'B760', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7200, m2Slots: 3, pcieGen: 4, wifi: true, platform: 'intel' } },
   { name: 'Colorful CVN B760M FROZEN WIFI', price: 899, specs: 'B760 / LGA1700 / 4×DDR5 / 2×M.2 / M-ATX / WiFi6 / BrancoPCB', score: 93000, tier: 'Placa-mãe branca com ótimo custo-benefício', shape: 'mb-matx', structuredSpecs: { socket: 'LGA1700', chipset: 'B760', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7000, m2Slots: 2, pcieGen: 4, wifi: true, platform: 'intel' } },
   { name: 'ASRock B650M Pro RS', price: 999, specs: 'B650 / AM5 / 4×DDR5 / 2×M.2 / M-ATX / WiFi6E', score: 95000, tier: 'Placa-mãe AMD de entrada com configuração avançada', shape: 'mb-matx', structuredSpecs: { socket: 'AM5', chipset: 'B650', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 6400, m2Slots: 2, pcieGen: 4, wifi: true, platform: 'amd' } },
   { name: 'Gigabyte B760M AORUS ELITE AX', price: 1099, specs: 'B760 / LGA1700 / 4×DDR5 / 2×M.2 / M-ATX / WiFi6E', score: 102000, tier: 'Placa-mãe AORUS intermediária', shape: 'mb-matx', structuredSpecs: { socket: 'LGA1700', chipset: 'B760', formFactor: 'M-ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7000, m2Slots: 2, pcieGen: 4, wifi: true, platform: 'intel' } },
   { name: 'Gigabyte Z790 AORUS ELITE AX', price: 1999, specs: 'Z790 / LGA1700 / 4×DDR5 / 4×M.2 / ATX / WiFi6E', score: 135000, tier: 'AORUS Z790 principal', shape: 'mb-atx', structuredSpecs: { socket: 'LGA1700', chipset: 'Z790', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7800, m2Slots: 4, pcieGen: 5, wifi: true, platform: 'intel' } },
   { name: 'MSI MAG Z790 TOMAHAWK WIFI', price: 2199, specs: 'Z790 / LGA1700 / 4×DDR5 / 4×M.2 / ATX / WiFi6E / 16fases de alimentação', score: 140000, tier: 'Placa-mãe Z790 avançada para overclock', shape: 'mb-atx', structuredSpecs: { socket: 'LGA1700', chipset: 'Z790', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7800, m2Slots: 4, pcieGen: 5, wifi: true, platform: 'intel' } },
   { name: 'MSI X670E GAMING PLUS WIFI', price: 2299, specs: 'X670E / AM5 / 4×DDR5 / 4×M.2 / ATX / WiFi6E', score: 145000, tier: 'Placa-mãe X670E de configuração avançada', shape: 'mb-atx', structuredSpecs: { socket: 'AM5', chipset: 'X670E', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 8000, m2Slots: 4, pcieGen: 5, wifi: true, platform: 'amd' } },
   { name: 'NZXT N7 Z790 Branco', price: 2699, specs: 'Z790 / LGA1700 / 4×DDR5 / 4×M.2 / ATX / WiFi6E / dissipador com cobertura total', score: 145000, tier: 'NZXT topo de linha com foco no visual', shape: 'mb-atx', structuredSpecs: { socket: 'LGA1700', chipset: 'Z790', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7600, m2Slots: 4, pcieGen: 5, wifi: true, platform: 'intel' } },
   { name: 'ASUS ROG STRIX B760-A GAMING WIFI', price: 1499, specs: 'B760 / LGA1700 / 4×DDR5 / 3×M.2 / ATX / WiFi6E / BrancoPCB', score: 115000, tier: 'Placa-mãe ROG branca intermediária/avançada', shape: 'mb-atx', structuredSpecs: { socket: 'LGA1700', chipset: 'B760', formFactor: 'ATX', memoryType: 'DDR5', memorySlots: 4, memoryMaxSpeed: 7400, m2Slots: 3, pcieGen: 4, wifi: true, platform: 'intel' } }
    ]
  },

  // ==================== Memória RAM ====================
  ram: {
    id: 'ram',
    name: 'Memória RAM',
    icon: 'memory-stick',
    shortName: 'Memória RAM',
    position: { top: '22%', left: '60%', width: '6%', height: '22%' },
    description: 'A memória RAM funciona como a "mesa de trabalho" da CPU: programas e dados em uso ficam temporariamente armazenados nela. Quando a memória é insuficiente, o computador pode ficar lento porque passa a usar o armazenamento como memória virtual, que é muito mais lento. Em 2026, DDR5 é o padrão predominante, enquanto DDR4 vem sendo gradualmente substituída.',
    specs: [
      ['Capacidade','16 GB atendem ao uso cotidiano; 32 GB são confortáveis para jogos e design; 64 GB ou mais para produtividade profissional'],
      ['Frequência (MHz)','DDR5 começa em 4.800 MHz; 5.600 a 6.400 MHz são frequências comuns. Em geral, frequências maiores oferecem mais largura de banda'],
      ['Latência (CL)','Quanto menor o valor CL, menor a latência. DDR5 costuma usar CL30 a CL36'],
      ['Geração','DDR4 e DDR5 têm encaixes diferentes e não são compatíveis; depende do suporte da placa-mãe'],
      ['Canais','Dual-channel (dois ou quatro módulos, conforme a plataforma) pode aumentar significativamente o desempenho em relação a um único módulo'],
      ['Iluminação RGB','Módulos com iluminação; recurso estético que não aumenta o desempenho'],
    ],
    knowledge: [
      {
        title: '1. DDR4 ou DDR5: qual escolher?',
        text: 'DDR5 é o padrão mais recente, com frequências e largura de banda maiores, mas também pode custar mais. Em uma montagem nova em 2026, salvo quando o orçamento estiver muito limitado, vale considerar DDR5. Placas-mãe DDR4 e DDR5 não são intercambiáveis: confirme o padrão aceito antes de comprar.',
        example: 'DDR5 6.000 MHz CL30 é uma combinação bastante equilibrada de frequência e latência.\nFrequência maior nem sempre significa melhor resultado: módulos acima de 7.200 MHz podem apresentar instabilidade e dependem do suporte da placa-mãe e do controlador de memória da CPU. O potencial de overclock de memória DDR5 varia entre plataformas Intel e AMD.'
      },
      {
        title: '2. Qual capacidade escolher?',
        text: '8 GB: geralmente insuficientes em 2026; alguns navegadores e programas de escritório já podem consumir boa parte dessa capacidade.\n16 GB (2×8 GB): configuração padrão para escritório e jogos leves.\n32 GB (2×16 GB): boa capacidade para jogos, multitarefa e edição leve de vídeo.\n64 GB ou mais: indicado para edição profissional de vídeo, modelagem 3D e uso simultâneo de máquinas virtuais.',
        example: 'Importante: quando possível, use dois módulos para habilitar dual-channel. Um único módulo de 32 GB pode oferecer menos largura de banda que dois módulos de 16 GB. Em placas com quatro slots, os encaixes A2 e B2 (geralmente o segundo e o quarto a partir da CPU) costumam ser os recomendados; consulte o manual da placa-mãe.'
      },
      {
        title: '3. Cuidados ao comprar memória RAM',
        text: '1. Confirme se a placa-mãe aceita DDR4 ou DDR5. Um módulo incompatível não encaixa corretamente.\n2. Frequências elevadas dependem do suporte da placa-mãe e da CPU. Consulte a frequência máxima oficialmente suportada pelo processador.\n3. Marcas conhecidas incluem Kingston (estabilidade), G.Skill (frequências elevadas e RGB), Corsair (acabamento e qualidade) e Gloway/KingBank (opções chinesas com foco em custo-benefício).\n4. Garantia vitalícia limitada é comum em módulos de memória de várias marcas; confira as condições do fabricante.\n5. Memórias RGB podem custar ¥100 a ¥200 a mais que modelos sem iluminação. É uma escolha estética e depende da preferência e do orçamento.'
      }
    ],
    options: [
   { name: 'Kingston FURY Beast 16 GB DDR5 6000', price: 449, specs: '16 GB(16×1) / DDR5 6000 MHz / CL36 / sem iluminação', score: 120000, tier: 'DDR5 de entrada', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 16, speed: 6000, sticks: 1, cl: 36, rgb: false } },
   { name: 'G.Skill Trident Z 32 GB DDR5 6000', price: 849, specs: '32 GB(16×2) / DDR5 6000 MHz / CL30 / iluminação RGB', score: 150000, tier: 'Alto desempenho, dual-channel e RGB', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6000, sticks: 2, cl: 30, rgb: true } },
   { name: 'Corsair Vengeance 32 GB DDR5 6400', price: 999, specs: '32 GB(16×2) / DDR5 6400 MHz / CL32 / sem iluminação', score: 160000, tier: 'Memória de alta frequência', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6400, sticks: 2, cl: 32, rgb: false } },
   { name: 'KingBank Silver Baron 32 GB DDR5 6000', price: 699, specs: '32 GB(16×2) / DDR5 6000 MHz / CL30 / sem iluminação', score: 145000, tier: 'Memória nacional dual-channel com ótimo custo-benefício', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6000, sticks: 2, cl: 30, rgb: false } },
   { name: 'Corsair Dominator 64 GB DDR5 6800', price: 2499, specs: '64 GB(32×2) / DDR5 6800 MHz / CL32 / iluminação RGB', score: 200000, tier: 'Alta capacidade, RGB e desempenho topo de linha', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 64, speed: 6800, sticks: 2, cl: 32, rgb: true } },
   { name: 'G.Skill Royal Trident 96 GB DDR5 6400', price: 3599, specs: '96 GB(48×2) / DDR5 6400 MHz / CL32 / cristal / RGB', score: 240000, tier: 'Alta capacidade premium, topo de linha', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 96, speed: 6400, sticks: 2, cl: 32, rgb: true } },
   { name: 'Gloway TianCe 32 GB DDR5 6000', price: 599, specs: '32 GB(16×2) / DDR5 6000 MHz / CL30 / sem iluminação / SK hynixchips de memória', score: 140000, tier: 'Memória nacional dual-channel com ótimo custo-benefício', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6000, sticks: 2, cl: 30, rgb: false } },
   { name: 'Crucial Pro 32 GB DDR5 5600', price: 649, specs: '32 GB(16×2) / DDR5 5600 MHz / CL46 / sem iluminação / fabricante originalchips de memória', score: 130000, tier: 'Módulo estável de fabricante original', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 5600, sticks: 2, cl: 46, rgb: false } },
   { name: 'Asgard Valkyrie 32 GB DDR5 6400 RGB', price: 799, specs: '32 GB(16×2) / DDR5 6400 MHz / CL32 / Branco / RGB', score: 155000, tier: 'Visual sofisticado, branco e RGB', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6400, sticks: 2, cl: 32, rgb: true } },
   { name: 'Kingston FURY Renegade 64 GB DDR5 6400', price: 2199, specs: '64 GB(32×2) / DDR5 6400 MHz / CL32 / iluminação RGB', score: 190000, tier: 'Alta frequência e capacidade, topo de linha', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 64, speed: 6400, sticks: 2, cl: 32, rgb: true } },
   { name: 'Kingston FURY Beast 32 GB DDR5 5600', price: 849, specs: '32 GB(16×2) / DDR5 5600 MHz / CL36 / sem iluminação', score: 140000, tier: 'Dual-channel intermediário', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 5600, sticks: 2, cl: 36, rgb: false } },
   { name: 'Kingston FURY Renegade 32 GB DDR5 7200', price: 1099, specs: '32 GB(16×2) / DDR5 7200 MHz / CL38 / iluminação RGB', score: 175000, tier: 'Alta frequência, velocidade e RGB', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 7200, sticks: 2, cl: 38, rgb: true } },
   { name: 'G.Skill Trident Z 64 GB DDR5 6400 RGB', price: 1999, specs: '64 GB(32×2) / DDR5 6400 MHz / CL32 / iluminação RGB', score: 195000, tier: 'Alta capacidade, alta frequência e RGB', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 64, speed: 6400, sticks: 2, cl: 32, rgb: true } },
   { name: 'G.Skill Royal Trident 32 GB DDR5 7200', price: 1299, specs: '32 GB(16×2) / DDR5 7200 MHz / CL34 / cristal / RGB', score: 185000, tier: 'Ultrarrápida, acabamento cristal e RGB', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 7200, sticks: 2, cl: 34, rgb: true } },
   { name: 'Corsair Vengeance 32 GB DDR5 6000 RGB', price: 899, specs: '32 GB(16×2) / DDR5 6000 MHz / CL30 / iluminação RGB', score: 155000, tier: 'Alto desempenho, RGB e dual-channel', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6000, sticks: 2, cl: 30, rgb: true } },
   { name: 'Gloway TianCeⅡ 32 GB DDR5 6400', price: 699, specs: '32 GB(16×2) / DDR5 6400 MHz / CL32 / sem iluminação / SK hynix A-Die', score: 150000, tier: 'Nacional, alta frequência e ótimo custo-benefício', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6400, sticks: 2, cl: 32, rgb: false } },
   { name: 'KingBank Black Blade 32 GB DDR5 6800', price: 749, specs: '32 GB(16×2) / DDR5 6800 MHz / CL34 / sem iluminação / SK hynix A-Die', score: 160000, tier: 'nacional de alta velocidade, alta frequência', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6800, sticks: 2, cl: 34, rgb: false } },
   { name: 'TeamGroup DELTA RGB 32 GB DDR5 6000', price: 799, specs: '32 GB(16×2) / DDR5 6000 MHz / CL30 / iluminação RGB', score: 148000, tier: 'Taiwanês, visual sofisticado e RGB', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6000, sticks: 2, cl: 30, rgb: true } },
   { name: 'Acer Predator Vesta II 32 GB DDR5 6400 RGB', price: 899, specs: '32 GB(16×2) / DDR5 6400 MHz / CL32 / iluminação RGB / SK hynixchips de memória', score: 158000, tier: 'Acer: alta frequência e RGB', shape: 'ram-stick-rgb', structuredSpecs: { type: 'DDR5', capacity: 32, speed: 6400, sticks: 2, cl: 32, rgb: true } },
   { name: 'Crucial Pro 48 GB DDR5 5600', price: 1099, specs: '48 GB(24×2) / DDR5 5600 MHz / CL46 / sem iluminação / fabricante originalchips de memória', score: 150000, tier: 'Alta capacidade em formato fora do padrão', shape: 'ram-stick', structuredSpecs: { type: 'DDR5', capacity: 48, speed: 5600, sticks: 2, cl: 46, rgb: false } },
    ]
  },

  // ==================== Armazenamento ====================
  storage: {
    id: 'storage',
    name: 'Armazenamento',
    icon: 'hard-drive',
    shortName: 'Armazenamento',
    position: { top: '58%', left: '52%', width: '12%', height: '8%' },
    description: 'O armazenamento é o "depósito" do computador: guarda arquivos, jogos e fotos. Em uma montagem nova em 2026, SSDs são fortemente recomendados; discos rígidos mecânicos são mais adequados para arquivos grandes, mídia e backups. SSDs NVMe M.2 são a opção mais comum: ocupam pouco espaço e podem ser muito mais rápidos que HDs mecânicos.',
    specs: [
      ['Capacidade','1 TB é um bom ponto de partida; para quem instala muitos jogos, 2 TB são recomendáveis. Separar sistema e jogos pode facilitar a organização'],
      ['Tipo','NVMe M.2 (mais rápido) > SSD SATA > HD mecânico (mais lento)'],
      ['Velocidade de leitura','Leitura sequencial em MB/s; influencia carregamento de jogos e transferência de arquivos'],
      ['Velocidade de gravação','Gravação sequencial em MB/s; influencia salvamento e cópia de arquivos grandes'],
      ['TBW','Volume total de dados que pode ser gravado ao longo da vida útil, expresso em TB'],
      ['Cache','Cache dedicado pode melhorar o desempenho de leitura e gravação aleatórias; aparece em alguns modelos avançados'],
    ],
    knowledge: [
      {
        title: '1. Qual tipo de SSD escolher?',
        text: 'SSD NVMe M.2: padrão predominante, instalado no conector M.2 da placa-mãe; velocidades típicas variam bastante conforme o modelo. PCIe 4.0 oferece bom equilíbrio, enquanto PCIe 5.0 é mais rápido, mas tende a esquentar mais e custar mais.\nSSD SATA: interface mais antiga, com velocidade próxima de 550 MB/s; útil para atualizar computadores antigos.\nHD mecânico: mais lento (cerca de 150 MB/s), mas tem menor custo por TB e pode servir como unidade de armazenamento de grande capacidade.',
        example: 'Comparação ilustrativa de inicialização até a área de trabalho: NVMe SSD, cerca de 8 segundos; SSD SATA, cerca de 15 segundos; HD mecânico, cerca de 40 segundos ou mais. Os resultados reais variam conforme o computador e o sistema.\nEm carregamentos de jogos, a diferença também depende do título, do sistema e do hardware.',
      },
      {
        title: '2. Qual capacidade escolher?',
        text: '512 GB: pode atender ao sistema e a poucos jogos grandes, mas oferece pouco espaço; não é a opção mais indicada para quem instala muitos jogos.\n1 TB: escolha comum, suficiente para o sistema, vários jogos grandes e arquivos do dia a dia.\n2 TB: oferece mais folga e reduz a necessidade de desinstalar jogos.\n4 TB ou mais: indicado para criadores de conteúdo e profissionais que trabalham com arquivos grandes.',
        example: 'Uma opção é começar com um SSD NVMe de 1 TB para sistema e jogos e adicionar outro de 2 TB quando necessário. Muitas placas-mãe oferecem dois conectores M.2, mas confirme a quantidade disponível no seu modelo.'
      },
      {
        title: '3. Cuidados ao comprar um SSD',
        text: '1. Verifique o tipo de memória NAND. TLC costuma oferecer maior resistência de gravação que QLC, embora a durabilidade real dependa do modelo, da capacidade e da garantia. SSDs QLC também podem ser adequados para jogos e uso cotidiano; observe o desempenho sustentado e o TBW.\n2. O ZhiTai (YMTC) TiPlus7100 é um exemplo de SSD PCIe 4.0 que recebeu boas avaliações; compare testes independentes e preços atuais antes de escolher.\n3. Evite modelos sem procedência e marcas desconhecidas quando for armazenar dados importantes. Marcas conhecidas incluem Samsung, Western Digital, SK hynix, ZhiTai e Kioxia.\n4. Um SSD com DRAM dedicada pode beneficiar certas cargas de trabalho, mas a ausência de DRAM não torna automaticamente um SSD inadequado. Considere o uso, o controlador, a memória NAND e os testes do modelo.\n5. M.2 é o formato físico, não o protocolo: há SSDs M.2 SATA e NVMe. Confira se a placa-mãe e o SSD usam o mesmo protocolo.'
      }
    ],
    options: [
   { name: 'Western Digital SN770 1 TB', price: 459, specs: '1 TB / NVMe PCIe4.0 / leitura de 5.150 MB/s / gravação de 4.900 MB/s / sem cache', score: 110000, tier: 'Alto desempenho com ótimo custo-benefício', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 1024, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 5150, writeSpeed: 4900, hasCache: false } },
   { name: 'Samsung 990 EVO Plus 1 TB', price: 549, specs: '1 TB / NVMe PCIe4.0 / leitura7250MB/s / gravação6300MB/s / sem cache', score: 130000, tier: 'Velocidade topo de linha', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 1024, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7250, writeSpeed: 6300, hasCache: false } },
   { name: 'ZhiTai TiPlus7100 2 TB', price: 899, specs: '2 TB / NVMe PCIe4.0 / leitura7000MB/s / gravação6000MB/s / sem cache', score: 140000, tier: 'SSD nacional de 2 TB, topo de linha', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7000, writeSpeed: 6000, hasCache: false } },
   { name: 'Samsung 990 PRO 2 TB', price: 1299, specs: '2 TB / NVMe PCIe4.0 / leitura7450MB/s / gravação6900MB/s / cache dedicado', score: 160000, tier: 'Desempenho premium', shape: 'ssd-m2-premium', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7450, writeSpeed: 6900, hasCache: true } },
   { name: 'Western Digital SN850X 4 TB', price: 2499, specs: '4 TB / NVMe PCIe4.0 / leitura de 7.300 MB/s / gravação de 6.600 MB/s / cache dedicado', score: 180000, tier: 'Alta capacidade, desempenho topo de linha', shape: 'ssd-m2-premium', structuredSpecs: { type: 'NVMe', capacity: 4096, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7300, writeSpeed: 6600, hasCache: true } },
   { name: 'Samsung 990 PRO 4 TB', price: 3299, specs: '4 TB / NVMe PCIe4.0 / leitura7450MB/s / gravação6900MB/s / cache dedicado', score: 200000, tier: 'SSD premium de 4 TB, topo de linha', shape: 'ssd-m2-premium', structuredSpecs: { type: 'NVMe', capacity: 4096, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7450, writeSpeed: 6900, hasCache: true } },
   { name: 'Kioxia EXCERIA Pro 1 TB', price: 429, specs: '1 TB / NVMe PCIe4.0 / leitura de 7.300 MB/s / gravação6400MB/s / Toshibafabricante original', score: 125000, tier: 'Fabricante original, alto desempenho e custo-benefício', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 1024, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7300, writeSpeed: 6400, hasCache: false } },
   { name: 'SK hynix P41 Platinum 1 TB', price: 549, specs: '1 TB / NVMe PCIe4.0 / leitura7000MB/s / gravação6500MB/s / cache dedicado', score: 135000, tier: 'Fabricante original, topo de linha', shape: 'ssd-m2-premium', structuredSpecs: { type: 'NVMe', capacity: 1024, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7000, writeSpeed: 6500, hasCache: true } },
   { name: 'Fanxiang S790 2 TB', price: 699, specs: '2 TB / NVMe PCIe4.0 / leitura7450MB/s / gravação6900MB/s / chip nacional', score: 135000, tier: 'SSD nacional de alta capacidade com ótimo custo-benefício', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7450, writeSpeed: 6900, hasCache: false } },
   { name: 'Western Digital SN850X 2 TB', price: 1299, specs: '2 TB / NVMe PCIe4.0 / leitura de 7.300 MB/s / gravação de 6.600 MB/s / cache dedicado', score: 160000, tier: 'Alto desempenho para jogos', shape: 'ssd-m2-premium', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7300, writeSpeed: 6600, hasCache: true } },
   { name: 'Samsung 870 EVO 2 TB', price: 999, specs: '2 TB / SATA 2.5pol. / leitura560MB/s / gravação530MB/s / Samsungfabricante original', score: 80000, tier: 'SATA clássico de alta capacidade', shape: 'ssd-sata', structuredSpecs: { type: 'SATA', capacity: 2048, interface: 'SATA', protocol: 'SATA3', readSpeed: 560, writeSpeed: 530, hasCache: true } },
   { name: 'Western Digital SN580 1 TB', price: 399, specs: '1 TB / NVMe PCIe4.0 / leitura de 4.150 MB/s / gravação de 4.150 MB/s / sem cache', score: 105000, tier: 'PCIe 4.0 de entrada', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 1024, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 4150, writeSpeed: 4150, hasCache: false } },
   { name: 'Western Digital SN580 2 TB', price: 749, specs: '2 TB / NVMe PCIe4.0 / leitura de 4.150 MB/s / gravação de 4.150 MB/s / sem cache', score: 120000, tier: 'PCIe 4.0 de entrada e alta capacidade', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 4150, writeSpeed: 4150, hasCache: false } },
   { name: 'Western Digital SN770 2 TB', price: 899, specs: '2 TB / NVMe PCIe4.0 / leitura de 5.150 MB/s / gravação4850MB/s / sem cache', score: 130000, tier: 'SSD de 2 TB com alto desempenho e ótimo custo-benefício', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 5150, writeSpeed: 4850, hasCache: false } },
   { name: 'ZhiTai Ti600 1 TB', price: 429, specs: '1 TB / NVMe PCIe4.0 / leitura7000MB/s / gravação6000MB/s / fabricante nacional', score: 128000, tier: 'SSD nacional de alta velocidade, topo de linha', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 1024, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7000, writeSpeed: 6000, hasCache: false } },
   { name: 'ZhiTai TiPlus5000 1 TB', price: 459, specs: '1 TB / NVMe PCIe3.0 / leitura3500MB/s / gravação3100MB/s / fabricante nacional', score: 115000, tier: 'SSD nacional PCIe 3.0 topo de linha', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 1024, interface: 'M.2', protocol: 'PCIe 3.0', readSpeed: 3500, writeSpeed: 3100, hasCache: false } },
   { name: 'ZhiTai Ti600 2 TB', price: 799, specs: '2 TB / NVMe PCIe4.0 / leitura7000MB/s / gravação6000MB/s / fabricante nacional', score: 138000, tier: 'SSD nacional de alta capacidade, topo de linha', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7000, writeSpeed: 6000, hasCache: false } },
   { name: 'SK hynix P41 Platinum 2 TB', price: 1199, specs: '2 TB / NVMe PCIe4.0 / leitura7000MB/s / gravação6500MB/s / cache dedicado', score: 155000, tier: 'Fabricante original, topo de linha de 2 TB', shape: 'ssd-m2-premium', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7000, writeSpeed: 6500, hasCache: true } },
   { name: 'Kioxia EXCERIA G2 1 TB', price: 389, specs: '1 TB / NVMe PCIe3.0 / leitura2100MB/s / gravação1700MB/s / Toshibafabricante original', score: 100000, tier: 'PCIe 3.0 de entrada, fabricante original', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 1024, interface: 'M.2', protocol: 'PCIe 3.0', readSpeed: 2100, writeSpeed: 1700, hasCache: false } },
   { name: 'Fanxiang S500 Pro 2 TB', price: 599, specs: '2 TB / NVMe PCIe4.0 / leitura7400MB/s / gravação6700MB/s / chip nacional', score: 130000, tier: 'SSD nacional de alta capacidade com ótimo custo-benefício', shape: 'ssd-m2', structuredSpecs: { type: 'NVMe', capacity: 2048, interface: 'M.2', protocol: 'PCIe 4.0', readSpeed: 7400, writeSpeed: 6700, hasCache: false } },
    ]
  },

  // ==================== 电源 ====================
  psu: {
    id: 'psu',
    name: 'Fonte de alimentação',
    icon: 'plug-zap',
    shortName: 'Fonte',
    position: { top: '62%', left: '20%', width: '18%', height: '14%' },
    description: '电源是整台电脑的"心脏"，把220V市电转换成各配件需要的低压直流电。电源是装机中最不能省钱的配件——劣质电源轻则死机重启，重则一波带走主板显卡，甚至起火。',
    specs: [
      ['额定功率','电源能持续输出的最大功率，单位瓦(W)。不是峰值功率！'],
      ['80PLUS认证','转换效率认证：白牌<铜牌<金牌<白金<钛金。金牌是甜点'],
      ['模组类型','非模组（线全固定）/ 半模组 / 全模组（线可全拆）'],
      ['+12V输出','最重要的参数，CPU和显卡都用+12V供电'],
      ['电容类型','日系电容>台系电容>国产电容，影响寿命和稳定性'],
      ['质保年限','5年起步，好电源10年保。质保期短=厂家自己都没信心'],
    ],
    knowledge: [
      {
        title: '一、功率选多大？',
        text: '公式：CPU满载功耗 + 显卡满载功耗 + 150W余量 = 建议最低功率\n\n常见配置参考：\ni5+4060 → 550W-650W\ni5+4070 Super → 650W-750W\ni7+4070 Ti Super → 750W-850W\ni9+4080/4090 → 850W-1000W+',
        example: '举个栗子：i5-14600KF（满载约180W）+ RTX 4070 Super（满载约220W）+ 其他配件约80W + 余量150W = 约630W，建议选650W或750W电源。\n电源不是越大越好——电源在50%-70%负载时转换效率最高。买太大浪费钱，买太小会过载保护。'
      },
      {
        title: '二、80PLUS认证是什么？',
        text: '80PLUS是电源转换效率的认证标准，代表电源把交流电转成直流电时的损耗率：\n白牌：80%效率（20%电能变成热浪费了）\n铜牌：82-85%效率\n金牌：87-90%效率（推荐，性价平衡）\n白金：90-92%效率\n钛金：92-94%效率（顶级，贵）',
        example: '金牌和白金牌的差价大约200-500元，按电费0.6元/度算，需要很多年才能回本。所以金牌是甜点选择，白金/钛金适合预算充足或24小时开机的用户。'
      },
      {
        title: '三、选购电源的注意事项',
        text: '1. 只买大品牌！推荐：海韵（品质标杆）、振华、长城、海盗船、安钛克。不要买杂牌/山寨电源！\n2. 全模组vs非模组：全模组贵100-200元但理线方便很多，机箱整洁。非模组线全固定，多余线材不好藏。\n3. 认准日系/台系主电容。劣质电容2-3年后鼓包漏液，电源就废了。\n4. 质保7年以上的电源基本闭眼买，厂家敢保这么久说明品质过硬。海韵部分型号10年保。\n5. ATX 3.0/3.1标准的新电源有原生12VHPWR接口，直连RTX 40系显卡，不用转接线更安全。'
      }
    ],
    options: [
   { name: 'Great Wall G7 650 W 80 Plus Gold totalmente modular', price: 499, specs: '650 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 7anos de garantia', score: 80000, tier: 'Intermediário com ótimo custo-benefício', shape: 'psu-standard', structuredSpecs: { wattage: 650, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: false, warranty: 7 } },
   { name: 'Seasonic FOCUS GX-750 80 Plus Gold', price: 749, specs: '750 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 90000, tier: 'Referência em qualidade', shape: 'psu-premium', structuredSpecs: { wattage: 750, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
   { name: 'Super Flower LEADEX III 850 W 80 Plus Gold', price: 899, specs: '850 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 10anos de garantia', score: 95000, tier: 'Configuração avançada e escolha confiável', shape: 'psu-premium', structuredSpecs: { wattage: 850, rating: '80PLUS Gold', modular: 'full', atxVersion: '2.4', has12VHPWR: false, warranty: 10 } },
   { name: 'Seasonic VERTEX GX-1000 80 Plus Gold', price: 1399, specs: '1000 W / 80PLUS80 Plus Gold / totalmente modular / ATX3.0 / 12anos de garantia', score: 105000, tier: 'Topo de linha, preparada para o futuro', shape: 'psu-premium', structuredSpecs: { wattage: 1000, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 12 } },
   { name: 'Seasonic PRIME TX-1300 80 Plus Titanium', price: 3299, specs: '1300 W / 80PLUS80 Plus Titanium / totalmente modular / capacitores japoneses / 12anos de garantia / ATX3.0 / 12VHPWR', score: 130000, tier: '80 Plus Titanium topo de linha', shape: 'psu-premium', structuredSpecs: { wattage: 1300, rating: '80PLUS Titanium', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 12 } },
   { name: 'Corsair AX1600i 80 Plus Titanium', price: 4299, specs: '1600 W / 80PLUS80 Plus Titanium / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 150000, tier: '80 Plus Titanium premium', shape: 'psu-premium', structuredSpecs: { wattage: 1600, rating: '80PLUS Titanium', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
   { name: 'Antec NE750 80 Plus Gold totalmente modular', price: 649, specs: '750 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 7anos de garantia', score: 85000, tier: '80 Plus Gold com alto desempenho e custo-benefício', shape: 'psu-standard', structuredSpecs: { wattage: 750, rating: '80PLUS Gold', modular: 'full', atxVersion: '2.4', has12VHPWR: false, warranty: 7 } },
   { name: 'Cooler Master V850 Gold V2 80 Plus Gold', price: 799, specs: '850 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 95000, tier: '80 Plus Gold de marca reconhecida', shape: 'psu-premium', structuredSpecs: { wattage: 850, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
   { name: 'SAMA XP1200 80 Plus Platinumtotalmente modular', price: 999, specs: '1200 W / 80PLUS80 Plus Platinum / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 115000, tier: '80 Plus Platinum nacional, topo de linha', shape: 'psu-premium', structuredSpecs: { wattage: 1200, rating: '80PLUS Platinum', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
   { name: 'FSP Hydro PTM X Pro 1000 W', price: 1299, specs: '1000 W / 80PLUS80 Plus Platinum / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 110000, tier: '80 Plus Platinum de alta qualidade', shape: 'psu-premium', structuredSpecs: { wattage: 1000, rating: '80PLUS Platinum', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
   { name: 'Great Wall G7 750 W 80 Plus Gold totalmente modular', price: 599, specs: '750 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 7anos de garantia', score: 85000, tier: 'Fonte nacional 80 Plus Gold de 750 W', shape: 'psu-standard', structuredSpecs: { wattage: 750, rating: '80PLUS Gold', modular: 'full', atxVersion: '2.4', has12VHPWR: false, warranty: 7 } },
   { name: 'Great Wall GX850 80 Plus Gold totalmente modular', price: 699, specs: '850 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 7anos de garantia / ATX3.0', score: 92000, tier: 'Fonte nacional 80 Plus Gold de 850 W', shape: 'psu-premium', structuredSpecs: { wattage: 850, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 7 } },
   { name: 'Seasonic FOCUS GM-550 80 Plus Gold semimodular', price: 499, specs: '550 W / 80PLUS80 Plus Gold / semimodular / capacitores japoneses / 7anos de garantia', score: 75000, tier: 'Seasonic 80 Plus Gold de entrada', shape: 'psu-standard', structuredSpecs: { wattage: 550, rating: '80PLUS Gold', modular: 'semi', atxVersion: '2.4', has12VHPWR: false, warranty: 7 } },
   { name: 'Seasonic FOCUS GX-850 80 Plus Gold', price: 899, specs: '850 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 98000, tier: 'Seasonic 80 Plus Gold de 850 W', shape: 'psu-premium', structuredSpecs: { wattage: 850, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
   { name: 'Seasonic PRIME GX-1000 80 Plus Gold', price: 1599, specs: '1000 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 12anos de garantia / ATX3.0', score: 108000, tier: 'Seasonic 80 Plus Gold topo de linha', shape: 'psu-premium', structuredSpecs: { wattage: 1000, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 12 } },
   { name: 'Super Flower LEADEX VII 750 W 80 Plus Gold', price: 799, specs: '750 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 92000, tier: 'Super Flower de 750 W e alta qualidade', shape: 'psu-premium', structuredSpecs: { wattage: 750, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
   { name: 'Super Flower LEADEX VII 1000 W 80 Plus Gold', price: 1299, specs: '1000 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 105000, tier: 'Super Flower 80 Plus Gold topo de linha', shape: 'psu-premium', structuredSpecs: { wattage: 1000, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
   { name: 'Antec NE850 80 Plus Gold totalmente modular', price: 749, specs: '850 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 7anos de garantia / ATX3.0', score: 93000, tier: 'Antec 80 Plus Gold de 850 W', shape: 'psu-premium', structuredSpecs: { wattage: 850, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 7 } },
   { name: 'Corsair RM850e 80 Plus Gold totalmente modular', price: 849, specs: '850 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 7anos de garantia / ATX3.0', score: 96000, tier: 'Corsair 80 Plus Gold de 850 W', shape: 'psu-premium', structuredSpecs: { wattage: 850, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 7 } },
   { name: 'SAMA Black Hole 850 W 80 Plus Gold totalmente modular', price: 649, specs: '850 W / 80PLUS80 Plus Gold / totalmente modular / capacitores japoneses / 10anos de garantia / ATX3.0', score: 95000, tier: 'Fonte nacional de 850 W topo de linha', shape: 'psu-premium', structuredSpecs: { wattage: 850, rating: '80PLUS Gold', modular: 'full', atxVersion: '3.0', has12VHPWR: true, warranty: 10 } },
    ]
  },

  // ==================== CPU散热器 ====================
  cooler: {
    id: 'cooler',
    name: 'Cooler do processador',
    icon: 'fan',
    shortName: 'Cooler',
    position: { top: '14%', left: '40%', width: '16%', height: '10%' },
    description: 'CPU散热器负责给CPU降温。CPU在高负载时会产生大量热量，如果散热不够，CPU会自动降频保护（俗称"撞温度墙"），电脑就会变卡。散热器分风冷和水冷两大类。',
    specs: [
      ['类型','风冷（塔式/下压式）vs 水冷（一体式/分体式）'],
      ['解热功耗(TDP)','散热器最大能压住的CPU功耗，单位W'],
      ['风扇尺寸','12cm是主流，14cm更大风量，9cm是小机箱专用'],
      ['冷排尺寸','仅水冷：120/240/280/360mm，越大散热越强'],
      ['噪音(dB)','满载时风扇声音大小，≤30dB安静'],
      ['高度','风冷散热器总高度，必须小于机箱散热器限高'],
    ],
    knowledge: [
      {
        title: '一、风冷 vs 水冷 怎么选？',
        text: '风冷：通过金属鳍片+热管传导热量，风扇吹走热量。优点是便宜、耐用（基本不会坏）、安装简单。缺点是体积大，高端风冷可能挡内存。\n水冷（一体式/AIO）：通过液体循环带走热量，冷排+风扇散热。优点是散热强、颜值高、不挡内存。缺点是贵、有极低概率漏液（虽然现在很少见）、水泵有寿命（约5-6年）。',
        example: 'i3/i5/R5：百元级风冷完全够了（如利民PA120 SE ¥149）\ni7/R7：推荐双塔风冷或240水冷（¥200-500）\ni9/R9：建议280/360水冷（¥500-1000），高端CPU发热大户\n新手推荐风冷——不用担心漏液，安装也更简单。'
      },
      {
        title: '二、风冷散热器怎么选？',
        text: '看三个参数：热管数量（4-7根，越多越好）、鳍片面积（越大散热越好）、风扇质量和数量。\n单塔：一个散热塔+一个风扇，体积小，适合i5/R5级别。\n双塔：两个散热塔+两个风扇（或一个夹在中间），体积大但散热强，适合i7/i9。\n下压式：风扇水平吹向CPU，高度低，ITX小机箱专用。',
        example: '利民 PA120 SE（¥149）：双塔双风扇6热管，解热265W，百元价位能压i7。\n九州风神 阿萨辛4（¥499）：旗舰双塔风冷，解热300W+，性能和240水冷相当。\n注意：买风冷一定查机箱"散热器限高"参数！很多双塔风冷高度超过155mm，小机箱放不下。'
      },
      {
        title: '三、水冷散热器怎么选？',
        text: '120mm水冷：单风扇，散热能力约等于百元风冷，基本不推荐。\n240mm水冷（双风扇）：解热250-350W，适合i7/R7。\n360mm水冷（三风扇）：解热350W+，适合i9/R9超频。\n买水冷一定要确认机箱有相应的冷排安装位！',
        example: '水冷推荐：九州风神 冰堡垒 240（¥469）是入门水冷首选，ARGB颜值高，性能稳定。\n恩杰 Kraken系列（¥799起）带LCD屏幕，可以显示温度或自定义图案，颜值超高但不影响性能。\n水冷质保一般3-6年。过保后建议更换，水泵寿命到了可能导致散热失效。'
      }
    ],
    options: [
   { name: 'Thermalright PA120 SE air cooler de torre dupla', price: 149, specs: 'torre dupla com duas ventoinhas / 6heatpipes / dissipação térmica de até 265 W / ≤25.6 dB / altura155 mm', score: 50000, tier: 'Air cooler econômico de referência', shape: 'cooler-air-dual', structuredSpecs: { type: 'air', height: 155, tdp: 265, fans: 2, noise: 25.6, radiatorSize: null } },
   { name: 'DeepCool LS 240 refrigeração líquida', price: 469, specs: '240 mmwater cooler AIO / ARGB / ventoinhas / dissipação térmica de até 300 W / ≤30 dB', score: 65000, tier: 'Water cooler de entrada com visual sofisticado', shape: 'cooler-aio-240', structuredSpecs: { type: 'aio', height: null, tdp: 300, fans: 2, noise: 30, radiatorSize: '240' } },
   { name: 'DeepCool LS 360 refrigeração líquida', price: 649, specs: '360 mmwater cooler AIO / ARGB / ventoinhas / dissipação térmica de até 350 W+ / ≤32 dB', score: 72000, tier: 'Refrigeração potente com radiador de grande dimensão', shape: 'cooler-aio-360', structuredSpecs: { type: 'aio', height: null, tdp: 350, fans: 3, noise: 32, radiatorSize: '360' } },
   { name: 'NZXT Kraken X53 240 RGB', price: 799, specs: '240 mmwater cooler AIO / 1.54pol.LCDtela / 6anos de garantia / Asetek7ª geraçãobomba', score: 75000, tier: 'Water cooler topo de linha com tela', shape: 'cooler-aio-240-nzxt', structuredSpecs: { type: 'aio', height: null, tdp: 300, fans: 2, noise: 28, radiatorSize: '240' } },
   { name: 'ASUS ROG RYUJIN III 360 ARGB', price: 1999, specs: '360 mmwater cooler AIO / 3.5pol.LCDtela / Asetek8ª geraçãobomba / ARGB / ventoinhas / 6anos de garantia', score: 85000, tier: 'Water cooler LCD topo de linha', shape: 'cooler-aio-360', structuredSpecs: { type: 'aio', height: null, tdp: 400, fans: 3, noise: 32, radiatorSize: '360' } },
   { name: 'Corsair iCUE H170i 420', price: 2499, specs: '420 mmsuperradiador grande / 3×14 cmlevitação magnéticaventoinhas / iCUEiluminação / 5anos de garantia', score: 90000, tier: 'Radiador de 420 mm de alto desempenho', shape: 'cooler-aio-360', structuredSpecs: { type: 'aio', height: null, tdp: 450, fans: 3, noise: 30, radiatorSize: '420' } },
   { name: 'Noctua NH-D15 air cooler de torre dupla', price: 599, specs: 'torre dupla com duas ventoinhas / 6heatpipes / dissipação térmica de até 280 W / ≤24.6 dB / altura165 mm', score: 65000, tier: 'Referência em refrigeração a ar', shape: 'cooler-air-dual', structuredSpecs: { type: 'air', height: 165, tdp: 280, fans: 2, noise: 24.6, radiatorSize: null } },
   { name: 'Cooler Master ML360L Core ARGB', price: 599, specs: '360 mmwater cooler AIO / ARGB / ventoinhas / dissipação térmica de até 350 W / ≤32 dB', score: 70000, tier: 'Water cooler de 360 mm com ótimo custo-benefício', shape: 'cooler-aio-360', structuredSpecs: { type: 'aio', height: null, tdp: 350, fans: 3, noise: 32, radiatorSize: '360' } },
   { name: 'Corsair H150i iCUE LINK 360', price: 1699, specs: '360 mmwater cooler AIO / iCUEiluminação / ventoinhas magnéticas / 5anos de garantia', score: 82000, tier: 'Corsair 360 mm topo de linha', shape: 'cooler-aio-360', structuredSpecs: { type: 'aio', height: null, tdp: 380, fans: 3, noise: 30, radiatorSize: '360' } },
   { name: 'Phanteks Glacier One 360', price: 999, specs: '360 mmwater cooler AIO / ARGB / ventoinhas / Asetek7ª geraçãobomba / 5anos de garantia', score: 78000, tier: 'Phanteks topo de linha', shape: 'cooler-aio-360', structuredSpecs: { type: 'aio', height: null, tdp: 370, fans: 3, noise: 31, radiatorSize: '360' } },
   { name: 'Thermalright FC140 air cooler de torre dupla', price: 249, specs: 'torre dupla com duas ventoinhas / 5heatpipes / dissipação térmica de até 280 W / ≤25.6 dB / altura158 mm', score: 55000, tier: 'Air cooler de torre dupla, configuração avançada', shape: 'cooler-air-dual', structuredSpecs: { type: 'air', height: 158, tdp: 280, fans: 2, noise: 25.6, radiatorSize: null } },
   { name: 'Thermalright AX120 R SE air cooler de torre única', price: 69, specs: 'torre únicauma ventoinha / 4heatpipes / dissipação térmica de até 180 W / ≤25.6 dB / altura148 mm', score: 38000, tier: 'Air cooler econômico de entrada', shape: 'cooler-air', structuredSpecs: { type: 'air', height: 148, tdp: 180, fans: 1, noise: 25.6, radiatorSize: null } },
   { name: 'Thermalright BA120 air cooler de torre única', price: 89, specs: 'torre únicauma ventoinha / 6heatpipes / dissipação térmica de até 245 W / ≤25.6 dB / altura154 mm', score: 45000, tier: 'Ótimo custo-benefício, seis heatpipes', shape: 'cooler-air', structuredSpecs: { type: 'air', height: 154, tdp: 245, fans: 1, noise: 25.6, radiatorSize: null } },
   { name: 'DeepCool Assassin4S air cooler de torre dupla', price: 459, specs: 'torre dupla com duas ventoinhas / 7heatpipes / dissipação térmica de até 300 W / ≤29.3 dB / altura164 mm', score: 68000, tier: 'Air cooler de torre dupla topo de linha', shape: 'cooler-air-dual', structuredSpecs: { type: 'air', height: 164, tdp: 300, fans: 2, noise: 29.3, radiatorSize: null } },
   { name: 'DeepCool GAMMAXX 400 air cooler de torre dupla', price: 199, specs: 'torre dupla com duas ventoinhas / 6heatpipes / dissipação térmica de até 260 W / ≤29.4 dB / altura155 mm', score: 52000, tier: 'Air cooler de torre dupla clássico', shape: 'cooler-air-dual', structuredSpecs: { type: 'air', height: 155, tdp: 260, fans: 2, noise: 29.4, radiatorSize: null } },
   { name: 'DeepCool AK620 air cooler de torre dupla', price: 269, specs: 'torre dupla com duas ventoinhas / 6heatpipes / dissipação térmica de até 280 W / ≤28 dB / altura160 mm', score: 58000, tier: 'Torre dupla de alto desempenho', shape: 'cooler-air-dual', structuredSpecs: { type: 'air', height: 160, tdp: 280, fans: 2, noise: 28, radiatorSize: null } },
   { name: 'Noctua NH-U12A air cooler de torre única', price: 699, specs: 'torre única com duas ventoinhas / 7heatpipes / dissipação térmica de até 250 W / ≤22.6 dB / altura158 mm', score: 68000, tier: 'Noctua de torre única topo de linha', shape: 'cooler-air', structuredSpecs: { type: 'air', height: 158, tdp: 250, fans: 2, noise: 22.6, radiatorSize: null } },
   { name: 'Noctua NH-D15S air cooler de torre dupla', price: 549, specs: 'torre dupla com uma ventoinha / 6heatpipes / dissipação térmica de até 270 W / ≤24.6 dB / altura160 mm', score: 65000, tier: 'NH-D15 com foco em compatibilidade', shape: 'cooler-air-dual', structuredSpecs: { type: 'air', height: 160, tdp: 270, fans: 1, noise: 24.6, radiatorSize: null } },
   { name: 'Valkyrie VK GL36 AMG refrigeração líquida', price: 799, specs: '360 mmwater cooler AIO / ARGB / ventoinhas / dissipação térmica de até 380 W+ / ≤32 dB', score: 78000, tier: 'Water cooler nacional de 360 mm com ótimo custo-benefício', shape: 'cooler-aio-360', structuredSpecs: { type: 'aio', height: null, tdp: 380, fans: 3, noise: 32, radiatorSize: '360' } },
   { name: 'Valkyrie VK C420 refrigeração líquida', price: 1099, specs: '420 mmwater cooler AIO / ARGB / ventoinhas / dissipação térmica de até 450 W+ / ≤33 dB / 4anos de garantia', score: 88000, tier: 'Refrigeração de 420 mm extremamente potente', shape: 'cooler-aio-360', structuredSpecs: { type: 'aio', height: null, tdp: 450, fans: 3, noise: 33, radiatorSize: '420' } },
    ]
  },

  // ==================== 散热风扇 ====================
  fan: {
    id: 'fan',
    name: 'Ventoinhas do gabinete',
    icon: 'wind',
    shortName: 'Ventoinha',
    position: { top: '50%', left: '5%', width: '90%', height: '10%' },
    description: '机箱散热风扇负责机箱内部的空气流通。合理的风道设计（前进后出、下进上出）能把CPU和显卡产生的热量快速排出机箱，让整机温度降低5-15°C。风扇是装机成本最低但效果最显著的散热升级手段。',
    specs: [
      ['尺寸','12cm是绝对主流，14cm风量更大更安静，9cm/8cm是ITX小机箱专用'],
      ['转速(RPM)','每分钟转数，800-2000RPM是主流范围，越高风量越大但噪音也大'],
      ['风量(CFM)','每分钟吹出多少立方英尺空气，≥50CFM算合格，≥70CFM算优秀'],
      ['风压(mmH₂O)','气流穿透力，冷排/密集防尘网需要高风压扇'],
      ['噪音(dB/A)','≤25dB几乎无声，25-30dB正常可接受，≥35dB吵'],
      ['轴承类型','油封便宜寿命短 / FDB/滚珠轴承安静长寿 / 磁悬浮顶级'],
      ['接口','3pin=电压调速 / 4pin=PWM精准调速 / ARGB=5V3针灯效控制'],
      ['灯效','无光 / 单色LED / ARGB可寻址（主板软件同步变色）'],
    ],
    knowledge: [
      {
        title: '一、进气 VS 排风 —— 风道怎么搭？',
        text: '机箱风道的基本原则：前进风、后出风、下进风、上出风（热空气自然上升）。\n进气扇（前/下）：负责把冷空气吸入机箱，装在防尘网后面。\n排气扇（后/上）：负责把机箱内热空气排出，装在机箱后方和顶部。\n进风量应略大于排风量（正压差），可以减少灰尘从缝隙进入。',
        example: '最经典的风道：前面3个进风扇 + 后面1个排风扇 + 顶部2个排风扇。\n举个栗子：你的机箱前面自带3个ARGB进风扇，后面没有风扇。此时只需要花几十块买1个12cm风扇装在后面排风，整机温度就能降5-8°C，性价比最高的散热升级。'
      },
      {
        title: '二、12cm VS 14cm —— 选多大？',
        text: '12cm是绝对主流，市售95%的风扇都是这个尺寸，兼容性最好，几乎所有机箱都支持。\n14cm风扇在同样转速下风量更大、噪音更低，但需要机箱有对应的安装位（大机箱才有）。\n9cm/8cm风扇用于ITX小机箱或特殊位置（如部分机箱的底部进风）。',
        example: '12cm推荐：ARCTIC P12 PWM（¥59）是海外公认的性价比之王，风量大噪音低。\n14cm推荐：ARCTIC P14 PWM（¥69）装在支持14cm位的前面，比12cm多30%风量。\n买之前一定要确认你的机箱风扇位支持什么尺寸！'
      },
      {
        title: '三、风量扇 VS 风压扇 —— 有什么区别？',
        text: '风量扇（Airflow）：扇叶宽大，转速不高但风量大，适合作为机箱的进风和排风扇（没有阻挡）。\n风压扇（Static Pressure）：扇叶窄多，转速高，气流穿透力强，适合吹冷排、吹硬盘笼等有阻碍的位置。\n大多数人只需要买风量扇就够了——进风和排风都用风量扇。只有装水冷冷排时才需要风压扇。',
        example: '举个栗子：你买了240水冷，冷排上的原装风扇就是风压扇。如果你想换个更好的，猫头鹰NF-A12x25（¥199）是顶级风压扇。\n但如果你只是往机箱后面加一个排风扇，不需要风压扇，利民TL-C12C（¥39）就完全够了。'
      },
      {
        title: '四、轴承 & 寿命 —— 便宜扇和贵扇差在哪？',
        text: '油封轴承（Sleeve）：最便宜（¥30以内），寿命1-2年，时间长了会嗡嗡响。\n来福轴承（Rifle）：油封的升级版，寿命3-5年，¥30-50价位常见。\nFDB液压轴承：安静长寿（5-10年），¥50-150价位主力。\n双滚珠轴承：轴承寿命最长（10年+），但噪音略大，工业扇和服务器扇常用。\n磁悬浮/SSO轴承：猫头鹰独家，安静+长寿，但贵（¥150+）。',
        example: 'ARCTIC P12（¥59）用的是FDB轴承，安静长寿，能用5年以上不吵。\n利民TL-C12C（¥39）用的是来福轴承，性价比高但2-3年后可能噪音变大。\n猫头鹰NF-A12x25（¥199）是磁悬浮轴承，保6年，基本用到你换电脑它还是静音的。'
      },
      {
        title: '五、RGB / ARGB —— 灯效怎么选？',
        text: '无光风扇：纯性能取向，不发光，最便宜也最安静（因为没有灯珠产生的微小噪音）。\n单色LED：发光但颜色固定，用3pin或大4D供电，不能调色。\nARGB（可寻址RGB）：5V 3针接口，接主板ARGB口，可以用华硕AURA/微星Mystic Light等软件控制颜色和动态效果。每个LED灯珠可以独立变色，能做出彩虹流光效果。\n注意：不要买12V 4针的普通RGB风扇（和ARGB不通用），现在基本淘汰了。',
        example: 'ARGB推荐：联力积木SL120（¥199）是RGB风扇天花板——可以磁吸拼接，一根线带3个风扇，灯效最美。\n性价比ARGB：酷冷至尊MF120 Halo（¥69）双面光环颜值高。\n无光推荐：ARCTIC P12 PST（¥59）纯黑无光性能扇。'
      }
    ],
    options: [
   { name: 'Thermalright TL-C12C-S Preto×3', price: 117, specs: '12 cm / 1500 RPM / 66 CFM / ≤25.6 dB / rolamento Rifle / conector PWM de 4 pinos', score: 15000, tier: 'Opção de entrada com ótimo custo-benefício', shape: 'fan', structuredSpecs: { size: 120, rpm: 1500, airflow: 66, pressure: 1.5, noise: 25.6, bearing: 'rifle', pwm: true, argb: false } },
   { name: 'ARCTIC P12 PWM PST ×3', price: 177, specs: '12 cm / 1800 RPM / 56 CFM / ≤22.5 dB / rolamento FDB / conector PWM de 4 pinos', score: 22000, tier: 'Silenciosa e de alto desempenho', shape: 'fan', structuredSpecs: { size: 120, rpm: 1800, airflow: 56, pressure: 1.8, noise: 22.5, bearing: 'fdb', pwm: true, argb: false } },
   { name: 'Cooler Master MF120 Halo ×3', price: 207, specs: '12 cm / 1800 RPM / 55 CFM / ≤30 dB/ Iluminação RGB em ambos os lados / rolamento Rifle', score: 20000, tier: 'ARGB com visual sofisticado', shape: 'fan', structuredSpecs: { size: 120, rpm: 1800, airflow: 55, pressure: 1.6, noise: 30, bearing: 'rifle', pwm: true, argb: true } },
   { name: 'Noctua NF-A12x25 PWM', price: 199, specs: '12 cm / 2000 RPM / 60 CFM / ≤22.6 dB / SSOlevitação magnéticarolamento / 6anos de garantia', score: 28000, tier: 'Premium, referência em silêncio', shape: 'fan', structuredSpecs: { size: 120, rpm: 2000, airflow: 60, pressure: 2.3, noise: 22.6, bearing: 'sso2', pwm: true, argb: false } },
   { name: 'Lian Li UNI FANSL120 V2 ×3', price: 597, specs: '12 cm / 2000 RPM / 64 CFM / ≤29 dB / ARGBconexão magnética entre ventoinhas / rolamento FDB', score: 32000, tier: 'RGB de nível máximo', shape: 'fan', structuredSpecs: { size: 120, rpm: 2000, airflow: 64, pressure: 2.5, noise: 29, bearing: 'fdb', pwm: true, argb: true } },
   { name: 'Phanteks D30 120 ×3', price: 357, specs: '12 cm / 2000 RPM / 64 CFM / ≤31 dB / ARGB 30 mmventoinha espessa / rolamento FDB', score: 26000, tier: 'Ventoinha espessa de 30 mm e alto desempenho', shape: 'fan', structuredSpecs: { size: 120, rpm: 2000, airflow: 64, pressure: 2.8, noise: 31, bearing: 'fdb', pwm: true, argb: true } },
   { name: 'Thermalright TL-C12CW-S Branco×3', price: 99, specs: '12 cm / 1500 RPM / 66 CFM / ≤25.6 dB / Branco / conector PWM de 4 pinos', score: 14000, tier: 'Ventoinha branca de entrada', shape: 'fan', structuredSpecs: { size: 120, rpm: 1500, airflow: 66, pressure: 1.5, noise: 25.6, bearing: 'rifle', pwm: true, argb: false } },
   { name: 'Noctua NF-A12x25 PWM unidade', price: 199, specs: '12 cm / 2000 RPM / 60 CFM / ≤22.6 dB / SSOrolamento / 6anos de garantia', score: 28000, tier: 'Unidade individual, referência em silêncio', shape: 'fan', structuredSpecs: { size: 120, rpm: 2000, airflow: 60, pressure: 2.3, noise: 22.6, bearing: 'sso2', pwm: true, argb: false } },
   { name: 'Lian Li UNI FANSL120 V2 unidade', price: 199, specs: '12 cm / 2000 RPM / 64 CFM / ARGBconexão magnética entre ventoinhas / rolamento FDB', score: 32000, tier: 'Unidade individual com RGB', shape: 'fan', structuredSpecs: { size: 120, rpm: 2000, airflow: 64, pressure: 2.5, noise: 29, bearing: 'fdb', pwm: true, argb: true } },
   { name: 'ARCTIC P14 PWM PST ×3', price: 177, specs: '14 cm / 1700 RPM / 72 CFM / ≤23.5 dB / rolamento FDB / conector PWM de 4 pinos', score: 24000, tier: 'Kit de 14 cm com alto fluxo de ar', shape: 'fan', structuredSpecs: { size: 140, rpm: 1700, airflow: 72, pressure: 2.0, noise: 23.5, bearing: 'fdb', pwm: true, argb: false } },
   { name: 'DeepCool MF120 GT ×3', price: 99, specs: '12 cm / 1800 RPM / 60 CFM / ≤28 dB / hidráulicorolamento / conector PWM de 4 pinos ARGB', score: 16000, tier: 'ARGB de entrada com ótimo custo-benefício', shape: 'fan', structuredSpecs: { size: 120, rpm: 1800, airflow: 60, pressure: 1.8, noise: 28, bearing: 'hydraulic', pwm: true, argb: true } },
   { name: 'NZXT F120 RGB ×3', price: 297, specs: '12 cm / 1800 RPM / 78 CFM / ≤30 dB / rolamento FDB / ARGB', score: 22000, tier: 'NZXT com visual sofisticado', shape: 'fan', structuredSpecs: { size: 120, rpm: 1800, airflow: 78, pressure: 2.5, noise: 30, bearing: 'fdb', pwm: true, argb: true } },
   { name: 'be quiet! Silent Wings Pro 4 120', price: 199, specs: '12 cm / 3000 RPM / 82 CFM / ≤36.5 dB / 6motor de seis polos / rolamento FDB', score: 26000, tier: 'Desempenho extremo e silencioso', shape: 'fan', structuredSpecs: { size: 120, rpm: 3000, airflow: 82, pressure: 3.2, noise: 36.5, bearing: 'fdb', pwm: true, argb: false } },
   { name: 'be quiet! Silent Wings Pro 4 140', price: 219, specs: '14 cm / 2400 RPM / 97 CFM / ≤34.4 dB / 6motor de seis polos / rolamento FDB', score: 28000, tier: 'Ventoinha de 14 cm, referência em silêncio', shape: 'fan', structuredSpecs: { size: 140, rpm: 2400, airflow: 97, pressure: 3.0, noise: 34.4, bearing: 'fdb', pwm: true, argb: false } },
   { name: 'Corsair QL120 RGB ×3', price: 597, specs: '12 cm / 1500 RPM / 41 CFM / ≤26 dB / Iluminação RGB em ambos os lados / levitação magnética', score: 25000, tier: 'Iluminação Corsair topo de linha', shape: 'fan', structuredSpecs: { size: 120, rpm: 1500, airflow: 41, pressure: 1.5, noise: 26, bearing: 'levitação magnética', pwm: true, argb: true } },
   { name: 'Corsair AF120 RGB ELITE ×3', price: 297, specs: '12 cm / 1850 RPM / 59 CFM / ≤31.5 dB / ARGB / rolamento Rifle', score: 20000, tier: 'ARGB Corsair de entrada', shape: 'fan', structuredSpecs: { size: 120, rpm: 1850, airflow: 59, pressure: 1.8, noise: 31.5, bearing: 'rifle', pwm: true, argb: true } },
   { name: 'Thermalright TL-C12 Pro ×3', price: 147, specs: '12 cm / 1850 RPM / 78 CFM / ≤25.6 dB / rolamento FDB / conector PWM de 4 pinos', score: 20000, tier: 'Ventoinha Thermalright de alto desempenho', shape: 'fan', structuredSpecs: { size: 120, rpm: 1850, airflow: 78, pressure: 2.0, noise: 25.6, bearing: 'fdb', pwm: true, argb: false } },
   { name: 'Thermalright TL-B12 ×3', price: 177, specs: '12 cm / 2150 RPM / 69 CFM / ≤28.1 dB / rolamento FDB / conector PWM de 4 pinos / pressão estáticaventoinha', score: 22000, tier: 'Ventoinha Thermalright de pressão estática', shape: 'fan', structuredSpecs: { size: 120, rpm: 2150, airflow: 69, pressure: 2.8, noise: 28.1, bearing: 'fdb', pwm: true, argb: false } },
   { name: 'Noctua NF-A14 iPPC-2000 PWM', price: 229, specs: '14 cm / 2000 RPM / 107 CFM / ≤31.5 dB / rolamento SSO2 / grau industrial', score: 28000, tier: 'Ventoinha industrial Noctua', shape: 'fan', structuredSpecs: { size: 140, rpm: 2000, airflow: 107, pressure: 4.2, noise: 31.5, bearing: 'sso2', pwm: true, argb: false } },
    ]
  }
};

// 部件分类顺序
const componentOrder = ['case', 'cpu', 'gpu', 'motherboard', 'ram', 'storage', 'psu', 'cooler', 'fan'];

// ==================== 鲁大师跑分估算 ====================
function estimateLudashiScore(selectedComponents) {
  let totalScore = 0;
  let cpuScore = 0, gpuScore = 0, ramScore = 0, storageScore = 0, otherScore = 0;

  for (const [key, compId] of Object.entries(selectedComponents)) {
    const comp = pcComponents[key];
    if (!comp || !compId) continue;
    const option = comp.options.find(o => o.name === compId);
    if (!option) continue;

    totalScore += option.score || 0;
    if (key === 'cpu') cpuScore = option.score;
    else if (key === 'gpu') gpuScore = option.score;
    else if (key === 'ram') ramScore = option.score;
    else if (key === 'storage') storageScore = option.score;
    else otherScore += option.score || 0;
  }

  const totalWan = Math.round(totalScore / 10000);
  const cpuWan = Math.round(cpuScore / 10000);
  const gpuWan = Math.round(gpuScore / 10000);
  const ramWan = Math.round(ramScore / 10000);
  const diskWan = Math.round(storageScore / 10000);
  const otherWan = Math.round(otherScore / 10000);

  let level, comment;
  if (totalWan >= 200) { level = '旗舰级'; comment = '畅玩4K大作，专业生产力工具无压力！'; }
  else if (totalWan >= 150) { level = '高端级'; comment = '2K高画质通吃，3A大作流畅无比！'; }
  else if (totalWan >= 110) { level = '主流级'; comment = '1080P游戏无压力，日常办公影音飞起！'; }
  else if (totalWan >= 80) { level = '入门级'; comment = '轻度游戏办公，够用就好！'; }
  else { level = '基础级'; comment = '日常上网看剧，轻松应对。'; }

  return {
    totalWan, cpuWan, gpuWan, ramWan, diskWan, otherWan,
    level, comment,
    breakdown: `处理器 ${cpuWan}万分 | 显卡 ${gpuWan}万分 | 内存 ${ramWan}万分 | 硬盘 ${diskWan}万分 | 其他 ${otherWan}万分`
  };
}
