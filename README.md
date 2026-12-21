# ForkFlow – Restaurant Management System (Client) 🍽️

A responsive restaurant management web application built with **React**, **Vite**, **Tailwind CSS**, **DaisyUI**, and **Firebase Authentication**. Users can browse dishes, search foods, view food details, place orders, and manage their own added foods and orders.

---

## 🔗 Live Backend API

- **Backend URL:** `https://resturent-server-omega.vercel.app`
- **Backend Repo:** [resturent-server](https://github.com/Pullock4981/resturent-server)

---

## 🔑 Key Features

- 🔐 **Firebase Authentication** (Email/Password & Google Sign-In)
- 🍔 **Browse & Search Foods** with stock & ownership indicators
- 🛒 **Purchase & Order Management** (place, view, and delete orders)
- ➕ **Add & Update Foods** (authenticated users)
- 🖼️ **Food Gallery** with Lightbox preview
- 🌗 **Light / Dark Theme Toggle**
- 🌈 **Modern UI** built with Tailwind CSS, DaisyUI, Framer Motion, SweetAlert2 & React Hot Toast

---

## 🛠️ Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**
- A **Firebase** project with Email/Password and Google authentication enabled
- Running **Backend Server** (local `http://localhost:3000` or deployed `https://resturent-server-omega.vercel.app`)

---

## 🚀 Local Setup Guide

### 1. Clone the repository

```bash
git clone https://github.com/Pullock4981/resturant-app-client-side.git
cd resturant-app-client-side
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root of the client directory and add your Firebase Web App credentials:

```env
VITE_apiKey=your_firebase_api_key
VITE_authDomain=your_project_id.firebaseapp.com
VITE_projectId=your_project_id
VITE_storageBucket=your_project_id.firebasestorage.app
VITE_messagingSenderId=your_messaging_sender_id
VITE_appId=your_firebase_app_id
```

> **Note:** Make sure `localhost` (for local dev) and your deployed domain (for production) are added under **Firebase Console → Authentication → Settings → Authorized domains**.

### 4. Run the development server

```bash
npm run dev
```

The app will start at `http://localhost:5173`.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## ▲ Deploying to Vercel

1. Push your repository to GitHub.
2. Import the repository in **Vercel** (`Framework Preset: Vite`, `Output Directory: dist`).
3. Add all `VITE_*` variables from `.env.local` in **Vercel → Project Settings → Environment Variables**.
4. Deploy! (`vercel.json` is already configured with SPA rewrites so React Router routes work on page refresh.)
