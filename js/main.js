/* PULSE® — storefront interactions */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const eur = n => '€' + n.toFixed(2);

  /* ---------------- Data ---------------- */
  const PRODUCTS = [
    {
      id: 'energy', name: 'Energy', flavour: 'Citrus', color: '#E07A1F', price: 14.90,
      desc: 'Clean lift for early sessions and long days. Natural caffeine, no crash, no sugar.',
      chips: ['Caffeine 80 mg', 'B-vitamins', 'Electrolytes'],
      formulaDesc: 'A clean, measured lift. Roughly one espresso of caffeine, backed by the B-vitamins that support normal energy-yielding metabolism and the electrolytes you lose before you notice.',
      rows: [
        ['Caffeine (natural, green coffee)', '80 mg', 'Alertness and reduced perceived effort', 0.8],
        ['Vitamin B6', '1.4 mg · 100% NRV', 'Contributes to reduction of tiredness', 1],
        ['Vitamin B12', '2.5 µg · 100% NRV', 'Normal energy-yielding metabolism', 1],
        ['Sodium', '200 mg', 'Fluid balance during exertion', 0.5],
        ['Magnesium', '56 mg · 15% NRV', 'Normal muscle function', 0.15],
      ],
    },
    {
      id: 'hydrate', name: 'Hydrate', flavour: 'Berry', color: '#00B2E3', price: 14.90,
      desc: 'Electrolytes and minerals for training, saunas and cold, dry Nordic air.',
      chips: ['Electrolytes', 'Minerals', 'Vitamin C'],
      formulaDesc: 'Built for sweat — from interval sessions to the sauna. A full electrolyte profile with magnesium and zinc, and vitamin C for normal immune function in the dark months.',
      rows: [
        ['Sodium', '300 mg', 'Replaces what sweat takes out', 0.75],
        ['Potassium', '200 mg · 10% NRV', 'Normal muscle and nerve function', 0.5],
        ['Magnesium', '75 mg · 20% NRV', 'Electrolyte balance', 0.2],
        ['Zinc', '5 mg · 50% NRV', 'Normal immune function', 0.5],
        ['Vitamin C', '80 mg · 100% NRV', 'Reduction of tiredness and fatigue', 1],
      ],
    },
    {
      id: 'focus', name: 'Focus', flavour: 'Grape', color: '#7B4CE0', price: 14.90,
      desc: 'Calm, sustained attention for deep work and exam weeks. Caffeine-free.',
      chips: ['L-theanine', 'Choline', 'B-vitamins'],
      formulaDesc: 'Quiet concentration, no stimulants. L-theanine from green tea, choline, and the B-vitamins that support normal psychological function — for the night shift, the thesis, the long read.',
      rows: [
        ['L-theanine', '200 mg', 'Calm, unhurried attention', 0.9],
        ['Choline (bitartrate)', '120 mg', 'Precursor to acetylcholine', 0.6],
        ['Vitamin B6', '1.4 mg · 100% NRV', 'Normal psychological function', 1],
        ['Vitamin B12', '2.5 µg · 100% NRV', 'Normal function of the nervous system', 1],
        ['Folate', '200 µg · 100% NRV', 'Reduction of tiredness and fatigue', 1],
      ],
    },
  ];
  const BUNDLE = { id: 'trinity', name: 'The Trinity', flavour: 'Energy · Hydrate · Focus', color: '#00B2E3' };
  const byId = id => PRODUCTS.find(p => p.id === id);

  /* ---------------- Tube SVG ---------------- */
  let tubeSeq = 0;
  function tube(p) {
    const u = 't' + (++tubeSeq);
    return `
<svg class="tube" viewBox="0 0 120 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PULSE ${p.name} tube">
  <defs>
    <linearGradient id="${u}b" x1="0" x2="1">
      <stop offset="0" stop-color="#050607"/><stop offset=".18" stop-color="#1a1e22"/>
      <stop offset=".34" stop-color="#2a3035"/><stop offset=".5" stop-color="#15181b"/>
      <stop offset=".85" stop-color="#0a0b0d"/><stop offset="1" stop-color="#030405"/>
    </linearGradient>
    <linearGradient id="${u}c" x1="0" x2="1">
      <stop offset="0" stop-color="#060708"/><stop offset=".25" stop-color="#22272b"/>
      <stop offset=".4" stop-color="#363d43"/><stop offset=".6" stop-color="#14171a"/><stop offset="1" stop-color="#040506"/>
    </linearGradient>
    <linearGradient id="${u}r" x1="0" x2="1">
      <stop offset="0" stop-color="${p.color}" stop-opacity=".35"/><stop offset=".35" stop-color="${p.color}"/>
      <stop offset=".6" stop-color="${p.color}" stop-opacity=".85"/><stop offset="1" stop-color="${p.color}" stop-opacity=".3"/>
    </linearGradient>
    <filter id="${u}g" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>
  <!-- body -->
  <rect x="14" y="70" width="92" height="346" rx="10" fill="url(#${u}b)"/>
  <rect x="14" y="70" width="92" height="346" rx="10" fill="none" stroke="rgba(255,255,255,.05)"/>
  <!-- cap -->
  <rect x="10" y="4" width="100" height="70" rx="9" fill="url(#${u}c)"/>
  ${Array.from({ length: 13 }, (_, i) => `<rect x="${15 + i * 7.5}" y="10" width="1" height="58" fill="rgba(255,255,255,${i % 2 ? .025 : .05})"/>`).join('')}
  <rect x="10" y="70" width="100" height="3" fill="#020203"/>
  <!-- accent ring -->
  <rect x="14" y="84" width="92" height="3.2" fill="${p.color}" filter="url(#${u}g)" opacity=".8"/>
  <rect x="14" y="84" width="92" height="3.2" fill="url(#${u}r)"/>
  <!-- logotype -->
  <text x="60" y="252" transform="rotate(-90 60 252)" text-anchor="middle" fill="#EEF3F6"
        font-family="Inter Tight, Helvetica Neue, Arial, sans-serif" font-weight="600" font-size="27" letter-spacing="13">PULSE<tspan font-size="7" font-weight="400" letter-spacing="0" dy="-11">®</tspan></text>
  <!-- meta -->
  <text x="60" y="370" text-anchor="middle" fill="#EEF3F6" font-family="Inter Tight, Arial, sans-serif" font-size="9.5" font-weight="500" letter-spacing="3.5">${p.name.toUpperCase()}</text>
  <text x="60" y="386" text-anchor="middle" fill="#7D8790" font-family="JetBrains Mono, monospace" font-size="5" letter-spacing="1.4">20 EFFERVESCENT TABLETS</text>
  <text x="60" y="396" text-anchor="middle" fill="#7D8790" font-family="JetBrains Mono, monospace" font-size="5" letter-spacing="1.4">${p.flavour.toUpperCase()} · FINLAND</text>
  <!-- specular -->
  <rect x="34" y="92" width="5" height="318" rx="2.5" fill="rgba(255,255,255,.045)"/>
</svg>`;
  }

  /* ---------------- Product cards ---------------- */
  const productsEl = $('#products');
  productsEl.innerHTML = PRODUCTS.map((p, i) => `
    <article class="card reveal" style="--c:${p.color}; transition-delay:${i * 90}ms" data-id="${p.id}">
      <div class="card__stage">
        <span class="card__tag mono">${p.flavour}</span>
        <span class="card__count mono">0${i + 1} / 03</span>
        ${tube(p)}
      </div>
      <div class="card__body">
        <div class="card__title"><h3>${p.name}</h3><span class="price mono">${eur(p.price)}</span></div>
        <p class="card__desc">${p.desc}</p>
        <div class="chips">${p.chips.map(c => `<span class="chip mono">${c}</span>`).join('')}</div>
        <div class="card__actions">
          <div class="qty" aria-label="Quantity">
            <button type="button" data-q="-1" aria-label="Decrease quantity">−</button>
            <output aria-live="polite">1</output>
            <button type="button" data-q="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn--primary" type="button" data-add>Add to cart</button>
        </div>
      </div>
    </article>`).join('');

  productsEl.addEventListener('click', e => {
    const card = e.target.closest('.card'); if (!card) return;
    const out = $('output', card);
    const q = e.target.closest('[data-q]');
    if (q) { out.textContent = Math.min(9, Math.max(1, +out.textContent + +q.dataset.q)); return; }
    if (e.target.closest('[data-add]')) {
      addToCart(card.dataset.id, 'once', +out.textContent);
      out.textContent = '1';
    }
  });

  /* ---------------- Formula tabs ---------------- */
  const tabsEl = $('#formula-tabs');
  tabsEl.innerHTML = PRODUCTS.map((p, i) => `
    <button class="formula__tab" role="tab" id="tab-${p.id}" aria-selected="${i === 0}" aria-controls="formula-rows" style="--c:${p.color}" data-id="${p.id}">
      ${p.name} <span class="mono" style="color:var(--granite);font-size:10px">${p.flavour}</span>
    </button>`).join('');
  function showFormula(id) {
    const p = byId(id);
    tabsEl.querySelectorAll('[role=tab]').forEach(t => t.setAttribute('aria-selected', t.dataset.id === id));
    $('#formula-title').textContent = p.name;
    $('#formula-desc').textContent = p.formulaDesc;
    $('#formula-kicker').textContent = `Per tablet · ${p.flavour} · 250–500 ml`;
    const vis = $('#formula-visual');
    vis.style.setProperty('--c', p.color);
    vis.innerHTML = `<div class="orbit"></div>${tube(p)}`;
    $('#formula-rows').innerHTML = p.rows.map(([a, amt, why, v], i) => `
      <tr style="--c:${p.color}"><td>${a}<span class="bar-cell"><i style="width:${v * 100}%;animation-delay:${i * 70}ms"></i></span></td><td>${amt}</td><td>${why}</td></tr>`).join('');
  }
  tabsEl.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) showFormula(t.dataset.id); });
  tabsEl.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const tabs = [...tabsEl.querySelectorAll('[role=tab]')];
    const i = tabs.indexOf(document.activeElement);
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    n.focus(); showFormula(n.dataset.id);
  });
  showFormula('energy');

  /* ---------------- Bundle ---------------- */
  $('#bundle-visual').innerHTML = PRODUCTS.map(tube).join('');
  $('#add-bundle').addEventListener('click', () => {
    const plan = $('#plan input:checked').value;
    addToCart('trinity', plan, 1);
  });

  /* ---------------- Cart ---------------- */
  const FREE_SHIP = 40;
  const KEY = 'pulse.cart.v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }

  const unitPrice = item => item.id === 'trinity' ? (item.plan === 'sub' ? 37.99 : 39.90) : byId(item.id).price;
  const itemData = item => item.id === 'trinity' ? BUNDLE : byId(item.id);

  function addToCart(id, plan, qty) {
    const found = cart.find(i => i.id === id && i.plan === plan);
    if (found) found.qty = Math.min(99, found.qty + qty); else cart.push({ id, plan, qty });
    saveCart();
    const name = itemData({ id }).name;
    toast(`${name} added · ${qty}×`);
    const c = $('#cart-count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  }
  function saveCart() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
    renderCart();
  }
  function renderCart() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const sub = cart.reduce((s, i) => s + i.qty * unitPrice(i), 0);
    $('#cart-count').textContent = count;
    $('#cart-count').classList.toggle('has', count > 0);
    $('#cart-count-2').textContent = count;
    $('#cart-subtotal').textContent = eur(sub);
    const left = Math.max(0, FREE_SHIP - sub);
    $('#ship-msg').textContent = left > 0 ? `${eur(left)} to free Nordic shipping` : 'Free Nordic shipping unlocked';
    $('#ship-bar').style.width = Math.min(100, sub / FREE_SHIP * 100) + '%';
    $('#checkout').disabled = count === 0;
    $('#checkout').style.opacity = count ? 1 : .4;

    const list = $('#cart-items');
    if (!cart.length) {
      list.innerHTML = `<li class="cart__empty"><p>Your cart is as empty as a January sky.</p><a href="#shop" class="btn btn--ghost" data-close>Shop the range</a></li>`;
      return;
    }
    list.innerHTML = cart.map((item, idx) => {
      const d = itemData(item);
      const img = item.id === 'trinity'
        ? `<div class="line-item__img line-item__img--set" style="--c:${d.color}">${PRODUCTS.map(tube).join('')}</div>`
        : `<div class="line-item__img" style="--c:${d.color}">${tube(d)}</div>`;
      const meta = item.id === 'trinity'
        ? (item.plan === 'sub' ? 'Subscription · every 30 days' : '3 × 20 tablets')
        : `${d.flavour} · 20 tablets`;
      return `<li class="line-item" data-idx="${idx}">
        ${img}
        <div><h4>${d.name}</h4><p class="meta mono">${meta}</p>
          <div class="qty"><button data-cq="-1" aria-label="Decrease">−</button><output>${item.qty}</output><button data-cq="1" aria-label="Increase">+</button></div>
        </div>
        <div class="line-item__price"><span class="mono">${eur(unitPrice(item) * item.qty)}</span><button class="line-item__rm mono" data-rm>Remove</button></div>
      </li>`;
    }).join('');
  }
  $('#cart-items').addEventListener('click', e => {
    if (e.target.closest('[data-close]')) { closeCart(); return; }
    const li = e.target.closest('.line-item'); if (!li) return;
    const item = cart[+li.dataset.idx];
    const q = e.target.closest('[data-cq]');
    if (q) { item.qty += +q.dataset.cq; if (item.qty < 1) cart.splice(+li.dataset.idx, 1); saveCart(); }
    if (e.target.closest('[data-rm]')) { cart.splice(+li.dataset.idx, 1); saveCart(); }
  });

  const cartEl = $('#cart'), scrim = $('#scrim');
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false;
    requestAnimationFrame(() => { scrim.classList.add('on'); cartEl.classList.add('on'); });
    cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#cart-close').focus(), 100);
  }
  function closeCart() {
    scrim.classList.remove('on'); cartEl.classList.remove('on');
    cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { scrim.hidden = true; }, 400);
    lastFocus && lastFocus.focus();
  }
  $('#cart-open').addEventListener('click', openCart);
  $('#cart-close').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cartEl.classList.contains('on')) closeCart(); });
  $('#checkout').addEventListener('click', () => toast('Demo store — checkout not connected'));
  renderCart();

  /* ---------------- Toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
  }

  /* ---------------- Signup ---------------- */
  $('#signup').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#email'), msg = $('#signup-msg');
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    msg.classList.toggle('err', !ok);
    msg.textContent = ok ? 'You’re in. See you in the cold.' : 'That email doesn’t look right.';
    if (ok) input.value = '';
  });

  /* ---------------- Nav + reveal ---------------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .15 }) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  /* ---------------- Helsinki clock ---------------- */
  const tempEl = $('#helsinki-temp');
  function clock() {
    try {
      const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', hour: '2-digit', minute: '2-digit' }).format(new Date());
      tempEl.textContent = `HELSINKI — ${t} · −11 °C`;
    } catch {}
  }
  clock(); setInterval(clock, 30000);

  /* ---------------- Hero: dissolve simulation ---------------- */
  const hero = $('.hero');
  const cv = $('#fizz');
  const ctx = cv.getContext('2d');
  let W, H, DPR, emitX, surfaceY, restY;
  let bubbles = [], ripples = [], t0 = performance.now(), cycle = 0;
  const CYCLE = 11000; // ms per tablet
  const tab = { y: 0, vy: 0, mass: 1, state: 'fall', rot: 0 };

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    emitX = W > 900 ? W * 0.7 : W * 0.86;
    surfaceY = H * 0.24;
    restY = H * 0.66;
  }
  window.addEventListener('resize', resize); resize();

  function resetTablet() {
    tab.y = -40; tab.vy = 0; tab.mass = 1; tab.state = 'fall'; tab.rot = -0.3;
    t0 = performance.now();
    const p = PRODUCTS[cycle % PRODUCTS.length];
    hero.style.setProperty('--accent', p.color);
    hero.dataset.accent = p.color;
    cycle++;
  }
  resetTablet();

  const hexA = (hex, a) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
  };

  function spawn(n, spread) {
    for (let i = 0; i < n; i++) {
      bubbles.push({
        x: emitX + (Math.random() - .5) * spread,
        y: tab.y + (Math.random() - .5) * 8,
        r: Math.random() < .85 ? 0.6 + Math.random() * 2.2 : 2.5 + Math.random() * 3.5,
        vy: -(0.6 + Math.random() * 1.6),
        ph: Math.random() * 6.28,
        w: 0.3 + Math.random() * 0.9,
      });
    }
  }

  const mTemp = $('#m-temp'), mMass = $('#m-mass'), mTime = $('#m-time');
  let last = performance.now();

  function frame(now) {
    const dt = Math.min(48, now - last) / 16.67; last = now;
    const el = now - t0;
    const accent = hero.dataset.accent || '#00B2E3';

    ctx.clearRect(0, 0, W, H);

    // water body
    const g = ctx.createLinearGradient(0, surfaceY, 0, H);
    g.addColorStop(0, 'rgba(0,178,227,0.10)');
    g.addColorStop(0.6, 'rgba(0,90,130,0.10)');
    g.addColorStop(1, 'rgba(7,9,11,0)');
    ctx.fillStyle = g; ctx.fillRect(0, surfaceY, W, H - surfaceY);

    // light shafts
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 5; i++) {
      const x = emitX + Math.sin(now / 3000 + i * 1.7) * 60 + (i - 2) * 70;
      const lg = ctx.createLinearGradient(0, surfaceY, 0, H * 0.95);
      lg.addColorStop(0, 'rgba(61,232,255,0.07)'); lg.addColorStop(1, 'rgba(61,232,255,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(x - 14, surfaceY); ctx.lineTo(x + 14, surfaceY);
      ctx.lineTo(x + 70 + i * 6, H * 0.95); ctx.lineTo(x - 50 - i * 6, H * 0.95);
      ctx.fill();
    }
    ctx.restore();

    // surface line with gentle wave
    ctx.beginPath();
    for (let x = 0; x <= W; x += 12) {
      let y = surfaceY + Math.sin(x / 90 + now / 900) * 1.2;
      ripples.forEach(r => { const d = Math.abs(x - r.x); if (d < r.rad) y += Math.sin((d - r.rad) / 8) * r.amp * (1 - d / r.rad); });
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    const sg = ctx.createLinearGradient(0, 0, W, 0);
    sg.addColorStop(0, 'rgba(61,232,255,0)'); sg.addColorStop(0.45, 'rgba(61,232,255,0.55)');
    sg.addColorStop(0.75, 'rgba(61,232,255,0.8)'); sg.addColorStop(1, 'rgba(61,232,255,0.1)');
    ctx.strokeStyle = sg; ctx.lineWidth = 1; ctx.shadowColor = '#3DE8FF'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;

    // ripples
    ripples = ripples.filter(r => (r.rad += 2.2 * dt, r.amp *= Math.pow(0.97, dt), r.amp > 0.05));
    ripples.forEach(r => {
      ctx.beginPath(); ctx.ellipse(r.x, surfaceY, r.rad, r.rad * 0.08, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(61,232,255,${Math.min(0.5, r.amp / 8)})`; ctx.stroke();
    });

    // tablet physics
    if (tab.state === 'fall') {
      tab.vy += 0.55 * dt; tab.y += tab.vy * dt; tab.rot += 0.01 * dt;
      if (tab.y >= surfaceY) {
        tab.state = 'sink'; tab.vy *= 0.25;
        ripples.push({ x: emitX, rad: 4, amp: 9 }, { x: emitX, rad: 0, amp: 5 });
        spawn(60, 30);
      }
    } else if (tab.state === 'sink') {
      tab.vy += (0.08 - tab.vy * 0.06) * dt; tab.y += tab.vy * dt; tab.rot += (0.25 - tab.rot) * 0.02 * dt;
      if (tab.y >= restY) { tab.y = restY; tab.state = 'fizz'; }
      spawn(Math.round(2 * dt), 26);
    } else if (tab.state === 'fizz') {
      tab.mass = Math.max(0, tab.mass - 0.0016 * dt);
      tab.y = restY - (1 - tab.mass) * (restY - surfaceY) * 0.25 + Math.sin(now / 120) * 0.6 * tab.mass;
      const rate = tab.mass > 0 ? 4 + 8 * Math.sin(Math.PI * Math.min(1, (1 - tab.mass) * 1.2)) : 0;
      spawn(Math.round(rate * dt), 34 * Math.max(0.3, tab.mass));
      if (tab.mass <= 0) tab.state = 'done';
    } else if (tab.state === 'done' && bubbles.length < 10 && el > CYCLE * 0.7) {
      resetTablet();
    }
    if (el > CYCLE * 1.6) resetTablet(); // safety

    // accent glow under tablet
    if (tab.state !== 'done' && tab.y > surfaceY) {
      const rg = ctx.createRadialGradient(emitX, tab.y, 0, emitX, tab.y, 160);
      rg.addColorStop(0, hexA(accent, 0.18 * (0.3 + tab.mass))); rg.addColorStop(1, hexA(accent, 0));
      ctx.fillStyle = rg; ctx.fillRect(emitX - 160, tab.y - 160, 320, 320);
    }

    // bubbles
    ctx.lineWidth = 0.8;
    bubbles = bubbles.filter(b => {
      b.vy -= 0.02 * dt; b.vy = Math.max(b.vy, -4.2 - b.r * 0.3);
      b.y += b.vy * dt; b.ph += 0.08 * dt;
      b.x += Math.sin(b.ph) * b.w * 0.5 * dt;
      if (b.y <= surfaceY + 2) { if (b.r > 2.5 && Math.random() < .3) ripples.push({ x: b.x, rad: 1, amp: 1.2 }); return false; }
      const depthA = Math.min(1, (b.y - surfaceY) / 60);
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(238,243,246,${0.55 * depthA})`; ctx.stroke();
      if (b.r > 1.8) { ctx.beginPath(); ctx.arc(b.x - b.r * .35, b.y - b.r * .35, b.r * .25, 0, Math.PI * 2); ctx.fillStyle = `rgba(255,255,255,${0.5 * depthA})`; ctx.fill(); }
      return true;
    });
    if (bubbles.length > 900) bubbles.splice(0, bubbles.length - 900);

    // tablet
    if (tab.state !== 'done') {
      const s = Math.max(0.0001, Math.sqrt(tab.mass));
      const rw = 34 * s, rh = 9 * s;
      ctx.save(); ctx.translate(emitX, tab.y); ctx.rotate(tab.rot);
      const tg = ctx.createLinearGradient(0, -rh, 0, rh);
      tg.addColorStop(0, '#F4F8FA'); tg.addColorStop(1, '#9AA6AE');
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, -rh * 0.25, rw * 0.92, rh * 0.62, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
      ctx.restore();
    }

    // readouts
    if (tab.state !== 'done' || el < CYCLE) {
      mMass.textContent = Math.round(tab.mass * 100) + '%';
      mTime.textContent = (el / 1000).toFixed(1).padStart(4, '0') + ' s';
      mTemp.textContent = (4 + (1 - tab.mass) * 0.4).toFixed(1) + ' °C';
    }

    if (running) raf = requestAnimationFrame(frame);
  }

  let raf, running = false;
  function start() { if (!running && !reduceMotion) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { running = false; cancelAnimationFrame(raf); }
  if (reduceMotion) {
    // static frame: tablet mid-dissolve
    tab.state = 'fizz'; tab.y = restY; tab.mass = .55;
    for (let i = 0; i < 160; i++) { spawn(1, 40); bubbles[bubbles.length - 1].y = surfaceY + Math.random() * (restY - surfaceY); }
    running = false; frame(performance.now());
  } else {
    new IntersectionObserver(([en]) => en.isIntersecting ? start() : stop()).observe(hero);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    start();
  }
})();
