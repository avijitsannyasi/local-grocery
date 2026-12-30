/* Customer pages. Each HTML file names its page in <body data-page>, and the matching function here draws it. */
(function () {
  'use strict';
  const { $, $$, icon, esc, rs, src, when, slot, hm, ph, nm, nm2, badge, q, img, thumbs, count, buy, card, toast, tryDo, sheet, ask, valid, field, act, page } = UI;
  const S = () => DB.d.settings, tel = () => `tel:+91${S().phone}`;
  const PAGES = {};
  const go = (u) => (location.href = u);
  const rail = (list) => `<div class="rail">${list.map(card).join('')}</div>`;
  const sec = (t, href) => `<div class="sec"><h2>${t}</h2>${href ? `<a class="link" href="${href}">${T('See all')}</a>` : ''}</div>`;
  const empty = (i, h, p, href, b) => `<div class="empty">${icon(i)}<h2>${h}</h2><p>${p}</p>${href ? `<a class="btn" href="${href}">${b}</a>` : ''}</div>`;
  
  act.reorder = (el) => { const o = DB.order(el.dataset.id), miss = DB.cart.addMany(o.items); sessionStorage.setItem('rg_msg', miss ? `${miss} of these items ${miss === 1 ? 'is' : 'are'} not available now. The rest are in your cart.` : 'Added to your cart at today\'s prices.'); go('cart.html'); };

  /* ---------- home ---------- */
  const g3 = (l) => `<div class="g3">${l.map(card).join('')}</div>`;
  const spot = () => { const u = DB.me(), a = u && DB.addresses(u.id)[0]; return a ? `<b>${esc(a.tag)}</b> · ${esc(a.line)}, ${esc(nm(DB.here()))}` : `<b>${esc(nm(DB.here()))}</b> ${DB.here().pin}`; };
  act.where = () => { const u = DB.me(), l = u ? DB.addresses(u.id) : [], h = DB.here();
    sheet(`<h2 style="margin-bottom:12px">${T('Where should we deliver?')}</h2><section class="stack-s">${l.length ? l.map((a, i) => `<button class="pick full" data-act="setA" data-id="${a.id}">${icon('pin')}<span class="grow"><b>${esc(a.tag)}</b><br><span class="small muted">${esc(a.line)}, ${esc(nm(DB.area(a.areaId)))}</span></span><span class="small b ${i ? 'muted' : 'green'}">${T('{x} min', { x: DB.eta(a.areaId) })}</span></button>`).join('') + `<a class="link row" href="address-form.html">${icon('plus')}${T('Add new address')}</a>` : DB.d.areas.filter((a) => a.active).map((a) => `<button class="pick full" data-act="setV" data-id="${a.id}">${icon('pin')}<span class="grow"><b>${esc(nm(a))}</b> <span class="muted">${a.pin}</span></span><span class="small b ${a.id === h.id ? 'green' : 'muted'}">${T('{x} min', { x: a.eta || 30 })}</span></button>`).join('')}</section>`); };
  act.setA = (el) => { DB.put('addresses', { id: +el.dataset.id, userId: DB.me().id, def: true }); UI.close(); };
  act.setV = (el) => { localStorage.setItem('rg_area', el.dataset.id); UI.close(); UI.draw(); };
  PAGES.home = () => page({
    title: T('Home'), tab: 'home', mini: true,
    head: `<header class="mhead"><div class="row top"><button class="grow" data-act="where" data-r="eta"></button><button class="lang" data-act="lang" aria-label="${LANG() === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}">${LANG() === 'bn' ? 'EN' : 'বাং'}</button><a class="icon" href="notifications.html" aria-label="${T('Notifications')}">${icon('bell')}<span data-r="belln"></span></a><a class="icon" href="profile.html" aria-label="${T('Account')}">${icon('user')}</a></div></header>
      <div class="mfind"><a class="search" href="products.html?focus=1">${icon('search')}<span class="muted">${T('Search atta, rice, oil…')}</span></a></div>`,
    html: `<div data-r="live"></div><div class="cats" data-r="cats"></div><a class="promo" href="products.html?sort=save"><span><b>${T('Free delivery from {x}', { x: rs(S().threshold) })}</b><br>${T('Lower than MRP')}. ${T('Cash on delivery')}.</span><img src="../assets/images/hero.jpg" alt=""></a>
      <div data-r="again"></div>${sec(T('Lower than MRP'), 'products.html?sort=save')}<div data-r="deals"></div>${sec(T('Fresh vegetables'), 'products.html?cat=veg')}<div data-r="veg"></div>
      ${sec(T('For your kitchen'), 'products.html?cat=staples')}<div data-r="staples"></div>${sec(nm(DB.cat('snacks') || { name: 'Snacks', bn: 'জলখাবার' }), 'products.html?cat=snacks')}<div data-r="snacks"></div>
      <p class="small muted" style="text-align:center;padding:28px 0 8px">${esc(S().name)}, ${esc(S().place)} · <a class="link" style="padding:0" href="${tel()}">${ph(S().phone)}</a></p>`,
    regions: {
      eta: () => { const m = DB.express(DB.here().id), s = S(), n = DB.slots(DB.here().id)[0]; return `<span class="small b">${m ? T('Delivery in') : s.accepting ? T('Opens at {x}', { x: hm(s.open) }) : T('Orders are paused')}</span><span class="big num ${m ? '' : 'long'}">${m ? T('{x} minutes', { x: m }) : n ? slot(n) : T('Closed')}</span><span class="spot"><span class="trunc">${spot()}</span>${icon('down', 's')}</span>`; },
      live: () => { const u = DB.me(), o = u && DB.ordersOf(u.id).find((x) => DB.OPEN.includes(x.status)); return o ? `<a class="livebar" href="order-detail.html?id=${o.id}"><span class="av">${icon('truck')}</span><span class="grow"><b>${T(HEAD[o.status])}</b><br><span class="small">${left(o)}</span></span>${icon('right')}</a>` : ''; },
      cats: () => DB.d.categories.filter((c) => c.active).map((c) => `<a href="products.html?cat=${c.id}"><img src="${src(c.img)}" alt="">${esc(nm(c))}</a>`).join(''),
      again: () => { const u = DB.me(), o = u && DB.ordersOf(u.id).find((x) => x.status === 'DELIVERED'); return o ? `${sec(T('Your last order'))}<div class="card row"><div class="grow">${thumbs(o.items, 3)}<p class="small muted" style="margin-top:8px">${count(o.items.length)} · ${rs(o.total)}</p></div><button class="btn sm soft" data-act="reorder" data-id="${o.id}">${T('Order again')}</button></div>` : ''; },
      deals: () => rail(DB.shop().filter((p) => p.cat !== 'veg' && DB.maxOf(p)).sort((a, b) => a.price / a.mrp - b.price / b.mrp).slice(0, 10)),
      veg: () => g3(DB.shop().filter((p) => p.cat === 'veg').slice(0, 9)),
      staples: () => g3(DB.shop().filter((p) => p.cat === 'staples' || p.cat === 'oil').slice(0, 9)),
      snacks: () => rail(DB.shop().filter((p) => p.cat === 'snacks').slice(0, 10)),
    },
  });
  // time left on an open order
  const left = (o) => { const d = o.slot.due, m = d && Math.ceil((d - Date.now()) / 6e4); return !d ? slot(o.slot) : m > 0 ? T('Arriving in {x} minutes', { x: m }) : T('Running a little late. The shop is on it.'); };

  /* ---------- categories down the side, products on the right ---------- */
  PAGES.products = () => {
    let cat = q('cat') || (q('q') || q('focus') || q('sort') ? 'all' : 'veg'), sort = q('sort') || 'pop', text = q('q') || '';
    const find = () => {
      const w = text.toLowerCase().split(/\s+/).filter(Boolean);
      const l = DB.shop().filter((p) => (w.length || cat === 'all' || p.cat === cat) && w.every((x) => `${p.name} ${p.bn} ${p.kw} ${nm(DB.cat(p.cat) || {})}`.toLowerCase().includes(x)));
      if (sort === 'low') l.sort((a, b) => a.price - b.price); if (sort === 'high') l.sort((a, b) => b.price - a.price); if (sort === 'save') l.sort((a, b) => a.price / a.mrp - b.price / b.mrp);
      return l;
    };
    const url = () => { const u = new URLSearchParams({ cat }); if (text) u.set('q', text); if (sort !== 'pop') u.set('sort', sort); history.replaceState(null, '', location.pathname + '?' + u); };
    const wipe = () => { text = ''; $('#q').value = ''; };
    act.cat = (el) => { cat = el.dataset.id; wipe(); url(); UI.draw(); scrollTo(0, 0); };
    act.clear = () => { cat = 'all'; wipe(); url(); UI.draw(); };
    page({
      title: T('Categories'), tab: 'shop', mini: true,
      head: `<header class="top"><div class="wrap bar"><a class="icon" href="home.html" aria-label="Back">${icon('back')}</a><form class="search grow" role="search">${icon('search')}<input type="search" id="q" value="${esc(text)}" placeholder="${T('Search atta, rice, oil…')}" aria-label="${T('Search')}"></form></div></header>`,
      html: `<div class="aisle"><nav class="rack" data-r="rack" aria-label="${T('Categories')}"></nav><div class="shelf"><div class="row between" style="margin-bottom:10px;gap:8px"><div data-r="head"></div><label><span class="sr">${T('Sort')}</span><select class="inp" id="sort">${[['pop', 'Popular first'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['save', 'Biggest saving']].map(([v, l]) => `<option value="${v}" ${v === sort ? 'selected' : ''}>${T(l)}</option>`).join('')}</select></label></div><div data-r="grid"></div></div></div>`,
      regions: {
        rack: () => [{ id: 'all', name: T('All'), bn: T('All'), img: 'potato' }, ...DB.d.categories.filter((c) => c.active)].map((c) => `<button class="${!text && cat === c.id ? 'on' : ''}" data-act="cat" data-id="${c.id}" aria-pressed="${!text && cat === c.id}"><img src="${src(c.img)}" alt="">${esc(nm(c))}</button>`).join(''),
        head: () => `<p class="b">${count(find().length)}</p>`,
        grid: () => { const l = find(); return l.length ? `<div class="g2">${l.map(card).join('')}</div>` : `<div class="empty" style="padding:40px 4px">${icon('search')}<h2>${T('Nothing found for “{x}”', { x: esc(text) })}</h2><p>${T('Check the spelling, or try the Bengali name.')}</p><button class="btn" data-act="clear">${T('Show all products')}</button></div>`; },
      },
      init() {
        let t; const i = $('#q'); i.oninput = () => { clearTimeout(t); t = setTimeout(() => { text = i.value.trim(); url(); UI.draw(); }, 200); }; i.form.onsubmit = (e) => { e.preventDefault(); i.blur(); }; if (q('focus')) i.focus();
        $('#sort').onchange = (e) => { sort = e.target.value; url(); UI.draw(); };
        const on = $('.rack .on'); if (on) $('.rack').scrollTop = on.offsetTop - 120;
      },
    });
  };

  /* ---------- one product ---------- */
  PAGES.product = () => {
    const id = +q('id'), p = DB.product(id);
    if (!p || !DB.shown(p)) return page({ title: T('Shop'), tab: 'shop', back: 'products.html', html: empty('box', 'This item is not on sale now', 'The shop may have stopped selling it.', 'products.html', T('Show all products')) });
    page({
      title: esc(nm(p)), tab: 'shop', back: true, mini: true,
      html: `<div class="pd stack"><div class="pic"><img src="${src(p.img)}" alt="${esc(p.name)}"><span data-r="price"></span></div>
        <div class="stack"><div data-r="info"></div><p>${esc(p.desc)}</p><div data-r="buy"></div>
        <div class="card facts" ><div class="row">${icon('truck')}<span>${T('Free delivery from {x}', { x: rs(S().threshold) })}</span></div><div class="row">${icon('cash')}<span>${T('Cash on delivery')}</span></div></div></div></div>
        ${sec(T('You may also need'), 'products.html?cat=' + p.cat)}<div data-r="more"></div>`,
      regions: {
        price: () => { const x = DB.product(id); return `<span class="price num">${rs(x.price)}${x.mrp > x.price ? `<s>${rs(x.mrp)}</s>` : ''}</span>`; },
        info: () => { const x = DB.product(id), m = DB.maxOf(x); return `<a class="link small" href="products.html?cat=${x.cat}">${esc(nm(DB.cat(x.cat)))}</a><h1 style="font-size:30px">${esc(nm(x))}</h1><p class="muted" style="font-size:18px">${esc(nm2(x))} · ${esc(x.unit)}</p><p style="margin-top:10px">${m ? `<b class="green">${T('In stock')}</b> · <span class="muted">${T('up to {x} per order', { x: m })}</span>` : `<b class="red">${T('Out of stock')}</b>`}</p>${x.mrp > x.price ? `<p class="muted small">${T('You save {x}', { x: rs(x.mrp - x.price) })} · ${T('Price includes all taxes')}</p>` : `<p class="muted small">${T('Price includes all taxes')}</p>`}`; },
        buy: () => buy(DB.product(id), true),
        more: () => rail(DB.shop().filter((x) => x.id !== id).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 8)),
      },
    });
  };

  /* ---------- cart ---------- */
  const bill = (z) => `<div class="bill"><div><span>${T('Items total')}</span><span class="num">${rs(z.subtotal)}</span></div><div><span>${T('Delivery fee')}</span><span class="num ${z.fee ? '' : 'green b'}">${z.fee ? rs(z.fee) : T('FREE')}</span></div><div class="sum"><span>${T('To pay')}</span><span class="num">${rs(z.total)}</span></div>${z.saved ? `<p class="green small b">${T('You save {x} on MRP', { x: rs(z.saved) })}</p>` : ''}</div>`;
  const myArea = () => DB.here().id;
  const free = (z) => `<p class="b">${z.toFree ? T('Add {x} more for free delivery', { x: rs(z.toFree) }) : T('You get free delivery')}</p><div class="meter ${z.toFree ? '' : 'full'}" style="margin-top:8px"><i style="width:${Math.min(100, (z.subtotal / S().threshold) * 100)}%"></i></div>`;
  PAGES.cart = () => {
    act.drop = (el) => DB.cart.set(+el.dataset.id, 0);
    act.fix = () => { const c = DB.cart.all(); DB.quote().lines.forEach((l) => { if (!l.ok) { if (l.max) c[l.p.id] = l.max; else delete c[l.p.id]; } }); DB.cart.save(c); };
    page({
      title: T('My cart'), tab: 'cart', back: true, html: '<div data-r="all"></div>',
      init() { const m = sessionStorage.getItem('rg_msg'); if (m) { sessionStorage.removeItem('rg_msg'); toast(m); } },
      regions: {
        all: () => {
          const z = DB.quote(myArea());
          if (!z.lines.length) return empty('cart', T('Your cart is empty'), T('Add what you need. You can change it any time before you order.'), 'products.html', T('Start shopping'));
          return `<div class="stack"><div class="stack">
            ${z.ok ? '' : `<div class="note bad">${icon('warn')}<div class="grow"><b>${T('Some items are not available')}</b><br><button class="link red" data-act="fix">${T('Remove them')}</button></div></div>`}
            <section class="card flush">${z.lines.map((l) => `<div class="li"><a href="product.html?id=${l.p.id}">${img(l.p.img, 'l')}</a><div class="grow"><a class="b" href="product.html?id=${l.p.id}">${esc(nm(l.p))}</a><p class="small muted">${esc(l.p.unit)} · ${rs(l.p.price)}</p>${l.ok ? `<div class="row between" style="margin-top:8px"><div class="step mini"><button data-act="qty" data-id="${l.p.id}" data-d="-1" aria-label="One less ${esc(l.p.name)}">${icon('minus')}</button><span class="num">${l.qty}</span><button data-act="qty" data-id="${l.p.id}" data-d="1" aria-label="One more ${esc(l.p.name)}">${icon('plus')}</button></div><b class="num">${rs(l.total)}</b></div>` : `<p class="red b small">${l.max ? T('Only {x} available', { x: l.max }) : T('Out of stock')}</p><button class="link red" data-act="drop" data-id="${l.p.id}">${T('Remove')}</button>`}</div></div>`).join('')}</section>
            <a class="link row" href="products.html">${icon('plus')}${T('Add more items')}</a></div>
            <aside class="stack"><section class="card">${free(z)}</section><section class="card"><h2 style="margin-bottom:8px">${T('Bill')}</h2>${bill(z)}</section>
            <a class="btn full" ${z.ok ? 'href="checkout.html"' : 'aria-disabled="true" style="opacity:.5"'}>${T('Continue')} · ${rs(z.total)}</a></aside></div>`;
        },
      },
    });
  };

  /* ---------- checkout ---------- */
  PAGES.checkout = () => {
    const me = DB.me(), st = JSON.parse(sessionStorage.getItem('rg_co') || '{}');
    const adr = () => { const l = DB.addresses(me.id); return l.find((a) => a.id === st.a) || l[0]; };
    const keep = () => sessionStorage.setItem('rg_co', JSON.stringify(st));
    const cur = () => { const l = DB.slots((adr() || {}).areaId); return l.find((s) => st.s === s.day + s.id) || l[0]; };
    const quote = () => DB.quote((adr() || {}).areaId);
    let busy = false;
    act.place = () => {
      if (busy) return; busy = true; const b = $('[data-act=place]'); b.disabled = true; b.textContent = T('Placing order…');
      const seen = quote().total;
      setTimeout(() => {
        try { const o = DB.placeOrder({ addressId: (adr() || {}).id, slot: cur(), note: $('#note').value.trim(), expected: seen }); sessionStorage.removeItem('rg_co'); location.replace('order-success.html?id=' + o.id); }
        catch (e) {
          if (!e.code) throw e; busy = false; b.disabled = false; b.innerHTML = T('Place order');
          sheet(`<div class="stack"><h2>${{ STOCK_SHORT: 'An item just sold out', SHOP_CLOSED: 'Orders are paused', PRICE_CHANGED: 'The total has changed' }[e.code] || 'We could not place the order'}</h2><p>${T(e.message)} Nothing has been charged and your cart is saved.</p><div class="two"><button class="btn line" data-act="close">Close</button><a class="btn" href="cart.html">${T('View cart')}</a></div></div>`);
        }
      }, 700);
    };
    act.pickA = (el) => { st.a = +el.value; keep(); UI.draw(); }; act.pickS = (el) => { st.s = el.value; keep(); UI.draw(); };
    page({
      title: T('Checkout'), back: 'cart.html', tab: 'cart', nav: false, bar: true,
      html: `<div data-r="none"></div><div class="stack" id="co"><div class="stack">
        <section class="card"><h2 style="margin-bottom:12px">${T('Deliver to')}</h2><div class="stack-s" data-r="adr"></div><a class="link row" style="margin-top:8px" href="address-form.html?from=checkout">${icon('plus')}${T('Add new address')}</a></section>
        <section class="card"><h2 style="margin-bottom:12px">${T('Delivery time')}</h2><div data-r="slots" style="display:flex;flex-wrap:wrap;gap:8px"></div></section>
        <section class="card"><h2 style="margin-bottom:12px">${T('Payment')}</h2><div class="stack-s"><label class="pick"><input type="radio" name="pay" checked><span><b>${T('Cash on delivery')}</b><br><span class="muted small">${T('Pay the driver in cash when your order arrives.')}</span></span></label><label class="pick dis"><input type="radio" name="pay" disabled><span><b>${T('UPI or card')}</b><br><span class="muted small">${T('Coming soon')}</span></span></label></div></section>
        <section class="card"><label class="lab" for="note">${T('Note for the shop (optional)')}</label><textarea class="inp" id="note" maxlength="200" placeholder="${T('Example: Please call before coming')}">${esc(st.n || '')}</textarea></section></div>
        <aside class="stack"><section class="card"><h2 style="margin-bottom:8px">${T('Items')}</h2><div data-r="items"></div></section><section class="card" data-r="bill"></section>
        <div class="actionbar"><div class="row"><div data-r="tot"></div><button class="btn grow" data-act="place" data-r="btn"></button></div></div></aside></div>`,
      init() { $('#note').oninput = (e) => { st.n = e.target.value; keep(); }; },
      regions: {
        none: () => { const no = !DB.quote().lines.length && !busy; $('#co').classList.toggle('hide', no); return no ? empty('cart', T('Your cart is empty'), T('Add what you need. You can change it any time before you order.'), 'products.html', T('Start shopping')) : ''; },
        adr: () => { const c = adr(); return DB.addresses(me.id).map((a) => { const ar = DB.area(a.areaId); return `<label class="pick ${ar.active ? '' : 'dis'}"><input type="radio" name="a" value="${a.id}" data-id="${a.id}" data-act="pickA" ${c.id === a.id ? 'checked' : ''}><span><b>${esc(a.name)}</b> <span class="tag">${esc(a.tag)}</span><br><span class="small">${esc(a.line)}, ${esc(nm(ar))} ${ar.pin}</span><br><span class="small muted">${ph(a.phone)}${ar.active ? '' : ' · We do not deliver here right now'}</span></span></label>`; }).join('') || `<p class="muted">${T('Add one so we know where to bring your order.')}</p>`; },
        slots: () => { const c = cur(); return DB.slots((adr() || {}).areaId).map((s) => `<label class="chip"><input class="sr" type="radio" name="s" value="${s.day + s.id}" data-id="${s.day + s.id}" data-act="pickS" ${c.day === s.day && c.id === s.id ? 'checked' : ''}>${slot(s)}</label>`).join('') || 'The shop is closed for the next few days.'; },
        items: () => quote().lines.map((l) => `<div class="row" style="padding:7px 0">${img(l.p.img, 's')}<div class="grow"><p class="b">${esc(nm(l.p))}</p><p class="small ${l.ok ? 'muted' : 'red b'}">${l.ok ? `${l.qty} × ${rs(l.p.price)} · ${esc(l.p.unit)}` : T('Out of stock')}</p></div><b class="num">${rs(l.total)}</b></div>`).join(''),
        bill: () => bill(quote()),
        tot: () => `<span class="small muted">${T('To pay')}</span><br><b class="num" style="font-size:20px">${rs(quote().total)}</b>`,
        btn: () => T('Place order'),
      },
    });
  };

  PAGES.success = () => {
    const o = mine(); if (!o) return;
    page({ title: T('Order placed'), nav: false, tab: 'orders', html: `<div class="narrow stack" style="text-align:center;padding-top:24px"><div style="width:76px;height:76px;border-radius:50%;background:var(--mari);display:grid;place-items:center;margin:0 auto">${icon('check').replace('class="i ', 'style="width:42px;height:42px;stroke-width:2.6" class="i ')}</div><h1 style="font-size:32px">${T('Order placed')}</h1><p>${T('Thank you, {x}. The shop has your order.', { x: esc(o.name.split(' ')[0]) })}</p>
      <div class="card bill" style="text-align:left"><div><span>${T('Order number')}</span><b>${o.no}</b></div><div><span>${T('Planned delivery')}</span><b>${slot(o.slot)}</b></div><div><span>${T('Deliver to')}</span><b>${esc(LANG() === 'bn' ? o.addr.villageBn : o.addr.village)}</b></div><div class="sum"><span>${T('Keep ready in cash')}</span><span>${rs(o.total)}</span></div></div>
      <p class="muted small">${T('You can cancel until the shop accepts it.')}</p><div class="stack-s"><a class="btn full" href="order-detail.html?id=${o.id}">${T('Track order')}</a><a class="btn line full" href="home.html">${T('Continue shopping')}</a></div></div>` });
  };

  /* ---------- orders ---------- */
  function mine() { const o = DB.order(q('id')), u = DB.me(); if (o && u && o.userId === u.id) return o; page({ title: T('Orders'), tab: 'orders', back: 'orders.html', html: empty('list', 'Order not found', 'It may belong to another number.', 'orders.html', T('My orders')) }); return null; }
  PAGES.orders = () => {
    const me = DB.me(); let f = 'all';
    const ok = { all: () => 1, active: (o) => DB.OPEN.includes(o.status), done: (o) => o.status === 'DELIVERED', off: (o) => ['CANCELLED', 'REJECTED'].includes(o.status) };
    act.f = (el) => { f = el.dataset.id; UI.draw(); };
    page({
      title: T('My orders'), tab: 'orders', html: `<div class="chips" data-r="ch" style="margin-bottom:12px"></div><div class="queue" data-r="l"></div><div data-r="e"></div>`,
      regions: {
        ch: () => [['all', 'All'], ['active', 'Active'], ['done', 'Delivered'], ['off', 'Cancelled']].map(([k, l]) => `<button class="chip ${f === k ? 'on' : ''}" data-act="f" data-id="${k}" aria-pressed="${f === k}">${T(l)}</button>`).join(''),
        l: () => DB.ordersOf(me.id).filter(ok[f]).map((o) => { const n = DB.messages(o.id).filter((m) => !m.seenC).length; return `<a class="ord" href="order-detail.html?id=${o.id}"><div class="row between"><b>${o.no}</b>${badge(o.status)}</div><p class="small muted" style="margin:4px 0 12px">${when(o.createdAt)}</p><div class="row between">${thumbs(o.items, 4)}<b class="num" style="font-size:18px">${rs(o.total)}</b></div>${n ? `<p class="note" style="margin-top:12px;padding:8px 12px">${icon('chat', 's')} ${n} new message${n > 1 ? 's' : ''} from the shop</p>` : ''}</a>`; }).join(''),
        e: () => (DB.ordersOf(me.id).some(ok[f]) ? '' : empty('list', T('No orders here yet'), T('Your orders will show here with live status.'), 'products.html', T('Start shopping'))),
      },
    });
  };
  const HEAD = { PLACED: 'Waiting for the shop to accept', ACCEPTED: 'The shop accepted your order', PACKED: 'Your order is packed', OUT_FOR_DELIVERY: 'Your order is on the way', DELIVERED: 'Delivered. Thank you!', DELIVERY_FAILED: 'We could not deliver this time', CANCELLED: 'This order was cancelled', REJECTED: 'The shop could not take this order' };
  PAGES.order = () => {
    const first = mine(); if (!first) return; const id = first.id;
    act.cancel = () => ask({
      title: T('Cancel this order?'), text: T('Tell the shop why.'), ok: T('Cancel order'), okClass: 'red', no: T('Keep order'),
      body: `<div class="stack-s">${['Ordered by mistake', 'Want to change items', 'Will not be at home', 'Other'].map((r) => `<label class="pick"><input type="radio" name="r" value="${r}" required data-msg="Choose a reason."><span>${T(r)}</span></label>`).join('')}</div>`,
      onOk: (v) => { DB.setStatus(id, 'CANCELLED', { by: 'customer', note: v.r }); toast(T('Order cancelled')); },
    });
    page({
      title: first.no, back: 'orders.html', tab: 'orders', html: '<div data-r="o"></div>',
      regions: {
        o: () => {
          const o = DB.order(id), s = o.status, tr = o.truckId && DB.truck(o.truckId), last = o.events[o.events.length - 1], dead = ['CANCELLED', 'REJECTED'].includes(s), un = DB.messages(id).filter((m) => !m.seenC), lm = DB.messages(id).slice(-1)[0];
          const at = (k) => [...o.events].reverse().find((e) => e.s === k), cur = s === 'DELIVERY_FAILED' ? 3 : DB.FLOW.indexOf(s);
          const steps = dead ? o.events.map((e) => [e.s, e.t, 'done' + (e === last ? ' now bad' : '')]) : DB.FLOW.map((k, i) => [i === 3 && s === 'DELIVERY_FAILED' ? s : k, (at(i === 3 && s === 'DELIVERY_FAILED' ? s : k) || {}).t, i <= cur ? 'done' + (i === cur ? ' now' + (s === 'DELIVERY_FAILED' ? ' bad' : '') : '') : '']);
          return `<div class="stack"><div class="stack">
            <section class="card">${badge(s)}<h1 style="margin:10px 0 4px;font-size:26px">${T(HEAD[s])}</h1><p class="muted">${s === 'PLACED' ? `${left(o)}. ${T('You can cancel until the shop accepts it.')}` : s === 'DELIVERY_FAILED' ? T('The shop will send it again. Chat to choose a time.') : dead ? `${T('Reason')}: ${esc(T(last.note))}` : s === 'DELIVERED' ? when(last.t) : `${left(o)}${o.slot.due ? ` (${slot(o.slot)})` : ''}`}</p></section>
            ${s === 'OUT_FOR_DELIVERY' && tr ? `<section class="card" style="background:var(--mari-tint);border-color:#f0cf7e"><div class="row between"><div><span class="plate">${tr.no}</span><p style="margin-top:8px"><b>${esc(tr.driver)}</b> · ${ph(tr.phone)}</p></div><a class="btn" href="tel:+91${tr.phone}">${icon('phone', 's')}${T('Call')}</a></div><p style="margin-top:10px">${T('Keep ready in cash')}: <b>${rs(o.total)}</b></p></section>` : ''}
            <section class="card"><h2 style="margin-bottom:16px">${T('Order status')}</h2><ol class="tl">${steps.map(([k, t, c]) => `<li class="${c}"><span class="dot">${c ? icon(c.includes('bad') ? 'x' : 'check') : ''}</span><b>${T(UI.LABEL[k])}</b>${t && c ? `<p class="tm">${when(t)}</p>` : ''}</li>`).join('')}</ol></section>
            <a class="card row" href="chat.html?id=${id}"><span class="av">${icon('chat')}</span><div class="grow"><b>${T('Chat with the shop')}</b><p class="small muted trunc">${lm ? esc(lm.text) : T('Ask about items or delivery time')}</p></div>${un.length ? `<span class="count">${un.length}</span>` : icon('right')}</a></div>
            <aside class="stack"><section class="card"><h2 style="margin-bottom:6px">${T('Items')}</h2>${o.items.map((l) => `<div class="row" style="padding:7px 0">${img(l.img, 's')}<div class="grow"><b>${esc(nm(l))}</b><p class="small muted">${l.qty} × ${rs(l.price)} · ${esc(l.unit)}</p></div><b class="num">${rs(l.qty * l.price)}</b></div>`).join('')}<div style="margin-top:8px">${bill({ ...o, saved: 0 })}</div><p class="row between" style="margin-top:8px"><span>${T('Cash on delivery')}</span><span class="tag ${o.paid ? 'PAID' : ''}">${T(o.paid ? 'Paid' : dead ? 'Cancelled' : 'Pending')}</span></p></section>
            <section class="card"><h2 style="margin-bottom:6px">${T('Delivery address')}</h2><p><b>${esc(o.name)}</b> · ${ph(o.phone)}</p><p class="muted">${esc(o.addr.line)}, ${esc(LANG() === 'bn' ? o.addr.villageBn : o.addr.village)} ${o.addr.pin}</p>${o.note ? `<p class="small" style="margin-top:6px">“${esc(o.note)}”</p>` : ''}</section>
            <div class="stack-s">${s === 'PLACED' ? `<button class="btn redline full" data-act="cancel">${T('Cancel order')}</button>` : ''}${s === 'DELIVERED' || dead ? `<button class="btn full" data-act="reorder" data-id="${id}">${icon('repeat', 's')}${T('Order again')}</button>` : ''}${s === 'DELIVERED' ? `<a class="btn line full" href="receipt.html?id=${id}">${icon('print', 's')}${T('Receipt')}</a>` : ''}</div></aside></div>`;
        },
      },
    });
  };
  PAGES.receipt = () => { const o = mine(); if (o) page({ title: T('Receipt'), back: 'order-detail.html?id=' + o.id, nav: false, html: UI.slip(o, 'Receipt') + `<button class="btn full noprint" style="margin-top:16px" data-act="print">${icon('print', 's')}Print or save as PDF</button>` }); };

  PAGES.chat = () => { const o = mine(); if (o) UI.chat(o, 'c', { title: T('Rural Grocery'), back: 'order-detail.html?id=' + o.id, tab: 'orders', quick: ['Please call before coming', 'Where is my order?', 'Want to change items'].map((x) => T(x)) }); };

  PAGES.notifications = () => {
    const me = DB.me();
    page({ title: T('Notifications'), back: true, html: '<div data-r="n"></div>',
      regions: { n: () => { const l = DB.notes(me.id); return l.length ? `<section class="card flush">${l.slice(0, 40).map((n) => { const o = DB.order(n.orderId); return `<a class="li" href="order-detail.html?id=${n.orderId}"><span class="av">${icon({ OUT_FOR_DELIVERY: 'truck', PACKED: 'box', PLACED: 'list', DELIVERED: 'check', ACCEPTED: 'check' }[n.type] || 'warn')}</span><div class="grow"><b>${n.type === 'PLACED' ? T('Order {x} received', { x: o.no }) : T(HEAD[n.type])}</b><p class="small muted">${o.no} · ${rs(o.total)} · ${when(n.t)}</p></div>${n.read ? '' : '<span class="count" aria-label="New">•</span>'}</a>`; }).join('')}</section>` : empty('bell', T('No notifications yet'), T('Your orders will show here with live status.')); } },
      init: () => setTimeout(() => DB.readNotes(me.id), 2500) });
  };

  /* ---------- login and account ---------- */
  PAGES.login = () => {
    const next = /^[a-z-]+\.html(\?[\w=&-]*)?$/.test(q('next') || '') ? q('next') : 'home.html';
    page({ title: T('Log in'), back: 'home.html', nav: false, html: '<div class="card" id="login" style="max-width:440px;margin:16px auto;padding:24px"></div><p class="small muted" style="text-align:center;max-width:44ch;margin:0 auto">Demo: 98765 43210 is a customer with past orders. Any other number creates a new account.</p>' });
    UI.login({ title: T('Enter your mobile number'), text: T('We will send a 6-digit code. No password needed.'), demo: '9876543210', onOk: (phone, box) => {
      if (DB.login(phone)) { location.replace(next); return; }
      box.innerHTML = `<form novalidate class="stack"><div><h1>${T('What is your name?')}</h1><p class="muted" style="margin-top:6px">${T('So the shop and driver know who to ask for.')}</p></div>${field(T('Your name'), 'name', { attr: 'required autocomplete="name" maxlength="60" data-msg="Please enter your name."' })}<p class="err" role="alert"></p><button class="btn full">${T('Continue')}</button></form>`;
      $('input', box).focus();
      $('form', box).onsubmit = (e) => { e.preventDefault(); if (!valid(e.target, $('.err', box))) return; DB.register(phone, $('input', box).value.trim()); location.replace(next); };
    } });
  };
  PAGES.profile = () => {
    const li = (i, l, href, x = '') => `<a class="li" href="${href}">${icon(i)}<span class="grow b">${l}</span>${x}${icon('right')}</a>`;
    act.editMe = () => { const u = DB.me(); ask({ title: T('Edit profile'), body: field(T('Your name'), 'name', { value: u.name, attr: 'required maxlength="60"' }) + field('Email (optional)', 'email', { value: u.email, type: 'email', attr: 'data-msg="That email address does not look right."' }), onOk: (v) => { DB.put('users', { id: u.id, name: v.name.trim(), email: v.email.trim() }); toast('Profile saved'); } }); };
    act.logoutMe = () => { DB.logout(); go('home.html'); };
    act.delMe = () => ask({ title: 'Delete your account?', text: 'Your name, phone and addresses are removed. Past orders stay in the shop\'s accounts without your details.', body: field('Type DELETE to confirm', 'd', { attr: 'pattern="DELETE" required data-msg="Type DELETE in capital letters."' }), ok: 'Delete account', okClass: 'red', onOk: () => { DB.deleteMe(); go('home.html'); } });
    page({ title: T('Account'), tab: 'me', regions: { who: () => { const u = DB.me(); return u ? `<section class="card row"><span class="av">${UI.initials(u.name)}</span><div class="grow"><h2>${esc(u.name)}</h2><p class="muted">+91 ${ph(u.phone)}</p></div><button class="icon" data-act="editMe" aria-label="${T('Edit profile')}">${icon('edit')}</button></section>` : ''; } },
      html: `<div class="stack"><div data-r="who"></div><section class="card flush">${li('list', T('My orders'), 'orders.html')}${li('pin', T('My addresses'), 'addresses.html')}${li('bell', T('Notifications'), 'notifications.html')}</section>
      <section class="card"><h3 style="margin-bottom:10px">${T('Language')}</h3><div class="two"><button class="chip ${LANG() === 'en' ? 'on' : ''}" data-act="lang" data-l="en" style="justify-content:center">English</button><button class="chip ${LANG() === 'bn' ? 'on' : ''}" data-act="lang" data-l="bn" style="justify-content:center">বাংলা</button></div></section>
      <section class="card flush">${li('phone', T('Call the shop'), tel(), `<span class="muted">${ph(S().phone)}</span>`)}${li('shield', T('Privacy notice'), 'privacy.html')}${li('info', 'Photo credits', 'credits.html')}</section>
      <section class="card flush"><button class="li" data-act="logoutMe">${icon('out')}<span class="grow b">${T('Log out')}</span></button><button class="li red" data-act="delMe">${icon('trash')}<span class="grow b">${T('Delete my account')}</span></button></section></div>` });
  };
  PAGES.addresses = () => {
    const me = DB.me();
    act.defA = (el) => { DB.put('addresses', { id: +el.dataset.id, userId: me.id, def: true }); };
    act.delA = (el) => ask({ title: 'Remove this address?', text: 'Old orders keep their own copy of it.', ok: T('Remove'), okClass: 'red', no: 'Keep', onOk: () => { DB.del('addresses', +el.dataset.id); toast('Address removed'); } });
    page({ title: T('My addresses'), tab: 'me', back: 'profile.html', html: '<div class="stack" data-r="l"></div>',
      regions: { l: () => { const l = DB.addresses(me.id); return (l.map((a) => { const ar = DB.area(a.areaId); return `<section class="card"><div class="row top">${icon('pin')}<div class="grow"><b>${esc(a.name)}</b> <span class="tag">${esc(a.tag)}</span> ${a.def ? `<span class="tag PAID">${T('Default')}</span>` : ''}<p>${esc(a.line)}, ${esc(nm(ar))} ${ar.pin}</p><p class="small muted">${ph(a.phone)} · ${T('Delivery fee')} ${rs(DB.feeFor(ar.id))} &lt; ${rs(S().threshold)}</p></div></div><div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">${a.def ? '' : `<button class="btn sm soft" data-act="defA" data-id="${a.id}">${T('Make default')}</button>`}<a class="btn sm line" href="address-form.html?edit=${a.id}">${T('Edit')}</a><button class="btn sm redline" data-act="delA" data-id="${a.id}">${T('Remove')}</button></div></section>`; }).join('') || empty('pin', T('No address saved'), T('Add one so we know where to bring your order.'))) + `<a class="btn full" href="address-form.html">${icon('plus', 's')}${T('Add new address')}</a>`; } } });
  };
  PAGES.addressForm = () => {
    const me = DB.me(), old = DB.addresses(me.id).find((a) => a.id === +q('edit')), a = old || { name: me.name, phone: me.phone, line: '', tag: 'Home', pin: false }, back = q('from') === 'checkout' ? 'checkout.html' : 'addresses.html';
    let gps = a.pin;
    page({ title: T(old ? 'Edit address' : 'New address'), back, nav: false,
      html: `<form class="card stack" novalidate id="af">${field(T('Name of person receiving'), 'name', { value: a.name, attr: 'required autocomplete="name"' })}${field(T('Phone number'), 'phone', { value: a.phone, type: 'tel', attr: 'required inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" data-msg="Enter a 10-digit mobile number."', hint: T('The driver calls this number when near your home.') })}
      <div><label class="lab" for="v">${T('Village')}</label><select class="inp" id="v" name="areaId" required data-msg="Choose your village."><option value="">${T('Choose your village')}</option>${DB.d.areas.filter((x) => x.active).map((x) => `<option value="${x.id}" ${x.id === a.areaId ? 'selected' : ''}>${esc(nm(x))} – ${x.pin}</option>`).join('')}</select><p class="hint">Village not in the list? Call the shop on <a class="link" style="padding:0" href="${tel()}">${ph(S().phone)}</a>.</p></div>
      <div><label class="lab" for="l">${T('House, para and landmark')}</label><textarea class="inp" id="l" name="line" required maxlength="160" data-msg="Write the house, para or a landmark.">${esc(a.line)}</textarea></div>
      <button type="button" class="btn soft full" id="gps">${icon('pin', 's')}<span>${gps ? 'Location pinned' : 'Pin my current location (optional)'}</span></button>
      <div><p class="lab">${T('Save as')}</p><div class="row" style="gap:8px">${[...new Set(['Home', 'Work', 'Parents', a.tag])].map((t) => `<label class="chip"><input class="sr" type="radio" name="tag" value="${esc(t)}" ${t === a.tag ? 'checked' : ''}>${esc(t)}</label>`).join('')}</div></div>
      <label class="row between"><span class="b">${T('Make default')}</span><input class="sw" type="checkbox" name="def" ${old && !old.def ? '' : 'checked'}></label><p class="err" role="alert"></p><button class="btn full">${T('Save address')}</button></form>`,
      init() {
        $('#gps').onclick = () => { const s = $('#gps span'); if (!navigator.geolocation) { s.textContent = 'Location is not available on this phone'; return; } s.textContent = 'Finding you…'; navigator.geolocation.getCurrentPosition((p) => { gps = [p.coords.latitude, p.coords.longitude]; s.textContent = 'Location pinned'; }, () => { s.textContent = 'Could not get your location. You can save without it.'; }, { timeout: 8000 }); };
        $('#af').onsubmit = (e) => { e.preventDefault(); if (!valid(e.target, $('.err'))) return; const v = Object.fromEntries(new FormData(e.target)), n = DB.addresses(me.id).length; const x = DB.put('addresses', { ...(old ? { id: old.id } : {}), userId: me.id, name: v.name.trim(), phone: v.phone, line: v.line.trim(), areaId: +v.areaId, tag: v.tag, pin: gps, def: !!v.def || !n || (old && old.def) }); if (back === 'checkout.html') { const st = JSON.parse(sessionStorage.getItem('rg_co') || '{}'); st.a = x.id; sessionStorage.setItem('rg_co', JSON.stringify(st)); } location.replace(back); };
      } });
  };

  PAGES.privacy = () => {
    const bn = LANG() === 'bn', s = S();
    const t = bn ? [['আমরা কী তথ্য রাখি', 'আপনার নাম, মোবাইল নম্বর, ঠিকানা, আর ইচ্ছে হলে ইমেল ও লোকেশন।'], ['কেন রাখি', 'আপনার অর্ডার পৌঁছে দিতে এবং অর্ডারের খবর জানাতে।'], ['আপনার অধিকার', 'প্রোফাইল থেকে যেকোনো সময় অ্যাকাউন্ট মুছতে পারেন। পুরনো অর্ডার আপনার নাম ছাড়া রাখা হয়।'], ['যোগাযোগ', `${s.name}, ${s.place} · ${ph(s.phone)}`]]
      : [['What we keep', 'Your name, mobile number and delivery address. Email and location only if you add them.'], ['Why', 'To deliver your orders and tell you how they are going.'], ['Your rights', "You can delete your account any time from Account. Old orders stay in the shop's records without your personal details."], ['Contact', `${s.name}, ${s.place} · ${ph(s.phone)}`]];
    page({ title: T('Privacy notice'), back: true, html: `<section class="card stack">${t.map(([h, p]) => `<div><h2>${h}</h2><p style="margin-top:4px">${p}</p></div>`).join('')}</section>` });
  };
  PAGES.credits = () => page({ title: 'Photo credits', back: true, html: `<p class="muted" style="margin-bottom:12px">Most photos are free stock photos from <a class="link" style="padding:0" href="https://www.pexels.com/license/" target="_blank" rel="noopener">Pexels</a>. The ones below come from Wikimedia Commons and were cropped and resized.</p><section class="card flush">${(window.CREDITS || []).map((c) => `<div class="li">${img(c.img, 's')}<div class="grow small"><a class="link" style="padding:0" href="${esc(c.page)}" target="_blank" rel="noopener">${esc(c.title)}</a><p class="muted">${esc(c.author)} · ${c.licurl ? `<a href="${esc(c.licurl)}" target="_blank" rel="noopener" style="text-decoration:underline">${esc(c.lic)}</a>` : esc(c.lic)}</p></div></div>`).join('')}</section>` });

  setInterval(UI.draw, 30000); // keeps the minutes current
  const name = document.body.dataset.page, locked = ['checkout', 'success', 'orders', 'order', 'receipt', 'chat', 'notifications', 'profile', 'addresses', 'addressForm'];
  if (locked.includes(name) && !DB.me()) location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search));
  else PAGES[name]();
})();
