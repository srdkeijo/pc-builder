// ============================================================
// Configurações prontas — 10 montagens selecionadas
// ============================================================

const SHOWCASE_BUILDS = [
  {id:'s1',name:'PC básico para escritório',tag:'office',tagName:'Escritório e criação',budget:'3-5k',price:3899,score:85,level:'Entrada',
    cpu:'Intel i3-14100F',gpu:'NVIDIA RTX 4060',
    ram:'Kingston 16GB DDR5',storage:'Western Digital SN770 1TB',
    parts:[
      {cat:'CPU',name:'Intel Core i5-14600KF',price:1699,icon:'cpu'},
      {cat:'Placa de vídeo',name:'NVIDIA RTX 4060 8G',price:2399,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'MSI MAG B760M MORTAR WIFI',price:1099,icon:'layout-template'},
      {cat:'Memória RAM',name:'Kingston FURY Beast 16GB DDR5',price:449,icon:'memory-stick'},
      {cat:'Armazenamento',name:'Western Digital SN770 1TB',price:459,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Great Wall G7 650W Goldtotalmente modular',price:499,icon:'plug-zap'},
      {cat:'Gabinete',name:'Segotep Endless Pro Preto',price:199,icon:'monitor'},
      {cat:'Cooler',name:'Thermalright PA120 SE cooler a ar de torre dupla',price:149,icon:'fan'}
    ]
  },
  {id:'s2',name:'PC gamer custo-benefício',tag:'gaming',tagName:'Jogos',budget:'5-8k',price:6299,score:130,level:'Intermediário',
    cpu:'Intel i5-14600KF',gpu:'NVIDIA RTX 4060 Ti',
    ram:'G.Skill 32GB DDR5',storage:'Western Digital SN770 1TB',
    parts:[
      {cat:'CPU',name:'Intel Core i5-14600KF',price:1699,icon:'cpu'},
      {cat:'Placa de vídeo',name:'NVIDIA RTX 4060 Ti 8G',price:3299,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'MSI MAG B760M MORTAR WIFI',price:1099,icon:'layout-template'},
      {cat:'Memória RAM',name:'G.Skill Trident Z 32GB DDR5 6000',price:849,icon:'memory-stick'},
      {cat:'Armazenamento',name:'Western Digital SN770 1TB',price:459,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Seasonic FOCUS GX-750 Gold',price:749,icon:'plug-zap'},
      {cat:'Gabinete',name:'Phanteks G360A Branco',price:399,icon:'monitor'},
      {cat:'Refrigeração',name:'Thermalright PA120 SE cooler a ar de torre dupla',price:149,icon:'fan'}
    ]
  },
  {id:'s3',name:'PC gamer para 1440p',tag:'gaming',tagName:'Jogos',budget:'8-12k',price:9499,score:180,level:'Avançado',
    cpu:'Intel i5-14600KF',gpu:'NVIDIA RTX 4070 Super',
    ram:'G.Skill 32GB DDR5',storage:'ZhiTai TiPlus7100 2TB',
    parts:[
      {cat:'CPU',name:'Intel Core i5-14600KF',price:1699,icon:'cpu'},
      {cat:'Placa de vídeo',name:'NVIDIA RTX 4070 Super 12G',price:4799,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'ASUS TUF GAMING B760M-PLUS WIFI',price:1299,icon:'layout-template'},
      {cat:'Memória RAM',name:'G.Skill Trident Z 32GB DDR5 6000',price:849,icon:'memory-stick'},
      {cat:'Armazenamento',name:'ZhiTai TiPlus7100 2TB',price:899,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Seasonic FOCUS GX-750 Gold',price:749,icon:'plug-zap'},
      {cat:'Gabinete',name:'Lian Li LANCOOL 216 Preto',price:499,icon:'monitor'},
      {cat:'Refrigeração',name:'DeepCool Fortaleza de Gelo 240 water cooler',price:469,icon:'fan'}
    ]
  },
  {id:'s4',name:'PC gamer 4K topo de linha',tag:'gaming',tagName:'Jogos',budget:'12k+',price:14999,score:240,level:'Topo de linha',
    cpu:'Intel i7-14700KF',gpu:'NVIDIA RTX 4080 Super',
    ram:'Corsair 32GB DDR5',storage:'Samsung 990 PRO 2TB',
    parts:[
      {cat:'CPU',name:'Intel Core i7-14700KF',price:2599,icon:'cpu'},
      {cat:'Placa de vídeo',name:'NVIDIA RTX 4070 Super 12G',price:4799,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'MSI PRO Z790-P WIFI',price:1699,icon:'layout-template'},
      {cat:'Memória RAM',name:'Corsair Vengeance 32GB DDR5 6400',price:999,icon:'memory-stick'},
      {cat:'Armazenamento',name:'Samsung 990 PRO 2TB',price:1299,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Super Flower LEADEX III 850W Gold',price:899,icon:'plug-zap'},
      {cat:'Gabinete',name:'NZXT H5 Flow Preto',price:599,icon:'monitor'},
      {cat:'Refrigeração',name:'DeepCool Fortaleza de Gelo 360 water cooler',price:649,icon:'fan'}
    ]
  },
  {id:'s5',name:'Estação de trabalho para IA',tag:'ai',tagName:'Criação com IA',budget:'12k+',price:16899,score:260,level:'Topo de linha',
    cpu:'Intel i7-14700KF',gpu:'NVIDIA RTX 4080',
    ram:'64GB DDR5',storage:'Samsung 990 PRO 2TB',
    parts:[
      {cat:'CPU',name:'Intel Core i7-14700KF',price:2599,icon:'cpu'},
      {cat:'Placa de vídeo',name:'NVIDIA RTX 4070 Super 12G',price:4799,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'MSI PRO Z790-P WIFI',price:1699,icon:'layout-template'},
      {cat:'Memória RAM',name:'G.Skill Trident Z 32GB DDR5 6000',price:849,icon:'memory-stick'},
      {cat:'Armazenamento',name:'Samsung 990 PRO 2TB',price:1299,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Seasonic VERTEX GX-1000 Gold',price:1399,icon:'plug-zap'},
      {cat:'Gabinete',name:'Lian Li LANCOOL 216 Preto',price:499,icon:'monitor'},
      {cat:'Refrigeração',name:'DeepCool Fortaleza de Gelo 360 water cooler',price:649,icon:'fan'}
    ]
  },
  {id:'s6',name:'PC AMD custo-benefício',tag:'gaming',tagName:'Jogos',budget:'5-8k',price:5499,score:125,level:'Intermediário',
    cpu:'AMD R5 7600X',gpu:'AMD RX 7700 XT',
    ram:'KingBank 32GB DDR5',storage:'Western Digital SN770 1TB',
    parts:[
      {cat:'CPU',name:'AMD Ryzen R5 7600X',price:1399,icon:'cpu'},
      {cat:'Placa de vídeo',name:'AMD RX 7700 XT 12G',price:2999,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'Gigabyte B650M AORUS ELITE AX',price:1199,icon:'layout-template'},
      {cat:'Memória RAM',name:'KingBank Silver Knight 32GB DDR5 6000',price:699,icon:'memory-stick'},
      {cat:'Armazenamento',name:'Western Digital SN770 1TB',price:459,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Seasonic FOCUS GX-750 Gold',price:749,icon:'plug-zap'},
      {cat:'Gabinete',name:'Segotep Endless Pro Preto',price:199,icon:'monitor'},
      {cat:'Refrigeração',name:'Thermalright PA120 SE cooler a ar de torre dupla',price:149,icon:'fan'}
    ]
  },
  {id:'s7',name:'PC para edição de vídeo',tag:'office',tagName:'Escritório e criação',budget:'12k+',price:12899,score:210,level:'Topo de linha',
    cpu:'Intel i7-14700KF',gpu:'NVIDIA RTX 4070 Ti Super',
    ram:'64GB DDR5',storage:'ZhiTai TiPlus7100 2TB',
    parts:[
      {cat:'CPU',name:'Intel Core i7-14700KF',price:2599,icon:'cpu'},
      {cat:'Placa de vídeo',name:'NVIDIA RTX 4070 Super 12G',price:4799,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'MSI PRO Z790-P WIFI',price:1699,icon:'layout-template'},
      {cat:'Memória RAM',name:'Corsair Vengeance 32GB DDR5 6400',price:999,icon:'memory-stick'},
      {cat:'Armazenamento',name:'ZhiTai TiPlus7100 2TB',price:899,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Super Flower LEADEX III 850W Gold',price:899,icon:'plug-zap'},
      {cat:'Gabinete',name:'Lian Li LANCOOL 216 Preto',price:499,icon:'monitor'},
      {cat:'Refrigeração',name:'DeepCool Fortaleza de Gelo 360 water cooler',price:649,icon:'fan'}
    ]
  },
  {id:'s8',name:'PC gamer de entrada',tag:'gaming',tagName:'Jogos',budget:'3-5k',price:4999,score:110,level:'Intermediário',
    cpu:'AMD R5 7600X',gpu:'NVIDIA RTX 4060',
    ram:'Kingston 32GB DDR5',storage:'Western Digital SN770 1TB',
    parts:[
      {cat:'CPU',name:'AMD Ryzen R5 7600X',price:1399,icon:'cpu'},
      {cat:'Placa de vídeo',name:'NVIDIA RTX 4060 8G',price:2399,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'Gigabyte B650M AORUS ELITE AX',price:1199,icon:'layout-template'},
      {cat:'Memória RAM',name:'Kingston FURY Beast 16GB DDR5',price:449,icon:'memory-stick'},
      {cat:'Armazenamento',name:'Western Digital SN770 1TB',price:459,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Great Wall G7 650W Goldtotalmente modular',price:499,icon:'plug-zap'},
      {cat:'Gabinete',name:'Segotep Endless Pro Preto',price:199,icon:'monitor'},
      {cat:'Refrigeração',name:'Thermalright PA120 SE cooler a ar de torre dupla',price:149,icon:'fan'}
    ]
  },
  {id:'s9',name:'Estação profissional de renderização',tag:'ai',tagName:'Criação com IA',budget:'12k+',price:22999,score:300,level:'Topo de linha',
    cpu:'Intel i9-14900K',gpu:'NVIDIA RTX 4090',
    ram:'64GB DDR5',storage:'Samsung 990 PRO 2TB',
    parts:[
      {cat:'CPU',name:'Intel Core i7-14700KF',price:2599,icon:'cpu'},
      {cat:'Placa de vídeo',name:'NVIDIA RTX 4070 Super 12G',price:4799,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'MSI PRO Z790-P WIFI',price:1699,icon:'layout-template'},
      {cat:'Memória RAM',name:'Corsair Vengeance 32GB DDR5 6400',price:999,icon:'memory-stick'},
      {cat:'Armazenamento',name:'Samsung 990 PRO 2TB',price:1299,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Seasonic VERTEX GX-1000 Gold',price:1399,icon:'plug-zap'},
      {cat:'Gabinete',name:'Lian Li LANCOOL 216 Preto',price:499,icon:'monitor'},
      {cat:'Refrigeração',name:'DeepCool Fortaleza de Gelo 360 water cooler',price:649,icon:'fan'}
    ]
  },
  {id:'s10',name:'PC compacto para escritório e multimídia',tag:'office',tagName:'Escritório e criação',budget:'3-5k',price:3299,score:75,level:'Categoria de entrada',
    cpu:'Intel i5-14600KF',gpu:'Gráficos integrados',
    ram:'16GB DDR5',storage:'Western Digital SN770 1TB',
    parts:[
      {cat:'CPU',name:'Intel Core i5-14600KF',price:1699,icon:'cpu'},
      {cat:'Placa de vídeo',name:'Gráficos integrados',price:0,icon:'gamepad-2'},
      {cat:'Placa-mãe',name:'MSI MAG B760M MORTAR WIFI',price:1099,icon:'layout-template'},
      {cat:'Memória RAM',name:'Kingston FURY Beast 16GB DDR5',price:449,icon:'memory-stick'},
      {cat:'Armazenamento',name:'Western Digital SN770 1TB',price:459,icon:'hard-drive'},
      {cat:'Fonte de alimentação',name:'Great Wall G7 650W Goldtotalmente modular',price:499,icon:'plug-zap'},
      {cat:'Gabinete',name:'Segotep Endless Pro Preto',price:199,icon:'monitor'},
      {cat:'Refrigeração',name:'Thermalright PA120 SE cooler a ar de torre dupla',price:149,icon:'fan'}
    ]
  }
];

function initShowcase() {
  var grid = document.getElementById('showcaseGrid');
  if (!grid) return;
  renderCards(SHOWCASE_BUILDS);

  var chips = document.querySelectorAll('#showcaseFilters .filter-chip');
  for (var i = 0; i < chips.length; i++) {
    chips[i].addEventListener('click', function() {
      var parent = this.parentElement;
      var siblings = parent.querySelectorAll('.filter-chip');
      for (var j = 0; j < siblings.length; j++) siblings[j].classList.remove('active');
      this.classList.add('active');
      applyFilters();
    });
  }
}

function applyFilters() {
  var budget = getActiveFilter('budget');
  var usage = getActiveFilter('usage');
  var filtered = SHOWCASE_BUILDS.filter(function(b) {
    return (budget === 'all' || b.budget === budget) &&
           (usage === 'all' || b.tag === usage);
  });
  renderCards(filtered);
}

function getActiveFilter(type) {
  var active = document.querySelector('#showcaseFilters .filter-chip.active[data-' + type + ']');
  return active ? active.getAttribute('data-' + type) : 'all';
}

function renderCards(builds) {
  // Store parts for cart lookup
  for (var i = 0; i < builds.length; i++) {
    window._scBuildParts[builds[i].id] = builds[i].parts;
  }
  var grid = document.getElementById('showcaseGrid');
  if (!grid) return;
  grid.innerHTML = '';

  for (var i = 0; i < builds.length; i++) {
    var build = builds[i];
    var card = document.createElement('div');
    card.className = 'showcase-card';
    card.setAttribute('data-budget', build.budget);
    card.setAttribute('data-usage', build.tag);

    var partsHTML = '';
    for (var j = 0; j < build.parts.length; j++) {
      var p = build.parts[j];
      partsHTML += '<div class="sc-part-row"><span class="pname"><i data-lucide="' + p.icon + '" class="icon-sm"></i> ' + p.name + '</span><span class="pprice">' + (p.price > 0 ? '¥' + p.price.toLocaleString() : '—') + '</span></div>';
    }

    var buyHTML = '';
    for (var k = 0; k < Math.min(build.parts.length, 4); k++) {
      var pk = build.parts[k];
      if (pk.price > 0) {
        buyHTML += '<a href="https://search.jd.com/Search?keyword=' + encodeURIComponent(pk.name) + '&enc=utf-8" target="_blank" class="sc-buy-link">' + pk.name.substring(0, 8) + '...</a>';
      }
    }

    card.innerHTML = '<div class="sc-name">' + build.name + '</div>' +
      '<span class="sc-tag ' + build.tag + '">' + build.tagName + '</span>' +
      '<div class="sc-specs">' + build.cpu + ' + ' + build.gpu + '<br>' + build.ram + ' · ' + build.storage + '</div>' +
      '<div class="sc-price">¥' + build.price.toLocaleString() + '</div>' +
      '<div class="sc-score">Pontuação estimada: ' + build.score + ' × 10 mil · ' + build.level + '</div>' +
      '<div class="sc-actions">' +
        '<button class="sc-btn-detail" onclick="var p=this.parentElement.parentElement.querySelector(\'.sc-parts-expand\');p.classList.toggle(\'open\');this.textContent=p.classList.contains(\'open\')?\'Recolher\':\'Ver detalhes da configuração\';if(typeof lucide!==\'undefined\')lucide.createIcons();">Ver detalhes da configuração</button>' +
        '<button class="sc-btn-cart" onclick="window._addShowcaseToCart(\'' + build.id + '\')">Adicionar ao carrinho</button>' +
        '<button class="sc-btn-buy" onclick="localStorage.setItem(\'pcBuilder_showcaseBuy\',JSON.stringify({name:\'' + build.name.replace(/'/g,"\\'") + '\',price:' + build.price + ',parts:' + JSON.stringify(build.parts) + '}));window.location.href=\'service.html?from=cart\'">Comprar agora</button>' +
      '</div>' +
      '<div class="sc-parts-expand">' + partsHTML +
        '<div class="sc-buy-links">' + buyHTML + '</div>' +
      '</div>';

    grid.appendChild(card);
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', initShowcase);

// Global helper to add showcase build parts to cart
window._scBuildParts = {};
window._addShowcaseToCart = function(buildId) {
  var parts = window._scBuildParts[buildId];
  if (!parts) return;
  for (var i = 0; i < parts.length; i++) {
    var p = parts[i];
    if (p.price > 0 && typeof cartAdd !== 'undefined') {
      cartAdd(p.name, p.price, p.icon, p.cat);
    }
  }
};
