# 🛍️ Trendor — Branded Style. Better Value.

A premium clothing e-commerce frontend built with React + Vite + Tailwind CSS.

---

## 📦 Tech Stack

- **React 18** with functional components and hooks
- **Vite 5** for lightning-fast development
- **Tailwind CSS 3** for styling
- **React Context API** for cart & admin state management
- **Mock JSON data** — no backend required

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Open in Browser

```
http://localhost:5173
```

### 4. Build for Production

```bash
npm run build
```

---

## 🗂️ Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Navbar.jsx     # Navigation bar with cart icon
│   ├── Footer.jsx     # Site footer
│   └── ProductCard.jsx # Product card + skeleton
│
├── pages/             # Customer-facing pages
│   ├── HomePage.jsx   # Landing page with hero, categories, etc.
│   └── ShopPages.jsx  # Products, NewArrivals, ProductDetail, Cart
│
├── admin/             # Admin dashboard pages
│   └── AdminPages.jsx # Login, Dashboard, AddProduct, ManageProducts
│
├── context/           # React Context providers
│   ├── CartContext.jsx # Cart state & reducer
│   └── AdminContext.jsx # Admin state & auth
│
├── data/
│   └── products.js    # Mock product data (12 items)
│
├── utils/
│   └── helpers.js     # formatPrice, calcDiscount, truncate
│
├── App.jsx            # Root component + routing logic
├── main.jsx           # Entry point
└── index.css          # Tailwind directives + global styles
```

---

## 🔑 Admin Access

Navigate to the Admin panel via the "Admin" link in the navbar.

| Credential | Value |
|---|---|
| Email | `admin@trendor.id` |
| Password | `admin123` |

### Admin Features:
- **Dashboard** — Stats overview + recent products
- **Add Product** — Form to add new products (stored in React state)
- **Manage Products** — Table with edit and delete functionality

---

## 🛒 User Features

| Page | Description |
|---|---|
| **Home** | Hero, Categories, Featured, Promo Banner, New Arrivals |
| **Products** | Filter by category, sort by price/newest, search |
| **New Arrivals** | Filtered new items grid |
| **Product Detail** | Gallery, size selector, add to cart, related products |
| **Cart** | Quantity controls, remove items, order summary, free shipping threshold |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary | `#0f1e3c` (Dark Navy Blue) |
| Secondary | `#1a3a6e` (Deep Blue) |
| Accent | `#3b82f6` (Blue 500) |
| Background | `#f9fafb` (Gray 50) |
| Font (Display) | Playfair Display |
| Font (Body) | DM Sans |

---

## 📝 Notes

- All product data is stored in `/src/data/products.js` as mock data
- Cart state persists within the session (React state only, no localStorage)
- Admin product additions are stored in React state (resets on page reload)
- No payment gateway is implemented — checkout button is UI only
