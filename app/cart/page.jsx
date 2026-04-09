"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { products as seedProducts, syncCatalog } from "../../lib/store-data";

export default function CartPage() {
  const router = useRouter();
  const [catalog, setCatalog] = useState([]);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");
  const [storageReady, setStorageReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const savedCatalog = JSON.parse(localStorage.getItem("catalog") || "null");
      setCatalog(syncCatalog(savedCatalog || seedProducts));
      setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
    } catch {
      setCatalog(seedProducts);
    }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (storageReady) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, storageReady]);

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

  async function submitOrder(event) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    if (lineItems.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const order = {
      name: String(formData.get("customerName") || ""),
      phone: String(formData.get("customerPhone") || ""),
      email: String(formData.get("customerEmail") || ""),
      method: String(formData.get("contactMethod") || "WhatsApp"),
      subtotal,
      items: lineItems.map((item) => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity
      }))
    };

    try {
      setIsSubmitting(true);
      setMessage("");
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        setMessage(payload.error || "Could not save the order.");
        return;
      }

      const payload = await response.json();
      const currentOrders = JSON.parse(localStorage.getItem("orders") || "[]");
      localStorage.setItem("orders", JSON.stringify([...currentOrders, payload.order]));
      localStorage.setItem("cart", JSON.stringify([]));
      setCart([]);
      setMessage(`Order ${payload.order.reference} created successfully.`);
      event.currentTarget.reset();
      router.push(`/orders/${payload.order.reference}`);
    } catch {
      setMessage("Could not save the order.");
    } finally {
      setIsSubmitting(false);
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
                    <div className="cart-line-item">
                      <div className="cart-line-media">
                        <Image src={item.image} alt={item.name} width={120} height={120} />
                      </div>
                      <div className="cart-line-copy">
                        <div className="history-card-head">
                          <strong>{item.name}</strong>
                          <small>{formatPrice(item.price)}</small>
                        </div>
                        <p>
                          {item.category} | {item.brand}
                        </p>
                      </div>
                    </div>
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
                <input type="text" name="customerName" maxLength="120" required />
              </label>
              <label>
                <span>Phone number</span>
                <input type="tel" name="customerPhone" maxLength="32" required />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" name="customerEmail" maxLength="160" required />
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
              <button className="primary-button full-width" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating order..." : "Create order"}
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
