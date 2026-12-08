import React from "react";

function Orders({ orders, onCancelOrder, onDeleteOrder }) {

  const trackingSteps = [
    "Order Placed",
    "Shipped",
    "Out for Delivery",
    "Delivered"
  ];

  return (
    <div style={{
      padding: "30px",
      background: "#f3f6fc",
      minHeight: "100vh"
    }}>

      <h1 style={{
        textAlign: "center",
        color: "#2874f0",
        fontSize: "32px"
      }}>
        📦 My Order History
      </h1>

      <p style={{
        textAlign: "center",
        color: "#666"
      }}>
        Track all your ShopEasy orders here
      </p>

      {orders.length === 0 ? (

        <h2 style={{ textAlign: "center" }}>
          No Orders Found!
        </h2>

      ) : (

        orders.map((order, index) => (

          <div
            key={order.id || index}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              margin: "25px auto",
              maxWidth: "850px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              borderLeft: "6px solid #2874f0"
            }}
          >

            {/* Order Header */}

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px"
            }}>

              <h2 style={{ color: "#2874f0" }}>
                Order #{index + 1}
              </h2>

              <span style={{
                background: order.status === "Cancelled"
                  ? "#ffe0e0"
                  : "#d4f8df",
                color: order.status === "Cancelled"
                  ? "#d32f2f"
                  : "#16803c",
                padding: "8px 15px",
                borderRadius: "20px",
                height: "fit-content",
                fontWeight: "bold"
              }}>
                {order.status === "Cancelled"
                  ? "✕ Cancelled"
                  : "✓ Order Placed"}
              </span>

            </div>

            <hr />

            {/* Customer Details */}

            <h3>👤 Customer Details</h3>

            <p><b>Name:</b> {order.name}</p>
            <p><b>Phone:</b> {order.phone}</p>
            <p><b>Address:</b> {order.address}</p>
            <p><b>Order Date:</b> {order.date}</p>

            <hr />

            {/* Order Tracking */}

            <h3>🚚 Order Tracking</h3>

            {order.status === "Cancelled" ? (

              <p style={{
                color: "#d32f2f",
                fontWeight: "bold"
              }}>
                This order has been cancelled.
              </p>

            ) : (

              <div style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "8px",
                margin: "25px 0",
                flexWrap: "wrap"
              }}>

                {trackingSteps.map((step, i) => (

                  <div
                    key={i}
                    style={{
                      flex: "1",
                      minWidth: "100px",
                      textAlign: "center"
                    }}
                  >

                    <div style={{
                      width: "35px",
                      height: "35px",
                      borderRadius: "50%",
                      background: i === 0 ? "#16803c" : "#ddd",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "auto",
                      fontWeight: "bold"
                    }}>
                      {i === 0 ? "✓" : i + 1}
                    </div>

                    <p style={{
                      fontSize: "13px",
                      fontWeight: "bold",
                      color: i === 0 ? "#16803c" : "#888"
                    }}>
                      {step}
                    </p>

                  </div>

                ))}

              </div>

            )}

            {/* Action Buttons */}

            <div style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              margin: "15px 0"
            }}>

              {order.status !== "Cancelled" && (

                <button
                  onClick={() => onCancelOrder(order.id)}
                  style={{
                    background: "#e53935",
                    color: "white",
                    border: "none",
                    padding: "12px 22px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  ✕ Cancel Order
                </button>

              )}

              <button
                onClick={() => onDeleteOrder(order.id)}
                style={{
                  background: "#555",
                  color: "white",
                  border: "none",
                  padding: "12px 22px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                🗑 Delete Order
              </button>

            </div>

            <hr />

            {/* Ordered Products */}

            <h3>🛍️ Ordered Products</h3>

            {order.items.map((item, i) => (

              <div
                key={item.id || i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  padding: "15px",
                  margin: "12px 0",
                  background: "#f8faff",
                  borderRadius: "12px",
                  flexWrap: "wrap"
                }}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "110px",
                    height: "110px",
                    objectFit: "contain",
                    borderRadius: "10px",
                    background: "white"
                  }}
                />

                <div>

                  <h3 style={{ color: "#222" }}>
                    {item.name}
                  </h3>

                  <p>Price: ₹{item.price}</p>

                  <p>Quantity: {item.quantity}</p>

                  <h3 style={{ color: "#2874f0" }}>
                    Subtotal: ₹{item.price * item.quantity}
                  </h3>

                </div>

              </div>

            ))}

            <hr />

            {/* Total Amount */}

            <div style={{
              textAlign: "right",
              background: "#eef4ff",
              padding: "15px",
              borderRadius: "10px"
            }}>

              <h2 style={{ color: "#2874f0" }}>
                Total Amount: ₹{order.total}
              </h2>

            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default Orders;