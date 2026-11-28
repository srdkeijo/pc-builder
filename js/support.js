// ============================================================
// PC Builder - JavaScript dos chamados de suporte e manutenção
// ============================================================
const STORAGE_KEY = 'pcBuilder_tickets';

const TYPE_NAMES = {
  repair: 'Falha de hardware', clean: 'Limpeza e manutenção', upgrade: 'Atualização de configuração', other: 'Outro problema'
};
const TYPE_ICONS = {
  repair: 'wrench', clean: 'spray-can', upgrade: 'arrow-up', other: 'layout-template'
};
const URGENCY_NAMES = { low: 'Baixa', mid: 'Média', high: 'Alta' };
const URGENCY_COLORS = { low: '#66ff99', mid: '#ffcc66', high: '#ff6666' };

function initSupportPage() {
  // Define a data mínima
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('ticketDate').setAttribute('min', today);

  // Cartões de tipo de problema
  document.querySelectorAll('.ticket-type-card input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.ticket-type-card').forEach(c => c.classList.remove('selected'));
      if (radio.checked) radio.closest('.ticket-type-card').classList.add('selected');
    });
  });

  // Nível de urgência
  document.querySelectorAll('.urgency-opt input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.urgency-opt').forEach(c => c.classList.remove('selected'));
      if (radio.checked) radio.closest('.urgency-opt').classList.add('selected');
    });
  });

  document.getElementById('btnTicketSubmit').addEventListener('click', handleSubmit);
  renderTicketList();
}

function handleSubmit() {
  const msgEl = document.getElementById('ticketMsg');
  msgEl.className = 'form-msg';

  const type = document.querySelector('input[name="ticketType"]:checked');
  const urgency = document.querySelector('input[name="urgency"]:checked');
  const desc = document.getElementById('ticketDesc').value.trim();
  const date = document.getElementById('ticketDate').value;
  const time = document.getElementById('ticketTime').value;
  const name = document.getElementById('ticketName').value.trim();
  const phone = document.getElementById('ticketPhone').value.trim();

  if (!type) { showTicketMsg('Selecione o tipo de problema', 'error'); return; }
  if (!urgency) { showTicketMsg('Selecione o nível de urgência', 'error'); return; }
  if (!desc || desc.length < 6) { showTicketMsg('A descrição deve ter pelo menos 6 caracteres', 'error'); return; }
  if (!name) { showTicketMsg('Informe seu nome', 'error'); return; }
  if (!phone || !/^1\d{10}$/.test(phone)) { showTicketMsg('Informe um número de celular válido', 'error'); return; }

  const ticket = {
    id: 'TK' + Date.now().toString(36).toUpperCase(),
    type: type.value,
    typeName: TYPE_NAMES[type.value],
    typeIcon: TYPE_ICONS[type.value],
    urgency: urgency.value,
    urgencyName: URGENCY_NAMES[urgency.value],
    description: desc,
    preferredDate: date || 'Sem preferência',
    preferredTime: time || 'Sem preferência',
    name, phone,
    status: 'Enviado',
    createdAt: new Date().toISOString()
  };

  let tickets = [];
  try { tickets = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch(e) {}
  tickets.unshift(ticket);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets)); } catch(e) {
    showTicketMsg('Espaço de armazenamento insuficiente', 'error'); return;
  }

  showTicketMsg('Solicitação enviada com sucesso! Entraremos em contato em breve', 'success');
  resetTicketForm();
  renderTicketList();
}

function resetTicketForm() {
  document.querySelectorAll('input[name="ticketType"]').forEach(r => r.checked = false);
  document.querySelectorAll('.ticket-type-card').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('input[name="urgency"]').forEach(r => r.checked = false);
  document.querySelectorAll('.urgency-opt').forEach(c => c.classList.remove('selected'));
  document.getElementById('ticketDesc').value = '';
  document.getElementById('ticketDate').value = '';
  document.getElementById('ticketTime').value = '';
  document.getElementById('ticketName').value = '';
  document.getElementById('ticketPhone').value = '';
}

function showTicketMsg(text, type) {
  const el = document.getElementById('ticketMsg');
  el.textContent = text;
  el.className = 'form-msg ' + type;
  if (type === 'success') setTimeout(() => { el.className = 'form-msg'; el.textContent = ''; }, 5000);
}

function renderTicketList() {
  const listEl = document.getElementById('ticketList');
  const countEl = document.getElementById('ticketCount');
  let tickets = [];
  try { tickets = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch(e) {}

  countEl.textContent = tickets.length;
  if (tickets.length === 0) {
    listEl.innerHTML = '<div class="booking-empty">Nenhuma solicitação registrada</div>';
    return;
  }

  listEl.innerHTML = tickets.map(t => `
    <div class="ticket-card">
      <div class="tc-header">
        <span class="tc-type">${t.typeIcon} ${t.typeName}</span>
        <span class="tc-status status-${t.status === 'Enviado' ? 'submitted' : t.status === 'Em processamento' ? 'processing' : t.status === 'Resolvido' ? 'resolved' : 'cancelled'}">${t.status}</span>
      </div>
      <div class="tc-desc">${escapeHtml(t.description).substring(0, 80)}${t.description.length > 80 ? '...' : ''}</div>
      <div class="tc-meta">
        <span>🕐 ${t.preferredDate} ${t.preferredTime}</span>
        <span style="color:${URGENCY_COLORS[t.urgency] || '#888'}">● ${t.urgencyName} de urgência</span>
        <span>${new Date(t.createdAt).toLocaleDateString('pt-BR')}</span>
      </div>
      <div class="tc-actions">
        ${t.status === 'Enviado' ? `<button class="tc-cancel" onclick="cancelTicket('${t.id}')">Cancelar solicitação</button>` : ''}
      </div>
    </div>
  `).join('');
}

function cancelTicket(id) {
  if (!confirm('Tem certeza de que deseja cancelar esta solicitação?')) return;
  let tickets = [];
  try { tickets = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch(e) {}
  const idx = tickets.findIndex(t => t.id === id);
  if (idx !== -1) tickets[idx].status = 'Cancelado';
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  renderTicketList();
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

window.cancelTicket = cancelTicket;
document.addEventListener('DOMContentLoaded', initSupportPage);
