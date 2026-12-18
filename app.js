/* Shared behaviour: navigation, bag, wishlist persistence, toast and common UI. */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const catalog = {
    'amber-bud-vase': {name:'Amber Bud Vase',price:48,category:'Vases',tone:'#e8b18d'},
    'chalk-moon-vase': {name:'Chalk Moon Vase',price:64,category:'Vases',tone:'#e9edef'},
    'peach-column-vase': {name:'Peach Column Vase',price:42,category:'Vases',tone:'#efc0a7'},
    'citrus-fruit-bowl': {name:'Citrus Fruit Bowl',price:56,category:'Tableware',tone:'#f0eee8'},
    'morning-cup': {name:'Morning Cup',price:18,category:'Tableware',tone:'#f3eee7'},
    'trinket-dish': {name:'Trinket Dish',price:14,category:'Tableware',tone:'#f0eee8'},
    'golden-hour-candle': {name:'Golden Hour Candle',price:24,category:'Candles',tone:'#efc1a5'},
    'orange-peel-tin': {name:'Orange Peel Tin',price:16,category:'Candles',tone:'#eee9df'},
    'dried-pampas-bundle': {name:'Dried Pampas Bundle',price:22,category:'Botanicals',tone:'#efc0a7'},
    'olive-stem-bunch': {name:'Olive Stem Bunch',price:28,category:'Botanicals',tone:'#e9edef'},
    'dried-citrus-garland': {name:'Dried Citrus Garland',price:19,category:'Botanicals',tone:'#f58a35'},
    'morning-set': {name:'Morning Set',price:96,category:'Sets',tone:'#f0eee8'}
  };
  let bag = read('citraBag', []);
  let wishlist = read('citraWishlist', []);
  const toast = (message) => { const el = $('#toast'); if (!el) return; el.textContent = message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 2600); };
  const saveBag = () => { write('citraBag', bag); renderBag(); };
  const count = () => bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = () => bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  function renderBag() {
    $$('[data-bag-count]').forEach(el => el.textContent = count());
    const list = $('#bagItems');
    if (list) {
      list.innerHTML = bag.length ? bag.map(item => `<article class="bag-line"><div class="bag-thumb" style="--item-tone:${item.tone || '#eee'}"></div><div class="bag-line-info"><h3>${item.name}</h3><small>${item.category || 'OBJECTS'}</small><div class="quantity-control"><button data-bag-qty="-" data-id="${item.id}" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-bag-qty="+" data-id="${item.id}" aria-label="Increase quantity">+</button></div></div><strong>$${item.price * item.qty}</strong><button class="remove-bag-item" data-remove-id="${item.id}" aria-label="Remove ${item.name}">×</button></article>`).join('') : '<p class="empty-bag">Your bag is waiting for something lovely.</p>';
    }
    const total = subtotal(); if ($('#bagSubtotal')) $('#bagSubtotal').textContent = `$${total}`;
    if ($('#shippingBar')) $('#shippingBar').style.width = `${Math.min(100, total / 80 * 100)}%`;
    if ($('#shippingMessage')) $('#shippingMessage').textContent = total >= 80 ? 'Yay! Your order ships free.' : `You are $${80-total} away from free shipping.`;
  }
  function addToBag(id, qty = 1) {
    const p = catalog[id]; if (!p) return;
    const existing = bag.find(item => item.id === id);
    if (existing) existing.qty += qty; else bag.push({id, ...p, qty});
    saveBag(); toast(`${p.name} added to your bag.`);
  }
  function openBag() { $('.bag-drawer')?.classList.add('open'); $('.drawer-backdrop')?.classList.add('open'); $('.bag-drawer')?.setAttribute('aria-hidden','false'); document.body.classList.add('drawer-open'); }
  function closeBag() { $('.bag-drawer')?.classList.remove('open'); $('.drawer-backdrop')?.classList.remove('open'); $('.bag-drawer')?.setAttribute('aria-hidden','true'); document.body.classList.remove('drawer-open'); }
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add-product]'); if (add) { e.preventDefault(); addToBag(add.dataset.addProduct); }
    if (e.target.closest('[data-open-bag]')) openBag();
    if (e.target.closest('[data-close-bag]')) closeBag();
    const qty = e.target.closest('[data-bag-qty]'); if (qty) { const item = bag.find(x => x.id === qty.dataset.id); if (item) { item.qty += qty.dataset.bagQty === '+' ? 1 : -1; if (item.qty <= 0) bag = bag.filter(x => x.id !== item.id); saveBag(); } }
    const remove = e.target.closest('[data-remove-id]'); if (remove) { bag = bag.filter(x => x.id !== remove.dataset.removeId); saveBag(); toast('Item removed from your bag.'); }
    const wish = e.target.closest('[data-wishlist-id]'); if (wish) { const id = wish.dataset.wishlistId; wishlist = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist,id]; write('citraWishlist', wishlist); document.dispatchEvent(new CustomEvent('wishlistchange',{detail:wishlist})); }
  });
  $('#checkoutButton')?.addEventListener('click', () => { if (!bag.length) { toast('Your bag is empty.'); return; } const order = `CC-${Math.floor(100000 + Math.random()*900000)}`; bag = []; saveBag(); closeBag(); toast(`Thank you! Order ${order} confirmed.`); });
  $('#menuToggle')?.addEventListener('click', () => { const nav = $('#mainNav'); const open = nav.classList.toggle('menu-open'); $('#menuToggle').textContent = open ? '×' : '☰'; $('#menuToggle').setAttribute('aria-expanded', String(open)); });
  $('#backToTop')?.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  window.addEventListener('scroll', () => $('#backToTop')?.classList.toggle('visible', window.scrollY > 500));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); window.dispatchEvent(new CustomEvent('closequickview')); } });
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  renderBag();
  window.Citra = {catalog, addToBag, read, write, toast, getWishlist:()=>wishlist, setWishlist:value=>{wishlist=value;write('citraWishlist',wishlist);document.dispatchEvent(new CustomEvent('wishlistchange',{detail:wishlist}));}};
})();
