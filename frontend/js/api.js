// ============================================
// ShopZone — API Client & Utilities
// ============================================

const API_BASE = '/api';

// Get stored auth token
function getToken() {
  const user = JSON.parse(localStorage.getItem('shopzone_user') || 'null');
  return user?.token || '';
}

// Generic fetch wrapper
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(url, { ...options, headers });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error.message);
    throw error;
  }
}

// Convenience methods
const api = {
  get: (endpoint) => apiRequest(endpoint),
  post: (endpoint, body) => apiRequest(endpoint, { method: 'POST', body: JSON.stringify(body) }),
  put: (endpoint, body) => apiRequest(endpoint, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (endpoint) => apiRequest(endpoint, { method: 'DELETE' })
};

// ── Toast Notification System ──
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span style="font-size:1.2rem">${icons[type] || 'ℹ'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ── Currency Helper ──
function getCurrency() {
  return localStorage.getItem('shopzone_currency') || 'INR';
}

function getCurrencySymbol(code) {
  const symbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£', AED: 'د.إ' };
  return symbols[code] || '₹';
}

function getCurrencyRate(code) {
  const rates = { INR: 1, USD: 0.012, EUR: 0.011, GBP: 0.0095, AED: 0.044 };
  return rates[code] || 1;
}

function formatPrice(priceINR) {
  const currency = getCurrency();
  const rate = getCurrencyRate(currency);
  const converted = Math.round(priceINR * rate * 100) / 100;
  return `${getCurrencySymbol(currency)}${converted.toLocaleString()}`;
}

// ── Auth Helper ──
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('shopzone_user') || 'null');
}

function isLoggedIn() {
  return !!getCurrentUser();
}

function isAdmin() {
  const user = getCurrentUser();
  return user?.role === 'admin';
}

function logout() {
  localStorage.removeItem('shopzone_user');
  window.location.href = '/';
}

// ── Local Cart (for guests) ──
function getLocalCart() {
  return JSON.parse(localStorage.getItem('shopzone_cart') || '[]');
}

function saveLocalCart(cart) {
  localStorage.setItem('shopzone_cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToLocalCart(product, quantity = 1, variant = '') {
  const cart = getLocalCart();
  const existing = cart.find(i => i.productId === product._id && i.variant === variant);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || '',
      quantity,
      variant,
      slug: product.slug
    });
  }
  saveLocalCart(cart);
  showToast(`${product.name} added to cart!`, 'success');
}

function removeFromLocalCart(index) {
  const cart = getLocalCart();
  cart.splice(index, 1);
  saveLocalCart(cart);
}

function updateLocalCartQty(index, qty) {
  const cart = getLocalCart();
  if (qty <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = qty;
  }
  saveLocalCart(cart);
}

function getCartCount() {
  const cart = getLocalCart();
  return cart.reduce((sum, i) => sum + i.quantity, 0);
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = getCartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ── Star Rating HTML ──
function renderStars(rating, interactive = false) {
  let html = '<div class="stars">';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star ${i <= rating ? 'filled' : ''}" data-value="${i}" ${interactive ? 'onclick="setRating(' + i + ')"' : ''}>★</span>`;
  }
  html += '</div>';
  return html;
}

// ── Discount % ──
function calcDiscount(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

// ── Product Card HTML ──
function productCardHTML(product) {
  const discount = calcDiscount(product.price, product.compareAtPrice);
  let badge = '';
  if (product.stock <= 3 && product.stock > 0) badge = '<span class="badge badge-low-stock">Only ' + product.stock + ' left!</span>';
  else if (discount >= 30) badge = '<span class="badge badge-sale">' + discount + '% OFF</span>';
  else if (product.featured) badge = '<span class="badge badge-featured">★ Featured</span>';

  return `
    <div class="card" onclick="window.location.href='/pages/product.html?slug=${product.slug}'">
      <div class="card-img-wrapper">
        ${badge}
        <img class="card-img" src="${product.images?.[0] || 'https://via.placeholder.com/400x300?text=Product'}" alt="${product.name}" loading="lazy">
      </div>
      <div class="card-body">
        <div class="card-category">${product.category}</div>
        <h3 class="card-title">${product.name}</h3>
        <div class="card-rating">
          ${renderStars(product.ratings)}
          <span class="count">(${product.numReviews || 0})</span>
        </div>
        <div class="card-price">
          <span class="current">${formatPrice(product.price)}</span>
          ${product.compareAtPrice > product.price ? `<span class="original">${formatPrice(product.compareAtPrice)}</span>` : ''}
          ${discount > 0 ? `<span class="discount">${discount}% OFF</span>` : ''}
        </div>
        <button class="btn btn-primary btn-sm btn-block mt-sm" onclick="event.stopPropagation(); addToLocalCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  `;
}

// Export for use
window.api = api;
window.showToast = showToast;
window.formatPrice = formatPrice;
window.getCurrentUser = getCurrentUser;
window.isLoggedIn = isLoggedIn;
window.isAdmin = isAdmin;
window.logout = logout;
window.getLocalCart = getLocalCart;
window.addToLocalCart = addToLocalCart;
window.removeFromLocalCart = removeFromLocalCart;
window.updateLocalCartQty = updateLocalCartQty;
window.getCartCount = getCartCount;
window.updateCartBadge = updateCartBadge;
window.renderStars = renderStars;
window.productCardHTML = productCardHTML;
window.getCurrency = getCurrency;
window.calcDiscount = calcDiscount;
