import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrders } from "../../../lib/server/store-db";

export default async function OrderConfirmationPage({ params }) {
  const { reference } = await params;
  const orders = await getOrders();
  const order = orders.find((entry) => entry.reference === reference);

  if (!order) {
    notFound();
  }

  return (
    <main className="detail-page">
      <div className="container stack-layout">
        <section className="history-panel confirmation-panel">
          <p className="eyebrow">Order confirmed</p>
          <h1>{order.reference}</h1>
          <p className="section-text">
            Your order has been saved. The store can now review it from the admin dashboard.
          </p>

          <div className="metrics-grid">
            <article className="history-card">
              <strong>{order.name}</strong>
              <small>Customer</small>
            </article>
            <article className="history-card">
              <strong>{order.method}</strong>
              <small>Contact method</small>
            </article>
            <article className="history-card">
              <strong>{formatPrice(order.subtotal)}</strong>
              <small>Subtotal</small>
            </article>
          </div>

          <div className="history-list">
            {order.items.map((item) => (
              <article key={`${item.productId}-${item.name}`} className="history-card">
                <div className="history-card-head">
                  <strong>{item.name}</strong>
                  <small>Qty {item.quantity}</small>
                </div>
              </article>
            ))}
          </div>

          <div className="toolbar-actions">
            <Link href="/shop" className="secondary-button">
              Continue shopping
            </Link>
            <Link href="/orders" className="primary-button">
              View all orders
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

function formatPrice(value) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}
