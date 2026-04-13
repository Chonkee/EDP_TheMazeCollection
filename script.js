// ══════════════════════════════════════════
// DATA
// ══════════════════════════════════════════
let products = [
  {id:1, name:'Milano Tote', category:'tote', price:3490, origPrice:4200, badge:'sale', colors:['#8B5E3C','#1A1410','#C9A84C'], sizes:['S','M','L'], desc:'A spacious, structured tote crafted from full-grain leather. Perfect for the modern woman who demands both style and function.', img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80'},
  {id:2, name:'Crescent Crossbody', category:'crossbody', price:2190, origPrice:null, badge:'new', colors:['#D4B896','#8B5E3C','#2D1F14'], sizes:['One Size'], desc:'A sleek crescent-shaped crossbody bag with adjustable strap. Day-to-night versatility in supple pebbled leather.', img:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80'},
  {id:3, name:'Sable Clutch', category:'clutch', price:1590, origPrice:1990, badge:'sale', colors:['#1A1410','#8B5E3C','#C9A84C'], sizes:['One Size'], desc:'An elegant evening clutch with golden hardware and satin lining. The statement piece for every occasion.', img:'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&q=80'},
  {id:4, name:'Atlas Backpack', category:'backpack', price:4890, origPrice:null, badge:'limited', colors:['#2D1F14','#8B5E3C'], sizes:['One Size'], desc:'Adventure-ready leather backpack with padded straps and multiple compartments. Built for the explorer.', img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80'},
  {id:5, name:'Bardot Shoulder', category:'shoulder', price:2890, origPrice:null, badge:'new', colors:['#D4B896','#C9A84C','#1A1410'], sizes:['S','M'], desc:'A timeless shoulder bag with chain-link strap. Inspired by the effortless style of the French Riviera.', img:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&q=80'},
  {id:6, name:'Labyrinth Mini', category:'crossbody', price:1890, origPrice:2390, badge:'sale', colors:['#8B5E3C','#B85C38','#1A1410'], sizes:['One Size'], desc:'Our signature Labyrinth design miniaturized into a compact crossbody. Bold, intricate, unforgettable.', img:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80'},
  {id:7, name:'Venetian Tote', category:'tote', price:5290, origPrice:null, badge:'limited', colors:['#C9A84C','#1A1410','#D4B896'], sizes:['M','L','XL'], desc:'Handwoven leather tote inspired by Venetian artisanry. Each piece is unique — a wearable work of art.', img:'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=500&q=80'},
  {id:8, name:'Nomad Clutch', category:'clutch', price:1290, origPrice:null, badge:'new', colors:['#D4B896','#8B5E3C'], sizes:['One Size'], desc:'A casual yet refined clutch with wristlet strap. Perfect for brunches, errands, and everything in between.', img:'https://images.unsplash.com/photo-1598532213005-7b3f789b6c38?w=500&q=80'},
];
 
let cart = [];
let currentUser = null;
let currentProductId = null; // for modal
let productModalQty = 1;
let selectedColor = null;
let selectedSize = null;
let selectedPayMethod = 'card';
let pendingRemoveIndex = null;
let pendingDeleteId = null;
let orders = [
  {id:'#TMC-10021', customer:'Ana Reyes', product:'Milano Tote', total:'₱3,490', status:'delivered', date:'2026-03-10'},
  {id:'#TMC-10022', customer:'Ben Santos', product:'Atlas Backpack', total:'₱4,890', status:'pending', date:'2026-03-15'},
  {id:'#TMC-10023', customer:'Carla Diaz', product:'Sable Clutch', total:'₱1,590', status:'delivered', date:'2026-03-18'},
  {id:'#TMC-10024', customer:'Dan Cruz', product:'Crescent Crossbody', total:'₱2,190', status:'pending', date:'2026-03-21'},
  {id:'#TMC-10025', customer:'Eva Flores', product:'Venetian Tote', total:'₱5,290', status:'processing', date:'2026-03-25'},
];
const users = [
  {name:'Maria Santos', email:'user@maze.com', role:'Customer', joined:'2025-11-03', orders:4},
  {name:'John Dela Cruz', email:'john@gmail.com', role:'Customer', joined:'2026-01-15', orders:2},
  {name:'Anna Reyes', email:'anna@gmail.com', role:'Customer', joined:'2026-02-28', orders:7},
  {name:'Admin User', email:'admin@maze.com', role:'Admin', joined:'2024-01-01', orders:0},
];
const ADMIN_CREDS = {email:'admin@maze.com', password:'admin123'};
const USER_CREDS = {email:'user@maze.com', password:'user123'};
 
// ── PAGE LOAD EVENT ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    notify('Welcome to The Maze Collection ✦');
  }, 1800);
  renderProducts();
  renderAdminDate();
  renderAdminProducts();
  renderAdminOrders();
  renderAdminUsers();
  renderCatChart();
  updateCartUI();
});
 
// ── SCROLL EVENT ──
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if(window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
  // Parallax
  const pb = document.getElementById('parallax-bg');
  if(pb) pb.style.transform = `translateY(${window.scrollY * 0.08}px)`;
  // Reveal
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 80) el.classList.add('visible');
  });
});
 
