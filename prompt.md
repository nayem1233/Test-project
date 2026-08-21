# E-Commerce Site Implementation Plan - Prompts

This file contains a step-by-step implementation plan for the e-commerce project based on the `architecture.md`. You can use these prompts one by one to build the application.

---

## Phase 1: Backend Development (Node.js & Express)

### Step 1: Project Initialization & Server Setup
**Prompt:**
> Create a basic Node.js and Express server setup for an e-commerce project. 
> 1. Create a `server` directory.
> 2. Initialize `package.json` and install `express`, `mongoose`, `dotenv`, `cors`, `bcryptjs`, and `jsonwebtoken`.
> 3. Create a basic folder structure: `src/config`, `src/models`, `src/controllers`, `src/middlewares`, and `src/routes`.
> 4. Set up `src/config/db.js` for MongoDB connection.
> 5. Set up `src/index.js` to start the server and connect to MongoDB using environment variables.

### Step 2: Database Models (Mongoose)
**Prompt:**
> Define the Mongoose schemas in the `server/src/models` directory:
> 1. `User.js`: Fields - name (String), email (String, unique), password (String), role (String, enum: ['customer', 'admin'], default: 'customer').
> 2. `Product.js`: Fields - title (String), description (String), price (Number), imageUrl (String), stock (Number).
> 3. `Order.js`: Fields - userId (ref: User), products (Array of {productId: ref Product, quantity: Number}), totalPrice (Number), shippingAddress (String), status (String, enum: ['pending', 'delivered'], default: 'pending'), createdAt (Date).

### Step 3: Auth Controllers & Middlewares
**Prompt:**
> Implement Authentication and Middlewares:
> 1. In `src/controllers/authController.js`, implement `register` (hash password) and `login` (verify password and return JWT).
> 2. Create `src/middlewares/authMiddleware.js` to protect routes by verifying the JWT.
> 3. Create `src/middlewares/adminMiddleware.js` to restrict access to admin users only.
> 4. Set up `src/routes/authRoutes.js`.

### Step 4: Product & Order API Endpoints
**Prompt:**
> Implement the remaining API logic:
> 1. `productController.js`: `getProducts` (public) and `addProduct` (admin only).
> 2. `orderController.js`: `createOrder` (authenticated users) and `getOrders` (admin only).
> 3. Set up `productRoutes.js` and `orderRoutes.js` and link them in `index.js`.

---

## Phase 2: Frontend Development (Next.js & Tailwind CSS)

### Step 5: Frontend Setup & UI Components
**Prompt:**
> Initialize the frontend and create basic components:
> 1. Create a `client` directory using Next.js (App Router) and Tailwind CSS.
> 2. Set up `axios` for API requests.
> 3. Create shared components: `Navbar`, `ProductCard`, and `Button`.
> 4. Set up basic routing for Home, Login, and Register pages.

### Step 6: Authentication & State Management
**Prompt:**
> Implement user authentication on the frontend:
> 1. Create Login and Register pages with forms.
> 2. Use a Context API or a simple state manager to store the user's login status and JWT token.
> 3. Implement persistent login by saving the token in `localStorage`.

### Step 7: Product Listing & Ordering
**Prompt:**
> Implement the customer-facing shop:
> 1. Homepage: Fetch and display all products from the backend.
> 2. Product Details/Order Modal: Allow users to enter shipping info and place an order.
> 3. Connect the "Order Now" functionality to the `POST /api/orders` endpoint.

### Step 8: Admin Dashboard
**Prompt:**
> Build the Admin Dashboard:
> 1. Protect the `/admin` route so only admin users can access it.
> 2. Add Product Page: A form to input product details and send a POST request to `/api/products`.
> 3. View Orders Page: A table/list to view all orders fetched from `/api/orders`.
