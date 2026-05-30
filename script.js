(function(){
  const GOAL = 800_000_000;
  const LS_KEY = 'sts.pledges.v1';

  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

  const fmtMoney = (n) => {
    if (n >= 1_000_000_000) return '$' + (n/1_000_000_000).toFixed(2) + 'B';
    if (n >= 1_000_000) return '$' + (n/1_000_000).toFixed(2) + 'M';
    if (n >= 10_000) return '$' + (n/1_000).toFixed(0) + 'K';
    return '$' + n.toLocaleString('en-US');
  };
  const fmtFull = (n) => '$' + Math.round(n).toLocaleString('en-US');

  // ---- load + persist ----
  function loadPledges(){
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) return JSON.parse(raw);
    } catch(e){}
    const seeded = window.SEED_LEDGER.map(p => ({...p, t: Date.now() - Math.floor(Math.random()*9_000_000_000)}));
    localStorage.setItem(LS_KEY, JSON.stringify(seeded));
    return seeded;
  }
  function savePledges(arr){
    try { localStorage.setItem(LS_KEY, JSON.stringify(arr)); } catch(e){}
  }

  let pledges = loadPledges();

  // ---- counter render ----
  const raisedEl = $('#raised');
  const meterFill = $('#meterFill');
  const pctEl = $('#pct');
  const backersEl = $('#backers');
  const remainEl = $('#remain');

  function totals(){
    const sum = pledges.reduce((a,p) => a + (Number(p.amount)||0), 0);
    return { sum, count: pledges.length };
  }

  function animateNumber(el, from, to, fmt, ms=1100){
    const t0 = performance.now();
    function step(now){
      const k = Math.min(1, (now - t0)/ms);
      const eased = 1 - Math.pow(1-k, 3);
      const v = from + (to - from) * eased;
      el.textContent = fmt(v);
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  let lastSum = 0;
  function renderCounter(){
    const { sum, count } = totals();
    const pct = Math.min(100, (sum / GOAL) * 100);
    animateNumber(raisedEl, lastSum, sum, fmtFull);
    lastSum = sum;
    meterFill.style.width = pct.toFixed(3) + '%';
    pctEl.textContent = pct.toFixed(2) + '%';
    backersEl.textContent = count.toLocaleString('en-US');
    remainEl.textContent = fmtFull(Math.max(0, GOAL - sum));
  }

  // ---- tiers ----
  const tiersEl = $('#tiers');
  window.TIERS.forEach((t, i) => {
    const id = 'tier_'+i;
    const label = document.createElement('label');
    label.className = 'tier';
    label.innerHTML = `
      <input type="radio" name="tier" value="${t.amount}" id="${id}" ${i===2?'checked':''}/>
      <div class="tier-body">
        <div class="tier-amt">${fmtMoney(t.amount)}</div>
        <div class="tier-name">${t.name}</div>
        <div class="tier-desc">${t.desc}</div>
      </div>`;
    tiersEl.appendChild(label);
  });

  // ---- acts ----
  const actsEl = $('#acts');
  window.ACTS.forEach(a => {
    const li = document.createElement('li');
    li.className = 'act';
    li.innerHTML = `
      <div class="act-num">${a.n}</div>
      <h3 class="act-title">${a.title}</h3>
      <p class="act-body">${a.body}</p>
      <div class="act-meta">${a.meta}</div>`;
    actsEl.appendChild(li);
  });

  // ---- facts ----
  const factsEl = $('#facts');
  window.FACTS.forEach(f => {
    const div = document.createElement('div');
    div.className = 'fact';
    div.innerHTML = `
      <div class="fact-label">${f.label}</div>
      <div class="fact-stat">${f.stat}</div>
      <p class="fact-body">${f.body}</p>`;
    factsEl.appendChild(div);
  });

  // ---- ledger ----
  const ledgerEl = $('#ledger');
  function renderLedger(){
    const sorted = pledges.slice().sort((a,b) => (b.amount||0) - (a.amount||0));
    if (!sorted.length){
      ledgerEl.innerHTML = '<div class="ledger-empty">No pledgers yet. Be the first.</div>';
      return;
    }
    ledgerEl.innerHTML = sorted.slice(0, 60).map(p => `
      <div class="ledger-row">
        <div>
          <div class="lname">${escapeHtml(p.name||'Anonymous')}</div>
          <div class="lcity">${escapeHtml(p.city||'')}</div>
        </div>
        <div class="lamt">${fmtMoney(p.amount||0)}</div>
      </div>`).join('');
  }
  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[c]));
  }

  // ---- form ----
  const form = $('#pledgeForm');
  const customInput = form.querySelector('input[name="custom"]');
  customInput.addEventListener('input', () => {
    if (customInput.value){
      $$('input[name="tier"]').forEach(r => r.checked = false);
    }
  });
  $$('input[name="tier"]').forEach(r => r.addEventListener('change', () => {
    if (r.checked) customInput.value = '';
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = (fd.get('name')||'').toString().trim();
    const city = (fd.get('city')||'').toString().trim();
    const customRaw = (fd.get('custom')||'').toString().trim();
    const tierRaw = (fd.get('tier')||'').toString().trim();
    let amt = 0;
    if (customRaw) amt = parseInt(customRaw, 10);
    else if (tierRaw) amt = parseInt(tierRaw, 10);
    if (!name || !amt || amt < 1){
      flash('Enter a name and an amount.');
      return;
    }
    pledges.push({ name, city: city || 'New York', amount: amt, t: Date.now() });
    savePledges(pledges);
    renderCounter();
    renderLedger();
    flash('Pledge recorded · ' + fmtMoney(amt) + ' · ' + name);
    form.reset();
    // re-default tier 3
    const def = $$('input[name="tier"]')[2];
    if (def) def.checked = true;
  });

  // ---- flash ----
  let flashEl;
  function flash(msg){
    if (!flashEl){
      flashEl = document.createElement('div');
      flashEl.className = 'flash';
      document.body.appendChild(flashEl);
    }
    flashEl.textContent = msg;
    flashEl.classList.add('show');
    clearTimeout(flash._t);
    flash._t = setTimeout(() => flashEl.classList.remove('show'), 2600);
  }

  // ---- init ----
  renderCounter();
  renderLedger();
})();
