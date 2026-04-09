"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categoryDefinitions, syncCatalog } from "../lib/store-data";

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
  ["/assets/images/gkb/NewArrivalBanner_desk_112025.webp", "New-season eyewear", "Fresh arrivals and premium frame stories pulled into the storefront."],
  ["/assets/images/gkb/GKB-HomePage-Desktop-Banner-1.webp", "Optical destination", "Hero-led browsing for sunglasses, eyeglasses, and lens essentials."],
  ["/assets/images/gkb/Acuvue-Banner.webp", "Contact lens essentials", "A stronger lens category with clearer merchandising and image support."]
];

const trustBadges = [
  "/assets/images/gkb/GKB-TRUST-BADGES-02.png",
  "/assets/images/gkb/GKB-TRUST-BADGES-03.png",
  "/assets/images/gkb/GKB-TRUST-BADGES-04.png",
  "/assets/images/gkb/GKB-TRUST-BADGES-05.png"
];

const serviceCards = [
  [
    "/assets/images/gkb/new_try_on_bg.webp",
    "Virtual try-on",
    "Preview selected frames before visiting the store or placing an order."
  ],
  [
    "/assets/images/gkb/new_home_service_bg.webp",
    "Home service",
    "Bring a shortlist of frames closer to the customer with assisted fittings."
  ],
  [
    "/assets/images/gkb/new_find_store_bg.webp",
    "Store guidance",
    "Help customers discover fitting, eye-test, and pickup support nearby."
  ]
];

