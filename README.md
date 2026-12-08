# 🛒 ToShop

**ToShop** is a modern PC hardware and accessories e-commerce website built with React and Tailwind CSS.

The project provides a complete shopping experience, including product browsing, smart PC assembly, a magazine section, user accounts, and role-based management dashboards.

## ✨ Features

### 🛍️ Online Store
- Browse PC components and accessories.
- View detailed product information.
- Search and explore product categories.
- Shopping cart management.
- Discount codes and price calculations.
- Product availability and inventory information.

### 🖥️ Smart PC Builder
- Interactive PC assembly interface.
- Select compatible hardware components.
- Build a custom PC configuration.
- View the selected components and total price.

### 📰 ToShop Magazine
- Technology and hardware articles.
- Magazine content and customer reviews.
- Frequently asked questions.

### 👤 User Dashboard
- Account overview.
- Profile management.
- Order history and order tracking.
- Address management.
- Favorite products.
- Notifications.
- Account security settings.

### ⚙️ Admin Dashboard
- Product management.
- Inventory management.
- User management.
- Order management.
- Discount and coupon management.
- Magazine article management.
- Customer review management.

### 👑 Owner Dashboard
- All administrative features.
- Admin account management.
- Sales reports and statistics.
- Store configuration.
- Management of administrative permissions.

### 🎨 Interface & Design
- Yellow, white, and black color palette.
- Light and dark themes.
- Responsive layout.
- RTL support for Persian content.
- Consistent buttons and UI components.
- Interactive product sliders and navigation.

## 🛠️ Technologies

- **React 18** – Frontend library.
- **Vite 6** – Development server and build tool.
- **Tailwind CSS 4** – Styling and responsive design.
- **React Router 6** – Client-side routing.
- **Lucide React** – Icon library.
- **LocalStorage** – Local data persistence.

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/toshop.git
```

Navigate to the project directory:

```bash
cd toshop
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Production Build

To generate a production-ready build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```text
toshop/
├── public/
│   └── images/
│       ├── products/
│       ├── avatars/
│       ├── games/
│       ├── hero/
│       └── slots/
│
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductRow.jsx
│   │   ├── HeroCarousel.jsx
│   │   └── ...
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   │
│   ├── data/
│   │   ├── products.json
│   │   ├── categories.json
│   │   ├── home.json
│   │   ├── site.json
│   │   ├── assemble.json
│   │   ├── mag.json
│   │   └── about.json
│   │
│   ├── lib/
│   │   ├── data.js
│   │   └── format.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── Product.jsx
│   │   ├── Cart.jsx
│   │   ├── Assemble.jsx
│   │   ├── Mag.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Auth.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── vite.config.js
```

## 🔐 Demo Accounts

The project includes demonstration accounts for testing different dashboard roles.

| Role | Email | Password |
|---|---|---|
| Owner | owner@toshop.local | owner123 |
| Admin | admin@toshop.local | admin123 |

Regular users can create an account through the registration page.

**Note:** These are demonstration credentials and must not be used in a production environment.

## 💾 Data Storage

The current version uses JSON files for initial website content and browser LocalStorage for user sessions and locally managed data.

No production backend or external database is currently connected.

Authentication and role management are implemented on the frontend for demonstration purposes. A secure backend is required before using the application as a real commercial store.

## 🔮 Future Improvements

- Backend API integration.
- Database integration.
- Secure server-side authentication and authorization.
- Online payment gateway.
- Real-time order tracking.
- Product and hardware compatibility validation.
- Advanced analytics and reporting.
- Image upload and product management.

## 📄 License

This project is developed as a personal web development project.

---

**ToShop — Everything You Need for Your Setup.**