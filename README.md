# ShopEasy – Full Stack E-Commerce Website

## Project Overview

ShopEasy is a full-stack E-Commerce web application developed to provide users with a simple, convenient, and user-friendly online shopping experience.

The application allows users to explore a wide range of products, browse different categories, search for products, view product details, add items to their shopping cart, and proceed with the checkout process.

The frontend is developed using React.js, while the backend is built using Python and Django. Django REST Framework is used to create REST APIs that connect the frontend with the backend.

## Project Objectives

- To develop a user-friendly online shopping platform.
- To provide secure user registration and login functionality.
- To make product browsing and searching easier.
- To implement shopping cart and checkout functionality.
- To establish communication between React frontend and Django backend using REST APIs.
- To provide a responsive interface for a better user experience.

## Key Features

### 1. User Authentication
- New user registration.
- Existing user login.
- User details collection.
- Form validation and error handling.

### 2. Product Management
- Display products dynamically.
- Browse products by categories.
- View individual product details.
- Search products by name.
- Display product images, prices, and descriptions.

### 3. Shopping Cart
- Add products to the cart.
- View selected products.
- Manage cart items.
- Calculate the total price of selected products.

### 4. Purchase and Checkout
- Buy Now functionality.
- Checkout process.
- Order details display.

### 5. User Interface
- Responsive and user-friendly design.
- Easy navigation between pages.
- Organized product display.
- Interactive shopping experience.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3

**Backend**
- Python
- Django
- Django REST Framework

**Database**
- SQLite

**API Integration**
- DummyJSON Products API
- REST API communication between React and Django

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- npm

## Project Architecture

The application follows a frontend-backend architecture.

- **React.js:** Handles the user interface and user interactions.
- **Django:** Handles backend application logic.
- **Django REST Framework:** Provides APIs for registration and login.
- **SQLite:** Stores user account information.
- **DummyJSON API:** Provides sample product information for displaying products.

## Application Workflow

1. Users open the ShopEasy website.
2. Users browse available products and categories.
3. Users can search for products and view their details.
4. Users register or log in to their accounts.
5. Users add products to their shopping cart.
6. Users proceed through the checkout process.
7. Users can view their order details.

## Installation and Setup

### Prerequisites
- Python
- Node.js and npm
- Visual Studio Code

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

Open another terminal:

```bash
cd frontend/backend
```

Activate the virtual environment:

```powershell
.\venv\Scripts\Activate.ps1
```

Run database migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

## Future Enhancements

- Online payment gateway integration.
- User profile management.
- Product reviews and ratings.
- Wishlist functionality.
- Admin dashboard for product management.
- Improved order management with database storage.
- Deployment to a live hosting platform.

## Project Repository

GitHub: https://github.com/poojitha-4567/ShopEasy-Ecommerce

---

**Developed By:** Poojitha

**Project Name:** ShopEasy – Full Stack E-Commerce Website
