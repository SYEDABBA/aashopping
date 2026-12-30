/* AA Shopping - storefront logic. No frameworks, no external requests except the order POST. */
(function () {
  var C = window.AA_CONFIG || {};
  var PRODUCTS = window.AA_PRODUCTS || [];
  var app = document.getElementById('app');
  var lastOrder = null;
  var sentState = null; /* null | 'sent' | 'failed' */
  var pickedSize = null; /* size chosen on the product page, carried into the order form */

  /* ---------- helpers ---------- */
  function money(n) { return '\u20B9' + Number(n).toLocaleString('en-IN'); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (!PRODUCTS[i]) continue; /* a stray comma in the list must not blank the whole shop */
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDay(d) { return DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; }
  function fmtFull(d) { return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); }
  function deliveryWindow() {
    var a = new Date(); a.setDate(a.getDate() + (C.deliveryDays ? C.deliveryDays[0] : 7));
    var b = new Date(); b.setDate(b.getDate() + (C.deliveryDays ? C.deliveryDays[1] : 12));
    return fmtDay(a) + ' \u2013 ' + fmtDay(b);
  }
  function newRef() {
    var d = new Date();
    var ymd = String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate());
    return 'AA-' + ymd + '-' + Math.floor(1000 + Math.random() * 9000);
  }
  function srcTag() {
    try {
      var m = location.search.match(/[?&](?:src|utm_source)=([^&]+)/);
      if (m) { var v = decodeURIComponent(m[1]).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24); if (v) return v; }
    } catch (e) {}
    try { return (localStorage.getItem('aa_src') || '').slice(0, 24); } catch (e) { return ''; }
  }
  try {
    var s0 = srcTag();
    if (s0) localStorage.setItem('aa_src', s0);
  } catch (e) {}
  function waLink(text) {
    return 'https://wa.me/' + (C.whatsapp || '') + '?text=' + encodeURIComponent(text);
  }
  function waAsk(p) {
    return waLink('Hi, about ' + p.name + ' (' + money(p.price) + ') on AA Shopping: https://syedabba.github.io/aashopping/p/' + p.id + '/');
  }
  function copyText(text, btn) {
    var done = function () {
      var old = btn.textContent; btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var t = document.createElement('textarea');
      t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) { alert('Copy this:\n\n' + text); }
      document.body.removeChild(t);
    }
  }

  /* ---------- aaj ka sauda ---------- */
  function dayIndex() { return Math.floor(Date.now() / 86400000); }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  // One product a day, at its real price. A product that went live today waits
  // for its second day so the pick is never the newest thing in the shop.
  function pickToday() {
    var today = todayKey();
    var pool = PRODUCTS.filter(function (p) { return !p.added || p.added < today; });
    if (!pool.length) return null;
    return pool[dayIndex() % pool.length].id;
  }
  var SPOT = pickToday();
  function priceOf(p) {
    // No discounts. Every price is the real price, derived from what the item costs us.
    return { now: p.price, was: p.price, cut: 0 };
  }

  var CATS = [
    { id: 'all', label: 'All' },
    { id: 'kitchen', label: 'Kitchen' },
    { id: 'home', label: 'Home' },
    { id: 'clothes', label: 'Clothes' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'phone', label: 'Phone & Desk' },
    { id: 'car', label: 'Car' },
    { id: 'beauty', label: 'Beauty' },
    { id: 'kids', label: 'Kids' }
  ];

  function cardHtml(p) {
    var pr = priceOf(p);
    var img = (p.images && p.images[0]) || '';
    var badge = p.cod ? '<span class="codchip">COD</span>' : '';
    return '<a class="card" href="#/p/' + esc(p.id) + '">' +
      '<div class="thumb">' +
        '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" width="600" height="600">' +
      '</div>' +
      '<div class="cardbody">' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<div class="prow"><span class="p">' + money(pr.now) + '</span>' + badge + '</div>' +

      '</div>' +
    '</a>';
  }

  /* ---------- home ---------- */
  function viewHome(cat) {
    cat = cat || 'all';
    var list = PRODUCTS.filter(function (p) { return cat === 'all' || p.cat === cat; });
    var spot = PRODUCTS.filter(function (p) { return p.id === SPOT; })[0];

    var chips = CATS.map(function (c) {
      var n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
      return '<a class="chipbtn' + (cat === c.id ? ' on' : '') + '" href="' + (c.id === 'all' ? '#/' : '#/c/' + c.id) + '">' +
        esc(c.label) + '<span>' + n + '</span></a>';
    }).join('');

    var spotSection = (cat === 'all' && spot) ? (
      '<section class="spot">' +
        '<div class="sechead"><h2>Aaj ka Sauda</h2><span>Today\u2019s pick</span></div>' +
        '<p class="salenote">One product a day, at the price it always carries. The pick changes every day.</p>' +
        '<a class="spotcard" href="#/p/' + esc(spot.id) + '">' +
          '<img src="' + esc((spot.images && spot.images[0]) || '') + '" alt="' + esc(spot.name) + '" width="600" height="600">' +
          '<div class="spotbody">' +
            '<h3>' + esc(spot.name) + '</h3>' +
            '<p>' + esc(spot.line || '') + '</p>' +
            '<span class="p">' + money(spot.price) + '</span>' +
          '</div>' +
        '</a>' +
      '</section>'
    ) : '';

    var catTitle = cat === 'all' ? 'All products' : (CATS.filter(function (c) { return c.id === cat; })[0] || {}).label;

    var howTo = '<section class="howto">' +
        '<div class="sechead"><h2>How ordering works</h2><span>Three steps, no account</span></div>' +
        '<div class="steps3">' +
          '<div class="step3"><b>1. Pick</b><span>Choose the item and the size. Prices are final, in rupees.</span></div>' +
          '<div class="step3"><b>2. Tell us where</b><span>Name, phone, address. That is all we ask for.</span></div>' +
          '<div class="step3"><b>3. Pay on delivery</b><span>Cash to the courier when the parcel reaches you. Nothing in advance.</span></div>' +
        '</div>' +
      '</section>';

    var contactBox = '<section class="contact">' +
        '<div><strong>Questions before you order?</strong><span>Message us on WhatsApp and a person replies.</span></div>' +
        '<a class="wa small" href="' + esc(waLink('Hi, I have a question about a product on AA Shopping')) + '" target="_blank" rel="noopener">WhatsApp us</a>' +
      '</section>';

    app.innerHTML = '<section class="hero">' +
        '<div class="wrap">' +
          '<img class="logo" src="assets/logo-full.jpg" alt="AA Shopping" width="330" height="220">' +
          '<h1>Useful things, chosen one by one</h1>' +
          '<p class="sub">Kitchen and home, clothes and accessories, phone and car, beauty and kids. Fair prices, cash on delivery on most pin codes, delivered across India.</p>' +
          '<div class="goldline"></div>' +
        '</div>' +
      '</section>' +
      '<div class="wrap">' +
        howTo +
        spotSection +
        '<nav class="chips">' + chips + '</nav>' +
        '<div class="sechead"><h2>' + esc(catTitle) + '</h2><span>' + list.length + ' items</span></div>' +
        '<div class="grid">' + list.map(cardHtml).join('') + '</div>' +
        contactBox +
        '<div class="trust">' +
          '<div><strong>Free delivery on most pin codes</strong><span>Confirmed before you pay.</span></div>' +
          '<div><strong>Usually delivered in 7 to 12 days</strong><span>We email you the exact date.</span></div>' +
          '<div><strong>Damaged or wrong item?</strong><span>Email us within 48 hours, we replace or refund.</span></div>' +
        '</div>' +
      '</div>';
    window.scrollTo(0, 0);
  }

  /* ---------- product ---------- */
  function viewProduct(id) {
    var p = byId(id);
    if (!p) { viewHome(); return; }
    var pr = priceOf(p);
    var imgs = p.images || [];
    var slides = imgs.map(function (src, i) {
      return '<figure class="slide" data-i="' + i + '"><img src="' + esc(src) + '" alt="' + esc(p.name) + ' photo ' + (i + 1) +
        '" loading="' + (i === 0 ? 'eager' : 'lazy') + '" width="760" height="760"></figure>';
    }).join('');
    var dots = imgs.length > 1 ? '<div class="dots" id="dots">' + imgs.map(function (_, i) {
      return '<button class="dot' + (i === 0 ? ' on' : '') + '" data-i="' + i + '" aria-label="Photo ' + (i + 1) + '"></button>';
    }).join('') + '</div>' : '';

    app.innerHTML = '<div class="wrap pdp">' +
      '<a class="back" href="#/">&larr; All products</a>' +
      '<div class="gal"><div class="track" id="track">' + slides + '</div>' + dots + '</div>' +
      '<a class="tagline-sm" href="#/c/' + esc(p.cat || 'all') + '">' + esc(p.tag || '') + ' \u2192</a>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<p class="line">' + esc(p.line || '') + '</p>' +
      '<div class="price">' + money(pr.now) + (pr.cut ? ' <s class="was">' + money(pr.was) + '</s>' : '') + '</div>' +
      (p.sizes && p.sizes.length ? '<div class="sizes" id="sizes"><div class="szlab">Size <span class="req">*</span></div><div class="szrow">' +
        p.sizes.map(function (sz) {
          return '<button type="button" class="szchip" data-size="' + esc(sz) + '">' + esc(sz) + '</button>';
        }).join('') + '</div><p class="szhint" id="szhint">Choose a size to order. Not sure? Ask us on WhatsApp and we will confirm before it ships.</p></div>' : '') +
      '<p class="dline"><b>Cash on delivery</b> \u00b7 pay the courier when it arrives \u00b7 usually delivered in 7 to 12 days, exact date confirmed by message after you order.</p>' +
      '<p class="desc">' + esc(p.desc || '') + '</p>' +
      '<div class="facts">' +
        '<div><span>Delivery</span><span>' + deliveryWindow() + '</span></div>' +
        '<div><span>Delivery charge</span><span>Free on most pin codes, confirmed before you pay</span></div>' +
        '<div><span>Payment</span><span>Cash on delivery, paid to the courier</span></div>' +
      '</div>' +
      '<p class="ret">If the product arrives damaged or wrong, email us within 48 hours with a photo and we will arrange a replacement or a refund.</p>' +
      '<div class="buybar">' +
        '<div class="bp">' + money(pr.now) + '</div>' +
        '<a class="btn" href="#/order/' + esc(p.id) + '">Order now</a>' +
      '</div>' +
      '<a class="wa" href="' + esc(waAsk(p)) + '" target="_blank" rel="noopener">Ask on WhatsApp</a>' +
    '</div>';

    var track = document.getElementById('track');
    var dotEls = document.querySelectorAll('.dot');
    if (track && dotEls.length) {
      track.addEventListener('scroll', function () {
        var i = Math.round(track.scrollLeft / track.clientWidth);
        for (var k = 0; k < dotEls.length; k++) dotEls[k].classList.toggle('on', k === i);
      }, { passive: true });
      for (var d = 0; d < dotEls.length; d++) {
        dotEls[d].addEventListener('click', function () {
          var i = Number(this.getAttribute('data-i'));
          track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
        });
      }
    }
    var szChips = document.querySelectorAll('.szchip');
    for (var sc = 0; sc < szChips.length; sc++) {
      szChips[sc].addEventListener('click', function () {
        pickedSize = this.getAttribute('data-size');
        for (var k2 = 0; k2 < szChips.length; k2++) szChips[k2].classList.remove('on');
        this.classList.add('on');
        var h = document.getElementById('szhint');
        if (h) h.textContent = 'Size ' + pickedSize + ' chosen.';
      });
    }
    var buyLink = document.querySelector('.buybar a.btn');
    if (buyLink && p.sizes && p.sizes.length) {
      buyLink.addEventListener('click', function (e) {
        if (!pickedSize) {
          e.preventDefault();
          var box = document.getElementById('sizes');
          if (box) { box.classList.add('need'); box.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
          var h = document.getElementById('szhint');
          if (h) h.textContent = 'Pick a size first.';
        }
      });
    }
    var figures = document.querySelectorAll('.slide');
    for (var f = 0; f < figures.length; f++) {
      figures[f].addEventListener('click', function () {
        openLightbox(imgs[Number(this.getAttribute('data-i'))]);
      });
    }
    window.scrollTo(0, 0);
  }

  function openLightbox(src) {
    var ov = document.createElement('div');
    ov.className = 'lb';
    ov.innerHTML = '<img src="' + esc(src) + '" alt=""><button class="lbclose" aria-label="Close">&times;</button>';
    ov.addEventListener('click', function () { document.body.removeChild(ov); });
    document.body.appendChild(ov);
  }

  /* ---------- order form ---------- */
  function viewOrder(id) {
    var p = byId(id);
    if (!p) { viewHome(); return; }
    if (!p.sizes || !p.sizes.length) pickedSize = null;
    var codHtml = p.cod ? (
      '<label class="payopt on" id="opt-cod">' +
        '<input type="radio" name="pay" value="cod" checked>' +
        '<span><span class="pt">Cash on delivery</span>' +
        '<span class="pd">Pay the courier when the parcel reaches you.</span></span>' +
      '</label>'
    ) : '';
    app.innerHTML = '<div class="wrap co">' +
      '<a class="back" href="#/p/' + esc(p.id) + '">&larr; Back</a>' +
      '<h1>Your order</h1>' +
      '<p class="sub">Fill this in once. Your order goes to the shop by email and we reply with the delivery date.</p>' +
      '<div class="summary">' +
        '<img src="' + esc((p.images || [])[0] || '') + '" alt="" width="64" height="64">' +
        '<div><div class="sn">' + esc(p.name) + '</div><div class="sp">' + money(priceOf(p).now) + '</div></div>' +
      '</div>' +
      '<form id="coform" novalidate>' +
        (p.sizes && p.sizes.length ? '<fieldset id="sizefs"><label>Size <span class="req">*</span></label><div class="sizes" id="cosizes"><div class="szrow">' +
          p.sizes.map(function (sz) {
            return '<label class="szchip' + (pickedSize === sz ? ' on' : '') + '"><input type="radio" name="sz" value="' + esc(sz) + '"' +
              (pickedSize === sz ? ' checked' : '') + '><span>' + esc(sz) + '</span></label>';
          }).join('') + '</div></div>' +
          '<p class="note" id="sznote">This is the size we order from our supplier. If you are between two sizes, message us on WhatsApp before ordering and we will confirm.</p></fieldset>' : '') +
        '<fieldset><label for="nm">Full name <span class="req">*</span></label>' +
          '<input id="nm" name="nm" type="text" autocomplete="name" placeholder="Name of the person receiving the parcel"></fieldset>' +
        '<fieldset><label for="ph">Phone number <span class="req">*</span></label>' +
          '<input id="ph" name="ph" type="tel" inputmode="numeric" autocomplete="tel" maxlength="10" placeholder="10 digit mobile number"></fieldset>' +
        '<fieldset><label for="em">Email <span class="opt">(optional)</span></label>' +
          '<input id="em" name="em" type="email" inputmode="email" autocomplete="email" placeholder="Only if you want a written confirmation"></fieldset>' +
        '<fieldset><label for="ad1">House / building / street <span class="req">*</span></label>' +
          '<input id="ad1" name="ad1" type="text" autocomplete="address-line1" placeholder="House no, building, street"></fieldset>' +
        '<fieldset><label for="ad2">Area, colony, landmark</label>' +
          '<input id="ad2" name="ad2" type="text" autocomplete="address-line2" placeholder="Area, colony, near landmark"></fieldset>' +
        '<div class="row">' +
          '<fieldset><label for="ct">City / town <span class="req">*</span></label>' +
            '<input id="ct" name="ct" type="text" autocomplete="address-level2"></fieldset>' +
          '<fieldset><label for="st">State <span class="req">*</span></label>' +
            '<input id="st" name="st" type="text" autocomplete="address-level1"></fieldset>' +
        '</div>' +
        '<div class="row">' +
          '<fieldset><label for="pc">PIN code <span class="req">*</span></label>' +
            '<input id="pc" name="pc" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="6"></fieldset>' +
          '<fieldset><label for="nt">Note (optional)</label>' +
            '<input id="nt" name="nt" type="text" placeholder="Colour, size, landmark"></fieldset>' +
        '</div>' +
        '<fieldset><label>How you pay</label>' +
          '<div class="pay">' + codHtml + '</div>' +
          '<p class="note">You pay the courier in cash when the parcel reaches you. Nothing is taken on this page, and we never ask for any payment in advance.</p>' +
        '</fieldset>' +
        '<p class="err" id="err"></p>' +
        '<button class="btn" type="submit" id="submitbtn">Place order</button>' +
        '<p class="note">No account needed. Nothing is charged on this page.</p>' +
        '<p class="note">Your name, phone and address are passed to the supplier only to ship the parcel.</p>' +
      '</form>' +
    '</div>';

    var form = document.getElementById('coform');
    var opts = form.querySelectorAll('.payopt');
    for (var i = 0; i < opts.length; i++) {
      opts[i].addEventListener('click', function () {
        for (var j = 0; j < opts.length; j++) opts[j].classList.remove('on');
        this.classList.add('on');
      });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      submitOrder(p, form);
    });
    window.scrollTo(0, 0);
  }

  function val(form, name) {
    var el = form.querySelector('[name="' + name + '"]');
    return el ? el.value.replace(/\s+/g, ' ').trim() : '';
  }

  function submitOrder(p, form) {
    var errEl = document.getElementById('err');
    function fail(msg, id) {
      errEl.textContent = msg; errEl.style.display = 'block';
      var el = document.getElementById(id);
      if (el) { el.focus(); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    }
    var name = val(form, 'nm');
    var phone = val(form, 'ph').replace(/\D/g, '');
    var email = val(form, 'em');
    var ad1 = val(form, 'ad1');
    var ad2 = val(form, 'ad2');
    var city = val(form, 'ct');
    var state = val(form, 'st');
    var pin = val(form, 'pc').replace(/\D/g, '');
    var note = val(form, 'nt');
    var pay = (form.querySelector('input[name="pay"]:checked') || {}).value || 'cod';
    var sizeEl = form.querySelector('input[name="sz"]:checked');
    var size = sizeEl ? sizeEl.value : '';
    if (p.sizes && p.sizes.length && !size) return fail('Please choose a size.', 'sizefs');

    if (name.length < 2) return fail('Please enter the name of the person receiving the parcel.', 'nm');
    if (!/^[6-9]\d{9}$/.test(phone)) return fail('Please enter a valid 10 digit mobile number.', 'ph');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail('That email looks incomplete. Leave it empty if you do not want email updates.', 'em');
    if (ad1.length < 4) return fail('Please enter the house, building or street.', 'ad1');
    if (city.length < 2) return fail('Please enter the city or town.', 'ct');
    if (state.length < 2) return fail('Please enter the state.', 'st');
    if (!/^\d{6}$/.test(pin)) return fail('Please enter a valid 6 digit PIN code.', 'pc');

    var now = new Date();
    var o = {
      ref: newRef(),
      product: p,
      name: name, phone: phone, email: email,
      addr: [ad1, ad2, city + ', ' + state + ' - ' + pin].filter(function (x) { return x && x.length; }),
      note: note, pay: pay, size: size,
      placed: fmtFull(now),
      eta: deliveryWindow(),
      amount: priceOf(p).now
    };
    o.text = orderText(o);
    lastOrder = o;
    sentState = null;

    var btn = document.getElementById('submitbtn');
    btn.disabled = true; btn.textContent = 'Sending...';
    errEl.style.display = 'none';

    var payload = {};
    payload['_subject'] = 'New order ' + o.ref + ' | ' + p.name + (o.size ? ' | Size ' + o.size : '') + ' | Rs ' + o.amount;
    payload['Order ref'] = o.ref;
    payload['Date'] = o.placed;
    payload['Product'] = p.name + ' (' + p.id + ')';
    if (o.size) payload['Size'] = o.size;
    payload['Amount'] = 'Rs ' + o.amount;
    payload['Payment mode'] = 'Cash on delivery';
    payload['Buyer name'] = o.name;
    payload['Phone'] = o.phone;
    payload['email'] = o.email;
    payload['Address'] = o.addr.join(', ');
    payload['Note'] = o.note || '-';
    payload['Expected delivery'] = o.eta;
    payload['Came from'] = srcTag() || 'direct';
    payload['Full order block'] = o.text;

    fetch(C.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      sentState = 'sent';
      viewDone();
    }).catch(function () {
      sentState = 'failed';
      viewDone();
    });
  }

  function orderText(o) {
    var lines = [];
    lines.push('NEW ORDER - ' + (C.brand || 'AA Shopping'));
    lines.push('Ref: ' + o.ref);
    lines.push('Item: ' + o.product.name + ' (' + o.product.id + ')');
    if (o.size) lines.push('Size: ' + o.size);
    lines.push('Amount: Rs ' + o.amount + ' - cash on delivery, paid to the courier');
    lines.push('');
    lines.push('Name: ' + o.name);
    lines.push('Phone: ' + o.phone);
    lines.push('Email: ' + o.email);
    lines.push('Address:');
    for (var i = 0; i < o.addr.length; i++) lines.push(o.addr[i]);
    if (o.note) lines.push('Note: ' + o.note);
    lines.push('');
    lines.push('Placed: ' + o.placed);
    lines.push('Expected delivery: ' + o.eta);
    return lines.join('\n');
  }

  function mailtoLink(o) {
    var subject = 'New order ' + o.ref + ' | ' + o.product.name + ' | Rs ' + o.amount;
    return 'mailto:' + C.shopEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(o.text);
  }

  /* ---------- confirmation ---------- */
  function viewDone() {
    var o = lastOrder;
    if (!o) { viewHome(); return; }
    var txt = o.text;
    var ok = sentState === 'sent';

    var head = ok
      ? '<div class="tick">&#10003;</div><h1>Order sent</h1>' +
        '<p class="sub">We have your order. ' + (o.email ? 'We will email the delivery date to <b>' + esc(o.email) + '</b>.' : 'We will message the delivery date to your phone <b>' + esc(o.phone) + '</b>.') + '</p>'
      : '<div class="tick warn">!</div><h1>Could not send automatically</h1>' +
        '<p class="sub">Your order is ready below but our form did not go through. Send it in one tap with the button underneath and we will pick it up.</p>';

    var payBlock =
      '<li>Keep <b>' + money(o.amount) + '</b> ready in cash for the courier. Nothing has been taken now.</li>' +
      '<li>Payment is on delivery. Your name, phone and address go to the supplier only to ship the parcel.</li>';

    app.innerHTML = '<div class="wrap done">' +
      head +
      '<div class="refbox"><div class="lab">Your order number</div><div class="ref">' + esc(o.ref) + '</div>' +
        (o.size ? '<div class="szline">Size ' + esc(o.size) + ' · ' + esc(o.product.name) + '</div>' : '') + '</div>' +
      '<ol class="steps">' +
        (ok ? '<li>Save your order number. ' + (o.email ? 'We email the delivery date to <b>' + esc(o.email) + '</b>.' : 'We message the delivery date to <b>' + esc(o.phone) + '</b>.') + '</li>'
            : '<li>Tap the email button below and send the order that is already written out for you.</li>') +
        payBlock +
        '<li>We confirm the delivery date. Expected delivery: <b>' + esc(o.eta) + '</b>.</li>' +
      '</ol>' +
      '<a class="wa" href="' + esc(waLink('Hi, my order number is ' + o.ref + ' for ' + o.product.name)) + '" target="_blank" rel="noopener">Message us on WhatsApp about this order</a>' +
      '<div class="btnrow">' +
        (ok ? '' : '<a class="btn" href="' + esc(mailtoLink(o)) + '">Send order by email</a>') +
        '<button class="btn ghost" type="button" id="copyall">Copy order details</button>' +
        '<a class="btn ghost" href="#/">Back to the shop</a>' +
      '</div>' +
      '<div class="ordertxt" id="otxt">' + esc(txt) + '</div>' +
      '<p class="note">Save your order number <b>' + esc(o.ref) + '</b>. Quote it in any message about this order.</p>' +
    '</div>';

    document.getElementById('copyall').addEventListener('click', function () { copyText(txt, this); });
    window.scrollTo(0, 0);
  }

  /* ---------- help ---------- */
  function viewHelp() {
    app.innerHTML = '<div class="wrap help">' +
      '<a class="back" href="#/">&larr; All products</a>' +
      '<h1>Delivery, payment and returns</h1>' +
      '<div class="facts">' +
        '<div><span>Payment</span><span>Cash on delivery. You pay the courier when the parcel reaches you. Nothing is taken in advance and we never ask for a UPI transfer or a card.</span></div>' +
        '<div><span>Delivery time</span><span>Usually 7 to 12 days across India. We message you the exact date once the order is placed.</span></div>' +
        '<div><span>Delivery charge</span><span>Free on most PIN codes. If your address carries a charge we tell you before you pay anything.</span></div>' +
        '<div><span>Returns</span><span>If the item arrives damaged or is not what you ordered, message us within 48 hours with a photo. We arrange a replacement or a refund.</span></div>' +
        '<div><span>Who we are</span><span>AA Shopping is a small shop run from Karnataka, India. We pick each item ourselves, check the price, and ship through courier partners across India.</span></div>' +
        '<div><span>Contact</span><span>WhatsApp <a href="' + esc(waLink('Hi, I have a question about AA Shopping')) + '" target="_blank" rel="noopener">+91 79753 98455</a> \u00b7 email ' + esc(C.shopEmail || '') + '</span></div>' +
      '</div>' +
      '<p class="note">We are not a marketplace. Every order is placed by us with our supplier, and your name, phone and address are shared only to ship the parcel.</p>' +
    '</div>';
    window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */
  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    if (parts[0] === 'c' && parts[1]) return viewHome(parts[1]);
    if (parts[0] === 'p' && parts[1]) return viewProduct(parts[1]);
    if (parts[0] === 'order' && parts[1]) return viewOrder(parts[1]);
    if (parts[0] === 'done') return viewDone();
    if (parts[0] === 'help') return viewHelp();
    return viewHome();
  }

  window.addEventListener('hashchange', route);

  var hello = 'Question about an ' + (C.brand || 'AA Shopping') + ' product';
  ['mail-top', 'mail-foot'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = 'mailto:' + C.shopEmail + '?subject=' + encodeURIComponent(hello);
  });

  route();
})();
