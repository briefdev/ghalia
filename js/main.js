// Ghalia — shared layout, cart drawer and page renderers (static prototype).
(() => {
  const G = window.GHALIA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const fmt = (n) => `${n.toLocaleString('en-US')} ر.س`;
  const catById = (id) => G.categories.find((c) => c.id === id);
  const prodById = (id) => G.products.find((p) => p.id === id);
  // unit price after discount (weight + addon); was = before discount
  const was = (p, w = 0, a = 0) => p.weights[w].price + p.addons[a].price;
  const unit = (p, w = 0, a = 0) => (p.discount ? Math.round(was(p, w, a) * (1 - p.discount / 100)) : was(p, w, a));
  // product visual: photo, or a typographic tile when the product has no image
  const media = (p, size = 'md') =>
    p.images.length
      ? `<img src="${p.images[0]}" alt="${p.name}" width="400" height="400" loading="lazy">`
      : `<span class="ph ph--${size}" role="img" aria-label="${p.name}"><img src="assets/img/logo-cream.svg" alt="" width="80" height="48"><b>${catById(p.cat).name}</b></span>`;
  const countLabel = (n) => (n === 1 ? 'منتج واحد' : n === 2 ? 'منتجان' : n <= 10 ? `${n} منتجات` : `${n} منتج`);
  const minPrice = (p) => Math.min(...p.weights.map((_, i) => unit(p, i)));
  const priceHTML = (p, w = 0, a = 0, qty = 1) =>
    `${fmt(unit(p, w, a) * qty)}${p.discount ? ` <s class="was">${fmt(was(p, w, a) * qty)}</s>` : ''}`;

  // ---------- icons (thin line set) ----------
  const ic = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1-3.5 3.8-5 7-5s6 1.5 7 5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h16M4 12h16M10 17h10"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    arrow: '<svg class="i-fwd" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15m-5-5 5 5-5 5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14Z"/><path d="M5 19 13 11"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 3h3l1.5 4.5-2 1.3a11 11 0 0 0 6.7 6.7l1.3-2L21 15v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
  };
  G.ic = ic;

  const dots = (n, cls = '') =>
    `<span class="dots ${cls}" role="img" aria-label="قوة النكهة ${n} من 5">${[1, 2, 3, 4, 5]
      .map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`)
      .join('')}</span>`;
  G.dots = dots;

  // ---------- header / footer ----------
  const navItems = [
    ['index.html', 'الرئيسية', 'home'],
    ['shop.html', 'المتجر', 'shop'],
    ['shop.html?cat=hareri', 'قهوة سعودية', 'saudi'],
    ['shop.html?cat=turkish', 'قهوة تركية', 'turkish'],
    ['shop.html?cat=almond', 'قهوة حجازية', 'almond'],
    ['page.html?p=about', 'من نحن', 'about'],
  ];
  const current = (() => {
    const q = new URLSearchParams(location.search);
    if (page === 'shop') return q.get('cat') === 'hareri' || q.get('cat') === 'khawlani' ? 'saudi' : q.get('cat') || 'shop';
    if (page === 'info') return q.get('p');
    return page;
  })();

  const header = `
    <a class="skip" href="#main">تخطَّ إلى المحتوى</a>
    <div class="announce">الشحن لجميع مناطق المملكة<span class="announce__more"> · للطلب والاستفسار واتساب <a href="https://wa.me/${G.contact.phoneIntl}" dir="ltr">${G.contact.phoneDisplay}</a></span></div>
    <header class="header" id="top">
      <div class="wrap header__in">
        <button class="icon-btn burger" data-open="menu" aria-label="القائمة">${ic.menu}</button>
        <a class="header__logo" href="index.html" aria-label="غاليا — الصفحة الرئيسية"><img src="assets/img/logo-green.svg" alt="غاليا" width="110" height="66"></a>
        <nav class="nav" aria-label="القائمة الرئيسية">
          ${navItems.map(([h, t, k]) => `<a href="${h}" ${k === current ? 'aria-current="page"' : ''}>${t}</a>`).join('')}
        </nav>
        <div class="header__tools">
          <button class="icon-btn" data-toggle="search" aria-label="بحث" aria-expanded="false">${ic.search}</button>
          <a class="icon-btn" href="#" data-placeholder="تسجيل الدخول يتم عبر حساب سلة" aria-label="حسابي">${ic.user}</a>
          <a class="icon-btn" href="shop.html?wish=1" aria-label="المفضلة">${ic.heart}<span class="cart-count wish-count" data-n="0">0</span></a>
          <button class="icon-btn" data-open="cart" aria-label="السلة">${ic.bag}<span class="cart-count" data-n="0">0</span></button>
        </div>
      </div>
      <div class="searchbar" id="searchbar">
        <form class="wrap" action="shop.html" role="search">
          <label class="sr-only" for="q">ابحث في المتجر</label>
          <input id="q" name="q" type="search" placeholder="ابحث عن نوع القهوة… هرري، خولاني، تركية" autocomplete="off">
          <button class="btn btn--primary" type="submit">بحث</button>
        </form>
      </div>
    </header>`;

  const footer = `
    <footer class="footer">
      <span class="footer__latin latin" aria-hidden="true">GHALIA</span>
      <div class="wrap">
        <div class="footer__grid">
          <div class="footer__brand">
            <img src="assets/img/logo-cream.svg" alt="غاليا" width="130" height="78" loading="lazy">
            <p>متجر إلكتروني متخصص في تقديم أجود أنواع البن والقهوة، بعناية في اختيار المحاصيل وجودتها، لتجربة قهوة تجمع بين الأصالة والجودة والذوق الرفيع.</p>
          </div>
          <div>
            <h3>البن والقهوة السعودية</h3>
            <ul><li><a href="shop.html?cat=hareri">هرري</a></li><li><a href="shop.html?cat=khawlani">خولاني</a></li></ul>
            <h3 class="footer__sub">أنواع أخرى</h3>
            <ul><li><a href="shop.html?cat=turkish">قهوة تركية</a></li><li><a href="shop.html?cat=almond">قهوة اللوز الحجازية</a></li></ul>
            <a class="footer__all" href="shop.html">كل المنتجات ←</a>
          </div>
          <div>
            <h3>معلومات</h3>
            <ul>${G.pageOrder.map((k) => `<li><a href="page.html?p=${k}">${G.pages[k].title}</a></li>`).join('')}</ul>
          </div>
          <div class="footer__contact">
            <h3>خدمة العملاء</h3>
            <ul>
              <li><a href="tel:+${G.contact.phoneIntl}" dir="ltr">${ic.phone}<span>${G.contact.phoneDisplay}</span></a></li>
              <li><a href="https://wa.me/${G.contact.phoneIntl}" target="_blank" rel="noopener">${ic.wa}<span>تواصل عبر واتساب</span></a></li>
              <li>الشحن لجميع مناطق المملكة</li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} غاليا. جميع الحقوق محفوظة.</span>
          <!-- Static placeholder: replace this row with <salla-payments> (SallaPayments) in the Salla theme -->
          <div class="pay" aria-label="وسائل الدفع">
            <img src="https://cdn.salla.network/images/payment/mada_mini.png" alt="مدى" loading="lazy" width="46" height="26">
            <img src="https://cdn.salla.network/images/payment/credit_card_mini.png" alt="بطاقة ائتمانية" loading="lazy" width="46" height="26">
            <img src="https://cdn.salla.network/images/payment/apple_pay_mini.png" alt="Apple Pay" loading="lazy" width="46" height="26">
            <img src="https://cdn.salla.network/images/payment/stc_pay_mini.png" alt="STC Pay" loading="lazy" width="46" height="26">
            <img src="https://cdn.salla.network/images/payment/bank_mini.png" alt="تحويل بنكي" loading="lazy" width="46" height="26">
          </div>
        </div>
      </div>
    </footer>

    <a class="wa" href="https://wa.me/${G.contact.phoneIntl}" target="_blank" rel="noopener" aria-label="تواصل معنا عبر واتساب">${ic.wa}</a>

    <div class="scrim" data-close></div>

    <aside class="panel panel--start" id="menu" aria-label="القائمة" aria-hidden="true">
      <div class="panel__head"><img src="assets/img/logo-green.svg" alt="غاليا" width="90" height="54"><button class="icon-btn" data-close aria-label="إغلاق">${ic.close}</button></div>
      <nav class="panel__body mnav">
        ${navItems.map(([h, t]) => `<a href="${h}">${t}${ic.arrow}</a>`).join('')}
        <a href="page.html?p=guide">دليل أنواع القهوة <small>4 أنواع</small></a>
        <a href="page.html?p=faq">الأسئلة الشائعة</a>
      </nav>
      <div class="panel__foot"><a class="btn btn--primary btn--block" href="https://wa.me/${G.contact.phoneIntl}" target="_blank" rel="noopener">${ic.wa} واتساب ${G.contact.phoneDisplay}</a></div>
    </aside>

    <aside class="panel panel--end" id="cart" aria-label="سلة التسوق" aria-hidden="true">
      <div class="panel__head"><h2>سلة التسوق</h2><button class="icon-btn" data-close aria-label="إغلاق">${ic.close}</button></div>
      <div class="panel__body" id="cart-body"></div>
      <div class="panel__foot" id="cart-foot"></div>
    </aside>

    <dialog class="qv" id="qv" aria-label="طلب سريع"><div class="qv__in" id="qv-in"></div></dialog>

    <div class="toast" role="status" aria-live="polite"></div>`;

  $('#site-header').outerHTML = header;
  $('#site-footer').outerHTML = footer;

  // ---------- panels ----------
  const scrim = $('.scrim');
  let lastFocus = null;
  const openPanel = (id) => {
    closePanels();
    lastFocus = document.activeElement;
    const p = $('#' + id);
    p.classList.add('is-open');
    p.setAttribute('aria-hidden', 'false');
    scrim.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('[data-close]', p)?.focus(), 50);
  };
  const closePanels = () => {
    $$('.panel.is-open').forEach((p) => {
      p.classList.remove('is-open');
      p.setAttribute('aria-hidden', 'true');
    });
    scrim.classList.remove('is-open');
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  };
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) return openPanel(o.dataset.open);
    if (e.target.closest('[data-close]')) return closePanels();
    const ph = e.target.closest('[data-placeholder]');
    if (ph) { e.preventDefault(); toast(ph.dataset.placeholder); }
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closePanels());

  // search toggle
  const sBtn = $('[data-toggle="search"]');
  sBtn.addEventListener('click', () => {
    const bar = $('#searchbar');
    const open = bar.classList.toggle('is-open');
    sBtn.setAttribute('aria-expanded', open);
    if (open) $('#q').focus();
  });

  // header shadow on scroll
  const hdr = $('.header');
  addEventListener('scroll', () => hdr.classList.toggle('is-scrolled', scrollY > 8), { passive: true });

  // ---------- toast ----------
  let tt;
  function toast(msg) {
    const t = $('.toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('is-on'), 2600);
  }
  G.toast = toast;

  // ---------- cart (localStorage) ----------
  const KEY = 'ghalia-cart';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  let cart = load().filter((l) => prodById(l.id));
  const save = () => { localStorage.setItem(KEY, JSON.stringify(cart)); renderCart(); };
  const lineTotal = (l) => {
    const p = prodById(l.id);
    return unit(p, l.w, l.a) * l.qty;
  };

  G.addToCart = (id, w = 0, a = 0, qty = 1, open = true, r = 0) => {
    const key = `${id}|${w}|${a}|${r}`;
    const hit = cart.find((l) => l.key === key);
    if (hit) hit.qty += qty;
    else cart.push({ key, id, w, a, r, qty });
    save();
    if (open) openPanel('cart');
    else {
      toast(`أُضيف «${prodById(id).name}» للسلة`);
      $$('.header .cart-count:not(.wish-count)').forEach((el) => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
    }
  };

  function renderCart() {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    $$('.cart-count:not(.wish-count)').forEach((el) => { el.textContent = n; el.dataset.n = n; });
    const body = $('#cart-body');
    const foot = $('#cart-foot');
    if (!cart.length) {
      body.innerHTML = `<div class="cart-empty"><img src="assets/img/branch-tr.webp" alt="" width="140" height="153" loading="lazy"><p>سلتك فارغة حالياً</p></div>`;
      foot.innerHTML = `<a class="btn btn--primary btn--block" href="shop.html">تسوّق الآن</a>`;
      G.cartHook?.();
      return;
    }
    body.innerHTML = cart
      .map((l) => {
        const p = prodById(l.id);
        const addon = p.addons[l.a];
        return `<div class="ci" data-key="${l.key}">
          <span class="ci__img">${media(p, 'xs')}</span>
          <div>
            <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
            <div class="ci__meta">${p.weights[l.w].label}${p.roasts ? ' · ' + p.roasts[l.r || 0] : ''}${p.addons.length > 1 ? ' · ' + addon.label : ''}</div>
            <div class="qty"><button data-q="1" aria-label="زيادة">${ic.plus}</button><span>${l.qty}</span><button data-q="-1" aria-label="إنقاص">${ic.minus}</button></div>
          </div>
          <div style="text-align:end"><div class="ci__price">${fmt(lineTotal(l))}</div><button class="ci__rm" data-rm>حذف</button></div>
        </div>`;
      })
      .join('');
    const sub = cart.reduce((s, l) => s + lineTotal(l), 0);
    foot.innerHTML = `
      <div class="sum-row"><span>المجموع</span><strong>${fmt(sub)}</strong></div>
      <p class="fine">الضريبة والشحن تُحسب عند إتمام الطلب.</p>
      <div class="panel__btns">
        <a class="btn btn--ghost" href="cart.html">عرض السلة</a>
        <button class="btn btn--primary" data-placeholder="إتمام الطلب يتم عبر صفحة الدفع في سلة">إتمام الطلب ${ic.arrow}</button>
      </div>`;
    G.cartHook?.();
  }
  $('#cart-body').addEventListener('click', (e) => {
    const row = e.target.closest('.ci');
    if (!row) return;
    const l = cart.find((x) => x.key === row.dataset.key);
    const q = e.target.closest('[data-q]');
    if (q) { l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter((x) => x !== l); save(); }
    if (e.target.closest('[data-rm]')) { cart = cart.filter((x) => x !== l); save(); }
  });
  renderCart();

  // ---------- wishlist (localStorage) ----------
  const WKEY = 'ghalia-wish';
  let wish = (() => { try { return JSON.parse(localStorage.getItem(WKEY)) || []; } catch { return []; } })().filter((id) => prodById(id));
  const renderWish = () => {
    $$('.wish-count').forEach((el) => { el.textContent = wish.length; el.dataset.n = wish.length; });
    $$('[data-wish]').forEach((b) => b.setAttribute('aria-pressed', wish.includes(b.dataset.wish)));
  };
  const toggleWish = (id) => {
    wish = wish.includes(id) ? wish.filter((x) => x !== id) : [...wish, id];
    localStorage.setItem(WKEY, JSON.stringify(wish));
    renderWish();
    toast(wish.includes(id) ? 'أُضيف للمفضلة' : 'حُذف من المفضلة');
  };

  // ---------- product card (store style: pick weight + add) ----------
  G.card = (p) => {
    const c = catById(p.cat);
    const tag = p.discount
      ? `<span class="tag">خصم ${p.discount}%</span>`
      : p.badge ? `<span class="tag ${p.badge === 'جديد' ? 'tag--new' : ''}">${p.badge}</span>` : '';
    return `<article class="pc" data-id="${p.id}">
      <div class="pc__media">
        <button class="pc__img" data-qv="${p.id}" aria-label="طلب سريع: ${p.name}">
          ${media(p)}
        </button>
        <span class="pc__qv" aria-hidden="true">طلب سريع</span>
        ${tag}
        <button class="wish" data-wish="${p.id}" aria-pressed="${wish.includes(p.id)}" aria-label="أضف ${p.name} للمفضلة">${ic.heart}</button>
      </div>
      <div class="pc__info">
        <span class="pc__cat">${c.name}</span>
        <h3 class="pc__name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        ${dots(p.strength)}
      </div>
      ${p.roasts ? `<div class="pc__w pc__r" role="group" aria-label="الحمسة">
        ${p.roasts.map((x, i) => `<button type="button" data-r="${i}" aria-pressed="${i === 0}">${x}</button>`).join('')}
      </div>` : ''}
      <div class="pc__w" role="group" aria-label="الوزن">
        ${p.weights.map((w, i) => `<button type="button" data-w="${i}" aria-pressed="${i === 0}">${w.label}</button>`).join('')}
      </div>
      <div class="pc__row"><span class="price" data-price>${priceHTML(p)}</span><span class="pc__unit">شامل الضريبة</span></div>
      <button class="pc__btn" data-add="${p.id}">${ic.bag}<span>أضف للسلة</span></button>
    </article>`;
  };

  document.addEventListener('click', (e) => {
    const rb = e.target.closest('.pc__r [data-r]');
    if (rb) { $$('[data-r]', rb.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === rb)); return; }
    const wb = e.target.closest('.pc__w [data-w]');
    if (wb) {
      const card = wb.closest('.pc');
      const p = prodById(card.dataset.id);
      $$('[data-w]', card).forEach((x) => x.setAttribute('aria-pressed', x === wb));
      $('[data-price]', card).innerHTML = priceHTML(p, +wb.dataset.w);
      return;
    }
    const add = e.target.closest('[data-add]');
    if (add) {
      const card = add.closest('.pc');
      const w = +($('.pc__w [aria-pressed="true"]', card)?.dataset.w || 0);
      const r = +($('.pc__r [aria-pressed="true"]', card)?.dataset.r || 0);
      G.addToCart(add.dataset.add, w, 0, 1, false, r);
      add.classList.add('is-done');
      add.innerHTML = `${ic.check}<span>أُضيف للسلة</span>`;
      setTimeout(() => { add.classList.remove('is-done'); add.innerHTML = `${ic.bag}<span>أضف للسلة</span>`; }, 1600);
      return;
    }
    const wbtn = e.target.closest('[data-wish]');
    if (wbtn) return toggleWish(wbtn.dataset.wish);
    const qv = e.target.closest('[data-qv]');
    if (qv) return quickView(qv.dataset.qv, +($('.pc__w [aria-pressed="true"]', qv.closest('.pc') || document.body)?.dataset.w || 0));
  });

  // ---------- wide feature card: full options inline ----------
  G.cardWide = (p) => {
    const c = catById(p.cat);
    return `<article class="pw" data-id="${p.id}">
      <div class="pw__media">
        <a class="pw__img" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">${media(p, 'lg')}</a>
        ${p.discount ? `<span class="tag">خصم ${p.discount}%</span>` : p.badge ? `<span class="tag">${p.badge}</span>` : ''}
        <button class="wish" data-wish="${p.id}" aria-pressed="${wish.includes(p.id)}" aria-label="أضف ${p.name} للمفضلة">${ic.heart}</button>
      </div>
      <div class="pw__body">
        <span class="pc__cat">${c.name}</span>
        <h3 class="pw__name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <span class="strength">قوة النكهة ${dots(p.strength, 'dots--lg')}</span>
        <div class="pdp__price" id="wp-${p.id}"><span data-now>${priceHTML(p)}</span><small>شامل الضريبة</small>${p.discount ? `<span class="save">وفّر ${p.discount}%</span>` : ''}</div>
        ${optionsForm(p, `wf-${p.id}`)}
      </div>
    </article>`;
  };

  // ---------- options form (shared by quick view + product page) ----------
  const optionsForm = (p, id, w0 = 0) => `
    <form id="${id}">
      ${p.roasts ? `<fieldset class="opt"><legend>الحمسة</legend><div class="opt__list">
        ${p.roasts.map((x, i) => `<label><input type="radio" name="r" value="${i}" ${i === 0 ? 'checked' : ''}><span>${x}</span></label>`).join('')}
      </div></fieldset>` : ''}
      <fieldset class="opt"><legend>الوزن</legend><div class="opt__list">
        ${p.weights.map((x, i) => `<label><input type="radio" name="w" value="${i}" ${i === w0 ? 'checked' : ''}><span>${x.label} <small>${fmt(unit(p, i))}</small></span></label>`).join('')}
      </div></fieldset>
      ${p.addons.length > 1 ? `<fieldset class="opt"><legend>الإضافات</legend><div class="opt__list">
        ${p.addons.map((x, i) => `<label><input type="radio" name="a" value="${i}" ${i === 0 ? 'checked' : ''}><span>${x.label}${x.price ? ` <small>+${x.price}</small>` : ''}</span></label>`).join('')}
      </div></fieldset>` : ''}
      <div class="buy">
        <div class="qty qty--lg"><button type="button" data-step="1" aria-label="زيادة">${ic.plus}</button><span data-qty>1</span><button type="button" data-step="-1" aria-label="إنقاص">${ic.minus}</button></div>
        <button class="btn btn--primary" type="submit">${ic.bag} أضف إلى السلة</button>
      </div>
    </form>`;
  const bindOptions = (form, p, priceEl, onAdd, w0 = 0) => {
    let w = w0, a = 0, r = 0, qty = 1;
    const upd = () => { $('[data-now]', priceEl).innerHTML = priceHTML(p, w, a, qty); $('[data-qty]', form).textContent = qty; };
    form.addEventListener('change', () => { w = +form.w.value; a = form.a ? +form.a.value : 0; r = form.r ? +form.r.value : 0; upd(); });
    form.addEventListener('click', (e) => { const s = e.target.closest('[data-step]'); if (s) { qty = Math.max(1, qty + +s.dataset.step); upd(); } });
    form.addEventListener('submit', (e) => { e.preventDefault(); onAdd(w, a, qty, r); });
  };

  // ---------- quick view ----------
  function quickView(id, w0 = 0) {
    const p = prodById(id);
    const c = catById(p.cat);
    const dlg = $('#qv');
    $('#qv-in').innerHTML = `
      <button class="icon-btn qv__close" data-qv-close aria-label="إغلاق">${ic.close}</button>
      <div class="qv__img">${media(p, 'lg')}</div>
      <div class="qv__head">
        <span class="pc__cat">${c.name}</span>
        <h2>${p.name}</h2>
        <span class="strength">${dots(p.strength)}</span>
        <div class="pdp__price" id="qv-price"><span data-now>${priceHTML(p, w0)}</span>${p.discount ? `<span class="save">وفّر ${p.discount}%</span>` : ''}</div>
      </div>
      <div class="qv__opts">
        ${optionsForm(p, 'qv-form', w0)}
        <a class="link-arrow qv__more" href="product.html?id=${p.id}">تفاصيل المنتج ${ic.arrow}</a>
      </div>`;
    bindOptions($('#qv-form'), p, $('#qv-price'), (w, a, q, r) => { dlg.close(); G.addToCart(p.id, w, a, q, true, r); }, w0);
    $('[data-qv-close]', dlg).onclick = () => dlg.close();
    dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };
    dlg.showModal();
  }

  // ---------- rails ----------
  G.rail = (id, items) => `
    <div class="rail"><div class="rail__track" id="${id}" tabindex="0" aria-label="قائمة منتجات قابلة للتمرير">${items.map(G.card).join('')}</div>
    <div class="rail__bar" aria-hidden="true"><span></span></div></div>`;
  function initRails() {
    $$('.rail__track').forEach((t) => {
      const bar = $('.rail__bar span', t.parentElement);
      const nav = $(`[data-rail="${t.id}"]`);
      const prev = nav && $('.rarr--prev', nav);
      const next = nav && $('.rarr--next', nav);
      const upd = () => {
        const max = t.scrollWidth - t.clientWidth;
        const pos = Math.abs(t.scrollLeft);
        const r = max > 0 ? pos / max : 0;
        bar.style.width = `${Math.max(20, (t.clientWidth / t.scrollWidth) * 100)}%`;
        bar.style.transform = `translateX(${-r * (100 / (parseFloat(bar.style.width) / 100) - 100)}%)`;
        if (prev) prev.disabled = pos < 4;
        if (next) next.disabled = pos > max - 4;
        bar.parentElement.style.visibility = max > 4 ? 'visible' : 'hidden';
      };
      // RTL: "next" moves toward the left
      const step = () => t.clientWidth * 0.85;
      prev?.addEventListener('click', () => t.scrollBy({ left: step() }));
      next?.addEventListener('click', () => t.scrollBy({ left: -step() }));
      t.addEventListener('scroll', upd, { passive: true });
      addEventListener('resize', upd);
      upd();
    });
  }
  const railNav = (id) => `<span class="rnav" data-rail="${id}">
      <button class="rarr rarr--prev" aria-label="السابق">${ic.arrow}</button>
      <button class="rarr rarr--next" aria-label="التالي">${ic.arrow}</button></span>`;
  G.railNav = railNav;

  // ---------- reveal on scroll ----------
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' })
    : null;
  function observe() {
    $$('.reveal:not(.is-in)').forEach((el) => (io ? io.observe(el) : el.classList.add('is-in')));
  }
  // ---------- page renderers ----------
  const renderers = {
    home() {
      const P = G.products;
      const count = (cat) => P.filter((p) => p.cat === cat).length;
      $('#cats').innerHTML = G.categories
        .map((c) => `<a class="cat" href="shop.html?cat=${c.id}">
            <span class="cat__arch tone-${c.tone}"><span class="cat__no">${c.no}</span>${dots(c.strength)}</span>
            <strong>${c.name}</strong><small>${countLabel(count(c.id))}</small></a>`)
        .join('') +
        `<a class="cat" href="shop.html"><span class="cat__arch tone-ink"><span class="cat__all">الكل</span></span><strong>كل المنتجات</strong><small>${countLabel(P.length)}</small></a>`;
      const fill = (slot, list) => {
        const el = $(`[data-slot="${slot}"]`);
        el.innerHTML = G.rail(`rail-${slot}`, list);
        $(`[data-nav="${slot}"]`).innerHTML = railNav(`rail-${slot}`);
      };
      fill('best', G.best.map(prodById));
      const saudi = P.filter((p) => p.cat === 'hareri' || p.cat === 'khawlani');
      $('[data-slot="saudi"]').innerHTML = `<div class="duo">${saudi.map(G.cardWide).join('')}</div>`;
      saudi.forEach((p) => bindOptions($(`#wf-${p.id}`), p, $(`#wp-${p.id}`), (w, a, q, r) => G.addToCart(p.id, w, a, q, false, r)));
      fill('more', P.filter((p) => p.cat === 'turkish' || p.cat === 'almond'));
      $('#faq-list').innerHTML = G.faq.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('');
      $('#steps').innerHTML = G.categories
        .map((c) => `<div class="step"><span class="step__no">${c.no} · ${c.group}</span>
          <h3>${c.name} ${dots(c.strength, 'dots--light')}</h3><p>${c.text}</p>
          <a href="shop.html?cat=${c.id}">تسوّق ${c.name} ←</a></div>`)
        .join('');
    },

    shop() {
      const q = new URLSearchParams(location.search);
      let cat = q.get('cat') || 'all';
      const term = (q.get('q') || '').trim();
      const onlyWish = q.has('wish');
      let sort = 'default';
      const chips = $('#chips');
      chips.innerHTML = [['all', 'الكل'], ...G.categories.map((c) => [c.id, c.name])]
        .map(([id, t]) => `<button class="chip" data-cat="${id}" aria-pressed="${id === cat}">${t}</button>`)
        .join('');
      const draw = () => {
        let list = G.products.filter((p) => cat === 'all' || p.cat === cat);
        if (onlyWish) list = list.filter((p) => wish.includes(p.id));
        if (term) list = list.filter((p) => (p.name + p.note + catById(p.cat).name).includes(term));
        if (sort === 'asc') list.sort((a, b) => minPrice(a) - minPrice(b));
        if (sort === 'desc') list.sort((a, b) => minPrice(b) - minPrice(a));
        if (sort === 'strength') list.sort((a, b) => b.strength - a.strength);
        const c = catById(cat);
        $('#shop-title').textContent = onlyWish ? 'المفضلة' : term ? `نتائج البحث: ${term}` : c ? c.name : 'كل المنتجات';
        $('#shop-lead').textContent = c ? c.text : 'تشكيلة مختارة من أجود أنواع البن والقهوة: القهوة السعودية بأنواعها، والتركية، وقهوة اللوز الحجازية.';
        $('#count').textContent = `عدد المنتجات: ${list.length}`;
        $('#grid').innerHTML = list.length ? list.map(G.card).join('') : `<p class="empty-state">${onlyWish ? 'لم تضف أي منتج للمفضلة بعد.' : 'لا توجد منتجات مطابقة.'}</p>`;
      };
      chips.addEventListener('click', (e) => {
        const b = e.target.closest('[data-cat]');
        if (!b) return;
        cat = b.dataset.cat;
        $$('.chip', chips).forEach((x) => x.setAttribute('aria-pressed', x === b));
        history.replaceState(null, '', cat === 'all' ? 'shop.html' : `shop.html?cat=${cat}`);
        draw();
      });
      $('#sort').addEventListener('change', (e) => { sort = e.target.value; draw(); });
      draw();
    },

    product() {
      const p = prodById(new URLSearchParams(location.search).get('id')) || G.products[0];
      const c = catById(p.cat);
      document.title = `${p.name} | غاليا`;
      $('#pdp').innerHTML = `
        <div class="gallery">
          ${p.images.length > 1 ? `<div class="thumbs">${p.images.map((src, i) => `<button data-img="${i}" aria-current="${i === 0}" aria-label="صورة ${i + 1}"><img src="${src}" alt="" width="72" height="90"></button>`).join('')}</div>` : ''}
          <div class="gallery__main" id="main-img">${media(p, 'xl')}</div>
        </div>
        <div class="pdp__info">
          <nav class="crumbs" aria-label="مسار التنقل"><a href="index.html">الرئيسية</a><span>/</span><a href="shop.html?cat=${c.id}">${c.name}</a></nav>
          <h1>${p.name}</h1>
          <div class="label-card">
            <span><b>النوع</b>${c.name}</span>
            <span class="strength"><b>قوة النكهة</b>${dots(p.strength, 'dots--lg')}</span>
            <span><b>المذاق</b>${p.note}</span>
          </div>
          <div class="pdp__price" id="price"><span data-now>${priceHTML(p)}</span><small>شامل الضريبة</small>${p.discount ? `<span class="save">وفّر ${p.discount}%</span>` : ''}</div>
          ${optionsForm(p, 'buy-form')}
          <div class="pdp__meta">
            <span>${ic.truck} الشحن لجميع مناطق المملكة</span>
            <span>${ic.shield} دفع آمن عبر وسائل الدفع المتاحة في المتجر</span>
          </div>
          <div class="acc">
            <details open><summary>عن المنتج</summary><p>${c.text} نهتم باختيار المحاصيل بعناية لتصلكم القهوة بجودة تستحق ثقتكم.</p></details>
            <details><summary>طريقة الحفظ</summary><ul>
              <li>احفظ القهوة في عبوتها الأصلية محكمة الإغلاق.</li>
              <li>في مكان جاف وبارد بعيداً عن أشعة الشمس المباشرة.</li>
              <li>بعيداً عن المواد ذات الروائح القوية.</li>
            </ul></details>
            <details><summary>الاستبدال والاسترجاع</summary><p>يمكن طلب الاسترجاع في حال وصول منتج تالف أو غير مطابق، مع الإبلاغ خلال 24 ساعة من الاستلام. <a class="link-arrow" href="page.html?p=returns">السياسة كاملة</a></p></details>
          </div>
        </div>`;
      bindOptions($('#buy-form'), p, $('#price'), (w, a, q, r) => G.addToCart(p.id, w, a, q, true, r));
      $('.thumbs')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-img]');
        if (!b) return;
        $('#main-img img').src = p.images[+b.dataset.img];
        $$('.thumbs button').forEach((x) => x.setAttribute('aria-current', x === b));
      });
      const rel = G.products.filter((x) => x.id !== p.id);
      rel.sort((x, y) => (y.cat === p.cat) - (x.cat === p.cat));
      $('#related').innerHTML = G.rail('rail-related', rel.slice(0, 8));
      $('[data-nav="related"]').innerHTML = railNav('rail-related');
    },

    cart() {
      const CKEY = 'ghalia-coupon';
      let code = localStorage.getItem(CKEY) || '';
      let msg = '';
      const lines = $('#cart-lines');
      const sum = $('#cart-sum');

      const couponOff = (sub) => {
        const c = G.coupons[code];
        if (!c) return 0;
        if (c.min && sub < c.min) return 0;
        return c.type === 'percent' ? Math.round((sub * c.value) / 100) : Math.min(c.value, sub);
      };

      const draw = () => {
        const n = cart.reduce((s, l) => s + l.qty, 0);
        $('#cart-count-line').textContent = n ? `${n} ${n === 1 ? 'منتج' : n === 2 ? 'منتجان' : n <= 10 ? 'منتجات' : 'منتج'} في سلتك` : '';
        if (!cart.length) {
          $('.cartp').classList.add('is-empty');
          lines.innerHTML = `<div class="cartp__empty"><img src="assets/img/branch-tr.webp" alt="" width="180" height="197"><h2>سلتك فارغة</h2><p>ابدأ باختيار قهوتك المفضلة من تشكيلة غاليا.</p><a class="btn btn--primary" href="shop.html">تسوّق الآن</a></div>`;
          sum.innerHTML = '';
          return;
        }
        $('.cartp').classList.remove('is-empty');
        lines.innerHTML = `<div class="cl cl--head" aria-hidden="true"><span>المنتج</span><span>الكمية</span><span>الإجمالي</span><span></span></div>` +
          cart.map((l) => {
            const p = prodById(l.id);
            const c = catById(p.cat);
            const addon = p.addons[l.a];
            return `<div class="cl" data-key="${l.key}">
              <a class="cl__img" href="product.html?id=${p.id}">${media(p, 'sm')}${p.discount ? `<span class="tag">خصم ${p.discount}%</span>` : ''}</a>
              <div class="cl__info">
                <span class="pc__cat">${c.name}</span>
                <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
                <div class="cl__meta"><span>الوزن: ${p.weights[l.w].label}</span>${p.roasts ? `<span>${p.roasts[l.r || 0]}</span>` : ''}${p.addons.length > 1 ? `<span>الإضافة: ${addon.label}</span>` : ''}</div>
                <div class="cl__unit">${priceHTML(p, l.w, l.a)} <small>للوحدة</small></div>
              </div>
              <div class="qty"><button data-q="1" aria-label="زيادة">${ic.plus}</button><span>${l.qty}</span><button data-q="-1" aria-label="إنقاص">${ic.minus}</button></div>
              <div class="cl__total">${fmt(lineTotal(l))}</div>
              <button class="cl__rm" data-rm aria-label="حذف ${p.name}">${ic.trash}</button>
            </div>`;
          }).join('');

        const sub = cart.reduce((s, l) => s + lineTotal(l), 0);
        const saved = cart.reduce((s, l) => { const p = prodById(l.id); return s + (was(p, l.w, l.a) - unit(p, l.w, l.a)) * l.qty; }, 0);
        const c = G.coupons[code];
        const off = couponOff(sub);
        if (c && c.min && sub < c.min) msg = `الكوبون ${code} يتطلب طلباً بقيمة ${c.min} ر.س أو أكثر.`;
        const total = sub - off;
        sum.innerHTML = `
          <h2>ملخص الطلب</h2>
          <div class="coupon">
            ${c ? `<div class="coupon__on">${ic.tag}<div><strong dir="ltr">${code}</strong><small>${c.label}</small></div><button class="link-btn" data-unc>إزالة</button></div>`
              : `<form class="coupon__form" id="coupon-form">
                  <label for="coupon">هل لديك كوبون خصم؟</label>
                  <div class="coupon__row"><span class="coupon__ic">${ic.tag}</span><input id="coupon" name="coupon" type="text" placeholder="أدخل رمز الكوبون" autocomplete="off" dir="ltr"><button class="btn btn--dark" type="submit">تطبيق</button></div>
                </form>`}
            <p class="coupon__msg ${msg && !off ? 'is-err' : ''}" role="status">${msg}</p>
          </div>
          <dl class="totals">
            <div><dt>المجموع الفرعي</dt><dd>${fmt(sub)}</dd></div>
            ${saved ? `<div class="is-save"><dt>وفّرت من العروض</dt><dd>${fmt(saved)}</dd></div>` : ''}
            ${off ? `<div class="is-save"><dt>خصم الكوبون</dt><dd>− ${fmt(off)}</dd></div>` : ''}
            <div><dt>الشحن</dt><dd class="muted">يُحسب عند إتمام الطلب</dd></div>
            <div class="totals__grand"><dt>الإجمالي <small>شامل الضريبة</small></dt><dd>${fmt(total)}</dd></div>
          </dl>
          <button class="btn btn--primary btn--block btn--lg" data-placeholder="إتمام الطلب يتم عبر صفحة الدفع في سلة">إتمام الطلب ${ic.arrow}</button>
          <a class="cartp__continue" href="shop.html">متابعة التسوق</a>
          <ul class="cartp__perks">
            <li>${ic.truck} الشحن لجميع مناطق المملكة</li>
            <li>${ic.shield} دفع آمن ومتعدد</li>
          </ul>
          <!-- Static placeholder: replace with <salla-payments> in the Salla theme -->
          <div class="pay pay--light" aria-label="وسائل الدفع">
            <img src="https://cdn.salla.network/images/payment/mada_mini.png" alt="مدى" width="46" height="26" loading="lazy">
            <img src="https://cdn.salla.network/images/payment/credit_card_mini.png" alt="بطاقة ائتمانية" width="46" height="26" loading="lazy">
            <img src="https://cdn.salla.network/images/payment/apple_pay_mini.png" alt="Apple Pay" width="46" height="26" loading="lazy">
            <img src="https://cdn.salla.network/images/payment/stc_pay_mini.png" alt="STC Pay" width="46" height="26" loading="lazy">
          </div>`;
      };

      lines.addEventListener('click', (e) => {
        const row = e.target.closest('.cl[data-key]');
        if (!row) return;
        const l = cart.find((x) => x.key === row.dataset.key);
        const q = e.target.closest('[data-q]');
        if (q) { l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter((x) => x !== l); save(); }
        if (e.target.closest('[data-rm]')) { cart = cart.filter((x) => x !== l); save(); toast('حُذف المنتج من السلة'); }
      });
      sum.addEventListener('submit', (e) => {
        e.preventDefault();
        const v = e.target.coupon.value.trim().toUpperCase();
        if (!v) { msg = 'أدخل رمز الكوبون أولاً.'; return draw(); }
        if (G.coupons[v]) { code = v; msg = 'تم تطبيق الكوبون بنجاح.'; localStorage.setItem(CKEY, v); }
        else { msg = 'رمز الكوبون غير صحيح أو منتهي الصلاحية.'; }
        draw();
      });
      sum.addEventListener('click', (e) => {
        if (e.target.closest('[data-unc]')) { code = ''; msg = ''; localStorage.removeItem(CKEY); draw(); }
      });
      G.cartHook = draw;
      draw();

      // "Goes well with your cart": random picks, unrelated to cart contents
      const picks = [...G.products].sort(() => Math.random() - 0.5).slice(0, 8);
      $('#suggest').innerHTML = G.rail('rail-suggest', picks);
      $('[data-nav="suggest"]').innerHTML = railNav('rail-suggest');
    },

    info() {
      const key = new URLSearchParams(location.search).get('p');
      const pg = G.pages[key] || G.pages.about;
      document.title = `${pg.title} | غاليا`;
      $('#info-title').textContent = pg.title;
      $('#info-lead').textContent = pg.lead;
      $('#info-crumb').textContent = pg.title;
      $('#info-nav').innerHTML = G.pageOrder.map((k) => `<a href="page.html?p=${k}" ${G.pages[k] === pg ? 'aria-current="page"' : ''}>${G.pages[k].title}</a>`).join('');
      let body = pg.body;
      if (key === 'guide')
        body = G.categories
          .map((c) => `<div class="guide-item"><span class="no">${c.no}</span><div><h2>${c.group === 'قهوة سعودية' ? 'القهوة السعودية – ' : ''}${c.name}</h2><span class="strength">قوة النكهة ${dots(c.strength)}</span><p>${c.text}</p><a class="link-arrow" href="shop.html?cat=${c.id}">تسوّق الآن ${ic.arrow}</a></div></div>`)
          .join('');
      if (key === 'faq') body = `<div class="acc">${G.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
      $('#info-body').innerHTML =
        body +
        `<div class="contact-box"><div><strong>عندك سؤال؟</strong><span>فريق خدمة العملاء جاهز يساعدك</span></div><a class="btn btn--primary" href="https://wa.me/${G.contact.phoneIntl}" target="_blank" rel="noopener">${ic.wa} واتساب ${G.contact.phoneDisplay}</a></div>`;
    },
  };
  renderers[page]?.();
  initRails();
  renderWish();

  observe();
})();
