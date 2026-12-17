# 🛍️ ShopSphere – MERN Stack E-Commerce Application

ShopSphere is a multi-category e-commerce web application developed using the MERN stack. It provides a shopping experience where users can browse products, search by category, manage their shopping cart, place orders and track their order history.

## 🚀 Features

- **User Authentication:** Register and log in securely using JWT authentication and bcrypt password hashing.
- **Product Catalogue:** Browse products across multiple categories.
- **Search and Filtering:** Search products and filter by category.
- **Shopping Cart:** Add, remove and manage products in the cart.
- **Checkout:** Place orders using Cash on Delivery or a simulated demo payment.
- **Order Management:** View customer order history.
- **Admin Dashboard:** Create and delete products and manage order statuses.
- **Responsive Design:** Access the application on different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling |
| JWT | Authentication |
| bcrypt | Password hashing |
| JavaScript | Application logic |
| CSS | Styling |
| Git and GitHub | Version control |

## 🏗️ Application Architecture

ShopSphere follows the MERN stack architecture.

```text
              USER
                |
                v
       React.js + Vite
          (Frontend)
                |
                | HTTP Requests / REST API
                v
       Node.js + Express
           (Backend)
                |
                v
          Mongoose ODM
                |
                v
          MongoDB Atlas
           (Database)
```

**Frontend:** Handles the user interface, product browsing, authentication, shopping cart and checkout.

**Backend:** Handles API requests, authentication, product management and order processing.

**Database:** MongoDB Atlas stores user, product and order information.

## 📂 Project Structure

```text
ShopSphere/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── .env.example
│   ├── server.js
│   └── seed.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── index.html
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Setup and Installation

### Prerequisites

- Node.js (version 20 or above)
- npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/rakshinikumar/ShopSphere.git
```

### 2. Navigate to the project folder

```bash
cd ShopSphere
```

### 3. Install dependencies

```bash
npm install
npm run install:all
```

### 4. Configure environment variables

Copy `backend/.env.example` to `backend/.env`.

Add your MongoDB Atlas connection string and a secure JWT secret in `backend/.env`.

Example:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 5. Run the application

From the project root, run:

```bash
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

The backend API runs at:

```text
http://localhost:5000
```

## 👨‍💻 Admin Access

1. Register a normal user account.
2. Open your MongoDB Atlas database.
3. Find the corresponding user in the `users` collection.
4. Change the user's `role` field from `customer` to `admin`.
5. Log out and log in again to receive an admin token.

The admin dashboard provides product and order management functionality.

## 💳 Payment Information

The application supports Cash on Delivery and a simulated demo payment option.

The demo payment is for testing purposes only. It does not process real payments or collect real card details.

## 📸 Screenshots and Demonstration

Screenshots of the following application pages can be added here:

- Home page
- Product listing page
- Login and registration page
- Shopping cart
- Checkout page
- Admin dashboard

**GitHub Repository:**  
https://github.com/rakshinikumar/ShopSphere

**Live Application:**  
Deployment pending.

**Demonstration Video:**  
To be added.

## 🔮 Future Enhancements

- Deploy the application online.
- Integrate a real payment gateway.
- Add product image upload and storage.
- Improve application security and validation.
- Add automated testing.
- Implement email notifications.

## 👩‍💻 Developer

**Rakshini Kumar**

GitHub: https://github.com/rakshinikumar

---

*ShopSphere is a learning and portfolio project developed to gain practical experience in full-stack web development using the MERN stack.*