# ⚡ ShopZone — Shopify-like Dropshipping eCommerce Platform

A full-stack eCommerce platform built with Node.js, Express, MongoDB, and vanilla HTML/CSS/JS. Features a premium dark-mode UI, admin dashboard, payment integration stubs, and all the tools needed to run a real online store.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ — [Download](https://nodejs.org/)
- **MongoDB** — [Install locally](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

### Installation

```bash
# 1. Navigate to project
cd shopify/backend

# 2. Install dependencies
npm install

# 3. Configure environment
# Edit .env with your MongoDB URI and other settings

# 4. Seed database with demo data
npm run seed

# 5. Start the server
npm start
```

➡️ Open **http://localhost:5000** in your browser

---

## 📋 Demo Accounts

| Role     | Email                | Password     |
|----------|---------------------|-------------|
| Admin    | admin@shopzone.com  | admin123    |
| Customer | john@example.com    | password123 |

## 🎟️ Demo Coupons

| Code       | Discount        | Min Purchase |
|------------|----------------|-------------|
| WELCOME10  | 10% off        | ₹500        |
| FLAT200    | ₹200 off       | ₹1,000      |
| MEGA25     | 25% off        | ₹2,000      |

---

## 🏗️ Project Structure

```
shopify/
├── backend/
│   ├── config/db.js            # MongoDB connection
│   ├── controllers/            # Route handler logic
│   │   ├── authController.js   # Register, login, profile
│   │   ├── productController.js # CRUD, search, filter
│   │   ├── cartController.js   # Cart operations
│   │   ├── orderController.js  # Order lifecycle
│   │   ├── reviewController.js # Ratings & reviews
│   │   ├── couponController.js # Coupon validation
│   │   ├── adminController.js  # Analytics & user mgmt
│   │   ├── shippingController.js # Shipping calculator
│   │   └── paymentController.js  # Stripe/Razorpay stubs
│   ├── middleware/
│   │   ├── auth.js             # JWT verify + isAdmin
│   │   └── errorHandler.js     # Global error handler
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js, Product.js, Order.js
│   │   ├── Cart.js, Review.js, Coupon.js
│   ├── routes/                 # Express routers (9 files)
│   ├── utils/
│   │   ├── email.js            # Nodemailer templates
│   │   └── currency.js         # Multi-currency rates
│   ├── seed.js                 # Database seeder
│   ├── server.js               # Express entry point
│   └── .env                    # Environment config
├── frontend/
│   ├── css/style.css           # Complete design system
│   ├── js/
│   │   ├── api.js              # API client, cart, utils
│   │   └── app.js              # Navbar, footer, WhatsApp
│   ├── pages/
│   │   ├── shop.html           # Product listing + filters
│   │   ├── product.html        # Product detail + reviews
│   │   ├── cart.html           # Shopping cart
│   │   ├── checkout.html       # Checkout flow
│   │   ├── login.html          # Login
│   │   ├── register.html       # Signup
│   │   ├── profile.html        # User account + orders
│   │   ├── order-success.html  # Order confirmation
│   │   └── admin/
│   │       ├── dashboard.html  # Analytics dashboard
│   │       ├── products.html   # Product management
│   │       ├── orders.html     # Order management
│   │       └── users.html      # User management
│   └── index.html              # Home page
└── README.md
```

---

## 🛠️ API Endpoints

| Method | Endpoint                    | Auth  | Description                    |
|--------|----------------------------|-------|-------------------------------|
| POST   | `/api/auth/register`        | —     | Create account                |
| POST   | `/api/auth/login`           | —     | Login, get JWT                |
| GET    | `/api/auth/profile`         | ✓     | Get user profile              |
| PUT    | `/api/auth/profile`         | ✓     | Update profile                |
| POST   | `/api/auth/address`         | ✓     | Add saved address             |
| GET    | `/api/products`             | —     | List (filter/search/paginate) |
| GET    | `/api/products/categories`  | —     | Get categories                |
| GET    | `/api/products/:slug`       | —     | Product by slug               |
| POST   | `/api/products`             | Admin | Create product                |
| PUT    | `/api/products/:id`         | Admin | Update product                |
| DELETE | `/api/products/:id`         | Admin | Delete product                |
| GET    | `/api/cart`                 | ✓     | Get cart                      |
| POST   | `/api/cart/add`             | ✓     | Add to cart                   |
| POST   | `/api/orders`               | ✓     | Place order                   |
| GET    | `/api/orders/my`            | ✓     | My orders                     |
| POST   | `/api/reviews/:productId`   | ✓     | Add review                    |
| GET    | `/api/reviews/:productId`   | —     | Get reviews                   |
| POST   | `/api/coupons/validate`     | ✓     | Validate coupon               |
| GET    | `/api/admin/stats`          | Admin | Dashboard analytics           |
| GET    | `/api/currencies`           | —     | Supported currencies          |

---

## 💳 Payment Integration

Payment gateways are implemented as **test-mode stubs**: the checkout flow works end-to-end but no real charges are made. To go live:

1. Get your API keys from [Stripe](https://stripe.com) or [Razorpay](https://razorpay.com)
2. Update `.env` with real keys
3. Uncomment the real integration code in `paymentController.js`

---

## 🌍 Deployment

### Option 1: Railway / Render
1. Push to GitHub
2. Connect repo to Railway/Render
3. Set environment variables
4. Deploy

### Option 2: VPS (DigitalOcean, AWS EC2)
```bash
# Install Node.js & MongoDB
# Clone repo
npm install --prefix backend
npm run seed --prefix backend
npm start --prefix backend
# Use nginx as reverse proxy for port 5000
```

### Option 3: Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY backend/ ./backend/
COPY frontend/ ./frontend/
WORKDIR /app/backend
RUN npm install
EXPOSE 5000
CMD ["node", "server.js"]
```

---

## ✨ Features

- 🛍️ **Storefront**: Home, Shop, Product Detail, Cart, Checkout
- 👤 **Auth**: JWT login/signup, profile, saved addresses
- 💳 **Payments**: Stripe + Razorpay + COD (stubs)
- 📦 **Orders**: Full lifecycle tracking, email notifications
- ⭐ **Reviews**: Star ratings + comments
- 🎟️ **Coupons**: Percent/fixed discounts with validation
- 📊 **Admin**: Dashboard, product/order/user management
- 🌍 **Multi-Currency**: INR, USD, EUR, GBP
- 💬 **WhatsApp**: Floating chat button
- 🔍 **SEO**: Meta tags, semantic HTML, clean URLs
- 📱 **Responsive**: Mobile-first design

---

Built with ❤️ by ShopZone
