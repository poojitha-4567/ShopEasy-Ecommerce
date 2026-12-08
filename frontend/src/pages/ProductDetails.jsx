import React, { useState } from "react";

function ProductDetails({ product, addToCart, onBack }) {

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="details-page">
        <h2>Product Not Found!</h2>
        <button onClick={onBack}>Go Back</button>
      </div>
    );
  }

  const handleAddToCart = () => {

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    alert("Product Added to Cart Successfully!");

  };

  return (

    <div className="details-page">

      <button
        className="back-btn"
        onClick={onBack}
      >
        ← Back to Products
      </button>

      <div className="details-container">

        {/* Product Image */}

        <div className="details-image">

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

        {/* Product Information */}

        <div className="details-info">

          <span className="details-discount">
            {product.discount} OFF
          </span>

          <h1>{product.name}</h1>

          <p className="details-rating">
            ⭐ {product.rating} / 5
          </p>

          <div className="details-price">

            <span>
              ₹{product.price}
            </span>

            <del>
              ₹{product.originalPrice}
            </del>

          </div>

          <p className="details-category">
            Category: {product.category}
          </p>

          <h3>Product Description</h3>

          <p>
            This is a high quality {product.name}.
            Shop now at ShopEasy and enjoy amazing
            products at affordable prices.
          </p>

          {/* Quantity */}

          <div className="quantity">

            <h3>Quantity:</h3>

            <button
              onClick={() =>
                setQuantity(Math.max(1, quantity - 1))
              }
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>

          </div>

          {/* Add To Cart */}

          <button
            className="details-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart 🛒
          </button>

        </div>

      </div>

    </div>

  );

}

export default ProductDetails;