const brandSpotlights = [
  ["/assets/images/gkb/Spotlight_BE_frame.webp", "Burberry optical", "Luxury optical silhouettes with polished metal and acetate finishes."],
  ["/assets/images/gkb/Spotlight_PR_Sun.webp", "Prada sunwear", "Statement-led sunglasses for fashion-forward customers and premium gifting."],
  ["/assets/images/gkb/Spotlight_MK_frame.webp", "Michael Kors", "Everyday designer eyewear with approachable premium styling."]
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
  const [storageReady, setStorageReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  useEffect(() => {
    async function loadStorefront() {
      try {
        const [catalogResponse, ordersResponse] = await Promise.all([
          fetch("/api/catalog", { cache: "no-store" }),
          fetch("/api/orders", { cache: "no-store" })
        ]);

        if (catalogResponse.ok) {
          const { catalog } = await catalogResponse.json();
          setProducts(syncCatalog(catalog || initialProducts));
        } else {
          const savedCatalog = JSON.parse(localStorage.getItem("catalog") || "null");
          setProducts(syncCatalog(savedCatalog || initialProducts));
        }

        if (ordersResponse.ok) {
          const { orders } = await ordersResponse.json();
          setOrders(orders || []);
          localStorage.setItem("orders", JSON.stringify(orders || []));
        } else {
          setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
        }

        setWishlist(JSON.parse(localStorage.getItem("wishlist") || "[]"));
        setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
      } catch {
        try {
          const savedCatalog = JSON.parse(localStorage.getItem("catalog") || "null");
          setProducts(syncCatalog(savedCatalog || initialProducts));
          setWishlist(JSON.parse(localStorage.getItem("wishlist") || "[]"));
          setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
          setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
        } catch {}
      }

      setStorageReady(true);
    }

    loadStorefront();
  }, [initialProducts]);

  useEffect(() => {
    if (storageReady) localStorage.setItem("catalog", JSON.stringify(products));
  }, [products, storageReady]);

  useEffect(() => {
    if (storageReady) localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist, storageReady]);

  useEffect(() => {
    if (storageReady) localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, storageReady]);

  useEffect(() => {
    if (storageReady) localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders, storageReady]);

  useEffect(() => {
    setMenuOpen(false);
  }, [activePanel]);

  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const featuredBrands = [...new Set(products.map((product) => product.brand))].slice(0, 8);
  const editorialPicks = products.slice(0, 3);
  const categoryShowcase = categoryDefinitions
    .map((categoryDef) => ({
      ...categoryDef,
      products: products.filter((product) => product.category === categoryDef.name).slice(0, 3)
    }))
    .filter((categoryDef) => categoryDef.products.length > 0);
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

  function persistCart(nextCart) {
    setCart(nextCart);
    localStorage.setItem("cart", JSON.stringify(nextCart));
  }

  function toggleWishlist(productId) {
    const nextWishlist =
      wishlist.includes(productId)
        ? wishlist.filter((entry) => entry !== productId)
        : [...wishlist, productId];

    setWishlist(nextWishlist);
    localStorage.setItem("wishlist", JSON.stringify(nextWishlist));
  }

  function addToCart(productId) {
    const existing = cart.find((item) => item.productId === productId);
    const nextCart = existing
      ? cart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [...cart, { productId, quantity: 1 }];

    persistCart(nextCart);
    setActivePanel("cart");
  }

  function updateCart(productId, direction) {
    const nextCart = cart
      .map((item) =>
        item.productId !== productId
          ? item
          : {
              ...item,
              quantity:
                direction === "increase" ? item.quantity + 1 : item.quantity - 1
            }
      )
      .filter((item) => item.quantity > 0);

    persistCart(nextCart);
  }

  async function submitOrder(event) {
    event.preventDefault();
    if (isSubmittingOrder) {
      return;
    }

    if (cart.length === 0) {
      setMessage("Add a product to the cart before creating an order.");
      return;
    }
    const formData = new FormData(event.currentTarget);
    const order = {
      name: formData.get("customerName"),
      phone: formData.get("customerPhone"),
      email: "",
      method: formData.get("contactMethod"),
      items: cart.map((item) => {
        const product = products.find((entry) => entry.id === item.productId);
        return {
          productId: item.productId,
          name: product?.name || item.productId,
          quantity: item.quantity
        };
      }),
      subtotal: cartSubtotal
    };

    try {
      setIsSubmittingOrder(true);
      setMessage("");
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        setMessage(payload.error || "Could not create the order.");
        return;
      }

      const payload = await response.json();
      const nextOrders = [...orders, payload.order];
      setOrders(nextOrders);
      localStorage.setItem("orders", JSON.stringify(nextOrders));
      persistCart([]);
      setMessage(`Order ${payload.order.reference} created for store follow-up.`);
      event.currentTarget.reset();
    } catch {
      setMessage("Could not create the order.");
    } finally {
      setIsSubmittingOrder(false);
    }
  }

  return (
    <div className="page-shell">
      <header className="site-header" id="home">
        <div className="top-strip">
          <div className="container top-strip-inner">
            <p>{siteConfig.ownerName} | {siteConfig.storePhone}</p>
            <Link href="/admin">Open admin dashboard</Link>
          </div>
        </div>
        <div className="container header-main">
          <a href="#home" className="brand">
            <span className="brand-mark">SS</span>
            <span>
              <strong className="brand-name-script">{siteConfig.appName}</strong>
              <small>{siteConfig.storeTagline}</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="site-nav-shell"
          >
            Menu
          </button>
          <div className={`nav-shell${menuOpen ? " active" : ""}`} id="site-nav-shell">
          <nav className="site-nav">
            <Link href="/shop">Shop</Link>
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
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Modern optical commerce</p>
              <h1>{siteConfig.storeTagline} and {siteConfig.secondaryTagline}.</h1>
              <p className="hero-text">
                This storefront now uses the actual shop identity, customer details,
                and a cleaner structure for local eyewear browsing and order intake.
              </p>
              <div className="hero-actions">
                <Link href="/shop" className="primary-button">Browse Collection</Link>
                <Link href="/cart" className="secondary-button">Checkout</Link>
              </div>
              <div className="trust-row">
                {serviceHighlights.slice(0, 3).map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="trust-badge-row">
                {trustBadges.map((badge) => (
                  <div key={badge} className="trust-badge">
                    <Image src={badge} alt="Store trust badge" width={88} height={88} />
                  </div>
                ))}
              </div>
              <div className="hero-metrics">
                <article><strong>{products.length}</strong><span>Products live</span></article>
                <article><strong>{orders.length}</strong><span>Orders created</span></article>
                <article><strong>{categories.length - 1}</strong><span>Core categories</span></article>
              </div>
            </div>
            <div className="hero-panels">
              <article className="hero-card card-image-panel">
                <Image
                  src={siteConfig.brandCardImage}
                  alt={`${siteConfig.appName} shop card`}
                  width={640}
                  height={360}
                  priority
                />
              </article>
              <article className="hero-card strong"><p className="card-kicker">Premium assortment</p><h2>Sunglasses, eyeglasses, contact lenses, readers, and kids frames.</h2><p>The catalog feels much closer to a full optical destination now.</p></article>
              <article className="hero-card accent"><p className="card-kicker">Store operations</p><h2>Brand-led catalog plus admin controls for orders and inventory.</h2><p>This gives us a stronger retail foundation before real backend integration.</p></article>
            </div>
          </div>
        </section>

        <section className="offers-section">
          <div className="container">
            <div className="category-strip">
              {categoryShowcase.map((categoryDef) => (
                <article key={categoryDef.id} className="mini-card image-card">
                  <Image src={categoryDef.image} alt={categoryDef.name} width={240} height={160} />
                  <strong>{categoryDef.name}</strong>
                  <span>{categoryDef.description}</span>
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
              <div><p className="eyebrow">Brand spotlight</p><h2>Editorial image blocks for premium eyewear stories.</h2></div>
              <p className="section-text">These help the homepage feel merchandised, not just filtered.</p>
            </div>
            <div className="showcase-grid">
              {brandSpotlights.map(([image, title, copy]) => (
                <article key={title} className="showcase-card spotlight-card">
                  <Image src={image} alt={title} width={640} height={420} />
                  <div className="showcase-copy">
                    <p className="eyebrow">{title}</p>
                    <h3>{copy}</h3>
                  </div>
                </article>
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
                  <Image src={product.image} alt={product.name} width={560} height={360} />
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
              <h2 className="brand-name-script">{siteConfig.appName}</h2>
              <ul className="contact-list">
                <li><strong>Owner</strong><span>{siteConfig.ownerName}</span></li>
                <li><strong>Phone / WhatsApp</strong><span>{siteConfig.storePhone}</span></li>
                <li><strong>Services</strong><span>{siteConfig.storeTagline} | {siteConfig.secondaryTagline}</span></li>
                <li><strong>Address</strong><span>{siteConfig.storeAddress}</span></li>
              </ul>
              <div className="service-list">
                {serviceHighlights.map((item) => (
                  <span key={item} className="service-pill">{item}</span>
                ))}
              </div>
              <div className="contact-card-preview">
                <Image
                  src={siteConfig.brandCardImage}
                  alt={`${siteConfig.appName} card`}
                  width={520}
                  height={280}
                />
              </div>
            </article>
            <form className="inquiry-form" onSubmit={submitOrder}>
              <p className="eyebrow">Checkout flow</p>
              <h2>Create an order from the cart.</h2>
              <label><span>Full name</span><input type="text" name="customerName" maxLength="120" required /></label>
              <label><span>Phone number</span><input type="tel" name="customerPhone" maxLength="32" required /></label>
              <label><span>Contact method</span><select name="contactMethod"><option>WhatsApp</option><option>Phone</option><option>Email</option></select></label>
              <button className="primary-button full-width" type="submit" disabled={isSubmittingOrder}>
                {isSubmittingOrder ? "Creating order..." : "Create Order"}
              </button>
              {message ? <p className="form-response">{message}</p> : null}
            </form>
          </div>
        </section>

        <section className="offers-section">
          <div className="container stack-layout">
            <div className="section-heading split">
              <div><p className="eyebrow">Catalog categories</p><h2>Structured product worlds built from the image set you shared.</h2></div>
              <p className="section-text">Each category now gets its own visual story and curated products instead of blending into one giant catalog.</p>
            </div>

            {categoryShowcase.map((categoryDef) => (
              <article key={categoryDef.id} className="category-feature">
                <div className="category-feature-hero">
                  <div className="category-feature-copy">
                    <p className="eyebrow">{categoryDef.name}</p>
                    <h3>{categoryDef.title}</h3>
                    <p>{categoryDef.description}</p>
                    <Link href={`/shop`} className="ghost-button">
                      Browse {categoryDef.name}
                    </Link>
                  </div>
                  <div className="category-feature-media">
                    <Image src={categoryDef.image} alt={categoryDef.name} width={520} height={320} />
                    <Image src={categoryDef.accentImage} alt={`${categoryDef.name} accent`} width={260} height={220} />
                  </div>
                </div>

                <div className="category-product-strip">
                  {categoryDef.products.map((product) => (
                    <Link key={product.id} href={`/products/${product.slug}`} className="category-product-card">
                      <Image src={product.image} alt={product.name} width={220} height={180} />
                      <strong>{product.name}</strong>
                      <span>{product.brand}</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="offers-section">
          <div className="container">
            <div className="section-heading split">
              <div><p className="eyebrow">Retail services</p><h2>More than a catalog, closer to a full optical retail experience.</h2></div>
              <p className="section-text">Helpful service pathways make the storefront feel more complete and credible.</p>
            </div>
            <div className="service-card-grid">
              {serviceCards.map(([image, title, copy]) => (
                <article key={title} className="service-card">
                  <Image src={image} alt={title} width={520} height={320} />
                  <div className="service-card-copy">
                    <p className="eyebrow">{title}</p>
                    <h3>{copy}</h3>
                    <Link href="/shop" className="ghost-button">
                      Explore catalog
                    </Link>
                  </div>
                </article>
              ))}
            </div>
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
            <HistoryPanel title="Store operations" empty="">
              <article className="history-card">
                <strong>Admin access required</strong>
                <p>
                  Product creation and inventory changes now live in the
                  authenticated admin dashboard.
                </p>
                <Link href="/admin" className="primary-button">
                  Open admin dashboard
                </Link>
              </article>
            </HistoryPanel>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div><a href="#home" className="brand footer-brand"><span className="brand-mark">SS</span><span><strong className="brand-name-script">{siteConfig.appName}</strong><small>{siteConfig.storeAddress}</small></span></a></div>
          <div><h3>Customer</h3><ul><li><Link href="/shop">Browse products</Link></li><li><Link href="/orders">Recent orders</Link></li></ul></div>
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
