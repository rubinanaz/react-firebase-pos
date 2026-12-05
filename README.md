# QuickPOS – React & Firebase Point of Sale System

A modern Point of Sale (POS) web app for small retail stores. It handles sales, inventory, customers and suppliers in real time, built with **React**, **Firebase** and **Tailwind CSS**.

🔗 **Live Demo:** [rubina-pos-system.web.app](https://rubina-pos-system.web.app)

---

## ✨ Features

- 🛒 Fast checkout screen with cart, tax and printable receipts
- 📦 Product and category management
- 📊 Inventory tracking with low-stock alerts
- 👥 Customer and supplier records
- 🧾 Transaction history that cannot be edited or deleted
- ⚙️ Store settings: name, tax rate, currency and receipt layout
- 🔐 Secure login with Firebase Authentication
- ⚡ Real-time sync with Cloud Firestore
- 📱 Responsive layout for desktop and tablet

## 🛠️ Tech Stack

| Category  | Technology                         |
|-----------|------------------------------------|
| Frontend  | React 18, React Router, JavaScript |
| Styling   | Tailwind CSS                       |
| Build     | Vite                               |
| Backend   | Firebase Authentication, Firestore |
| Hosting   | Firebase Hosting                   |

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rubinanaz/react-firebase-pos.git
cd react-firebase-pos
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add environment variables

Copy `.env.example` to `.env` and fill in your Firebase project config.

### 4. Create a user

In Firebase Console, go to **Authentication → Users → Add user** and create the account you will log in with.

### 5. Run locally

```bash
npm run dev
```

### 6. Build and deploy

```bash
npm run build
firebase deploy
```

## 📁 Project Structure

```
src/
├── components/   # POS, inventory, customers, suppliers, settings UI
├── context/      # Auth, cart, data and settings state
├── pages/        # App pages
├── services/     # Firestore helpers
├── lib/          # Firebase setup
└── utils/        # Formatting helpers
```

## 🔒 Security

- Firebase config is kept in `.env` and never committed.
- Firestore rules allow access only to signed-in users.
- Sales transactions are write-once: they cannot be edited or deleted.

## 📄 License

This project is available for portfolio and learning purposes.