// ── WINDOW RESIZE EVENT ──
window.addEventListener('resize', () => {
  const sidebar = document.getElementById('sidebar');
  const search = document.getElementById('search-sidebar');
  if(window.innerWidth > 900) {
    document.getElementById('mobile-nav').classList.remove('open');
  }
});
 
// ── KEYBOARD EVENT ──
document.addEventListener('keydown', e => {
  if(e.key === 'Escape') {
    closeSidebars();
    closeAuth();
    closeProductModal();
    closeProductForm();
  }
  if(e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    openSearch();
  }
});
 
// ── NOTIFICATION ──
function notify(msg, dur=3000) {
  const n = document.getElementById('notif');
  n.textContent = msg;
  n.classList.add('show');
  setTimeout(() => n.classList.remove('show'), dur);
}
 
// ── RENDER PRODUCTS ──
function renderProducts(filter='') {
  const grid = document.getElementById('products-grid');
  const filtered = filter ? products.filter(p => p.category === filter) : products;
  if(!filtered.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:rgba(26,20,16,0.4);font-family:\'Space Mono\',monospace;font-size:0.8rem;">No products found.</div>';
    return;
  }
  grid.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="openProductModal(${p.id})">
      <div class="product-img-wrap">
        ${p.badge ? `<div class="product-badge ${p.badge}">${p.badge}</div>` : ''}
        <button class="product-wish" onclick="event.stopPropagation();toggleWish(this)" aria-label="Wishlist">♡</button>
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">
          <span class="price-now">₱${p.price.toLocaleString()}</span>
          ${p.origPrice ? `<span class="price-old">₱${p.origPrice.toLocaleString()}</span>` : ''}
        </div>
        <div class="product-colors">
          ${p.colors.map(c => `<div class="color-dot" style="background:${c};" title="${c}"></div>`).join('')}
        </div>
        <button class="add-to-cart" onclick="event.stopPropagation();quickAddToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}
 
function filterCategory(cat) {
  renderProducts(cat);
  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  document.getElementById('clear-filter').style.display = cat ? 'inline' : 'none';
  if(cat) document.getElementById('products').scrollIntoView({behavior:'smooth'});
}
function clearFilter() {
  filterCategory('');
}
 
function toggleWish(btn) {
  btn.classList.toggle('active');
  btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
  notify(btn.classList.contains('active') ? 'Added to wishlist ♥' : 'Removed from wishlist');
}
 
// ── PRODUCT MODAL ──
function openProductModal(id) {
  const p = products.find(x => x.id === id);
  if(!p) return;
  currentProductId = id;
  productModalQty = 1;
  selectedColor = p.colors[0];
  selectedSize = p.sizes[0];
  document.getElementById('pm-img').src = p.img;
  document.getElementById('pm-img').alt = p.name;
  document.getElementById('pm-cat').textContent = p.category;
  document.getElementById('pm-name').textContent = p.name;
  document.getElementById('pm-price').textContent = `₱${p.price.toLocaleString()}`;
  document.getElementById('pm-desc').textContent = p.desc;
  document.getElementById('pm-qty').textContent = '1';
  document.getElementById('pm-colors').innerHTML = p.colors.map((c,i) =>
    `<div class="color-opt${i===0?' selected':''}" style="background:${c}" onclick="selectColor(this,'${c}')" title="${c}"></div>`
  ).join('');
  document.getElementById('pm-sizes').innerHTML = p.sizes.map((s,i) =>
    `<button class="size-opt${i===0?' selected':''}" onclick="selectSize(this,'${s}')">${s}</button>`
  ).join('');
  document.getElementById('product-modal').classList.add('active');
  document.getElementById('overlay').classList.add('active');
}
function closeProductModal() {
  document.getElementById('product-modal').classList.remove('active');
  document.getElementById('overlay').classList.remove('active');
}
function selectColor(el, color) {
  document.querySelectorAll('#pm-colors .color-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  selectedColor = color;
}
function selectSize(el, size) {
  document.querySelectorAll('#pm-sizes .size-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  selectedSize = size;
}
function changeModalQty(d) {
  productModalQty = Math.max(1, productModalQty + d);
  document.getElementById('pm-qty').textContent = productModalQty;
}
function addFromModal() {
  const p = products.find(x => x.id === currentProductId);
  if(!p) return;
  addToCart(p, selectedColor, selectedSize, productModalQty);
  closeProductModal();
  openCart();
}
 
// ── CART ──
function quickAddToCart(id) {
  const p = products.find(x => x.id === id);
  addToCart(p, p.colors[0], p.sizes[0], 1);
  openCart();
}
function addToCart(p, color, size, qty) {
  const existing = cart.find(c => c.id === p.id && c.color === color && c.size === size);
  if(existing) existing.qty += qty;
  else cart.push({...p, color, size, qty});
  updateCartUI();
  notify(`${p.name} added to cart 🛍️`);
}
function updateCartUI() {
  const count = cart.reduce((s,c) => s + c.qty, 0);
  const el = document.getElementById('cart-count');
  el.textContent = count;
  el.classList.toggle('has-items', count > 0);
  renderCart();
}
function renderCart() {
  const body = document.getElementById('cart-body');
  const summary = document.getElementById('cart-summary');
  if(!cart.length) {
    body.innerHTML = `<div class="cart-empty"><span class="cart-empty-icon">🛍️</span><p>Your cart is empty</p></div>`;
    summary.innerHTML = '';
    document.getElementById('checkout-btn').style.display = 'none';
    return;
  }
  document.getElementById('checkout-btn').style.display = 'block';
  body.innerHTML = cart.map((item,i) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">Color: <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${item.color};vertical-align:middle;"></span> &nbsp;Size: ${item.size}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty(${i},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${i},1)">+</button>
          <button class="cart-remove" onclick="showRemoveConfirm(${i})">Remove</button>
        </div>
      </div>
      <div class="cart-item-price">₱${(item.price * item.qty).toLocaleString()}</div>
    </div>
  `).join('');
  const sub = cart.reduce((s,c) => s + c.price * c.qty, 0);
  const ship = 120;
  summary.innerHTML = `
    <div class="cart-row"><span>Subtotal</span><span>₱${sub.toLocaleString()}</span></div>
    <div class="cart-row"><span>Shipping</span><span>₱${ship}</span></div>
    <div class="cart-row total"><span>Total</span><span>₱${(sub+ship).toLocaleString()}</span></div>
  `;
}
function updateQty(i, d) {
  cart[i].qty = Math.max(1, cart[i].qty + d);
  updateCartUI();
}
function showRemoveConfirm(i) {
  pendingRemoveIndex = i;
  document.getElementById('remove-confirm-overlay').classList.add('active');
}
function closeRemoveConfirm() {
  document.getElementById('remove-confirm-overlay').classList.remove('active');
  pendingRemoveIndex = null;
}
function confirmRemove() {
  if(pendingRemoveIndex !== null) {
    const name = cart[pendingRemoveIndex].name;
    cart.splice(pendingRemoveIndex, 1);
    updateCartUI();
    notify(`${name} removed from cart`);
  }
  closeRemoveConfirm();
}
 
// ── CART SIDEBAR ──
function openCart() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').classList.add('active');
}
function closeSidebars() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('search-sidebar').classList.remove('open');
  document.getElementById('mobile-nav').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}
document.getElementById('cart-btn').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeSidebars);
document.getElementById('overlay').addEventListener('click', closeSidebars);
document.getElementById('checkout-btn').addEventListener('click', () => {
  if(!cart.length) return;
  if(!currentUser) { notify('Please sign in to checkout'); openAuth(); return; }
  closeSidebars();
  openTransaction();
});
 
// ── SEARCH ──
function openSearch() {
  document.getElementById('search-sidebar').classList.add('open');
  setTimeout(() => document.getElementById('search-input').focus(), 300);
}
document.getElementById('search-btn').addEventListener('click', openSearch);
document.getElementById('search-close').addEventListener('click', () => {
  document.getElementById('search-sidebar').classList.remove('open');
});
document.getElementById('search-input').addEventListener('input', e => {
  const q = e.target.value.toLowerCase().trim();
  const results = document.getElementById('search-results');
  if(!q) { results.innerHTML = ''; return; }
  const found = products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  if(!found.length) {
    results.innerHTML = `<p style="font-family:'Space Mono',monospace;font-size:0.72rem;color:rgba(245,240,232,0.4);letter-spacing:0.1em;">No results for "${q}"</p>`;
    return;
  }
  results.innerHTML = found.map(p => `
    <div class="search-result-item" onclick="document.getElementById('search-sidebar').classList.remove('open');openProductModal(${p.id})">
      <img class="search-result-img" src="${p.img}" alt="${p.name}">
      <div class="search-result-info">
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-price">₱${p.price.toLocaleString()} · ${p.category}</div>
      </div>
    </div>
  `).join('');
});
 
// ── AUTH ──
function openAuth() {
  document.getElementById('auth-modal').classList.add('active');
}
function closeAuth() {
  document.getElementById('auth-modal').classList.remove('active');
}
document.getElementById('auth-btn').addEventListener('click', () => {
  if(currentUser) {
    if(currentUser.role === 'admin') { closeAuth(); openAdmin(); }
    else { notify(`Signed in as ${currentUser.name}`); }
  } else openAuth();
});
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach((b,i) => b.classList.toggle('active', (i===0&&tab==='login')||(i===1&&tab==='signup')));
  document.getElementById('tab-login').classList.toggle('active', tab==='login');
  document.getElementById('tab-signup').classList.toggle('active', tab==='signup');
}
function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  if(!email || !pass) { notify('Please fill in all fields'); return; }
  if(email === ADMIN_CREDS.email && pass === ADMIN_CREDS.password) {
    currentUser = {name:'Admin', email, role:'admin'};
    closeAuth();
    notify('Welcome back, Admin!');
    document.getElementById('auth-btn').title = 'Admin Panel';
    setTimeout(openAdmin, 400);
  } else if(email === USER_CREDS.email && pass === USER_CREDS.password) {
    currentUser = {name:'Maria Santos', email, role:'user'};
    closeAuth();
    notify(`Welcome back, Maria! 👋`);
    document.getElementById('auth-btn').title = 'Account';
  } else {
    notify('Invalid credentials. Try: user@maze.com / user123');
  }
}
function handleSignup() {
  const fn = document.getElementById('signup-fname').value.trim();
  const ln = document.getElementById('signup-lname').value.trim();
  const em = document.getElementById('signup-email').value.trim();
  const pw = document.getElementById('signup-pass').value;
  if(!fn || !ln || !em || !pw) { notify('Please fill in all fields'); return; }
  if(pw.length < 6) { notify('Password must be at least 6 characters'); return; }
  currentUser = {name:`${fn} ${ln}`, email:em, role:'user'};
  closeAuth();
  notify(`Account created! Welcome, ${fn}! 🎉`);
}
 
// ── MOBILE NAV ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobile-nav').classList.toggle('open');
  document.getElementById('overlay').classList.add('active');
});
function closeMobileNav() {
  document.getElementById('mobile-nav').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}
 
// ── VIDEO EVENTS ──
const video = document.getElementById('main-video');
const cover = document.getElementById('video-cover');
const playBtn = document.getElementById('play-btn');
const statusEl = document.getElementById('video-status');
playBtn.addEventListener('click', () => {
  video.play();
  cover.classList.add('hidden');
});
video.addEventListener('play', () => statusEl.textContent = '● Playing');
video.addEventListener('pause', () => statusEl.textContent = '● Paused');
video.addEventListener('ended', () => {
  cover.classList.remove('hidden');
  statusEl.textContent = '● Ended';
  notify('Lookbook video ended. Watch again?');
});
video.addEventListener('click', () => {
  if(video.paused) video.play();
  else video.pause();
});
 
// ── HOVER EVENT (already CSS-driven, here's JS enhancement) ──
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mouseenter', () => card.style.transition = 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)');
  card.addEventListener('mouseleave', () => card.style.transition = 'all 0.3s');
});
 
// ── FORM FORMAT ──
function formatCard(el) {
  let v = el.value.replace(/\D/g,'');
  v = v.match(/.{1,4}/g)?.join(' ') || v;
  el.value = v;
}
function formatExpiry(el) {
  let v = el.value.replace(/\D/g,'');
  if(v.length >= 2) v = v.slice(0,2) + ' / ' + v.slice(2);
  el.value = v;
}
 
// ── TRANSACTION ──
function openTransaction() {
  document.getElementById('transaction-page').classList.add('active');
  goToStep(1);
  renderTxnItems();
  renderTxnSummary();
}
function closeTransaction() {
  document.getElementById('transaction-page').classList.remove('active');
}
function goToStep(n) {
  for(let i=1;i<=4;i++) {
    const step = document.getElementById(`txn-step-${i}`);
    if(step) step.style.display = i===n ? 'block' : 'none';
    document.getElementById(`step-${i}-num`).className = 'step-num' + (i<n?' done':i===n?' active':'');
    document.getElementById(`step-${i}-label`).className = 'step-label' + (i===n?' active':'');
  }
  if(n===4) renderReview();
}
function renderTxnItems() {
  const el = document.getElementById('txn-items-list');
  el.innerHTML = cart.map((item,i) => `
    <div style="border:1px solid var(--border);padding:20px;border-radius:var(--radius);margin-bottom:16px;">
      <div style="display:flex;gap:14px;align-items:center;margin-bottom:16px;">
        <img src="${item.img}" style="width:60px;height:72px;object-fit:cover;border-radius:var(--radius);background:#e8e0d4;">
        <div>
          <div style="font-family:'Playfair Display',serif;font-size:1.05rem;font-weight:600;">${item.name}</div>
          <div style="font-family:'Space Mono',monospace;font-size:0.65rem;color:rgba(26,20,16,0.5);margin-top:4px;">₱${item.price.toLocaleString()}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div>
          <span class="option-label" style="display:block;margin-bottom:8px;">Color</span>
          <div style="display:flex;gap:8px;">
            ${item.colors.map(c => `<div style="width:26px;height:26px;border-radius:50%;background:${c};cursor:pointer;border:3px solid ${c===item.color?'var(--dark)':'transparent'}" onclick="updateCartColor(${i},'${c}',this)"></div>`).join('')}
          </div>
        </div>
        <div>
          <span class="option-label" style="display:block;margin-bottom:8px;">Size</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${item.sizes.map(s => `<button style="padding:5px 12px;border:1px solid ${s===item.size?'var(--dark)':'var(--border)'};background:${s===item.size?'var(--dark)':'none'};color:${s===item.size?'var(--cream)':'var(--dark)'};cursor:pointer;font-family:'Space Mono',monospace;font-size:0.65rem;border-radius:var(--radius);" onclick="updateCartSize(${i},'${s}',this)">${s}</button>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `).join('');
}
function updateCartColor(i, color, el) {
  cart[i].color = color;
  el.parentElement.querySelectorAll('div').forEach(d => d.style.borderColor = 'transparent');
  el.style.borderColor = 'var(--dark)';
  renderTxnSummary();
}
function updateCartSize(i, size, el) {
  cart[i].size = size;
  el.parentElement.querySelectorAll('button').forEach(b => {
    b.style.background = 'none'; b.style.color = 'var(--dark)'; b.style.borderColor = 'var(--border)';
  });
  el.style.background = 'var(--dark)'; el.style.color = 'var(--cream)'; el.style.borderColor = 'var(--dark)';
  renderTxnSummary();
}
function renderTxnSummary() {
  const itemsEl = document.getElementById('txn-summary-items');
  const totalsEl = document.getElementById('txn-summary-totals');
  itemsEl.innerHTML = cart.map(item => `
    <div class="summary-item">
      <img class="summary-item-img" src="${item.img}" alt="${item.name}">
      <div class="summary-item-info">
        <div class="summary-item-name">${item.name}</div>
        <div class="summary-item-meta">${item.size} · ${item.qty} pc${item.qty>1?'s':''}</div>
      </div>
      <div class="summary-item-price">₱${(item.price*item.qty).toLocaleString()}</div>
    </div>
  `).join('');
  const sub = cart.reduce((s,c) => s+c.price*c.qty, 0);
  const ship = getShipCost();
  totalsEl.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>₱${sub.toLocaleString()}</span></div>
    <div class="summary-row"><span>Shipping</span><span>₱${ship}</span></div>
    <div class="summary-row total"><span>Total</span><span>₱${(sub+ship).toLocaleString()}</span></div>
  `;
}
function getShipCost() {
  const m = document.getElementById('sh-method')?.value;
  if(m==='express') return 280;
  if(m==='overnight') return 450;
  return 120;
}
document.getElementById('sh-method')?.addEventListener('change', renderTxnSummary);
function selectPayment(el, method) {
  document.querySelectorAll('.pay-method').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  selectedPayMethod = method;
  document.getElementById('card-fields').style.display = method==='card' ? 'block' : 'none';
  document.getElementById('gcash-fields').style.display = method==='gcash' ? 'block' : 'none';
  document.getElementById('cod-fields').style.display = method==='cod' ? 'block' : 'none';
}
function renderReview() {
  const fname = document.getElementById('sh-fname').value || '—';
  const lname = document.getElementById('sh-lname').value || '—';
  const email = document.getElementById('sh-email').value || '—';
  const phone = document.getElementById('sh-phone').value || '—';
  const addr = document.getElementById('sh-addr').value || '—';
  const city = document.getElementById('sh-city').value || '—';
  const sub = cart.reduce((s,c) => s+c.price*c.qty,0);
  const ship = getShipCost();
  document.getElementById('review-content').innerHTML = `
    <div style="display:grid;gap:16px;">
      <div style="background:rgba(26,20,16,0.03);border:1px solid var(--border);padding:16px;border-radius:var(--radius);">
        <div style="font-family:'Space Mono',monospace;font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brown);margin-bottom:10px;">Shipping To</div>
        <div style="font-size:0.95rem;line-height:1.8;">
          <strong>${fname} ${lname}</strong><br>
          ${addr}, ${city}<br>
          📞 ${phone} · ✉️ ${email}
        </div>
      </div>
      <div style="background:rgba(26,20,16,0.03);border:1px solid var(--border);padding:16px;border-radius:var(--radius);">
        <div style="font-family:'Space Mono',monospace;font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brown);margin-bottom:10px;">Payment</div>
        <div style="font-size:0.95rem;">${selectedPayMethod === 'card' ? '💳 Credit Card' : selectedPayMethod === 'gcash' ? '📱 GCash' : '💵 Cash on Delivery'}</div>
      </div>
      <div style="background:rgba(26,20,16,0.03);border:1px solid var(--border);padding:16px;border-radius:var(--radius);">
        <div style="font-family:'Space Mono',monospace;font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brown);margin-bottom:10px;">Items (${cart.length})</div>
        ${cart.map(item => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(26,20,16,0.05);font-size:0.9rem;"><span>${item.name} × ${item.qty}</span><span>₱${(item.price*item.qty).toLocaleString()}</span></div>`).join('')}
        <div style="display:flex;justify-content:space-between;padding:10px 0 0;font-weight:700;font-family:'Space Mono',monospace;font-size:0.85rem;"><span>Total</span><span>₱${(sub+ship).toLocaleString()}</span></div>
      </div>
    </div>
  `;
}
function showOrderConfirm() {
  document.getElementById('order-confirm-overlay').classList.add('active');
}
function closeOrderConfirm() {
  document.getElementById('order-confirm-overlay').classList.remove('active');
}
function completeOrder() {
  closeOrderConfirm();
  const orderId = '#TMC-' + (10026 + Math.floor(Math.random()*100));
  const sub = cart.reduce((s,c) => s+c.price*c.qty,0);
  const ship = getShipCost();
  orders.unshift({id:orderId, customer:currentUser?.name||'Guest', product:cart[0]?.name+(cart.length>1?` +${cart.length-1} more`:''), total:`₱${(sub+ship).toLocaleString()}`, status:'pending', date:new Date().toISOString().slice(0,10)});
  cart = [];
  updateCartUI();
  renderAdminOrders();
  // Show success
  document.querySelector('.transaction-grid').innerHTML = `
    <div style="grid-column:1/-1;" class="order-success">
      <div class="success-icon">🎉</div>
      <div class="success-title">Order Placed!</div>
      <div class="success-num">${orderId}</div>
      <div class="success-sub">Thank you for your purchase! You'll receive a confirmation email soon. Your luxurious Maze piece is on its way.</div>
      <button class="btn-primary" onclick="closeTransaction()">Continue Shopping</button>
    </div>
  `;
  document.querySelector('.transaction-steps').style.display = 'none';
}
 
// ── ADMIN ──
function openAdmin() {
  if(!currentUser || currentUser.role !== 'admin') { notify('Admin access required'); return; }
  document.getElementById('admin-panel').classList.add('active');
  adminTab('dashboard');
}
function closeAdmin() {
  document.getElementById('admin-panel').classList.remove('active');
}
function adminTab(tab) {
  document.querySelectorAll('.admin-tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById(`admin-${tab}`)?.classList.add('active');
  document.querySelectorAll('.admin-nav-item').forEach(b => {
    if(b.textContent.toLowerCase().includes(tab)) b.classList.add('active');
  });
  // Refresh stats
  document.getElementById('stat-revenue').textContent = '₱' + (orders.reduce((s,o) => {
    const n = parseInt(o.total.replace(/[₱,]/g,''));
    return s + (isNaN(n) ? 0 : n);
  },0)).toLocaleString();
  document.getElementById('stat-orders').textContent = orders.length;
  document.getElementById('stat-products').textContent = products.length;
  if(tab==='products') renderAdminProducts();
  if(tab==='orders') renderAdminOrders();
  if(tab==='reports') generateReport();
}
function renderAdminDate() {
  const el = document.getElementById('admin-date');
  if(el) el.textContent = new Date().toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
}
function renderAdminProducts() {
  const t = document.getElementById('admin-products-table');
  if(!t) return;
  t.innerHTML = `
    <thead><tr>
      <th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Badge</th><th>Actions</th>
    </tr></thead>
    <tbody>
      ${products.map(p => `
        <tr>
          <td><img src="${p.img}" alt="${p.name}"></td>
          <td><strong>${p.name}</strong></td>
          <td><span class="badge badge-active">${p.category}</span></td>
          <td style="font-family:'Space Mono',monospace;font-size:0.82rem;">₱${p.price.toLocaleString()}</td>
          <td>${p.badge ? `<span class="badge ${p.badge==='new'?'badge-active':p.badge==='limited'?'badge-pending':'badge-out'}">${p.badge}</span>` : '—'}</td>
          <td><div class="action-btns">
            <button class="action-btn edit" onclick="openProductForm(${p.id})">Edit</button>
            <button class="action-btn del" onclick="showDelProduct(${p.id})">Delete</button>
          </div></td>
        </tr>
      `).join('')}
    </tbody>
  `;
}
function renderAdminOrders() {
  const t = document.getElementById('admin-orders-table');
  const rt = document.getElementById('recent-orders-table');
  const rows = orders.slice(0,8).map(o => `
    <tr>
      <td style="font-family:'Space Mono',monospace;font-size:0.75rem;color:var(--brown);">${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.product}</td>
      <td style="font-family:'Space Mono',monospace;font-size:0.8rem;">${o.total}</td>
      <td><span class="badge ${o.status==='delivered'?'badge-active':o.status==='pending'?'badge-pending':'badge-out'}">${o.status}</span></td>
      <td style="font-family:'Space Mono',monospace;font-size:0.7rem;color:rgba(26,20,16,0.4);">${o.date}</td>
    </tr>
  `).join('');
  const header = `<thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>${rows}</tbody>`;
  if(t) t.innerHTML = `<thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>${orders.map(o=>`<tr><td style="font-family:'Space Mono',monospace;font-size:0.75rem;color:var(--brown);">${o.id}</td><td>${o.customer}</td><td>${o.product}</td><td style="font-family:'Space Mono',monospace;font-size:0.8rem;">${o.total}</td><td><span class="badge ${o.status==='delivered'?'badge-active':o.status==='pending'?'badge-pending':'badge-out'}">${o.status}</span></td><td style="font-family:'Space Mono',monospace;font-size:0.7rem;color:rgba(26,20,16,0.4);">${o.date}</td></tr>`).join('')}</tbody>`;
  if(rt) rt.innerHTML = header;
}
function renderAdminUsers() {
  const t = document.getElementById('admin-users-table');
  if(!t) return;
  t.innerHTML = `
    <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Orders</th></tr></thead>
    <tbody>
      ${users.map(u => `
        <tr>
          <td><strong>${u.name}</strong></td>
          <td style="font-family:'Space Mono',monospace;font-size:0.75rem;">${u.email}</td>
          <td><span class="badge ${u.role==='Admin'?'badge-pending':'badge-active'}">${u.role}</span></td>
          <td style="font-family:'Space Mono',monospace;font-size:0.72rem;color:rgba(26,20,16,0.4);">${u.joined}</td>
          <td style="font-family:'Space Mono',monospace;font-size:0.8rem;">${u.orders}</td>
        </tr>
      `).join('')}
    </tbody>
  `;
}
function renderCatChart() {
  const el = document.getElementById('cat-chart');
  if(!el) return;
  const cats = ['Tote','Crossbody','Clutch','Backpack','Shoulder'];
  const vals = [42,28,18,35,22];
  const max = Math.max(...vals);
  el.innerHTML = cats.map((c,i) => `
    <div class="chart-bar-row">
      <div class="chart-bar-label">${c}</div>
      <div class="chart-bar-bg"><div class="chart-bar-fill" style="width:${(vals[i]/max*100)}%"></div></div>
      <div class="chart-bar-val">${vals[i]} sold</div>
    </div>
  `).join('');
}
 
// ── PRODUCT CRUD ──
function openProductForm(id) {
  const modal = document.getElementById('product-form-modal');
  if(id) {
    const p = products.find(x => x.id === id);
    if(!p) return;
    document.getElementById('product-form-title').textContent = 'Edit Product';
    document.getElementById('pf-id').value = p.id;
    document.getElementById('pf-name').value = p.name;
    document.getElementById('pf-cat').value = p.category;
    document.getElementById('pf-price').value = p.price;
    document.getElementById('pf-orig').value = p.origPrice || '';
    document.getElementById('pf-badge').value = p.badge || '';
    document.getElementById('pf-desc').value = p.desc;
    document.getElementById('pf-img').value = p.img;
    document.getElementById('pf-colors').value = p.colors.join(', ');
  } else {
    document.getElementById('product-form-title').textContent = 'Add New Product';
    document.getElementById('pf-id').value = '';
    document.getElementById('pf-name').value = '';
    document.getElementById('pf-cat').value = 'tote';
    document.getElementById('pf-price').value = '';
    document.getElementById('pf-orig').value = '';
    document.getElementById('pf-badge').value = '';
    document.getElementById('pf-desc').value = '';
    document.getElementById('pf-img').value = '';
    document.getElementById('pf-colors').value = '';
  }
  modal.classList.add('active');
}
function closeProductForm() {
  document.getElementById('product-form-modal').classList.remove('active');
}
function saveProduct() {
  const id = document.getElementById('pf-id').value;
  const name = document.getElementById('pf-name').value.trim();
  const cat = document.getElementById('pf-cat').value;
  const price = parseInt(document.getElementById('pf-price').value);
  const orig = document.getElementById('pf-orig').value ? parseInt(document.getElementById('pf-orig').value) : null;
  const badge = document.getElementById('pf-badge').value;
  const desc = document.getElementById('pf-desc').value.trim();
  const img = document.getElementById('pf-img').value.trim() || 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80';
  const colors = document.getElementById('pf-colors').value.split(',').map(c=>c.trim()).filter(Boolean);
  if(!name || !price) { notify('Name and price are required'); return; }
  if(id) {
    const idx = products.findIndex(p => p.id == id);
    if(idx > -1) {
      products[idx] = {...products[idx], name, category:cat, price, origPrice:orig, badge:badge||null, desc, img, colors:colors.length?colors:products[idx].colors};
      notify('Product updated ✓');
    }
  } else {
    const newId = Math.max(...products.map(p=>p.id)) + 1;
    products.push({id:newId, name, category:cat, price, origPrice:orig, badge:badge||null, colors:colors.length?colors:['#8B5E3C'], sizes:['S','M','L'], desc, img});
    notify('Product added ✓');
  }
  closeProductForm();
  renderProducts();
  renderAdminProducts();
  document.getElementById('stat-products').textContent = products.length;
}
function showDelProduct(id) {
  pendingDeleteId = id;
  document.getElementById('del-product-overlay').classList.add('active');
}
function closeDelProduct() {
  document.getElementById('del-product-overlay').classList.remove('active');
  pendingDeleteId = null;
}
function confirmDelProduct() {
  if(pendingDeleteId !== null) {
    products = products.filter(p => p.id !== pendingDeleteId);
    renderProducts();
    renderAdminProducts();
    document.getElementById('stat-products').textContent = products.length;
    notify('Product deleted');
  }
  closeDelProduct();
}
 
// ── REPORTS ──
function generateReport() {
  const el = document.getElementById('report-content');
  if(!el) return;
  const totalRev = orders.reduce((s,o) => { const n = parseInt(o.total.replace(/[₱,]/g,'')); return s+(isNaN(n)?0:n); },0);
  const delivered = orders.filter(o=>o.status==='delivered').length;
  const pending = orders.filter(o=>o.status==='pending').length;
  el.innerHTML = `
    <div class="report-header-info">
      <div class="report-info-box">
        <div class="report-info-label">Report Period</div>
        <div class="report-info-val">March 2026</div>
      </div>
      <div class="report-info-box">
        <div class="report-info-label">Generated On</div>
        <div class="report-info-val">${new Date().toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'})}</div>
      </div>
      <div class="report-info-box">
        <div class="report-info-label">Total Revenue</div>
        <div class="report-info-val">₱${totalRev.toLocaleString()}</div>
      </div>
      <div class="report-info-box">
        <div class="report-info-label">Total Orders</div>
        <div class="report-info-val">${orders.length} Orders</div>
      </div>
    </div>
    <div style="margin-top:20px;background:rgba(26,20,16,0.03);border:1px solid rgba(26,20,16,0.06);border-radius:var(--radius);overflow:hidden;">
      <table class="admin-table" style="width:100%;">
        <thead><tr><th>Metric</th><th>Value</th><th>Change</th></tr></thead>
        <tbody>
          <tr><td>Total Revenue</td><td style="font-family:'Space Mono',monospace;">₱${totalRev.toLocaleString()}</td><td style="color:#2d7a3a;font-family:'Space Mono',monospace;font-size:0.75rem;">↑ 18.3%</td></tr>
          <tr><td>Orders Delivered</td><td style="font-family:'Space Mono',monospace;">${delivered}</td><td style="color:#2d7a3a;font-family:'Space Mono',monospace;font-size:0.75rem;">↑ 10%</td></tr>
          <tr><td>Pending Orders</td><td style="font-family:'Space Mono',monospace;">${pending}</td><td style="color:var(--rust);font-family:'Space Mono',monospace;font-size:0.75rem;">Processing</td></tr>
          <tr><td>Active Products</td><td style="font-family:'Space Mono',monospace;">${products.length}</td><td style="font-family:'Space Mono',monospace;font-size:0.75rem;color:rgba(26,20,16,0.4);">No change</td></tr>
          <tr><td>Avg. Order Value</td><td style="font-family:'Space Mono',monospace;">₱${Math.round(totalRev/orders.length).toLocaleString()}</td><td style="color:#2d7a3a;font-family:'Space Mono',monospace;font-size:0.75rem;">↑ 5.2%</td></tr>
        </tbody>
      </table>
    </div>
    <div style="margin-top:16px;text-align:right;">
      <button class="add-product-btn" onclick="printReport()">🖨️ Print Report</button>
    </div>
  `;
}
function printReport() {
  notify('Opening print preview...');
  setTimeout(() => window.print(), 500);
}
 
// ── SCROLL REVEAL (initial trigger) ──
setTimeout(() => {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 60) el.classList.add('visible');
  });
}, 100);