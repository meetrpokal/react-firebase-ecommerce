# React and Firebase Ecommerce For Beginners

A beginner-friendly ecommerce web app built with React, Vite, Tailwind CSS, Redux Toolkit, and Firebase.

## Features Included
- Product browsing, category filtering, and search functionality.
- Shopping cart with quantity updates and local persistence.
- **Auto-clearing Cart** on successful checkout purchases.
- User signup and login using Firebase Authentication (Email/Password).
- Role-based dashboards for normal users and admins.
- Built-in **Seed Data** page to instantly populate the database with mock products.

## Tech Stack
- React 18 & Vite 5
- Tailwind CSS & Material Tailwind
- Redux Toolkit & React Redux
- Firebase Authentication & Firestore Database
- React Router DOM & React Hot Toast

## Run Locally

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start development server**
   ```bash
   npm run dev
   ```
3. **Open in browser** -> http://localhost:5173

---

## 🚀 Firebase Setup Guide

To run this app connected to your own database, follow these steps exactly:

### 1. Create the Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Click the Web icon `</>` to register your app.
3. Copy the `firebaseConfig` object provided by Firebase.
4. Replace the contents inside `src/firebase/FirebaseConfig.jsx` with your new config keys.

### 2. Enable Authentication
1. Go to **Build** -> **Authentication**.
2. Click **Get Started**, select **Email/Password**, and turn on the "Enable" toggle. Save it.

### 3. Enable Firestore Database
1. Go to **Build** -> **Firestore Database**.
2. Click **Create Database** (Standard Edition is perfectly fine). Leave the default location and click Next.
3. Select **Start in Test Mode** and click Create.

### 4. Unlock Database Permissions (Important!)
To ensure your app can read/write data seamlessly during development:
1. Inside the Firestore Database page, click the **Rules** tab at the top.
2. Change the rule block to look exactly like this:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true; 
       }
     }
   }
   ```
3. Hit the blue **Publish** button.

---

## 📦 Seeding the Database
Since your new database starts out completely empty, we created a built-in route to generate products instantly!
1. Start your local server (`npm run dev`).
2. Visit **http://localhost:5173/seed-data** in your browser.
3. Click the pink **"Add 15 Products"** button.
4. Go back to your homepage. All products are now loaded and permanently saved to your Firebase!

*(Note: You can delete the `SeedDataPage.jsx` route from `App.jsx` before deploying the live website to production).*

---

## User Roles
The app supports two roles: `user` and `admin`. Signup sets role to user by default.

**To create an admin account:**
1. Sign up normally on the website.
2. Open your browser's Developer Tools (F12) -> Application -> Local Storage.
3. Find the `users` object and manually change your `role` from `"user"` to `"admin"`.
4. Refresh the page. You will now be able to access the Admin Dashboard at `/admin-dashboard` to manually add/edit products.

---

## Troubleshooting

- **`Missing or insufficient permissions` Error**: You forgot to set your Firestore Rules to `allow read, write: if true;` or you forgot to click Publish!
- **`NaN` showing in Cart**: You have old broken cart data saved in your browser cache. Open Developer Tools (F12) -> Application -> Local Storage, right-click and clear all data, then refresh the browser.
