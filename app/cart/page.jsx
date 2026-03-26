"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function CartPage() {
  const [catalog, setCatalog] = useState([]);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      setCatalog(JSON.parse(localStorage.getItem("catalog") || "[]"));
      setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const lineItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = catalog.find((entry) => entry.id === item.productId);
          return product ? { ...product, quantity: item.quantity } : null;
        })
        .filter(Boolean),
    [cart, catalog]
  );

  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function updateQuantity(productId, direction) {
    setCart((current) =>
      current
        .map((item) =>
          item.productId !== productId
            ? item
            : {
                ...item,
                quantity:
                  direction === "increase" ? item.quantity + 1 : item.quantity - 1
              }
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function submitOrder(event) {
    event.preventDefault();

    if (lineItems.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const order = {
      reference: `SSO-${Date.now().toString().slice(-6)}`,
      name: String(formData.get("customerName")),
      phone: String(formData.get("customerPhone")),
      email: String(formData.get("customerEmail")),
      method: String(formData.get("contactMethod")),
      subtotal,
      status: "Pending review",
      paymentStatus: "Awaiting confirmation",
      createdAt: new Date().toLocaleString("en-IN"),
      items: lineItems.map((item) => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity
      }))
    };

    try {
      const currentOrders = JSON.parse(localStorage.getItem("orders") || "[]");
      localStorage.setItem("orders", JSON.stringify([...currentOrders, order]));
      localStorage.setItem("cart", JSON.stringify([]));
      setCart([]);
      setMessage(`Order ${order.reference} created successfully.`);
      event.currentTarget.reset();
    } catch {
      setMessage("Could not save the order locally.");
    }
  }

  return (
    <main className="detail-page">
      <div className="container stack-layout">
        <section className="section-heading split">
          <div>
            <p className="eyebrow">Checkout</p>
            <h1>Review your cart and create the order.</h1>
          </div>
          <div className="toolbar-actions">
            <Link href="/" className="ghost-button">
              Continue shopping
            </Link>
            <Link href="/orders" className="secondary-button">
              View orders
            </Link>
          </div>
        </section>

        <div className="cart-page-grid">
          <section className="history-panel">
            <h2>Cart items</h2>
            <div className="history-list">
              {lineItems.length === 0 ? (
                <div className="empty-state">
                  <h3>Your cart is empty.</h3>
                  <p>Add products from the storefront to start checkout.</p>
                </div>
              ) : (
                lineItems.map((item) => (
                  <article key={item.id} className="panel-item">
                    <div className="history-card-head">
                      <strong>{item.name}</strong>
                      <small>{formatPrice(item.price)}</small>
                    </div>
                    <p>
                      {item.category} | {item.brand}
                    </p>
                    <div className="panel-item-actions">
                      <button
                        className="qty-button"
                        type="button"
                        onClick={() => updateQuantity(item.id, "decrease")}
                      >
                        -
                      </button>
                      <span>Qty {item.quantity}</span>
                      <button
                        className="qty-button"
                        type="button"
                        onClick={() => updateQuantity(item.id, "increase")}
                      >
                        +
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>

          <aside className="history-panel">
            <h2>Customer details</h2>
            <form className="inquiry-form compact-form" onSubmit={submitOrder}>
              <label>
                <span>Full name</span>
                <input type="text" name="customerName" required />
              </label>
              <label>
                <span>Phone number</span>
                <input type="tel" name="customerPhone" required />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" name="customerEmail" required />
              </label>
              <label>
                <span>Contact method</span>
                <select name="contactMethod" defaultValue="WhatsApp">
                  <option>WhatsApp</option>
                  <option>Phone</option>
                  <option>Email</option>
                </select>
              </label>
              <div className="summary-card">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <button className="primary-button full-width" type="submit">
                Create order
              </button>
              {message ? <p className="form-response">{message}</p> : null}
            </form>
          </aside>
        </div>
      </div>
    </main>
  );
}

function formatPrice(value) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}
