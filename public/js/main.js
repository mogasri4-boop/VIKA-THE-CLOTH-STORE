async function api(path, opts) {
  const res = await fetch('/api' + path, opts);
  return res.json();
}

function getCart() { return JSON.parse(localStorage.getItem('cart') || '[]'); }
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  const el = document.getElementById('cart-count');
  if (el) el.textContent = cart.reduce((s, i) => s + i.qty, 0);
}
function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(i => i.productId === product._id);
  if (existing) existing.qty += 1; else cart.push({ productId: product._id, name: product.name, price: product.price, qty: 1 });
  saveCart(cart);
  alert('Added to cart');
}

async function renderProducts() {
  const list = document.getElementById('product-list');
  if (!list) return;
  const products = await api('/products');
  list.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.image || 'https://via.placeholder.com/300'}" alt="${p.name}">
      <h3>${p.name}</h3><p>₹ ${p.price}</p>
      <button data-id="${p._id}">Add to cart</button>
      <a href="/product/${p._id}">View</a>
    </div>`).join('');
  list.querySelectorAll('button').forEach(b => b.addEventListener('click', () => addToCart(products.find(x => x._id === b.dataset.id))));
}

async function renderProductDetail() {
  const el = document.getElementById('product-detail');
  if (!el) return;
  const id = location.pathname.split('/').pop();
  const p = await api('/products/' + id);
  el.innerHTML = `<div class="card"><img src="${p.image || 'https://via.placeholder.com/600x400'}"><h2>${p.name}</h2><p>${p.description}</p><p>₹ ${p.price}</p><button id="add">Add to cart</button></div>`;
  document.getElementById('add').addEventListener('click', () => addToCart(p));
}

function renderCartPage() {
  const el = document.getElementById('cart-items');
  if (!el) return;
  const cart = getCart();
  if (!cart.length) { el.innerHTML = '<p>Cart empty</p>'; return; }
  el.innerHTML = cart.map(i => `<div>${i.name} x ${i.qty} - ₹${i.price * i.qty}</div>`).join('') + `<p>Total: ₹${cart.reduce((s,i)=>s+i.qty*i.price,0)}</p>`;
}

async function initCheckoutForm() {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(form);
    const customer = Object.fromEntries(fd.entries());
    const items = getCart().map(i => ({ productId: i.productId, qty: i.qty, price: i.price }));
    const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, customer }) });
    const data = await res.json();
    const msg = document.getElementById('order-result');
    if (data.success) { localStorage.removeItem('cart'); saveCart([]); msg.textContent = 'Order placed! ID: ' + data.orderId; }
    else msg.textContent = 'Error: ' + data.error;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  saveCart(getCart()); renderProducts(); renderProductDetail(); renderCartPage(); initCheckoutForm();
});