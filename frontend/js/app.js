// ============================================
// ShopZone — Global App Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFooter();
  initWhatsApp();
  updateCartBadge();
  initCurrencySelector();
});

function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const user = getCurrentUser();
  const cartCount = getCartCount();

  nav.innerHTML = `
    <div class="container flex-between">
      <a href="/" class="navbar-brand">⚡ ShopZone</a>
      <nav class="navbar-nav" id="nav-links">
        <a href="/">Home</a>
        <a href="/pages/shop.html">Shop</a>
        ${user ? `<a href="/pages/profile.html">My Orders</a>` : ''}
        ${user?.role === 'admin' ? `<a href="/pages/admin/dashboard.html">Admin</a>` : ''}
      </nav>
      <div class="navbar-actions">
        <select class="currency-select" id="currency-switcher" onchange="switchCurrency(this.value)">
          <option value="INR">🇮🇳 INR</option>
          <option value="USD">🇺🇸 USD</option>
          <option value="EUR">🇪🇺 EUR</option>
          <option value="GBP">🇬🇧 GBP</option>
        </select>
        <a href="/pages/cart.html" class="navbar-icon" title="Cart">
          🛒 <span class="cart-badge" style="display:${cartCount > 0 ? 'flex' : 'none'}">${cartCount}</span>
        </a>
        ${user
          ? `<div class="flex gap-sm" style="align-items:center">
              <a href="/pages/profile.html" class="navbar-icon" title="Profile">👤</a>
              <button class="btn btn-sm btn-secondary" onclick="logout()">Logout</button>
            </div>`
          : `<a href="/pages/login.html" class="btn btn-sm btn-primary">Login</a>`
        }
        <button class="nav-toggle" onclick="toggleMobileNav()" aria-label="Menu">☰</button>
      </div>
    </div>
  `;

  // Set active nav link
  const currentPath = window.location.pathname;
  nav.querySelectorAll('.navbar-nav a').forEach(a => {
    if (a.getAttribute('href') === currentPath) a.classList.add('active');
  });

  // Set currency selector
  const switcher = document.getElementById('currency-switcher');
  if (switcher) switcher.value = getCurrency();
}

function toggleMobileNav() {
  document.getElementById('nav-links')?.classList.toggle('active');
}

function switchCurrency(code) {
  localStorage.setItem('shopzone_currency', code);
  window.location.reload();
}

function initCurrencySelector() {
  const switcher = document.getElementById('currency-switcher');
  if (switcher) switcher.value = getCurrency();
}

function initFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;

  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">⚡ ShopZone</div>
          <p class="footer-desc">Your one-stop destination for premium products at unbeatable prices. Fast shipping, secure payments, and 24/7 customer support.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/pages/shop.html">Shop</a></li>
            <li><a href="/pages/cart.html">Cart</a></li>
            <li><a href="/pages/profile.html">My Account</a></li>
          </ul>
        </div>
        <div>
          <h4>Categories</h4>
          <ul>
            <li><a href="/pages/shop.html?category=Electronics">Electronics</a></li>
            <li><a href="/pages/shop.html?category=Clothing">Clothing</a></li>
            <li><a href="/pages/shop.html?category=Home">Home & Living</a></li>
            <li><a href="/pages/shop.html?category=Accessories">Accessories</a></li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Returns & Refunds</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} ShopZone. All rights reserved. Built with ❤️ for the best shopping experience.</p>
      </div>
    </div>
  `;
}

function initWhatsApp() {
  const existing = document.querySelector('.whatsapp-float');
  if (existing) return;

  const whatsapp = document.createElement('a');
  whatsapp.href = 'https://wa.me/919999999999?text=Hi!%20I%20need%20help%20with%20my%20order';
  whatsapp.target = '_blank';
  whatsapp.className = 'whatsapp-float';
  whatsapp.title = 'Chat with us on WhatsApp';
  whatsapp.innerHTML = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
  document.body.appendChild(whatsapp);
}
