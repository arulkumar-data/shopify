const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Product = require('./models/Product');
const Coupon = require('./models/Coupon');

const connectDB = require('./config/db');

const products = [
  {
    name: 'Wireless Bluetooth Earbuds Pro',
    description: 'Premium wireless earbuds with active noise cancellation, 30-hour battery life, and crystal-clear sound. IPX5 water resistant with touch controls.',
    price: 2999,
    compareAtPrice: 5999,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=500'],
    variants: [{ name: 'Color', options: ['Black', 'White', 'Navy'] }],
    stock: 45,
    featured: true,
    tags: ['wireless', 'earbuds', 'bluetooth', 'bestseller']
  },
  {
    name: 'Smart Fitness Watch Ultra',
    description: 'Advanced smartwatch with heart rate monitoring, GPS tracking, sleep analysis, and 100+ workout modes. 14-day battery life with AMOLED display.',
    price: 4499,
    compareAtPrice: 8999,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'],
    variants: [{ name: 'Size', options: ['40mm', '44mm'] }, { name: 'Color', options: ['Black', 'Silver', 'Rose Gold'] }],
    stock: 30,
    featured: true,
    tags: ['watch', 'fitness', 'smart', 'trending']
  },
  {
    name: 'Premium Cotton T-Shirt',
    description: 'Ultra-soft 100% organic cotton t-shirt. Pre-shrunk, breathable fabric with reinforced stitching for lasting comfort.',
    price: 799,
    compareAtPrice: 1499,
    category: 'Clothing',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
    variants: [{ name: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] }, { name: 'Color', options: ['White', 'Black', 'Gray', 'Navy'] }],
    stock: 150,
    featured: true,
    tags: ['tshirt', 'cotton', 'casual']
  },
  {
    name: 'Leather Crossbody Bag',
    description: 'Handcrafted genuine leather crossbody bag with adjustable strap, multiple compartments, and premium brass hardware.',
    price: 3499,
    compareAtPrice: 6999,
    category: 'Accessories',
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500'],
    variants: [{ name: 'Color', options: ['Brown', 'Black', 'Tan'] }],
    stock: 25,
    featured: true,
    tags: ['bag', 'leather', 'premium']
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: '360° surround sound Bluetooth speaker with deep bass. Waterproof IPX7, 24-hour playtime, and built-in microphone for calls.',
    price: 1999,
    compareAtPrice: 3999,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500'],
    variants: [{ name: 'Color', options: ['Black', 'Blue', 'Red', 'Green'] }],
    stock: 60,
    featured: false,
    tags: ['speaker', 'bluetooth', 'portable']
  },
  {
    name: 'Minimalist Desk Lamp',
    description: 'Modern LED desk lamp with touch dimming, 3 color temperatures, and wireless phone charging base. Sleek aluminum design.',
    price: 2499,
    compareAtPrice: 4499,
    category: 'Home',
    images: ['https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=500'],
    variants: [{ name: 'Color', options: ['White', 'Black', 'Gold'] }],
    stock: 35,
    featured: true,
    tags: ['lamp', 'desk', 'led', 'modern']
  },
  {
    name: 'Running Shoes Air Max',
    description: 'Lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole. Perfect for daily runs.',
    price: 3999,
    compareAtPrice: 6999,
    category: 'Footwear',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
    variants: [{ name: 'Size', options: ['7', '8', '9', '10', '11'] }, { name: 'Color', options: ['Red', 'Black', 'White'] }],
    stock: 40,
    featured: true,
    tags: ['shoes', 'running', 'sports']
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Double-wall vacuum insulated water bottle. Keeps drinks cold 24hrs or hot 12hrs. BPA-free, leak-proof lid.',
    price: 699,
    compareAtPrice: 1299,
    category: 'Home',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500'],
    variants: [{ name: 'Size', options: ['500ml', '750ml', '1L'] }, { name: 'Color', options: ['Silver', 'Black', 'Blue', 'Rose'] }],
    stock: 200,
    featured: false,
    tags: ['bottle', 'water', 'eco']
  },
  {
    name: 'Wireless Charging Pad',
    description: 'Ultra-slim 15W fast wireless charger compatible with all Qi-enabled devices. LED indicator, anti-slip base, overheat protection.',
    price: 899,
    compareAtPrice: 1799,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500'],
    variants: [{ name: 'Color', options: ['Black', 'White'] }],
    stock: 80,
    featured: false,
    tags: ['charger', 'wireless', 'phone']
  },
  {
    name: 'Casual Denim Jacket',
    description: 'Classic fit denim jacket with washed finish. Button closure, chest pockets, and adjustable waist tabs. Perfect for layering.',
    price: 2499,
    compareAtPrice: 4999,
    category: 'Clothing',
    images: ['https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500'],
    variants: [{ name: 'Size', options: ['S', 'M', 'L', 'XL'] }, { name: 'Color', options: ['Light Blue', 'Dark Blue', 'Black'] }],
    stock: 3,
    featured: false,
    tags: ['jacket', 'denim', 'casual', 'lowstock']
  },
  {
    name: 'Aromatherapy Essential Oil Set',
    description: 'Set of 8 pure essential oils: Lavender, Eucalyptus, Peppermint, Tea Tree, Lemon, Orange, Rosemary & Frankincense. 10ml each.',
    price: 1299,
    compareAtPrice: 2499,
    category: 'Home',
    images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500'],
    variants: [],
    stock: 55,
    featured: false,
    tags: ['essential-oils', 'aromatherapy', 'wellness']
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with Cherry MX switches, N-key rollover, programmable macros, and detachable wrist rest.',
    price: 5999,
    compareAtPrice: 9999,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500'],
    variants: [{ name: 'Switch', options: ['Blue', 'Red', 'Brown'] }],
    stock: 20,
    featured: true,
    tags: ['keyboard', 'gaming', 'mechanical', 'rgb']
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Extra thick 6mm eco-friendly TPE yoga mat. Non-slip surface, alignment lines, carrying strap included. 183cm x 61cm.',
    price: 1499,
    compareAtPrice: 2999,
    category: 'Sports',
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500'],
    variants: [{ name: 'Color', options: ['Purple', 'Blue', 'Green', 'Pink'] }],
    stock: 70,
    featured: false,
    tags: ['yoga', 'mat', 'fitness', 'eco']
  },
  {
    name: 'Noise Cancelling Headphones',
    description: 'Over-ear wireless headphones with adaptive noise cancellation, 40mm drivers, and 35-hour battery. Foldable design with premium padding.',
    price: 7999,
    compareAtPrice: 14999,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
    variants: [{ name: 'Color', options: ['Black', 'Silver', 'Midnight Blue'] }],
    stock: 15,
    featured: true,
    tags: ['headphones', 'noise-cancelling', 'premium', 'bestseller']
  },
  {
    name: 'Slim Fit Chino Pants',
    description: 'Modern slim-fit chino pants with stretch fabric for ultimate comfort. Flat front, zip fly, and tailored through the leg.',
    price: 1799,
    compareAtPrice: 3499,
    category: 'Clothing',
    images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500'],
    variants: [{ name: 'Size', options: ['28', '30', '32', '34', '36'] }, { name: 'Color', options: ['Khaki', 'Navy', 'Olive', 'Black'] }],
    stock: 90,
    featured: false,
    tags: ['pants', 'chino', 'slim-fit']
  },
  {
    name: 'Ceramic Pour Over Coffee Set',
    description: 'Artisan ceramic pour-over coffee dripper set with thermal carafe, reusable filter, and bamboo stand. Makes 4 cups.',
    price: 1999,
    compareAtPrice: 3499,
    category: 'Home',
    images: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500'],
    variants: [{ name: 'Color', options: ['White', 'Charcoal', 'Sage'] }],
    stock: 2,
    featured: false,
    tags: ['coffee', 'ceramic', 'pour-over', 'lowstock']
  }
];

