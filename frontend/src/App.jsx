import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./components/Orders";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // Buy Now Product
  const [buyNowProduct, setBuyNowProduct] = useState(null);

  // Order History
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Save Order
  const handleOrderPlaced = (order) => {
    const updatedOrders = [
      ...orders,
      {
        ...order,
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        status: "Order Placed"
      }
    ];

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    setBuyNowProduct(null);
    setPage("orders");
  };

  // Cancel Order
  const handleCancelOrder = (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? { ...order, status: "Cancelled" }
        : order
    );

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    alert("Your order has been cancelled successfully!");
  };

  // Delete Order
  const handleDeleteOrder = (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    const updatedOrders = orders.filter(
      (order) => order.id !== orderId
    );

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    alert("Order deleted successfully!");
  };

  // Add Product To Cart
  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);
    }
  };

  // Buy Now
  const handleBuyNow = (product) => {
    setBuyNowProduct(product);
    setPage("cart");
  };

  // Cart Count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Open Product Details
  const openProductDetails = (product) => {
    setSelectedProduct(product);
    setPage("details");
  };

  // Django Login API
  const handleLogin = async (user) => {
    try {
      if (!user.email?.trim() || !user.password) {
        alert("Please enter email and password!");
        return;
      }

      const response = await fetch(
        "http://127.0.0.1:8000/api/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: user.email.trim(),
            password: user.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Login failed!");
        return;
      }

      setCurrentUser(data.user);

      alert("Welcome " + data.user.name + "! Login successful.");

      setPage("home");

    } catch (error) {
      console.error("Login API Error:", error);
      alert("Login Error: " + error.message);
    }
  };

  // Django Register API
  const handleRegister = async (user) => {
    try {
      console.log("Register data:", {
        name: user.name,
        email: user.email,
        phone: user.phone,
        password: user.password ? "Entered" : "Empty"
      });

      // Validate all required fields
      if (
        !user.name?.trim() ||
        !user.email?.trim() ||
        !user.phone?.trim() ||
        !user.password
      ) {
        alert("Please fill all fields!");
        return;
      }

      // Validate phone number
      if (!/^[0-9]{10}$/.test(user.phone.trim())) {
        alert("Please enter a valid 10-digit phone number!");
        return;
      }

      const response = await fetch(
  "http://127.0.0.1:8000/api/register/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: user.name.trim(),
            email: user.email.trim(),
            phone: user.phone.trim(),
            password: user.password
          })
        }
      );

      const data = await response.json();

      console.log("Register response:", data);

      if (!response.ok) {
        alert(data.error || "Registration failed!");
        return;
      }

      alert("Registration successful! Please login.");

      setPage("login");

    } catch (error) {
      console.error("Register API Error:", error);
      alert("Registration Error: " + error.message);
    }
  };

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
        onCartClick={() => setPage("cart")}
        onHomeClick={() => setPage("home")}
        onLoginClick={() => setPage("login")}
        onOrdersClick={() => setPage("orders")}
      />

      {/* Home Page */}
      {page === "home" && (
        <Home
          search={search}
          addToCart={addToCart}
          onProductClick={openProductDetails}
          onBuyNow={handleBuyNow}
        />
      )}

      {/* Cart and Checkout Page */}
      {page === "cart" && (
        <Cart
          cart={cart}
          setCart={setCart}
          onOrderPlaced={handleOrderPlaced}
          buyNowProduct={buyNowProduct}
          onBack={() => {
            setBuyNowProduct(null);
            setPage("home");
          }}
        />
      )}

      {/* Product Details Page */}
      {page === "details" && selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          addToCart={addToCart}
          onBack={() => setPage("home")}
        />
      )}

      {/* Login Page */}
      {page === "login" && (
        <Login
          onLogin={handleLogin}
          onRegister={() => setPage("register")}
        />
      )}

      {/* Register Page */}
      {page === "register" && (
        <Register
          onRegister={handleRegister}
          onLogin={() => setPage("login")}
        />
      )}

      {/* Orders Page */}
      {page === "orders" && (
        <Orders
          orders={orders}
          onCancelOrder={handleCancelOrder}
          onDeleteOrder={handleDeleteOrder}
        />
      )}
    </>
  );
}

export default App;