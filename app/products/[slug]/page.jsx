import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getRelatedProducts,
  products
} from "../../../lib/store-data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const relatedProducts = getRelatedProducts(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-page">
      <div className="container detail-layout">
        <div className="detail-media">
          <Image
            src={product.image}
            alt={product.name}
            width={720}
            height={720}
            priority
          />
        </div>

        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.description}</p>

          <div className="price-stack detail-price">
            <strong>{formatPrice(product.price)}</strong>
            <span>{formatPrice(product.oldPrice)}</span>
          </div>

          <div className="detail-meta-grid">
            <article>
              <strong>Brand</strong>
              <span>{product.brand}</span>
            </article>
            <article>
              <strong>Type</strong>
              <span>{product.type}</span>
            </article>
            <article>
              <strong>Status</strong>
              <span>{product.inventory}</span>
            </article>
          </div>

          <div className="detail-features">
            <h2>Highlights</h2>
            <ul>
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="hero-actions">
            <Link href="/cart" className="primary-button">
              Go to Cart
            </Link>
            <Link href="/" className="secondary-button">
              Back to Storefront
            </Link>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <div className="container related-section">
          <div className="section-heading split">
            <div>
              <p className="eyebrow">You may also like</p>
              <h2>More from the {product.category} collection.</h2>
            </div>
          </div>

          <div className="product-grid">
            {relatedProducts.map((item) => (
              <article key={item.id} className="product-card">
                <div className="product-media">
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <span className="product-badge">{item.badge}</span>
                </div>
                <div className="product-body">
                  <div className="product-meta">
                    <span>{item.category}</span>
                    <span>{item.brand}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p className="product-description">{item.description}</p>
                  <div className="product-actions">
                    <div className="price-stack">
                      <strong>{formatPrice(item.price)}</strong>
                      <span>{formatPrice(item.oldPrice)}</span>
                    </div>
                    <Link className="ghost-button" href={`/products/${item.slug}`}>
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </main>
  );
}

function formatPrice(value) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}
