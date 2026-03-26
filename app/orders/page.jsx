"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
    } catch {}
  }, []);

  return (
    <main className="detail-page">
      <div className="container stack-layout">
        <section className="section-heading split">
          <div>
            <p className="eyebrow">Order history</p>
            <h1>Track recent customer orders.</h1>
          </div>
          <div className="toolbar-actions">
            <Link href="/" className="ghost-button">
              Back to storefront
            </Link>
            <Link href="/cart" className="secondary-button">
              Open cart
            </Link>
          </div>
        </section>

        <section className="history-panel">
          <div className="history-list">
            {orders.length === 0 ? (
              <div className="empty-state">
                <h3>No orders yet.</h3>
                <p>Create an order from the cart page to populate this history.</p>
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
                    <small>
                      {order.status || "Pending review"} |{" "}
                      {order.paymentStatus || "Awaiting confirmation"} |{" "}
                      {formatPrice(order.subtotal)}
                    </small>
                  </article>
                ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function formatPrice(value) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}