const coupons = [
  { code: 'WELCOME10', discountType: 'percent', value: 10, minPurchase: 500, expiresAt: new Date('2027-12-31'), isActive: true },
  { code: 'FLAT200', discountType: 'fixed', value: 200, minPurchase: 1000, expiresAt: new Date('2027-12-31'), isActive: true },
  { code: 'MEGA25', discountType: 'percent', value: 25, minPurchase: 2000, maxUses: 100, expiresAt: new Date('2027-06-30'), isActive: true }
];

const seedDB = async () => {
  try {
    await connectDB();
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Coupon.deleteMany({});

    console.log('👤 Creating admin user...');
    await User.create({
      name: 'Admin',
      email: 'admin@shopzone.com',
      password: 'admin123',
      role: 'admin'
    });

    console.log('👤 Creating demo customer...');
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'customer',
      addresses: [{
        fullName: 'John Doe',
        phone: '9876543210',
        street: '123 Main Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001',
        country: 'India',
        isDefault: true
      }]
    });

    console.log('📦 Seeding products...');
    await Product.insertMany(products);

    console.log('🎟️  Seeding coupons...');
    await Coupon.insertMany(coupons);

    console.log('\n✅ Database seeded successfully!');
    console.log('─────────────────────────────────');
    console.log('  Admin: admin@shopzone.com / admin123');
    console.log('  Customer: john@example.com / password123');
    console.log('  Products: ' + products.length);
    console.log('  Coupons: WELCOME10, FLAT200, MEGA25');
    console.log('─────────────────────────────────\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
