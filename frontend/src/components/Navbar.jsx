import React from "react";

function Navbar({
  search,
  setSearch,
  cartCount,
  onCartClick,
  onHomeClick,
  onLoginClick,
  onOrdersClick
}) {
  return (
    <nav className="navbar">

      {/* Website Logo */}
      <h2
        className="logo"
        onClick={onHomeClick}
      >
        ShopEasy
      </h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Navigation Links */}
      <div className="nav-links">

        <button onClick={onHomeClick}>
          Home
        </button>

        <button onClick={onHomeClick}>
          Products
        </button>

        <button onClick={onLoginClick}>
          Login
        </button>

        <button onClick={onOrdersClick}>
          📦 My Orders
        </button>

        <button onClick={onCartClick}>
          🛒 Cart ({cartCount})
        </button>

      </div>

    </nav>
  );
}

export default Navbar;