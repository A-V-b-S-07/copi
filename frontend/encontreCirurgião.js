// catalog.js - busca lista e monta cards interativos
document.addEventListener('DOMContentLoaded', async () => {
  const catalog = document.getElementById('catalog');
  const loading = document.getElementById('loading');

  try {
    const res = await fetch('/api/surgeons');
    if (!res.ok) throw new Error('erro fetch');
    const data = await res.json();
    loading && loading.remove();

    if (!data.length){
      catalog.innerHTML = '<p>Nenhum cirurgião cadastrado ainda.</p>';
      return;
    }

    data.forEach(s => {
      const card = document.createElement('div');
      card.className = 'card clearfix';
      card.innerHTML = `
        <div class="left">Telefone<br><span style="font-weight:600">${escapeHTML(s.phone || '')}</span></div>
        <div class="center">
          <div style="font-weight:600">${escapeHTML(s.name || '')}</div>
          <div style="margin-top:6px;font-size:13px">${escapeHTML(s.specialties || '')}</div>
        </div>
        <div class="right"> </div>

        <div class="details" id="details-${s.id}">
          <div><strong>Especializações:</strong> ${escapeHTML(s.specialties || '')}</div>
          <div style="margin-top:8px"><strong>Endereço:</strong> ${escapeHTML(s.address || '')}</div>
          <div style="margin-top:8px"><strong>Horário:</strong> ${escapeHTML(s.hours || '')}</div>
        </div>

        <button class="toggle-btn" data-target="${s.id}">▾</button>
        <div class="mini-triangle"></div>
      `;
      catalog.appendChild(card);

      const btn = card.querySelector('.toggle-btn');
      const details = card.querySelector('.details');
      btn.addEventListener('click', () => {
        details.classList.toggle('open');
        btn.textContent = details.classList.contains('open') ? '▴' : '▾';
      });
    });

  } catch (err) {
    console.error(err);
    loading.textContent = 'Erro ao carregar.';
  }
});

// simples escape para evitar XSS
function escapeHTML(s){
  if (!s) return '';
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c]));
}
