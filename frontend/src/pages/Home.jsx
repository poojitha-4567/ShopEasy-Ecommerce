import React, { useState, useEffect } from "react";

function Home({ search, addToCart, onProductClick, onBuyNow }) {
  const [category, setCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=194")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Products load avvaledu");
        }
        return response.json();
      })
      .then((data) => {
        const formattedProducts = data.products.map((item) => ({
          id: item.id,
          name: item.title,
          price: item.price,
          originalPrice: Math.round(
            item.price / (1 - item.discountPercentage / 100)
          ),
          rating: item.rating,
          discount: `${Math.round(item.discountPercentage)}%`,
          category: item.category,
          image: item.thumbnail,
          description: item.description,
        }));

        setProducts(formattedProducts);
        setLoading(false);
      })
      .catch(() => {
        setError("Products load avvaledu. Internet check cheyyi.");
        setLoading(false);
      });
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((item) => item.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return <h2 className="loading">Loading Products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="home">

      <section className="hero">
        <h1>Welcome to ShopEasy</h1>
        <p>Discover amazing products at great prices!</p>
      </section>

      <h2>Shop by Category</h2>

      <div className="category-list">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <h2>Our Products ({filteredProducts.length})</h2>

      <div className="product-container">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>

            <img
              src={product.image}
              alt={product.name}
              onClick={() => onProductClick(product)}
            />

            <h3>{product.name}</h3>

            <p>⭐ {product.rating}</p>

            <p className="price">
              ₹{product.price}
              <del> ₹{product.originalPrice}</del>
            </p>

            <p>{product.discount} OFF</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>

            <button onClick={() => onProductClick(product)}>
              View Details
            </button>

            <button onClick={() => onBuyNow(product)}>
              Buy Now
            </button>

          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <h3>No products found</h3>
      )}

    </div>
  );
}

export default Home;