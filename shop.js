const products = [
  { id: 1, name: 'Stoneware Mug',     price: 28, glyph: 'M', desc: 'Hand-thrown, matte glaze' },
  { id: 2, name: 'Linen Apron',       price: 64, glyph: 'A', desc: 'Stonewashed Belgian linen' },
  { id: 3, name: 'Olivewood Board',   price: 92, glyph: 'O', desc: 'Single-piece, oiled finish' },
  { id: 4, name: 'Beeswax Candle',    price: 22, glyph: 'B', desc: '40-hour burn, unscented' },
  { id: 5, name: 'Brass Scissors',    price: 48, glyph: 'S', desc: 'Forged in Sheffield' },
  { id: 6, name: 'Ceramic Vase',      price: 76, glyph: 'V', desc: 'Speckled ash glaze' },
  { id: 7, name: 'Wool Throw',        price: 145, glyph: 'W', desc: 'Undyed merino, woven slow' },
  { id: 8, name: 'Pour-Over Kettle',  price: 88, glyph: 'K', desc: 'Matte black steel' },
];
const cart = new Map();
const fmt = n => '$' + n.toFixed(2);
const grid = document.getElementById('shop');
products.forEach(p => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <div class="thumb">${p.glyph}</div>
    <div class="meta"><span class="name">${p.name}</span><span class="price">${fmt(p.price)}</span></div>
    <p class="desc">${p.desc}</p>
    <button data-id="${p.id}">Add to cart</button>
  `;
  grid.appendChild(card);
});
grid.addEventListener('click', e => {
  const btn = e.target.closest('button[data-id]');
  if (!btn) return;
  const id = +btn.dataset.id;
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  openCart();
});
const cartEl    = document.getElementById('cart');
const backdrop  = document.getElementById('backdrop');
const itemsEl   = document.getElementById('cartItems');
const countEl   = document.getElementById('cartCount');
const totalEl   = document.getElementById('cartTotal');
function renderCart() {
  itemsEl.innerHTML = '';
  let total = 0, count = 0;
  if (cart.size === 0) {
    itemsEl.innerHTML = '<li class="empty">Your cart is empty.</li>';
  } else {
    cart.forEach((qty, id) => {
      const p = products.find(x => x.id === id);
      total += p.price * qty;
      count += qty;
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${p.name} × ${qty}</span>
        <span>${fmt(p.price * qty)} <button class="remove" data-rm="${id}">remove</button></span>
      `;
      itemsEl.appendChild(li);
    });
  }
  countEl.textContent = count;
  totalEl.textContent = fmt(total);
}
itemsEl.addEventListener('click', e => {
  const rm = e.target.closest('button[data-rm]');
  if (!rm) return;
  cart.delete(+rm.dataset.rm);
  renderCart();
});
function openCart()  { cartEl.classList.add('open');  backdrop.classList.add('show'); }
function closeCart() { cartEl.classList.remove('open'); backdrop.classList.remove('show'); }
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);
renderCart();