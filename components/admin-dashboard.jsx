"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const imageSuggestions = [
  "/assets/images/gkb/Spotlight_BE_frame.webp",
  "/assets/images/gkb/Spotlight_PR_Sun.webp",
  "/assets/images/gkb/Spotlight_MK_frame.webp",
  "/assets/images/gkb/Acuvue-Banner.webp",
  "/assets/images/gkb/cat_thumb_1.webp",
  "/assets/images/gkb/cat_thumb_2.webp",
  "/assets/images/gkb/cat_thumb_3.webp",
  "/assets/images/branding/sai-siddhi-shop-card.jpg"
];

export default function AdminDashboard() {
  const [catalog, setCatalog] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [catalogSearch, setCatalogSearch] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [savingProductId, setSavingProductId] = useState("");
  const [removingProductId, setRemovingProductId] = useState("");
  const [inventoryProductId, setInventoryProductId] = useState("");
  const [updatingOrderReference, setUpdatingOrderReference] = useState("");
  const [createForm, setCreateForm] = useState({
    name: "",
    category: "",
    brand: "",
    type: "",
    badge: "",
    description: "",
    image: "/assets/images/gkb/Spotlight_BE_frame.webp",
    price: "",
    oldPrice: ""
  });
  const [editingProductId, setEditingProductId] = useState("");
  const [editForm, setEditForm] = useState({
    name: "",
    category: "",
    brand: "",
    type: "",
    badge: "",
    description: "",
    image: "",
    price: "",
    oldPrice: ""
  });

  useEffect(() => {
    async function load() {
      const [catalogResponse, ordersResponse] = await Promise.all([
        fetch("/api/admin/catalog", { cache: "no-store" }),
        fetch("/api/orders", { cache: "no-store" })
      ]);

      if (catalogResponse.ok) {
        const { catalog } = await catalogResponse.json();
        setCatalog(catalog);
      }

      if (ordersResponse.ok) {
        const { orders } = await ordersResponse.json();
        setOrders(orders);
      }
    }

    load();
  }, []);

  const revenue = useMemo(
    () => orders.reduce((sum, order) => sum + Number(order.subtotal || 0), 0),
    [orders]
  );
  const filteredCatalog = useMemo(() => {
    const query = catalogSearch.trim().toLowerCase();

    if (!query) {
      return catalog;
    }

    return catalog.filter((product) =>
      [product.name, product.category, product.brand, product.type, product.slug]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [catalog, catalogSearch]);

  async function updateOrderFields(orderReference, patch) {
    try {
      setUpdatingOrderReference(orderReference);
      const response = await fetch(`/api/admin/orders/${orderReference}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch)
      });

      if (!response.ok) {
        setMessage("Could not update order.");
        return;
      }

      const { order } = await response.json();
      setOrders((current) =>
        current.map((entry) =>
          entry.reference === order.reference ? order : entry
        )
      );
      setMessage(`Updated order ${order.reference}.`);
    } catch {
      setMessage("Network error while updating order.");
    } finally {
      setUpdatingOrderReference("");
    }
  }

  async function updateInventory(productId, inventory) {
    try {
      setInventoryProductId(productId);
      const response = await fetch("/api/admin/catalog", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "inventory", productId, inventory })
      });

      if (!response.ok) {
        setMessage("Could not update inventory.");
        return;
      }

      const { catalog: nextCatalog } = await response.json();
      setCatalog(nextCatalog);
      setMessage("Inventory updated.");
    } catch {
      setMessage("Network error while updating inventory.");
    } finally {
      setInventoryProductId("");
    }
  }

  async function removeProduct(productId) {
    try {
      setRemovingProductId(productId);
      const response = await fetch("/api/admin/catalog", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "remove", productId })
      });

      if (!response.ok) {
        setMessage("Could not remove product.");
        return;
      }

      const { catalog: nextCatalog } = await response.json();
      setCatalog(nextCatalog);
      setMessage("Product removed.");
    } catch {
      setMessage("Network error while removing product.");
    } finally {
      setRemovingProductId("");
    }
  }

  function startEdit(product) {
    setEditingProductId(product.id);
    setEditForm({
      name: product.name || "",
      category: product.category || "",
      brand: product.brand || "",
      type: product.type || "",
      badge: product.badge || "",
      description: product.description || "",
      image: product.image || "",
      price: String(product.price || ""),
      oldPrice: String(product.oldPrice || "")
    });
  }

  function cancelEdit() {
    setEditingProductId("");
    setEditForm({
      name: "",
      category: "",
      brand: "",
      type: "",
      badge: "",
      description: "",
      image: "",
      price: "",
      oldPrice: ""
    });
  }

  async function saveEdit(productId) {
    try {
      setSavingProductId(productId);
      const response = await fetch("/api/admin/catalog", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update",
          productId,
          product: editForm
        })
      });

      if (!response.ok) {
        setMessage("Could not update product.");
        return;
      }

      const { catalog: nextCatalog } = await response.json();
      setCatalog(nextCatalog);
      setMessage("Product updated.");
      cancelEdit();
    } catch {
      setMessage("Network error while updating product.");
    } finally {
      setSavingProductId("");
    }
  }

  async function createProduct(event) {
    event.preventDefault();
    if (creatingProduct) {
      return;
    }

    const name = String(createForm.name);
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const nextProduct = {
      id: `${slug}-${Date.now()}`,
      slug,
      name,
      category: String(createForm.category),
      brand: String(createForm.brand),
      type: String(createForm.type),
      badge: String(createForm.badge),
      description: String(createForm.description),
      image: String(createForm.image),
      price: Number(createForm.price),
      oldPrice: Number(createForm.oldPrice),
      featured: catalog.length + 1,
      inventory: "In stock",
      summary: String(createForm.description),
      features: ["Store-ready", "Editable in admin", "Server catalog entry"],
      gallery: [String(createForm.image)]
    };

    try {
      setCreatingProduct(true);
      setMessage("");
      const response = await fetch("/api/admin/catalog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextProduct)
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        setMessage(payload.error || "Could not create product. Confirm you are still logged into admin.");
        return;
      }

      const { product } = await response.json();
      setCatalog((current) => [...current, product]);
      setMessage(`${product.name} added.`);
      setCreateForm({
        name: "",
        category: "",
        brand: "",
        type: "",
        badge: "",
        description: "",
        image: "/assets/images/gkb/Spotlight_BE_frame.webp",
        price: "",
        oldPrice: ""
      });
    } catch {
      setMessage("Network error while creating product. Refresh the page and try again.");
    } finally {
      setCreatingProduct(false);
    }
  }

  async function uploadImage(file, onPath) {
    if (!file) {
      return;
    }

    setUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || !payload.path) {
        setMessage(payload.error || "Could not upload image.");
        return;
      }

      onPath(payload.path);
      setMessage(`Image uploaded: ${payload.path}`);
    } catch {
      setMessage("Network error while uploading image.");
    } finally {
      setUploadingImage(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <main className="detail-page">
      <div className="container stack-layout">
        <section className="section-heading split">
          <div>
            <p className="eyebrow">Admin dashboard</p>
            <h1>Manage catalog and order flow on the server.</h1>
          </div>
          <div className="toolbar-actions">
            <Link href="/" className="ghost-button">
              Back to storefront
            </Link>
            <button className="secondary-button" type="button" onClick={logout}>
              Log out
            </button>
          </div>
        </section>

        {message ? <p className="form-response">{message}</p> : null}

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
            <h2>Add product</h2>
            <form className="admin-form compact-form" onSubmit={createProduct}>
              <label>
                <span>Product name</span>
                <input
                  type="text"
                  name="name"
                  value={createForm.name}
                  onChange={(event) =>
                    setCreateForm((current) => ({ ...current, name: event.target.value }))
                  }
                  required
                />
              </label>
              <div className="two-col">
                <label>
                  <span>Category</span>
                  <input
                    type="text"
                    name="category"
                    placeholder="Eyeglasses"
                    value={createForm.category}
                    onChange={(event) =>
                      setCreateForm((current) => ({ ...current, category: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  <span>Type</span>
                  <input
                    type="text"
                    name="type"
                    placeholder="Acetate"
                    value={createForm.type}
                    onChange={(event) =>
                      setCreateForm((current) => ({ ...current, type: event.target.value }))
                    }
                    required
                  />
                </label>
              </div>
              <div className="two-col">
                <label>
                  <span>Brand</span>
                  <input
                    type="text"
                    name="brand"
                    placeholder="Sai Siddhi"
                    value={createForm.brand}
                    onChange={(event) =>
                      setCreateForm((current) => ({ ...current, brand: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  <span>Badge</span>
                  <input
                    type="text"
                    name="badge"
                    placeholder="New Arrival"
                    value={createForm.badge}
                    onChange={(event) =>
                      setCreateForm((current) => ({ ...current, badge: event.target.value }))
                    }
                    required
                  />
                </label>
              </div>
              <div className="two-col">
                <label>
                  <span>Price</span>
                  <input
                    type="number"
                    name="price"
                    min="1"
                    value={createForm.price}
                    onChange={(event) =>
                      setCreateForm((current) => ({ ...current, price: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  <span>Old price</span>
                  <input
                    type="number"
                    name="oldPrice"
                    min="1"
                    value={createForm.oldPrice}
                    onChange={(event) =>
                      setCreateForm((current) => ({ ...current, oldPrice: event.target.value }))
                    }
                    required
                  />
                </label>
              </div>
              <label>
                <span>Description</span>
                <textarea
                  name="description"
                  rows="3"
                  value={createForm.description}
                  onChange={(event) =>
                    setCreateForm((current) => ({ ...current, description: event.target.value }))
                  }
                  required
                />
              </label>
              <label>
                <span>Image path</span>
                <input
                  type="text"
                  name="image"
                  list="admin-image-options"
                  value={createForm.image}
                  onChange={(event) =>
                    setCreateForm((current) => ({ ...current, image: event.target.value }))
                  }
                  required
                />
              </label>
              <label>
                <span>Upload image</span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  onChange={(event) =>
                    uploadImage(event.target.files?.[0], (path) =>
                      setCreateForm((current) => ({ ...current, image: path }))
                    )
                  }
                />
              </label>
              <small className="field-help">
                Use a public path such as `/assets/images/gkb/Spotlight_BE_frame.webp`.
              </small>
              {createForm.image ? (
                <div className="admin-image-preview">
                  <img src={createForm.image} alt="Selected product image" />
                </div>
              ) : null}
              <button className="primary-button full-width" type="submit" disabled={uploadingImage || creatingProduct}>
                {uploadingImage ? "Uploading..." : creatingProduct ? "Creating..." : "Create product"}
              </button>
            </form>
            <datalist id="admin-image-options">
              {imageSuggestions.map((imagePath) => (
                <option key={imagePath} value={imagePath} />
              ))}
            </datalist>
          </section>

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
                              updateOrderFields(order.reference, {
                                status: event.target.value
                              })
                            }
                            disabled={updatingOrderReference === order.reference}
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
                              updateOrderFields(order.reference, {
                                paymentStatus: event.target.value
                              })
                            }
                            disabled={updatingOrderReference === order.reference}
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
            <div className="section-heading split">
              <div>
                <h2>Catalog inventory</h2>
                <p className="section-text">Search by product, brand, type, or category.</p>
              </div>
              <label className="search-shell">
                <span>Search catalog</span>
                <input
                  type="search"
                  value={catalogSearch}
                  onChange={(event) => setCatalogSearch(event.target.value)}
                  placeholder="Ray-Ban, Kids, Acetate"
                />
              </label>
            </div>
            <div className="history-list">
              {filteredCatalog.length === 0 ? (
                <div className="empty-state">
                  <h3>No matching products found.</h3>
                </div>
              ) : (
                filteredCatalog.map((product) => (
                  <article key={product.id} className="history-card">
                    {editingProductId === product.id ? (
                      <div className="admin-form compact-form">
                        <label>
                          <span>Product name</span>
                          <input
                            value={editForm.name}
                            onChange={(event) =>
                              setEditForm((current) => ({ ...current, name: event.target.value }))
                            }
                          />
                        </label>
                        <div className="two-col">
                          <label>
                            <span>Category</span>
                            <input
                              value={editForm.category}
                              onChange={(event) =>
                                setEditForm((current) => ({ ...current, category: event.target.value }))
                              }
                            />
                          </label>
                          <label>
                            <span>Type</span>
                            <input
                              value={editForm.type}
                              onChange={(event) =>
                                setEditForm((current) => ({ ...current, type: event.target.value }))
                              }
                            />
                          </label>
                        </div>
                        <div className="two-col">
                          <label>
                            <span>Brand</span>
                            <input
                              value={editForm.brand}
                              onChange={(event) =>
                                setEditForm((current) => ({ ...current, brand: event.target.value }))
                              }
                            />
                          </label>
                          <label>
                            <span>Badge</span>
                            <input
                              value={editForm.badge}
                              onChange={(event) =>
                                setEditForm((current) => ({ ...current, badge: event.target.value }))
                              }
                            />
                          </label>
                        </div>
                        <div className="two-col">
                          <label>
                            <span>Price</span>
                            <input
                              type="number"
                              value={editForm.price}
                              onChange={(event) =>
                                setEditForm((current) => ({ ...current, price: event.target.value }))
                              }
                            />
                          </label>
                          <label>
                            <span>Old price</span>
                            <input
                              type="number"
                              value={editForm.oldPrice}
                              onChange={(event) =>
                                setEditForm((current) => ({ ...current, oldPrice: event.target.value }))
                              }
                            />
                          </label>
                        </div>
                        <label>
                          <span>Description</span>
                          <textarea
                            rows="3"
                            value={editForm.description}
                            onChange={(event) =>
                              setEditForm((current) => ({ ...current, description: event.target.value }))
                            }
                          />
                        </label>
                        <label>
                          <span>Image path</span>
                          <input
                            list="admin-image-options"
                            value={editForm.image}
                            onChange={(event) =>
                              setEditForm((current) => ({ ...current, image: event.target.value }))
                            }
                          />
                        </label>
                        <label>
                          <span>Upload image</span>
                          <input
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp"
                            onChange={(event) =>
                              uploadImage(event.target.files?.[0], (path) =>
                                setEditForm((current) => ({ ...current, image: path }))
                              )
                            }
                          />
                        </label>
                        {editForm.image ? (
                          <div className="admin-image-preview">
                            <img src={editForm.image} alt="Edit product image" />
                          </div>
                        ) : null}
                        <div className="toolbar-actions">
                          <button
                            className="primary-button"
                            type="button"
                            onClick={() => saveEdit(product.id)}
                            disabled={savingProductId === product.id || uploadingImage}
                          >
                            {savingProductId === product.id ? "Saving..." : "Save"}
                          </button>
                          <button
                            className="ghost-button"
                            type="button"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="history-card-head">
                          <strong>{product.name}</strong>
                          <small>{formatPrice(product.price)}</small>
                        </div>
                        <p>
                          {product.category} | {product.brand} | {product.type}
                        </p>
                      </>
                    )}
                    <div className="status-row">
                      <label>
                        <span>Inventory</span>
                        <select
                          value={product.inventory || "In stock"}
                          onChange={(event) =>
                            updateInventory(product.id, event.target.value)
                          }
                          disabled={inventoryProductId === product.id}
                        >
                          <option>In stock</option>
                          <option>Low stock</option>
                          <option>Out of stock</option>
                        </select>
                      </label>
                      <button
                        className="ghost-button"
                        type="button"
                        onClick={() => startEdit(product)}
                        disabled={removingProductId === product.id}
                      >
                        Edit
                      </button>
                      <button
                        className="ghost-button danger-button"
                        type="button"
                        onClick={() => removeProduct(product.id)}
                        disabled={removingProductId === product.id}
                      >
                        {removingProductId === product.id ? "Removing..." : "Remove"}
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
