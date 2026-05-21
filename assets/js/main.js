/* ════════════════════════════════════════
   R&F Ortho — main.js
   ════════════════════════════════════════ */

const WA = '5561998556800';

/* ── Scroll fade-in ──────────────────── */
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.1 }
);
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* ── Gallery modal ───────────────────── */
function openModal(el) {
  document.getElementById('modal-img').src = el.querySelector('img').src;
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ── Price table filter ──────────────── */
function filterTable(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#priceBody tr').forEach(row => {
    if (cat === 'all') { row.style.display = ''; return; }
    row.style.display = row.dataset.cat === cat ? '' : 'none';
  });
}

/* ── Contact form → WhatsApp ─────────── */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('fname').value.trim();
  const phone   = document.getElementById('fphone').value.trim();
  const clinic  = document.getElementById('fclinic').value.trim();
  const service = document.getElementById('fservice').value;
  const qty     = document.getElementById('fqty').value.trim();
  const msg     = document.getElementById('fmessage').value.trim();

  if (!name) {
    showToast('⚠️ Por favor, informe seu nome.');
    document.getElementById('fname').focus();
    return;
  }

  const lines = [
    'Olá! Entrei em contato pelo site da *R&F Ortho*.\n',
    `👤 *Nome:* ${name}`,
    phone   ? `📱 *Telefone:* ${phone}`         : null,
    clinic  ? `🏥 *Clínica:* ${clinic}`          : null,
    service ? `🦷 *Serviço:* ${service}`         : null,
    qty     ? `📦 *Quantidade:* ${qty}`          : null,
    msg     ? `\n💬 *Mensagem:*\n${msg}`         : null,
  ].filter(Boolean).join('\n');

  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines)}`, '_blank');
  showToast('✅ Redirecionando para o WhatsApp...');
  this.reset();
});

/* ── Toast ───────────────────────────── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3600);
}
