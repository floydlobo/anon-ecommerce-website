"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function AdminPage() {
  const [catalog, setCatalog] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      setCatalog(JSON.parse(localStorage.getItem("catalog") || "[]"));
      setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("catalog", JSON.stringify(catalog));
  }, [catalog]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const revenue = useMemo(
    () => orders.reduce((sum, order) => sum + Number(order.subtotal || 0), 0),
    [orders]
  );

  function updateOrder(orderReference, key, value) {
    setOrders((current) =>
      current.map((order) =>
        order.reference === orderReference ? { ...order, [key]: value } : order
      )
    );
  }

  function updateInventory(productId, inventory) {
    setCatalog((current) =>
      current.map((product) =>
        product.id === productId ? { ...product, inventory } : product
      )
    );
  }

  function removeProduct(productId) {
    setCatalog((current) => current.filter((product) => product.id !== productId));
  }

  return (
    <main className="detail-page">
      <div className="container stack-layout">
        <section className="section-heading split">
          <div>
            <p className="eyebrow">Admin dashboard</p>
            <h1>Manage catalog and order flow locally.</h1>
          </div>
          <div className="toolbar-actions">
            <Link href="/" className="ghost-button">
              Back to storefront
            </Link>
            <Link href="/orders" className="secondary-button">
              Customer orders
            </Link>
          </div>
        </section>

        <section className="metrics-grid">
          <article className="history-card">
            <strong>{catalog.length}</strong>
            <small>Catalog products</small>
          </article>
          <article className="history-card">
            <strong>{orders.length}</strong>
            <small>Total orders</small>
          </article>
          <article className="history-card">
            <strong>{formatPrice(revenue)}</strong>
            <small>Tracked revenue</small>
          </article>
        </section>

        <div className="history-grid">
          <section className="history-panel">
            <h2>Order queue</h2>
            <div className="history-list">
              {orders.length === 0 ? (
                <div className="empty-state">
                  <h3>No orders yet.</h3>
                  <p>Orders created from checkout will appear here.</p>
                </div>
              ) : (
                orders
                  .slice()
                  .reverse()
                  .map((order) => (
                    <article key={order.reference} className="history-card">
                      <div className="history-card-head">
                        <strong>{order.reference}</strong>
                        <small>{order.createdAt}</small>
                      </div>
                      <p>
                        {order.name} | {order.method} | {order.phone}
                      </p>
                      <p>
                        {order.items
                          .map((item) => `${item.name} x${item.quantity}`)
                          .join(", ")}
                      </p>
                      <div className="status-row">
                        <label>
                          <span>Status</span>
                          <select
                            value={order.status || "Pending review"}
                            onChange={(event) =>
                              updateOrder(order.reference, "status", event.target.value)
                            }
                          >
                            <option>Pending review</option>
                            <option>Confirmed</option>
                            <option>Ready for pickup</option>
                            <option>Completed</option>
                          </select>
                        </label>
                        <label>
                          <span>Payment</span>
                          <select
                            value={order.paymentStatus || "Awaiting confirmation"}
                            onChange={(event) =>
                              updateOrder(
                                order.reference,
                                "paymentStatus",
                                event.target.value
                              )
                            }
                          >
                            <option>Awaiting confirmation</option>
                            <option>Paid</option>
                            <option>Pending at store</option>
                          </select>
                        </label>
                      </div>
                      <small>{formatPrice(order.subtotal)}</small>
                    </article>
                  ))
              )}
            </div>
          </section>

          <section className="history-panel">
            <h2>Catalog inventory</h2>
            <div className="history-list">
              {catalog.length === 0 ? (
                <div className="empty-state">
                  <h3>No products found.</h3>
                  <p>Add products from the storefront catalog manager first.</p>
                </div>
              ) : (
                catalog.map((product) => (
                  <article key={product.id} className="history-card">
                    <div className="history-card-head">
                      <strong>{product.name}</strong>
                      <small>{formatPrice(product.price)}</small>
                    </div>
                    <p>
                      {product.category} | {product.brand} | {product.type}
                    </p>
                    <div className="status-row">
                      <label>
                        <span>Inventory</span>
                        <select
                          value={product.inventory || "In stock"}
                          onChange={(event) =>
                            updateInventory(product.id, event.target.value)
                          }
                        >
                          <option>In stock</option>
                          <option>Low stock</option>
                          <option>Out of stock</option>
                        </select>
                      </label>
                      <button
                        className="ghost-button danger-button"
                        type="button"
                        onClick={() => removeProduct(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function formatPrice(value) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}
