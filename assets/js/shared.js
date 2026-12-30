/* Pieces used on both the customer and the admin side: chat and the printed slip. */
(function () {
  'use strict';
  const { $, esc, rs, time, day, when, slot, ph, icon, page, badge } = UI;
  const EV = { PLACED: 'Order placed', ACCEPTED: 'Accepted', PACKED: 'Packed', OUT_FOR_DELIVERY: 'Out for delivery', DELIVERED: 'Delivered', REJECTED: 'Rejected', CANCELLED: 'Cancelled', DELIVERY_FAILED: 'Delivery failed' };

  UI.chat = (o, side, { title, back, tab, quick, right }) => {
    const bottom = () => requestAnimationFrame(() => scrollTo(0, document.body.scrollHeight));
    const seen = () => { if (!document.hidden) DB.seen(o.id, side); };
    const st = () => DB.order(o.id).status;
    // chat closes 48 hours after the order is finished
    const shut = () => { const x = DB.order(o.id); return !DB.OPEN.includes(x.status) && Date.now() - x.events[x.events.length - 1].t > 2 * DB.DAY; };
    page({
      title, back, tab, nav: false, bar: true, right,
      html: `<a class="card row between" href="order-detail.html?id=${o.id}" style="padding:12px 16px;margin-bottom:16px"><span><b>${o.no}</b><br><span class="small muted">${UI.count(o.items.length)} · ${rs(o.total)}</span></span><span data-r="st"></span></a><div class="talk" data-r="talk" aria-live="polite"></div>
        <div class="actionbar"><div data-r="shut"></div><div id="say"><div class="quick">${quick.map((t) => `<button class="chip" data-act="quick">${esc(t)}</button>`).join('')}</div><form class="row" style="gap:8px"><input class="inp grow" maxlength="500" placeholder="${T('Type a message')}" aria-label="${T('Type a message')}" autocomplete="off"><button class="btn" aria-label="Send" style="padding:0 14px">${icon('send')}</button></form></div></div>`,
      regions: {
        st: () => badge(st()),
        shut: () => { $('#say').classList.toggle('hide', shut()); return shut() ? '<p class="muted" style="text-align:center">This chat closed 48 hours after the order ended.</p>' : ''; },
        talk: () => {
          const all = [...DB.order(o.id).events.map((e) => ({ t: e.t, sys: EV[e.s] })), ...DB.messages(o.id)].sort((a, b) => a.t - b.t); let d = '';
          return all.map((m) => { const k = day(m.t), h = k !== d ? `<p class="sys">${k}</p>` : ''; d = k; return h + (m.sys ? `<p class="sys">${side === 'c' ? T(UI.LABEL[Object.keys(EV).find((x) => EV[x] === m.sys)]) : m.sys} · ${time(m.t)}</p>` : `<div class="msg ${m.from === side ? 'me' : ''}">${esc(m.text)}<time>${time(m.t)}${m.from === side ? (m[side === 'c' ? 'seenS' : 'seenC'] ? ' · Read' : ' · Sent') : ''}</time></div>`); }).join('');
        },
      },
      init() {
        const f = $('#say form'), i = $('input', f);
        f.onsubmit = (e) => { e.preventDefault(); const t = i.value.trim(); if (!t) return; i.value = ''; DB.say(o.id, side, t); };
        UI.act.quick = (el) => { i.value = el.textContent; i.focus(); };
        let n = DB.messages(o.id).length;
        document.addEventListener('store:change', () => { const c = DB.messages(o.id).length; if (c !== n) { n = c; bottom(); setTimeout(seen, 400); } });
        document.addEventListener('visibilitychange', seen); seen(); bottom();
      },
    });
  };

  UI.slip = (o, title) => { const s = DB.d.settings, t = o.truckId && DB.truck(o.truckId); return `<section class="card"><div class="row between top"><div><h2>${esc(s.name)}, ${esc(s.place)}</h2><p class="small muted">${ph(s.phone)}</p></div><div style="text-align:right"><b>${title}</b><p class="small">${o.no}<br>${when(o.createdAt)}</p></div></div>
    <div style="margin:16px 0;padding:12px 0;border:solid var(--line);border-width:1px 0"><b>${esc(o.name)}</b> · ${ph(o.phone)}<br>${esc(o.addr.line)}, ${esc(o.addr.village)} ${o.addr.pin}<br><span class="small muted">Delivery: ${slot(o.slot)}${t ? ` · ${t.no}` : ''}${o.note ? ` · Note: ${esc(o.note)}` : ''}</span></div>
    <table style="width:100%;border-collapse:collapse"><thead><tr class="small muted" style="text-align:left"><th style="font-weight:600">Item</th><th style="font-weight:600;text-align:right">Qty</th><th style="font-weight:600;text-align:right">Rate</th><th style="font-weight:600;text-align:right">Amount</th></tr></thead><tbody>${o.items.map((l) => `<tr class="num"><td style="padding:6px 0">${esc(l.name)} <span class="muted small">${esc(l.unit)}</span></td><td style="text-align:right">${l.qty}</td><td style="text-align:right">${rs(l.price)}</td><td style="text-align:right">${rs(l.qty * l.price)}</td></tr>`).join('')}</tbody></table>
    <div class="bill" style="margin-top:8px"><div><span>Delivery fee</span><span>${o.fee ? rs(o.fee) : 'FREE'}</span></div><div class="sum"><span>${o.paid ? 'Paid in cash' : 'Cash to collect'}</span><span>${rs(o.paid ? o.cash : o.total)}</span></div></div></section>`; };
})();
