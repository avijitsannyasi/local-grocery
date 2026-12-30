/* Shared building blocks: icons, formatting, product cards, sheets, toasts, page frame.
   A page calls UI.page({ html, regions, init }). Each region is redrawn whenever the store changes,
   so forms and scroll position outside the regions are left alone. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = {
    home: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4', cart: 'M3 4h2l2.4 11h10.2L20 7H6M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
    list: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c.6-4 3.7-6 8-6s7.4 2 8 6', bell: 'M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 21h4', back: 'M19 12H5M11 6l-6 6 6 6', right: 'm9 6 6 6-6 6', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', check: 'm5 12.5 4.5 4.500L19 7.5', x: 'M6 6l12 12M18 6 6 18',
    pin: 'M12 21s7-6.2 7-11.500A7 7 0 0 0 5 9.500C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', truck: 'M2 6h12v11H2zM14 10h4l4 4v3h-8M6.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', cash: 'M3 7h18v10H3zM12 14.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 10v4M18 10v4', phone: 'M6 3h3l2 5-2.5 1.500a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z', chat: 'M4 5h16v11H10l-5 4v-4H4z', box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01', edit: 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3', trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', chart: 'M4 20h16M7 20v-7M12 20V5M17 20v-10', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.600l2.1 2.100M16.3 16.300l2.1 2.100M18.4 5.600l-2.1 2.100M7.7 16.300l-2.1 2.1', users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.4-3.5 3-5.5 6.5-5.500s6.1 2 6.5 5.500M16 4.500a3.5 3.5 0 0 1 0 6.500M18 14.800c2 .7 3.2 2.5 3.5 5.2', store: 'M4 9l1.5-5h13L20 9M4 9h16M5 9v11h14V9M10 20v-6h4v6', out: 'M14 4H5v16h9M10 12h11M17 8l4 4-4 4', shield: 'M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z', print: 'M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z', send: 'M4 12l16-8-6 16-3-7z', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14', up: 'm6 15 6-6 6 6', down: 'm6 9 6 6 6-6', more: 'M4 7h16M4 12h16M4 17h16', cam: 'M4 8h4l2-3h4l2 3h4v11H4zM12 16.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', repeat: 'M4 11a7 7 0 0 1 12-4l3 3M19 5v5h-5M20 13a7 7 0 0 1-12 4l-3-3M5 19v-5h5', warn: 'M12 4 2.5 20h19zM12 10v5M12 17.500h.01', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', save: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  };
  const icon = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || P.info}"/></svg>`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const root = /\/(customer|admin)\//.test(location.pathname) ? '../' : '';
  const isAdmin = /\/admin\//.test(location.pathname);
  const rs = (p) => '₹' + (p / 100).toLocaleString('en-IN', { minimumFractionDigits: p % 100 ? 2 : 0, maximumFractionDigits: 2 });
  const src = (i) => (/^data:/.test(i) ? i : i ? `${root}assets/images/products/${i}.jpg` : `${root}assets/images/icon.svg`);
  const time = (t) => new Date(t).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
  const day = (t) => { const k = DB.dayKey(t); return k === DB.dayKey(Date.now()) ? T('Today') : k === DB.dayKey(Date.now() - DB.DAY) ? 'Yesterday' : new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); };
  const when = (t) => `${day(t)}, ${time(t)}`;
  const slot = (s) => { if (s.id === 'now') return s.due ? T('by {x}', { x: time(s.due) }) : T('In {x} minutes', { x: s.eta }); const d = new Date(s.day + 'T12:00'), k = DB.dayKey(d), n = k === DB.dayKey(Date.now()) ? T('Today') : k === DB.dayKey(Date.now() + DB.DAY) ? T('Tomorrow') : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); return `${n}, ${DB.SLOTS.find((x) => x.id === s.id).label}`; };
  const hm = (v) => { const [h, m] = v.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
  const ph = (p) => (p ? p.slice(0, 5) + ' ' + p.slice(5) : '');
  const nm = (p) => (LANG() === 'bn' && !isAdmin ? p.bn : p.name), nm2 = (p) => (LANG() === 'bn' && !isAdmin ? p.name : p.bn);
  const LABEL = { PLACED: 'Placed', ACCEPTED: 'Accepted', PACKED: 'Packed', OUT_FOR_DELIVERY: 'Out for delivery', DELIVERED: 'Delivered', REJECTED: 'Rejected', CANCELLED: 'Cancelled', DELIVERY_FAILED: 'Delivery failed' };
  const badge = (s) => `<span class="tag ${s}">${isAdmin ? LABEL[s] : T(LABEL[s])}</span>`;
  const initials = (n) => esc(n.split(' ').map((w) => w[0]).slice(0, 2).join(''));
  const q = (k) => new URLSearchParams(location.search).get(k);
  const img = (i, c = '', alt = '') => `<img class="th ${c}" src="${src(i)}" alt="${esc(alt)}" loading="lazy">`;
  const thumbs = (items, n = 5) => `<div class="thumbs">${items.slice(0, n).map((l) => img(l.img, 's', l.name)).join('')}${items.length > n ? `<span class="more">+${items.length - n}</span>` : ''}</div>`;
  const count = (n) => (n === 1 ? T('1 item') : T('{x} items', { x: n }));

  /* ---------- product card and stepper ---------- */
  const buy = (p, big) => {
    const n = DB.cart.qty(p.id);
    if (n) return `<div class="step"><button data-act="qty" data-id="${p.id}" data-d="-1" aria-label="One less ${esc(p.name)}">${icon('minus')}</button><span class="num" aria-live="polite">${n}</span><button data-act="qty" data-id="${p.id}" data-d="1" aria-label="One more ${esc(p.name)}">${icon('plus')}</button></div>`;
    if (!DB.maxOf(p)) return big ? `<button class="btn full" disabled>${T('Out of stock')}</button>` : '';
    return `<button class="${big ? 'btn full' : 'add'}" data-act="qty" data-id="${p.id}" data-d="1" aria-label="Add ${esc(p.name)} to cart">${T(big ? 'Add to cart' : 'ADD')}</button>`;
  };
  const card = (p) => {
    const a = DB.maxOf(p), off = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
    return `<article class="pc ${a ? '' : 'out'}"><div class="ph"><a href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${src(p.img)}" alt="" loading="lazy"></a>${off >= 5 ? `<span class="off">${off}%<br>${T('OFF')}</span>` : ''}<div class="act">${buy(p)}</div>${a ? '' : `<span class="gone">${T('Out of stock')}</span>`}</div>
    <p class="pr num"><b class="ptag">${rs(p.price)}</b>${off ? `<s>${rs(p.mrp)}</s>` : ''}</p><h3><a href="product.html?id=${p.id}">${esc(nm(p))}</a></h3><p class="sub">${esc(p.unit)}${a && a <= 5 ? ` · <span class="red">${T('Only {x} left', { x: a })}</span>` : ''}</p></article>`;
  };

  /* ---------- toast and sheet ---------- */
  const toast = (m, bad) => { let w = $('.toasts'); if (!w) { w = document.createElement('div'); w.className = 'toasts'; w.setAttribute('role', 'status'); document.body.append(w); } const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = m; w.append(t); setTimeout(() => t.remove(), 3200); };
  const tryDo = (fn) => { try { return fn() ?? true; } catch (e) { if (!e.code) throw e; toast(T(e.message), true); return false; } };
  let closeSheet = () => {};
  const sheet = (html, init) => {
    closeSheet();
    const v = document.createElement('div'), from = document.activeElement;
    v.className = 'veil'; v.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;
    const box = v.firstChild, h = $('h2', box); if (h) { h.id = 'sheet-h'; box.setAttribute('aria-labelledby', 'sheet-h'); }
    const key = (e) => {
      if (e.key === 'Escape') closeSheet();
      if (e.key === 'Tab') { const f = $$('a[href],button:not([disabled]),input,select,textarea', box); if (!f.length) return; if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === box)) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
    };
    closeSheet = () => { v.remove(); document.removeEventListener('keydown', key); document.body.style.overflow = ''; closeSheet = () => {}; if (from && from.isConnected) from.focus({ preventScroll: true }); };
    v.addEventListener('mousedown', (e) => { if (e.target === v) closeSheet(); });
    document.addEventListener('keydown', key); document.body.append(v); document.body.style.overflow = 'hidden'; box.focus();
    if (init) init(box);
    return box;
  };
  // sheet with a form: onOk gets the field values; return false (or throw a store error) to keep it open
  const ask = ({ title, text = '', body = '', ok = 'Save', okClass = '', no = 'Back', onOk, init }) => sheet(
    `<form novalidate class="stack"><div><h2>${title}</h2>${text ? `<p class="muted" style="margin-top:6px">${text}</p>` : ''}</div>${body}<p class="err" role="alert"></p><div class="two"><button type="button" class="btn line" data-act="close">${no}</button><button class="btn ${okClass}">${ok}</button></div></form>`,
    (b) => {
      const f = $('form', b), er = $('.err', b);
      f.addEventListener('submit', (e) => {
        e.preventDefault(); er.textContent = '';
        if (!valid(f, er)) return;
        try { if (onOk(Object.fromEntries(new FormData(f)), f) !== false) closeSheet(); } catch (x) { if (!x.code) throw x; er.textContent = T(x.message); }
      });
      if (init) init(b);
    });
  // marks bad fields; the message comes from data-msg on the first one
  const valid = (f, er) => {
    let first = null;
    $$('input,select,textarea', f).forEach((x) => { const ok = x.checkValidity() && !(x.required && x.type !== 'radio' && x.type !== 'checkbox' && !x.value.trim()); x.classList.toggle('bad-field', !ok); x.setAttribute('aria-invalid', !ok); if (!ok && !first) first = x; });
    if (first) { er.textContent = T(first.dataset.msg || 'Please fill the marked fields.'); first.focus(); }
    return !first;
  };
  const field = (label, name, o = {}) => `<div><label class="lab" for="f-${name}">${label}</label><input class="inp" id="f-${name}" name="${name}" value="${esc(o.value ?? '')}" type="${o.type || 'text'}" ${o.attr || ''}>${o.hint ? `<p class="hint">${o.hint}</p>` : ''}</div>`;

  /* ---------- regions and events ---------- */
  let regions = {};
  const last = {};
  const draw = () => $$('[data-r]').forEach((el) => {
    const k = el.dataset.r, f = regions[k] || frame[k]; if (!f) return;
    const h = f(); if (last[k] === h && el._d) return;
    const a = document.activeElement, id = el.contains(a) && a.dataset && a.dataset.id && [a.dataset.act, a.dataset.id, a.dataset.d];
    el.innerHTML = h; last[k] = h; el._d = true;
    if (id) { const b = $(`[data-act="${id[0]}"][data-id="${id[1]}"][data-d="${id[2]}"]`, el) || $(`[data-act="${id[0]}"][data-id="${id[1]}"]`, el); if (b) b.focus({ preventScroll: true }); }
  });
  const act = {
    close: () => closeSheet(),
    qty: (el) => tryDo(() => DB.cart.set(+el.dataset.id, DB.cart.qty(el.dataset.id) + +el.dataset.d)),
    lang: (el) => { localStorage.setItem('rg_lang', el.dataset.l || (LANG() === 'bn' ? 'en' : 'bn')); location.reload(); },
    back: () => { if (history.length > 1 && document.referrer) history.back(); else location.href = isAdmin ? 'dashboard.html' : 'home.html'; },
    print: () => window.print(),
  };
  document.addEventListener('click', (e) => { const el = e.target.closest('[data-act]'); if (el && act[el.dataset.act]) { if (el.tagName === 'A') e.preventDefault(); act[el.dataset.act](el, e); } });
  document.addEventListener('store:change', draw);

  /* ---------- frames ---------- */
  const nCount = (n) => (n ? `<span class="count">${n}</span>` : '');
  const cTabs = [['home', 'home.html', 'home', 'Home'], ['shop', 'products.html', 'grid', 'Categories'], ['orders', 'orders.html', 'list', 'Orders'], ['cart', 'cart.html', 'cart', 'Cart']];
  const aTabs = [['dash', 'dashboard.html', 'grid', 'Today'], ['orders', 'orders.html', 'list', 'Orders'], ['products', 'products.html', 'box', 'Products'], ['stock', 'stock.html', 'store', 'Stock'], ['more', 'more.html', 'more', 'More']];
  const nNew = () => DB.d.orders.filter((o) => o.status === 'PLACED').length;
  const badgeFor = (k) => (isAdmin ? (k === 'orders' ? nNew() : 0) : k === 'cart' ? DB.cart.count() : k === 'orders' && DB.me() ? DB.unreadFor(DB.me().id) : 0);
  let tab = '';
  const frame = {
    chatn: () => nCount(DB.unreadShop()),
    belln: () => (DB.me() ? nCount(DB.notes(DB.me().id).filter((n) => !n.read).length) : ''),
    tabs: () => (isAdmin ? aTabs : cTabs).map(([k, h, i, l]) => `<a href="${h}" class="${k === tab ? 'on' : ''}" ${k === tab ? 'aria-current="page"' : ''}>${icon(i)}<span>${isAdmin ? l : T(l)}</span>${nCount(badgeFor(k))}</a>`).join(''),
    // floating cart, shown while browsing
    mini: () => { const n = DB.cart.count(); if (!n) return ''; const z = DB.quote(DB.here().id); return `<a class="cartbar" href="cart.html">${thumbs(z.lines.map((l) => l.p), 2)}<span class="grow"><b>${count(n)} · ${rs(z.subtotal)}</b><br><span class="small">${z.toFree ? T('Add {x} more for free delivery', { x: rs(z.toFree) }) : T('You get free delivery')}</span></span><b>${T('View cart')}</b>${icon('right')}</a>`; },
  };
  /* o: { title, tab, back, right, head, under, html, regions, init, bar, nav, mini, solo } */
  const page = (o) => {
    tab = o.tab || ''; regions = o.regions || {};
    document.body.className = isAdmin ? 'admin' : 'shop';
    const plain = document.createElement('textarea'); plain.innerHTML = o.title;
    document.title = `${plain.value} · ${isAdmin ? 'Shop panel' : 'Rural Grocery'}`;
    const nav = o.nav !== false && !o.solo;
    const back = !o.back ? '' : o.back === true ? `<button class="icon" data-act="back" aria-label="Back">${icon('back')}</button>` : `<a class="icon" href="${o.back}" aria-label="Back">${icon('back')}</a>`;
    const right = o.right ?? (isAdmin ? '' : `<a class="icon" href="products.html?focus=1" aria-label="${T('Search')}">${icon('search')}</a>`);
    const top = o.head || `<header class="top"><div class="wrap bar">${back}<h1 class="trunc">${o.title}</h1>${right}${isAdmin && o.tab !== 'chats' ? `<a class="icon" href="chats.html" aria-label="Chats">${icon('chat')}<span data-r="chatn"></span></a>` : ''}</div>${o.under || ''}</header>`;
    document.body.innerHTML = `<div class="offline hide" role="status">You are offline. Prices and stock may be out of date.</div>
      <div class="page ${o.bar ? 'bar' : ''} ${nav ? 'nav' : ''} ${o.mini ? 'hasmini' : ''}">${o.solo ? '' : top}<main class="wrap">${o.html}</main>${o.mini ? '<div data-r="mini"></div>' : ''}${nav ? '<nav class="tabbar" data-r="tabs" aria-label="Main"></nav>' : ''}</div>`;
    draw();
    const net = () => $('.offline').classList.toggle('hide', navigator.onLine); addEventListener('online', net); addEventListener('offline', net); net();
    if (o.init) o.init();
  };

  /* ---------- phone login used by both sides ---------- */
  const login = ({ title, text, demo, onOk }) => {
    let code = '', phone = '';
    const box = $('#login');
    const sms = () => { code = String(100000 + Math.floor(Math.random() * 9e5)); $$('.sms').forEach((x) => x.remove()); const s = document.createElement('div'); s.className = 'sms'; s.setAttribute('role', 'status'); s.innerHTML = `<div class="row top">${icon('chat')}<div class="grow"><p class="small muted">SMS (demo) · now</p><p><b class="num">${code}</b> is your Rural Grocery code. Do not share it.</p></div><button class="btn sm soft">Use code</button></div>`; $('button', s).onclick = () => { $$('.otp input').forEach((x, i) => (x.value = code[i])); s.remove(); $('#login form').requestSubmit(); }; setTimeout(() => document.body.append(s), 500); };
    const one = () => {
      box.innerHTML = `<form novalidate class="stack"><div><h1>${title}</h1><p class="muted" style="margin-top:6px">${text}</p></div><div><label class="lab" for="ph">${T('Mobile number')}</label><div class="row" style="gap:8px"><span class="inp b" style="width:70px;flex:none">+91</span><input class="inp num" id="ph" type="tel" inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" required autocomplete="tel-national" value="${phone || demo}" data-msg="Enter a 10-digit mobile number."></div><p class="err" role="alert"></p></div><button class="btn full">${T('Send code')}</button></form>`;
      $('form', box).onsubmit = (e) => { e.preventDefault(); if (valid(e.target, $('.err', box))) { phone = $('#ph').value; two(); } };
    };
    const two = () => {
      box.innerHTML = `<form novalidate class="stack"><div><h1>${T('Enter the code')}</h1><p class="muted" style="margin-top:6px">${T('Sent to {x}', { x: '+91 ' + ph(phone) })} · <button type="button" class="link" id="chg">${T('Change number')}</button></p></div><div><div class="otp">${[1, 2, 3, 4, 5, 6].map((i) => `<input class="inp num" inputmode="numeric" maxlength="1" aria-label="Digit ${i}" ${i === 1 ? 'autocomplete="one-time-code"' : ''}>`).join('')}</div><p class="err" role="alert"></p></div><button class="btn full">${T('Verify')}</button><p class="small muted" style="text-align:center"><button type="button" class="link" id="again">Send a new code</button></p></form>`;
      const b = $$('.otp input', box);
      b.forEach((x, i) => { x.oninput = () => { x.value = x.value.replace(/\D/g, '').slice(-1); if (x.value && b[i + 1]) b[i + 1].focus(); }; x.onkeydown = (e) => { if (e.key === 'Backspace' && !x.value && b[i - 1]) b[i - 1].focus(); }; x.onpaste = (e) => { e.preventDefault(); [...e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)].forEach((c, j) => (b[j].value = c)); }; });
      b[0].focus(); sms(); $('#chg').onclick = one; $('#again').onclick = sms;
      $('form', box).onsubmit = (e) => { e.preventDefault(); if (b.map((x) => x.value).join('') !== code) { $('.err', box).textContent = 'That code is not right. Check the SMS and try again.'; return; } $$('.sms').forEach((x) => x.remove()); const m = onOk(phone, box); if (m) $('.err', box).textContent = m; };
    };
    one();
  };

  window.UI = { $, $$, icon, esc, rs, src, time, day, when, slot, hm, ph, nm, nm2, LABEL, badge, initials, q, img, thumbs, count, buy, card, toast, tryDo, sheet, ask, valid, field, close: () => closeSheet(), draw, act, page, login, root };
})();
