// ============================================================
// Mecanismo de recomendação automática — informe orçamento e finalidade para gerar uma configuração completa
// ============================================================

// Estratégia de distribuição do orçamento (percentuais)：[CPU, GPU, Placa-mãe, Memória RAM, Armazenamento, Fonte de alimentação, Gabinete]
const BUDGET_ALLOC = {
  'office':     [28, 0,  14, 13, 18, 11, 6],  // Escritório e multimídia (gráficos integrados)
  'light-game': [20, 32, 12, 11, 13, 10, 2],  // Jogos leves
  'aaa-game':   [18, 40, 10, 10, 10, 10, 2],  // 3AJogos AAA
  'video':      [28, 26, 12, 15, 10, 7,  2],  // Edição de vídeo
  'ai':         [22, 36, 10, 13, 7,  10, 2],  // AI/3DCriação
};

// Combinações compatíveis: plataforma Intel
const INTEL_COMBOS = {
  cpu: [0, 1, 4, 8, 9],           // LGA1700 only (no LGA1851 boards available)
  gpu: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  motherboard: [0, 1, 3, 4, 5, 7],
  ram: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  storage: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  psu: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  case: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  cooler: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
}

// Combinações compatíveis: plataforma AMD
const AMD_COMBOS = {
  cpu: [2, 3, 5, 6, 12, 13, 14, 15],
  gpu: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  motherboard: [2, 6, 8, 9],
  ram: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  storage: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  psu: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  case: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  cooler: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
}

// ==================== Algoritmo de recomendação ====================
function generateRecommend(budget, usages, platformPref) {
  // 1. Combina os pesos de distribuição do orçamento por finalidade
  const alloc = mergeAllocations(usages);

  // 2. Define a plataforma
  const platform = platformPref === 'amd' ? 'amd' : platformPref === 'intel' ? 'intel' : (Math.random() > 0.5 ? 'intel' : 'amd');
  const combos = platform === 'intel' ? INTEL_COMBOS : AMD_COMBOS;

  // 3. Seleciona os melhores componentes conforme o orçamento
  const result = {};
  const categories = ['cpu', 'gpu', 'motherboard', 'ram', 'storage', 'psu', 'case', 'cooler'];

  for (let i = 0; i < categories.length; i++) {
    const cat = categories[i];
    const catBudget = budget * alloc[i] / 100;
    const options = pcComponents[cat].options;
    const validIndexes = combos[cat] || options.map((_, idx) => idx);

    result[cat] = pickBestOption(options, validIndexes, catBudget);

    // Tratamento especial: no modo escritório, não seleciona placa de vídeo dedicada
    if (cat === 'gpu' && usages.length === 1 && usages[0] === 'office') {
      result[cat] = null;
    }
  }

  // 4. Ajuste fino: tenta manter o total dentro do orçamento
  const total = calcTotal(result);
  if (total > budget * 1.08) {
    // Acima do orçamento: reduz a categoria da GPU e do armazenamento
    downgradePart(result, 'gpu');
    downgradePart(result, 'storage');
  }

  return { config: result, platform, total: calcTotal(result) };
}

// Combina os pesos de distribuição de várias finalidades
function mergeAllocations(usages) {
  if (usages.length === 0) usages = ['office'];
  const merged = [0, 0, 0, 0, 0, 0, 0];
  for (const u of usages) {
    const a = BUDGET_ALLOC[u] || BUDGET_ALLOC['office'];
    for (let i = 0; i < 7; i++) merged[i] += a[i];
  }
  for (let i = 0; i < 7; i++) merged[i] /= usages.length;
  return merged;
}

