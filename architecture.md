# Simple E-Commerce Web Application Architecture

This document outlines a simple and maintainable architecture for an e-commerce website using **Next.js** and **Tailwind CSS** for the frontend, **Node.js** and **Express.js** for the backend, and **MongoDB Atlas** for the database. 

To keep the system straightforward, a decoupled architecture (separating frontend and backend) is used.

---

## 1. High-Level Architecture Flow

```text
[ Client (Next.js + Tailwind) ] 
       │             ▲
       │ HTTP        │ JSON
       ▼             │
[ Backend (Express.js / Node.js) ]
       │             ▲
       │ Mongoose    │ Query Results
       ▼             │
[ Database (MongoDB Atlas) ]

  - Frontend (Next.js): Displays the user interface. It serves both customers
    (to view products and order) and the admin (to log in, add products, and
    manage orders). It interacts with the backend via API calls.
  - Backend (Express.js): Handles the core business logic, user authentication,
    authorization, and database queries.
  - Database (MongoDB Atlas): A cloud-hosted database that stores information
    about users, products, and orders.

2. Database Schema

The database requires three basic collections:

1. User Collection

Stores account details for authentication and role management.

  - name (String)
  - email (String, Unique)
  - password (String, Hashed)
  - role (String - default: 'customer', and 'admin' for the administrator)

2. Product Collection

Stores information about the items available for sale.

  - title (String)
  - description (String)
  - price (Number)
  - imageUrl (String - link to the product image, which can be stored in
    Cloudinary or other external storage)
  - stock (Number)

3. Order Collection

Stores details of placed orders.

  - userId (ObjectId - reference to the User ID)
  - products (Array of objects containing product reference IDs and purchase
    quantities)
  - totalPrice (Number)
  - shippingAddress (String or Object - containing address and contact details)
  - status (String - default: 'pending', updatable to 'delivered' by the admin)
  - createdAt (Date)

3. API Endpoints

The backend will expose the following REST API endpoints:

Auth Routes

  - POST /api/auth/register (Registers a new customer)
  - POST /api/auth/login (Authenticates user and returns a JSON Web Token - JWT)

Product Routes

  - GET /api/products (Fetches all products - Public)
  - POST /api/products (Adds a new product - Admin Only)

Order Routes

  - POST /api/orders (Places a new order - Customer Only)
  - GET /api/orders (Fetches all orders - Admin Only)

4. Project Folder Structure

A separate directory setup for the client and the server ensures a clean
separation of concerns:

ecommerce-project/
├── client/                 # Next.js (Frontend)
│   ├── src/
│   │   ├── app/            # App Router (Home, Login, Admin Dashboard, etc.)
│   │   ├── components/     # Reusable UI elements (Navbar, Sidebar, ProductCard)
│   │   └── utils/          # API helper functions (Axios/Fetch configurations)
│   ├── tailwind.config.js  # Tailwind CSS Configuration
│   └── package.json
│
└── server/                 # Node.js + Express (Backend)
    ├── src/
    │   ├── config/         # Database connection configuration
    │   ├── models/         # MongoDB Schemas (User, Product, Order)
    │   ├── controllers/    # Request handlers & logic
    │   ├── middlewares/    # Authentication and admin checks
    │   ├── routes/         # Express routing definitions
    │   └── index.js        # Server entry point
    └── package.json

5. Security & Role Management (Middlewares)

Securing the admin routes is critical. The backend utilizes two primary
middlewares:

1.  authMiddleware: Validates the JWT token provided in the authorization
    headers to verify if the user is authenticated.
2.  adminMiddleware: Checks the database record of the authenticated user to
    ensure their role is 'admin'. If the user is not an admin, access to
    restricted endpoints (e.g., adding products or viewing orders) is denied.

6. Frontend Flow

Customer Flow

  - Browsing: Customers visit the homepage to view the listed products retrieved
    via a GET /api/products request.
  - Ordering: When a customer clicks the "Order Now" button on a product, a form
    prompts them for their shipping details. Submitting this form triggers a
    POST /api/orders request to process the order.

Admin Flow

  - Admin Login: The admin logs in via a dedicated login screen.
  - Admin Dashboard: Upon successful login, the admin is redirected to a
    dashboard with two main tabs:
      - Add Product Form: A form to upload a product title, description, price,
        image link, and stock level. Submitting this sends a POST /api/products
        request.
      - Manage Orders: A interface that retrieves and displays a list of placed
        orders via GET /api/orders. The admin can view details and update order
        fulfillment statuses.

