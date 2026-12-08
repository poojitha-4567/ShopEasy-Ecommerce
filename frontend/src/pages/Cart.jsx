import React, { useState } from "react";

function Cart({
  cart,
  setCart,
  onOrderPlaced,
  buyNowProduct,
  onBack
}) {

  const [showCheckout, setShowCheckout] = useState(
    Boolean(buyNowProduct)
  );

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderedTotal, setOrderedTotal] = useState(0);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // Products for display
  const checkoutItems = buyNowProduct
    ? [{ ...buyNowProduct, quantity: 1 }]
    : cart;

  // Increase Quantity
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove Product
  const removeProduct = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Calculate Total
  const total = checkoutItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Place Order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const order = {
      name,
      phone,
      address,
      total,
      items: checkoutItems.map((item) => ({ ...item }))
    };

    onOrderPlaced(order);

    setOrderedTotal(total);
    setOrderPlaced(true);

    // Clear only normal cart after normal checkout
    if (!buyNowProduct) {
      setCart([]);
    }

    setShowCheckout(false);
  };

  return (

    <div className="cart-page">

      <h1>
        {buyNowProduct ? "Buy Now ⚡" : "My Shopping Cart 🛒"}
      </h1>

      {orderPlaced ? (

        <div className="order-success">

          <h2>🎉 Order Placed Successfully!</h2>

          <p>Thank you for shopping with ShopEasy.</p>

          <p>Customer Name: {name}</p>

          <p>Phone Number: {phone}</p>

          <p>Address: {address}</p>

          <h3>Total Amount: ₹{orderedTotal}</h3>

        </div>

      ) : checkoutItems.length === 0 ? (

        <div>
          <h2>Your Cart is Empty!</h2>

          <button onClick={onBack}>
            Back to Home
          </button>
        </div>

      ) : showCheckout ? (

        <div className="checkout-page">

          <h2>Checkout Details</h2>

          <h3>Total Amount: ₹{total}</h3>

          <h3>Products:</h3>

          {checkoutItems.map((item) => (

            <p key={item.id}>
              {item.name} - ₹{item.price} × {item.quantity}
            </p>

          ))}

          <form onSubmit={handlePlaceOrder}>

            <input
              type="text"
              placeholder="Enter Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <br /><br />

            <input
              type="tel"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />

            <br /><br />

            <textarea
              placeholder="Enter Your Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />

            <br /><br />

            <button type="submit">
              Place Order
            </button>

          </form>

          <br />

          <button onClick={onBack}>
            Back to Home
          </button>

        </div>

      ) : (

        <>

          {cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div>

                <h3>{item.name}</h3>

                <p>Price: ₹{item.price}</p>

                <button
                  onClick={() => decreaseQuantity(item.id)}
                >
                  -
                </button>

                <span> {item.quantity} </span>

                <button
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>

                <br />

                <button
                  onClick={() => removeProduct(item.id)}
                >
                  Remove
                </button>

              </div>

              <h3>
                ₹{item.price * item.quantity}
              </h3>

            </div>

          ))}

          <div className="cart-total">

            <h2>Total: ₹{total}</h2>

            <button
              onClick={() => setShowCheckout(true)}
            >
              Proceed to Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;