"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const offers = [
  ["Frames Event", "Up to 25% off premium frames this weekend", "warm"],
  ["Lens Combo", "Bundle contact lenses with solution refills", "cool"],
  ["Summer Shelf", "Polarized goggles curated for harsh sun", "dark"]
];

const serviceHighlights = [
  "Prescription eyewear",
  "Sunglasses and premium brands",
  "Contact lens assistance",
  "Kids optical fitting"
];

const showcaseTiles = [
  ["/assets/images/banner-1.jpg", "Designer eyewear", "Brand-first optical curation for premium shoppers."],
  ["/assets/images/banner-2.jpg", "Lens and reader essentials", "Daily wear, reader comfort, and contact-lens support in one storefront."],
  ["/assets/images/banner-3.jpg", "Sunwear stories", "Travel-ready sunglasses and fashion-led picks for brighter days."]
];

export function StorefrontApp({ initialProducts, siteConfig }) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activePanel, setActivePanel] = useState("");
  const [quickViewId, setQuickViewId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      setProducts(JSON.parse(localStorage.getItem("catalog") || "null") || initialProducts);
      setWishlist(JSON.parse(localStorage.getItem("wishlist") || "[]"));
      setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
      setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
    } catch {}
  }, [initialProducts]);

  useEffect(() => localStorage.setItem("catalog", JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem("wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("orders", JSON.stringify(orders)), [orders]);

  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const featuredBrands = [...new Set(products.map((product) => product.brand))].slice(0, 8);
  const editorialPicks = products.slice(0, 3);
  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const haystack = [
          product.name,
          product.category,
          product.brand,
          product.type,
          product.description
        ]
          .join(" ")
          .toLowerCase();
        return (
          (category === "All" || product.category === category) &&
          haystack.includes(search.toLowerCase())
        );
      }),
    [category, products, search]
  );

  const quickViewProduct = products.find((product) => product.id === quickViewId) || null;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? sum + product.price * item.quantity : sum;
  }, 0);

  function toggleWishlist(productId) {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((entry) => entry !== productId)
        : [...current, productId]
    );
  }

  function addToCart(productId) {
    setCart((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { productId, quantity: 1 }];
    });
    setActivePanel("cart");
  }

  function updateCart(productId, direction) {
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
    if (cart.length === 0) {
      setMessage("Add a product to the cart before creating an order.");
      return;
    }
    const formData = new FormData(event.currentTarget);
    const order = {
      reference: `SSO-${Date.now().toString().slice(-6)}`,
      name: formData.get("customerName"),
      phone: formData.get("customerPhone"),
      method: formData.get("contactMethod"),
      items: cart,
      subtotal: cartSubtotal,
      createdAt: new Date().toLocaleString("en-IN")
    };
    setOrders((current) => [...current, order]);
    setCart([]);
    setMessage(`Order ${order.reference} created for store follow-up.`);
    event.currentTarget.reset();
  }

  function addProduct(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    setProducts((current) => [
      ...current,
      {
        id: `${slug}-${Date.now()}`,
        slug,
        name,
        category: String(formData.get("category")),
        brand: String(formData.get("brand")),
        type: String(formData.get("type")),
        badge: String(formData.get("badge")),
        description: String(formData.get("description")),
        image: String(formData.get("image")),
        price: Number(formData.get("price")),
        oldPrice: Number(formData.get("oldPrice")),
        featured: current.length + 1,
        inventory: "In stock",
        features: ["Store-ready", "Editable in source", "Local catalog entry"]
      }
    ]);
    setMessage(`${name} added to the catalog.`);
    event.currentTarget.reset();
  }

  return (
    <div className="page-shell">
      <header className="site-header" id="home">
        <div className="top-strip">
          <div className="container top-strip-inner">
            <p>Premium eyewear storefront inspired by modern optical retail catalog structure.</p>
            <Link href="/admin">Open admin dashboard</Link>
          </div>
        </div>
        <div className="container header-main">
          <a href="#home" className="brand">
            <span className="brand-mark">SS</span>
            <span>
              <strong>{siteConfig.appName}</strong>
              <small>Borivali, Mumbai</small>
            </span>
          </a>
          <nav className="site-nav">
            <a href="#shop">Shop</a>
            <a href="#offers">Offers</a>
            <Link href="/cart">Cart</Link>
            <Link href="/orders">Orders</Link>
          </nav>
          <div className="header-actions">
            <label className="search-shell">
              <span>Search</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Frames, goggles, lenses" />
            </label>
            <button className="icon-button" type="button" onClick={() => setActivePanel("wishlist")}>
              Wish<span className="header-count">{wishlist.length}</span>
            </button>
            <button className="icon-button" type="button" onClick={() => setActivePanel("cart")}>
              Cart<span className="header-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Modern optical commerce</p>
              <h1>Discover branded eyewear, contact lenses, readers, and kids optical picks.</h1>
              <p className="hero-text">
                The storefront now leans closer to a premium optical catalog, with broader
                categories, better branded assortment, and clearer customer paths from browsing to order creation.
              </p>
              <div className="hero-actions">
                <a href="#shop" className="primary-button">Browse Collection</a>
                <Link href="/cart" className="secondary-button">Checkout</Link>
              </div>
              <div className="trust-row">
                {serviceHighlights.slice(0, 3).map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="hero-metrics">
                <article><strong>{products.length}</strong><span>Products live</span></article>
                <article><strong>{orders.length}</strong><span>Orders created</span></article>
                <article><strong>{categories.length - 1}</strong><span>Core categories</span></article>
              </div>
            </div>
            <div className="hero-panels">
              <article className="hero-card strong"><p className="card-kicker">Premium assortment</p><h2>Sunglasses, eyeglasses, contact lenses, readers, and kids frames.</h2><p>The catalog feels much closer to a full optical destination now.</p></article>
              <article className="hero-card accent"><p className="card-kicker">Store operations</p><h2>Brand-led catalog plus admin controls for orders and inventory.</h2><p>This gives us a stronger retail foundation before real backend integration.</p></article>
            </div>
          </div>
        </section>

        <section className="offers-section">
          <div className="container">
            <div className="category-strip">
              {categories.slice(1).map((item) => (
                <article key={item} className="mini-card">
                  <strong>{item}</strong>
                  <span>Curated optical range</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="offers-section">
          <div className="container">
            <div className="showcase-grid">
              {showcaseTiles.map(([image, title, copy]) => (
                <article key={title} className="showcase-card">
                  <Image src={image} alt={title} width={640} height={360} />
                  <div className="showcase-copy">
                    <p className="eyebrow">{title}</p>
                    <h3>{copy}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="offers-section" id="offers">
          <div className="container">
            <div className="section-heading split">
              <div><p className="eyebrow">Sales engine</p><h2>Offer blocks are now easy to update.</h2></div>
              <p className="section-text">We can wire these to a CMS or database later.</p>
            </div>
            <div className="offer-grid">
              {offers.map(([label, title, tone]) => (
                <article key={label} className={`offer-card ${tone}`}><span>{label}</span><h3>{title}</h3></article>
              ))}
            </div>
          </div>
        </section>

        <section className="offers-section">
          <div className="container">
            <div className="section-heading split">
              <div><p className="eyebrow">Brand wall</p><h2>Recognizable eyewear brands across the catalog.</h2></div>
              <p className="section-text">This makes the storefront feel more like a destination optical retailer than a generic template.</p>
            </div>
            <div className="brand-strip">
              {featuredBrands.map((brand) => (
                <span key={brand} className="brand-pill">{brand}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="offers-section">
          <div className="container">
            <div className="section-heading split">
              <div><p className="eyebrow">Editors' picks</p><h2>Merchandised stories for premium optical shopping.</h2></div>
              <p className="section-text">A stronger retail homepage needs guided browsing, not just a filterable grid.</p>
            </div>
            <div className="editorial-grid">
              {editorialPicks.map((product) => (
                <article key={product.id} className="editorial-card">
                  <p className="eyebrow">{product.brand}</p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="price-stack">
                    <strong>{formatPrice(product.price)}</strong>
                    <span>{formatPrice(product.oldPrice)}</span>
                  </div>
                  <Link href={`/products/${product.slug}`} className="ghost-button">
                    Explore pick
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="container">
            <div className="section-heading split">
              <div><p className="eyebrow">Catalog</p><h2>Searchable products inside the restored app.</h2></div>
              <div className="toolbar-actions">
                <label className="search-shell">
                  <span>Category</span>
                  <select value={category} onChange={(event) => setCategory(event.target.value)}>
                    {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>
              </div>
            </div>
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article key={product.id} className="product-card">
                  <div className="product-media">
                    <Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 100vw, 33vw" />
                    <span className="product-badge">{product.badge}</span>
                    <button className={`wishlist-toggle${wishlist.includes(product.id) ? " active" : ""}`} type="button" onClick={() => toggleWishlist(product.id)}>
                      {wishlist.includes(product.id) ? "Saved" : "Save"}
                    </button>
                  </div>
                  <div className="product-body">
                    <div className="product-meta"><span>{product.category}</span><span>{product.brand}</span></div>
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-actions">
                      <div className="price-stack"><strong>{formatPrice(product.price)}</strong><span>{formatPrice(product.oldPrice)}</span></div>
                      <Link className="ghost-button" href={`/products/${product.slug}`}>View Details</Link>
                      <button className="ghost-button" type="button" onClick={() => setQuickViewId(product.id)}>Quick View</button>
                      <button className="primary-button" type="button" onClick={() => addToCart(product.id)}>Add to Cart</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <article className="contact-card">
              <p className="eyebrow">Store details</p>
              <h2>{siteConfig.appName} in Borivali</h2>
              <ul className="contact-list">
                <li><strong>Phone / WhatsApp</strong><span>{siteConfig.storePhone}</span></li>
                <li><strong>Hours</strong><span>Mon-Sat 10:00 AM - 8:30 PM</span></li>
              </ul>
              <div className="service-list">
                {serviceHighlights.map((item) => (
                  <span key={item} className="service-pill">{item}</span>
                ))}
              </div>
            </article>
            <form className="inquiry-form" onSubmit={submitOrder}>
              <p className="eyebrow">Checkout flow</p>
              <h2>Create an order from the cart.</h2>
              <label><span>Full name</span><input type="text" name="customerName" required /></label>
              <label><span>Phone number</span><input type="tel" name="customerPhone" required /></label>
              <label><span>Contact method</span><select name="contactMethod"><option>WhatsApp</option><option>Phone</option><option>Email</option></select></label>
              <button className="primary-button full-width" type="submit">Create Order</button>
              {message ? <p className="form-response">{message}</p> : null}
            </form>
          </div>
        </section>

        <section className="orders-section" id="orders">
          <div className="container history-grid">
            <HistoryPanel title="Recent orders" empty="No orders yet.">
              {orders.slice().reverse().map((order) => (
                <article key={order.reference} className="history-card">
                  <div className="history-card-head"><strong>{order.reference}</strong><small>{order.createdAt}</small></div>
                  <p>{order.name} | {order.method}</p>
                  <small>{formatPrice(order.subtotal)}</small>
                </article>
              ))}
            </HistoryPanel>
            <HistoryPanel title="Local catalog manager" empty="">
              <form className="admin-form" onSubmit={addProduct}>
                <label><span>Product name</span><input type="text" name="name" required /></label>
                <div className="two-col">
                  <label><span>Category</span><input type="text" name="category" placeholder="Frames" required /></label>
                  <label><span>Type</span><input type="text" name="type" placeholder="Acetate" required /></label>
                </div>
                <div className="two-col">
                  <label><span>Brand</span><input type="text" name="brand" placeholder="Sai Select" required /></label>
                  <label><span>Badge</span><input type="text" name="badge" placeholder="New Arrival" required /></label>
                </div>
                <div className="two-col">
                  <label><span>Price</span><input type="number" name="price" min="1" required /></label>
                  <label><span>Old price</span><input type="number" name="oldPrice" min="1" required /></label>
                </div>
                <label><span>Description</span><textarea name="description" rows="3" required /></label>
                <label><span>Image path</span><input type="text" name="image" defaultValue="/assets/images/products/1.jpg" required /></label>
                <button className="primary-button full-width" type="submit">Add Product</button>
              </form>
            </HistoryPanel>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div><a href="#home" className="brand footer-brand"><span className="brand-mark">SS</span><span><strong>{siteConfig.appName}</strong><small>Next.js storefront foundation</small></span></a></div>
          <div><h3>Customer</h3><ul><li><a href="#shop">Browse products</a></li><li><Link href="/orders">Recent orders</Link></li></ul></div>
          <div><h3>Operations</h3><ul><li><Link href="/cart">Checkout</Link></li><li><Link href="/orders">Orders page</Link></li><li><Link href="/api/health">API health</Link></li></ul></div>
        </div>
      </footer>

      <SidePanel title="Wishlist" open={activePanel === "wishlist"} onClose={() => setActivePanel("")}>
        {wishlist.length === 0 ? <div className="empty-state"><h3>Your wishlist is empty.</h3></div> : wishlist.map((productId) => {
          const product = products.find((entry) => entry.id === productId);
          if (!product) return null;
          return <article key={product.id} className="panel-item"><strong>{product.name}</strong><p>{formatPrice(product.price)}</p></article>;
        })}
      </SidePanel>

      <SidePanel title="Cart" open={activePanel === "cart"} onClose={() => setActivePanel("")}>
        {cart.length === 0 ? <div className="empty-state"><h3>Your cart is empty.</h3></div> : cart.map((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          if (!product) return null;
          return (
            <article key={product.id} className="panel-item">
              <strong>{product.name}</strong>
              <div className="panel-item-actions">
                <button className="qty-button" type="button" onClick={() => updateCart(product.id, "decrease")}>-</button>
                <span>Qty {item.quantity}</span>
                <button className="qty-button" type="button" onClick={() => updateCart(product.id, "increase")}>+</button>
              </div>
            </article>
          );
        })}
        <div className="cart-summary">
          <span>Subtotal</span>
          <strong>{formatPrice(cartSubtotal)}</strong>
        </div>
        <Link href="/cart" className="primary-button full-width">
          Open checkout page
        </Link>
      </SidePanel>

      {quickViewProduct ? (
        <>
          <div className="backdrop" onClick={() => setQuickViewId("")} />
          <div className="modal-shell">
            <div className="modal-card">
              <button className="modal-close" type="button" onClick={() => setQuickViewId("")}>X</button>
              <div className="modal-grid">
                <Image src={quickViewProduct.image} alt={quickViewProduct.name} width={640} height={640} />
                <div className="modal-copy">
                  <p className="eyebrow">{quickViewProduct.category}</p>
                  <h2>{quickViewProduct.name}</h2>
                  <p>{quickViewProduct.description}</p>
                  <div className="price-stack"><strong>{formatPrice(quickViewProduct.price)}</strong><span>{formatPrice(quickViewProduct.oldPrice)}</span></div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

function HistoryPanel({ title, empty, children }) {
  const items = Array.isArray(children) ? children.filter(Boolean) : children;
  return (
    <article className="history-panel">
      <h3>{title}</h3>
      <div className="history-list">{Array.isArray(items) && items.length === 0 ? <div className="empty-state"><h3>{empty}</h3></div> : items}</div>
    </article>
  );
}

function SidePanel({ title, open, onClose, children }) {
  return (
    <aside className={`side-panel${open ? " active" : ""}`} aria-hidden={!open}>
      <div className="panel-head"><h2>{title}</h2><button className="icon-button" type="button" onClick={onClose}>X</button></div>
      <div className="panel-body">{children}</div>
    </aside>
  );
}

function formatPrice(value) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}
