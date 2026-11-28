// ============================================================
// PC Builder - janela flutuante de atendimento
// Execução automática: basta adicionar uma linha <script src="js/chat.js"></script>
// ============================================================
(function(){
  const STORAGE_KEY = 'pcBuilder_chatHistory';
  const MAX_IMG_BYTES = 400 * 1024; // 400KB per image for localStorage

  // ========== Inserção no DOM ==========
  const fab = document.createElement('button');
  fab.className = 'chat-fab';
  fab.innerHTML = '<i data-lucide="headset" style="width:24px;height:24px;color:#d4af37;"></i>';
  fab.title = 'Clique aqui para tirar suas dúvidas';
  document.body.appendChild(fab);
  // ========== Funcionalidade de arrastar ==========
  (function makeDraggable(el, storageKey) {
    var pos = { x: 0, y: 0 };
    localStorage.removeItem(storageKey);
    
    
    
    var startX, startY, startLeft, startTop, dragging = false;
    
    function onStart(e) {
      dragging = false;
      var rect = el.getBoundingClientRect();
      el.style.left = rect.left + 'px'; el.style.top = rect.top + 'px';
      el.style.right = 'auto'; el.style.bottom = 'auto';
      startX = e.touches ? e.touches[0].clientX : e.clientX;
      startY = e.touches ? e.touches[0].clientY : e.clientY;
      startLeft = rect.left;
      startTop = rect.top;
      el.style.transition = 'none';
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onEnd);
      document.addEventListener('touchmove', onMove, {passive: false});
      document.addEventListener('touchend', onEnd);
      e.preventDefault();
    }
    
    function onMove(e) {
      var cx = e.touches ? e.touches[0].clientX : e.clientX;
      var cy = e.touches ? e.touches[0].clientY : e.clientY;
      var dx = cx - startX, dy = cy - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragging = true;
      if (dragging) {
        var newLeft = Math.max(0, Math.min(window.innerWidth - 60, startLeft + dx));
        var newTop = Math.max(0, Math.min(window.innerHeight - 60, startTop + dy));
        el.style.left = newLeft + 'px';
        el.style.top = newTop + 'px';
      }
    }
    
    function onEnd() {
      el.style.transition = '';
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onEnd);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onEnd);
      if (dragging) {
        fab._wasDragged = true;
        try { localStorage.setItem(storageKey, JSON.stringify({x: parseInt(el.style.left), y: parseInt(el.style.top)})); } catch(e) {}
      }
    }
    
    el.addEventListener('mousedown', onStart);
    el.addEventListener('touchstart', onStart, {passive: false});
  })(fab, 'pcBuilder_chatFabPos');


  // Balão de dica
  const tooltip = document.createElement('span');
  tooltip.className = 'chat-tooltip';
  tooltip.textContent = 'Clique aqui para tirar suas dúvidas';
  fab.appendChild(tooltip);

  const panel = document.createElement('div');
  panel.className = 'chat-panel';
  panel.innerHTML = `
    <div class="chat-header">
      <span><i data-lucide="bot" class="icon-sm"></i> Assistente de montagem</span>
      <button class="chat-close">✕</button>
    </div>
    <div class="chat-messages" id="chatMessages">
      <div class="chat-bubble chat-bubble-bot">
        <div class="chat-bubble-text">Olá! O atendimento do PC Builder está à sua disposição.<br>Posso ajudar você a:<br>· Estimar o orçamento para montar um PC<br>· Recomendar combinações de componentes<br>· Responder dúvidas sobre hardware<br>· Avaliar seu equipamento usado<br><br>Digite <strong>"Falar com atendente"</strong> para falar com uma pessoa da equipe.<br>Envie uma imagem da montagem para receber uma estimativa de preço.</div>
      </div>
    </div>
    <div class="chat-preview" id="chatPreview" style="display:none;">
      <img id="chatPreviewImg" src="" alt="Pré-visualizar">
      <button class="chat-preview-remove" id="chatPreviewRemove">✕</button>
    </div>
    <div class="chat-input-area">
      <input type="file" accept="image/*" id="chatFileInput" style="display:none;">
      <button class="chat-btn-upload" id="chatBtnUpload" title="Enviar imagem"><i data-lucide="paperclip" style="width:16px;height:16px;"></i></button>
      <input type="text" class="chat-input" id="chatInput" placeholder="Digite sua pergunta..." maxlength="500">
      <button class="chat-btn-send" id="chatBtnSend">Enviar</button>
    </div>
  `;
  document.body.appendChild(panel);

  // ========== Estado ==========
  let open = false;
  let pendingImage = null;
  let chatHistory = [];

  // ========== Referências aos elementos ==========
  const messagesEl = document.getElementById('chatMessages');
  const inputEl = document.getElementById('chatInput');
  const fileInput = document.getElementById('chatFileInput');
  const previewEl = document.getElementById('chatPreview');
  const previewImg = document.getElementById('chatPreviewImg');
  const previewRemove = document.getElementById('chatPreviewRemove');

  // ========== Carregamento do histórico ==========
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) { chatHistory = JSON.parse(raw); renderHistory(); }
  } catch(e) { chatHistory = []; }

  function saveHistory() {
    // Comprime imagens para controlar o espaço de armazenamento
    const compact = chatHistory.map(m => {
      if (m.image && m.image.length > MAX_IMG_BYTES) {
        return { role: m.role, text: m.text, image: null, imageLost: true, ts: m.ts };
      }
      return m;
    });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(compact)); } catch(e) {}
  }

  function renderHistory() {
    // Remove as mensagens antigas da tela, mantendo a primeira mensagem de boas-vindas
    const bubbles = messagesEl.querySelectorAll('.chat-bubble');
    bubbles.forEach((b, i) => { if (i > 0) b.remove(); });
    for (const m of chatHistory) {
      if (m.role === 'user') addUserBubble(m.text, m.image, m.imageLost);
      else addBotBubble(m.text);
    }
    scrollBottom();
  }

  // ========== Métodos da interface ==========
  function addUserBubble(text, imgSrc, imgLost) {
    const div = document.createElement('div');
    div.className = 'chat-bubble chat-bubble-user';
    let inner = `<div class="chat-bubble-text">${escapeHtml(text)}</div>`;
    if (imgSrc && !imgLost) {
      inner += `<img class="chat-img-thumb" src="${imgSrc}" alt="Enviar imagem">`;
    } else if (imgLost) {
      inner += `<div class="chat-img-lost">📷 A imagem expirou (limite de tamanho excedido)</div>`;
    }
    div.innerHTML = inner;
    messagesEl.appendChild(div);
    scrollBottom();
  }

  function addBotBubble(text) {
    const div = document.createElement('div');
    div.className = 'chat-bubble chat-bubble-bot';
    div.innerHTML = `<div class="chat-bubble-text">${text.replace(/\n/g, '<br>')}</div>`;
    messagesEl.appendChild(div);
    scrollBottom();
  }

  function scrollBottom() {
    requestAnimationFrame(() => { messagesEl.scrollTop = messagesEl.scrollHeight; });
  }

  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  // ========== Simulação de respostas da IA ==========
  function simulateResponse(userMsg, hasImg) {
    const msg = userMsg.toLowerCase();

    if (hasImg) {
      const prices = [
        'Pelo estilo de montagem da imagem, estimo que uma configuração semelhante custe cerca de <strong>¥6.000 a ¥8.000</strong> (sem periféricos).<br><br>O valor depende de:<br>· Marca e material do gabinete<br>· Marca das ventoinhas RGB e do water cooler<br>· Categoria da placa de vídeo e do processador<br><br>Acesse a página <a href="recommend.html" style="color:#fff;">Recomendação rápida</a>, informe seu orçamento e gere uma configuração completa!',
        'Parece ótimo! Uma montagem nesse estilo costuma ter um orçamento entre <strong>¥5.000 e ¥10.000</strong>.<br><br>Para obter uma estimativa mais precisa, informe seu orçamento na página <a href="recommend.html" style="color:#fff;">Recomendação rápida</a> e gere uma configuração.',
        'Recebido! Para uma montagem como a da imagem, considere estas faixas de orçamento:<br>· Básica: ≈ ¥4.000–¥5.000<br>· Intermediária: ≈ ¥6.000–¥8.000<br>· Avançada: ≈ ¥10.000 ou mais<br><br>Você também pode informar seu orçamento na página <a href="recommend.html" style="color:#fff;">Recomendação rápida</a> para encontrar uma configuração adequada!'
      ];
      return prices[Math.floor(Math.random() * prices.length)];
    }

    if (msg.includes('orçamento') || msg.includes('preço') || msg.includes('quanto custa') || msg.includes('valor') || msg.includes('预算') || msg.includes('价格') || msg.includes('多少钱') || msg.includes('费用')) {
      return 'Referências de orçamento para montagem de PCs (maio de 2026):<br><br>· 📊 <strong>Escritório e multimídia</strong>: ¥3.000–¥5.000<br>· 🎮 <strong>Jogos leves</strong>: ¥5.000–¥7.000<br>· 🎯 <strong>Jogos AAA</strong>: ¥8.000–¥12.000<br>· 🎬 <strong>Edição de vídeo</strong>: ¥9.000–¥14.000<br>· 🤖 <strong>Criação com IA/3D</strong>: ¥12.000–¥20.000+<br><br>Acesse <a href="recommend.html" style="color:#fff;">Recomendação rápida</a>, informe seu orçamento e gere uma configuração automaticamente!';
    }
    if (msg.includes('placa de vídeo') || msg.includes('gpu') || msg.includes('显卡') || msg.includes('rtx') || msg.includes('4060') || msg.includes('4070')) {
      return 'Dicas para escolher uma placa de vídeo:<br><br>· 🎮 <strong>Jogos em 1080p</strong>: RTX 4060 / RX 7600 (¥2.000–¥3.000)<br>· 🎯 <strong>Jogos em 1440p (2K)</strong>: RTX 4070 Super / RX 7700 XT (¥3.500–¥5.000)<br>· 🚀 <strong>Jogos em 4K</strong>: RTX 4080 Super / RX 7900 XTX (¥6.000–¥10.000)<br><br>Atenção: placas com três ventoinhas podem ultrapassar 33 cm. Confira o comprimento máximo suportado pelo gabinete antes da compra!';
    }
    if (msg.includes('processador') || msg.includes('cpu') || msg.includes('处理器') || msg.includes('intel') || msg.includes('amd') || msg.includes('i5') || msg.includes('i7') || msg.includes('r5') || msg.includes('r7')) {
      return 'Sugestões de processadores:<br><br>· <strong>Intel</strong>: i5-14600K (¥1.699), ótima opção intermediária para jogos; i7-14700K (¥2.599), indicado para produtividade<br>· <strong>AMD</strong>: R5 7500F (¥999), boa opção de entrada; R7 7800X3D (¥2.499), excelente para jogos<br><br>Para jogos, considere a linha AMD X3D; para produtividade, processadores Intel com mais núcleos. Quer escolher suas peças na página <a href="index.html" style="color:#fff;">Montagem interativa</a>?';
    }
    if (msg.includes('placa-mãe') || msg.includes('placa mae') || msg.includes('主板') || msg.includes('b760') || msg.includes('b650') || msg.includes('z790')) {
      return 'Dicas para escolher uma placa-mãe:<br><br>· Intel → B760 (bom custo-benefício) ou Z790 (permite overclock)<br>· AMD → B650 (bom custo-benefício) ou X670 (mais opções de expansão)<br>· Primeiro confira o soquete do processador e depois verifique se o gabinete aceita o formato da placa-mãe (ATX/M-ATX/ITX).<br><br>Atenção: placas-mãe Intel e AMD não são intercambiáveis. Confira o soquete antes de comprar!';
    }
    if (msg.includes('gabinete') || msg.includes('机箱') || msg.includes('外观') || msg.includes('好看') || msg.includes('海景房')) {
      return 'Sugestões de gabinetes:<br><br>· 🖥️ <strong>Estilo panorâmico</strong>: Phanteks G360A (¥399), Lian Li LANCOOL 216 (¥499)<br>· 🎨 <strong>Estilo minimalista</strong>: NZXT H5 Flow (¥599), Fractal Design North (¥799)<br><br>Ao escolher um gabinete, confira três medidas: formato de placa-mãe compatível, comprimento máximo da GPU e altura máxima do cooler!';
    }
    if (msg.includes('montagem') || msg.includes('instalação') || msg.includes('agendamento') || msg.includes('组装') || msg.includes('装机') || msg.includes('安装') || msg.includes('预约')) {
      return 'Oferecemos três modalidades de montagem de PCs em domicílio:<br><br>· 🔧 <strong>Montagem básica</strong>: ¥199 (montagem rápida em 1 hora)<br>· ⚡ <strong>Montagem avançada</strong>: ¥349 (inclui instalação do sistema e organização dos cabos)<br>· 👑 <strong>Montagem premium</strong>: ¥599 (testes completos, overclock e iluminação personalizada)<br><br>Acesse <a href="booking.html" style="color:#fff;">Agendamento local</a> para escolher o horário e a região!';
    }
    if (msg.includes('suporte') || msg.includes('manutenção') || msg.includes('reparo') || msg.includes('售后') || msg.includes('故障') || msg.includes('坏了') || msg.includes('清灰')) {
      return 'Para solicitar suporte técnico ou manutenção:<br><br>· 🔧 Diagnóstico e reparo de falhas de hardware<br>· 🧹 Limpeza e manutenção periódica<br>· ⬆️ Atualização de componentes (mais memória, troca da placa de vídeo etc.)<br><br>Acesse <a href="support.html" style="color:#fff;">Suporte técnico</a> e envie sua solicitação. Nossa equipe entrará em contato!';
    }
    if (msg.includes('Falar com atendente') || msg.includes('人工客服') || msg.includes('真人')) {
      return 'Transferindo você para um atendente...\n\n👤 <strong>Atendente Lin</strong> entrou na conversa.\n\nOlá! Sou da equipe de atendimento do PC Builder. Como posso ajudar?\n\n· Para agendar uma montagem em domicílio, informe sua cidade e contato.\n· Para solicitar um reparo, descreva o problema encontrado.\n· Para receber orientações sobre uma configuração, informe seu orçamento e objetivo de uso.\n\nHorário de atendimento: 9h às 21h.';
    }
    if (msg.includes('usado') || msg.includes('troca') || msg.includes('reciclagem') || msg.includes('旧机') || msg.includes('折价') || msg.includes('以旧换新') || msg.includes('trade')) {
      return 'Temos um serviço de <strong>avaliação de PCs usados</strong>!<br><br>Selecione os componentes do seu equipamento e o estado de conservação para calcular uma estimativa de valor. O crédito da troca pode ser usado na compra de um novo PC.<br><br>Acesse <a href="trade-in.html" style="color:#fff;">Avaliar PC usado</a> para saber mais!';
    }
    return 'Obrigado por entrar em contato! Sou o assistente do PC Builder e posso ajudar você a:<br><br>· 💰 Estimar o orçamento para montar um PC<br>· 🎮 Recomendar configurações para jogos e escritório<br>· 🔧 Tirar dúvidas sobre componentes<br>· ♻️ Avaliar seu PC usado<br><br>Digite <strong>"Falar com atendente"</strong> para falar com uma pessoa da equipe<br>ou envie uma imagem da montagem para estimar o preço';
  }

  // ========== Envio de mensagens ==========
  function sendMessage() {
    const text = inputEl.value.trim();
    if (!text && !pendingImage) return;

    const displayText = text || '(imagem)';
    const imgSrc = pendingImage;

    addUserBubble(displayText, imgSrc);
    chatHistory.push({ role: 'user', text: displayText, image: imgSrc, ts: Date.now() });

    inputEl.value = '';
    clearPreview();

    // Simula o tempo de digitação
    const delay = 600 + Math.random() * 1200;
    setTimeout(() => {
      const reply = simulateResponse(displayText, !!imgSrc);
      addBotBubble(reply);
      chatHistory.push({ role: 'bot', text: reply, ts: Date.now() });
      saveHistory();
    }, delay);
  }

  // ========== Tratamento de imagens ==========
  function clearPreview() {
    pendingImage = null;
    previewEl.style.display = 'none';
    previewImg.src = '';
    fileInput.value = '';
  }

  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Selecione um arquivo de imagem'); return; }
    if (file.size > 2 * 1024 * 1024) { alert('A imagem não pode exceder 2 MB'); return; }

    const reader = new FileReader();
    reader.onload = () => {
      pendingImage = reader.result;
      previewImg.src = pendingImage;
      previewEl.style.display = 'flex';
    };
    reader.readAsDataURL(file);
  });

  // ========== Vinculação de eventos ==========
  document.getElementById('chatBtnSend').addEventListener('click', sendMessage);
  inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(); });
  document.getElementById('chatBtnUpload').addEventListener('click', () => fileInput.click());
  previewRemove.addEventListener('click', clearPreview);

  fab.addEventListener('click', () => {
    if (fab._wasDragged) { fab._wasDragged = false; return; }
    open = !open;
    panel.classList.toggle('chat-open', open);
    fab.style.display = open ? 'none' : 'flex';
    if (open) { inputEl.focus(); scrollBottom(); }
  });

  document.querySelector('.chat-close').addEventListener('click', () => {
    open = false;
    panel.classList.remove('chat-open');
    fab.style.display = 'flex';
    saveHistory();
  });

  // Fecha o chat ao clicar em um link dentro do painel
  messagesEl.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      open = false;
      panel.classList.remove('chat-open');
      fab.style.display = 'flex';
      saveHistory();
    }
  });
})();
