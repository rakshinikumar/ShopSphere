# ShopSphere – MERN E-Commerce Starter

A multi-category shopping application built with React, Vite, Express, Node.js and MongoDB Atlas.

## Features
- Product catalogue, category filtering and search
- Register/login with JWT and bcrypt password hashing
- Shopping cart stored in browser local storage
- Checkout with Cash on Delivery or clearly labelled demo payment
- Order creation and customer order history
- Admin product creation/deletion and order status management
- Responsive layout

## Requirements
- Node.js 20+
- MongoDB Atlas account (or local MongoDB)
- VS Code

## Setup
1. Extract the ZIP and open the `ShopSphere` folder in VS Code.
2. Open a terminal in the project root and run:
   ```bash
   npm install
   npm run install:all
   ```
3. Copy `backend/.env.example` to `backend/.env`.
4. Add your MongoDB Atlas connection string and a long random JWT secret to `backend/.env`.
5. Start the app from the root:
   ```bash
   npm run dev
   ```
6. Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Create an admin
Register a normal account first. In MongoDB Atlas, open the `users` collection and change that account's `role` field from `customer` to `admin`. Log out and log in again to receive an admin token.

## Demo payment
Demo payment is a simulation only. It does not collect or process real card details. Never enter real payment information.

## GitHub
```bash
git init
git add .
git commit -m "Initial ShopSphere MERN application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ShopSphere-MERN-Ecommerce.git
git push -u origin main
```
Do not commit `.env`. The `.gitignore` excludes it.

## Important production notes
This is a learning starter, not a production-ready store. Before public deployment, add rate limiting, stronger validation, CSRF strategy where applicable, image upload/storage, automated tests, secure cookie-based token handling, inventory reservation, email notifications, and a real payment provider if required.