// Seleciona o melhor componente dentro do orçamento
function pickBestOption(options, validIndexes, budget) {
  let best = null;
  let bestPrice = 0;

  for (const idx of validIndexes) {
    if (idx >= options.length) continue;
    const opt = options[idx];
    // Procura o preço mais próximo do orçamento, sem ultrapassar 120% dele
    if (opt.price <= budget * 1.2) {
      if (!best || opt.price > bestPrice) {
        best = opt;
        bestPrice = opt.price;
      }
    }
  }

  // Se não encontrar uma opção adequada, seleciona a mais barata
  if (!best) {
    let minPrice = Infinity;
    for (const idx of validIndexes) {
      if (idx >= options.length) continue;
      if (options[idx].price < minPrice) {
        best = options[idx];
        minPrice = options[idx].price;
      }
    }
  }

  return best;
}

// Reduz a categoria de um componente
function downgradePart(result, key) {
  if (!result[key]) return;
  const options = pcComponents[key].options;
  const currentIdx = options.findIndex(o => o.name === result[key].name);
  if (currentIdx > 0) {
    result[key] = options[currentIdx - 1];
  }
}

// Calcula o preço total
function calcTotal(result) {
  let total = 0;
  for (const [key, opt] of Object.entries(result)) {
    if (opt) total += opt.price;
  }
  return total;
}

// ==================== Interação com a página ====================

function initRecommendPage() {
  const budgetSlider = document.getElementById('budgetSlider');
  const budgetDisplay = document.getElementById('budgetDisplay');
  const btnGenerate = document.getElementById('btnGenerate');
  const resultArea = document.getElementById('resultArea');

  if (!budgetSlider) return;

  // Verifica o crédito obtido com a avaliação do PC usado
  let tradeinDiscount = 0;
  try {
    const td = JSON.parse(localStorage.getItem('pcBuilder_tradeinDiscount'));
    if (td && td.amount > 0) tradeinDiscount = td.amount;
  } catch(e) {}
  window._tradeinDiscount = tradeinDiscount;

  // Exibe o aviso de desconto
  const discountHint = document.getElementById('tradeinHint');
  if (discountHint) {
    if (tradeinDiscount > 0) {
      discountHint.innerHTML = '<i data-lucide="dollar-sign" class="icon-sm"></i> Crédito pelo PC usado <strong>¥' + tradeinDiscount.toLocaleString() + '</strong> aplicado. O valor será descontado do total.';if(typeof lucide!=='undefined')lucide.createIcons();
      discountHint.style.display = 'block';
    } else {
      discountHint.style.display = 'none';
    }
  }

  budgetSlider.addEventListener('input', () => {
    budgetDisplay.textContent = '¥' + Number(budgetSlider.value).toLocaleString();
  });

  btnGenerate.addEventListener('click', () => {
    const budget = Number(budgetSlider.value);
    const usages = [];
    if (document.getElementById('useOffice').checked) usages.push('office');
    if (document.getElementById('useLightGame').checked) usages.push('light-game');
    if (document.getElementById('useAAAGame').checked) usages.push('aaa-game');
    if (document.getElementById('useVideo').checked) usages.push('video');
    if (document.getElementById('useAI').checked) usages.push('ai');

    if (usages.length === 0) {
      alert('Selecione pelo menos uma finalidade');
      return;
    }

    const platformPref = document.querySelector('input[name="platform"]:checked').value;

    const { config, platform, total } = generateRecommend(budget, usages, platformPref);
    const score = estimateLudashiScore(buildConfigToSelected(config));

    renderResult(config, total, score, platform);
    setTimeout(() => {
      document.getElementById('resultArea')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  });
}

// Converte a configuração para o formato usado pela função de pontuação
function buildConfigToSelected(config) {
  const selected = {};
  for (const [key, opt] of Object.entries(config)) {
    if (opt) selected[key] = opt.name;
  }
  return selected;
}

function renderResult(config, total, score, platform) {
  const resultArea = document.getElementById('resultArea');
  if (!resultArea) return;

  const categoryNames = { cpu:'Processador', gpu:'Placa de vídeo', motherboard:'Placa-mãe', ram:'Memória RAM', storage:'Armazenamento', psu:'Fonte de alimentação', case:'Gabinete', cooler:'Cooler' };
  const icons = { cpu:'cpu', gpu:'gamepad-2', motherboard:'layout-template', ram:'memory-stick', storage:'hard-drive', psu:'plug-zap', case:'monitor', cooler:'fan' };

  let rows = '';
  for (const [key, opt] of Object.entries(config)) {
    if (!opt) continue;
    rows += `
      <div class="rec-part-row">
        <span class="rec-part-icon"><i data-lucide="${icons[key]}" class="icon-lg"></i></span>
        <div class="rec-part-info">
          <span class="rec-part-cat">${categoryNames[key]}</span>
          <span class="rec-part-name">${opt.name}</span>
        </div>
        <span class="rec-part-price">¥${opt.price.toLocaleString()}</span>
      </div>
    `;
  }

  resultArea.innerHTML = `
    <div class="rec-result-header">
      <h2><i data-lucide="sparkles" class="icon-lg"></i> Configuração recomendada</h2>
      <span class="rec-platform-badge">${platform === 'intel' ? '🔵 Plataforma Intel' : '🔴 Plataforma AMD'}</span>
    </div>
    <div class="rec-parts-list">${rows}</div>
    <div class="rec-summary">${window._tradeinDiscount > 0 ? `<div class="rec-tradein-hint">💰 Crédito pelo PC usado：<strong>-¥${window._tradeinDiscount.toLocaleString()}</strong></div>` : ''}
      <div class="rec-total">Preço total: <strong>¥${total.toLocaleString()}</strong>${window._tradeinDiscount > 0 ? ` <small style="color:var(--text-muted);"> (valor aproximado a pagar: ¥${Math.max(0,total-window._tradeinDiscount).toLocaleString()} )</small>` : ''}</div>
      <div class="rec-score">Pontuação estimada: <strong>${score.totalWan}10 mil pontos</strong> · ${score.level}</div>
      <div class="rec-comment">${score.comment}</div>
    </div>
    <div class="rec-actions">
      <button class="btn-rebuild" onclick="initRecommendPage(); document.getElementById('btnGenerate').click();"><i data-lucide="refresh-cw" class="icon-sm"></i> Gerar novamente</button>
      <button class="btn-cart-all" onclick="addAllToCart()"><i data-lucide="shopping-cart" class="icon-sm"></i> Adicionar ao carrinho</button>
      <button class="btn-view3d" onclick="openIn3D()"><i data-lucide="monitor" class="icon-sm"></i> Ver no gabinete 3D</button>
    </div>
  `;

  // Armazena a configuração selecionada em uma variável global para abrir a visualização 3D
  window._recommendConfig = buildConfigToSelected(config);
}


// Adiciona todos os componentes ao carrinho
function addAllToCart() {
  if (!window._recommendConfig) return;
  var icons = { cpu:'cpu', gpu:'gamepad-2', motherboard:'layout-template', ram:'memory-stick', storage:'hard-drive', psu:'plug-zap', case:'monitor', cooler:'fan' };
  var names = { cpu:'Processador', gpu:'Placa de vídeo', motherboard:'Placa-mãe', ram:'Memória RAM', storage:'Armazenamento', psu:'Fonte de alimentação', case:'Gabinete', cooler:'Cooler' };
  for (var key in window._recommendConfig) {
    var name = window._recommendConfig[key];
    var price = 0;
    var comp = pcComponents[key];
    if (comp) {
      var opt = comp.options.find(function(o) { return o.name === name; });
      if (opt) price = opt.price;
    }
    if (typeof cartAdd !== 'undefined' && price > 0) {
      cartAdd(name, price, icons[key] || 'package', names[key] || key);
    }
  }
}
window.addAllToCart = addAllToCart;

function openIn3D() {
  if (window._recommendConfig) {
    localStorage.setItem('pcBuilderPreselect', JSON.stringify(window._recommendConfig));
  }
  window.location.href = 'index.html#case3D';
}
