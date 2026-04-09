"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  categoryDefinitions,
  products as seedProducts,
  syncCatalog
} from "../../lib/store-data";

export default function ShopPage() {
  const [catalog, setCatalog] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    brand: "All",
    price: "All",
    sort: "featured"
  });

  useEffect(() => {
    async function loadCatalog() {
      try {
        const response = await fetch("/api/catalog", { cache: "no-store" });

        if (response.ok) {
          const { catalog } = await response.json();
          setCatalog(syncCatalog(catalog || seedProducts));
          return;
        }
      } catch {}

      try {
        const savedCatalog = JSON.parse(localStorage.getItem("catalog") || "null");
        setCatalog(syncCatalog(savedCatalog || seedProducts));
      } catch {
        setCatalog(seedProducts);
      }
    }

    loadCatalog();
  }, []);

  const categories = ["All", ...new Set(catalog.map((product) => product.category))];
  const brands = ["All", ...new Set(catalog.map((product) => product.brand))];

  const products = useMemo(() => {
    return [...catalog]
      .filter((product) => {
        const haystack = [
          product.name,
          product.category,
          product.brand,
          product.type,
          product.description
        ]
          .join(" ")
          .toLowerCase();

        const matchesPrice =
          filters.price === "All" ||
          (filters.price === "under-5000" && product.price < 5000) ||
          (filters.price === "5000-10000" &&
            product.price >= 5000 &&
            product.price <= 10000) ||
          (filters.price === "above-10000" && product.price > 10000);

        return (
          haystack.includes(filters.search.toLowerCase()) &&
          (filters.category === "All" || product.category === filters.category) &&
          (filters.brand === "All" || product.brand === filters.brand) &&
          matchesPrice
        );
      })
      .sort((left, right) => {
        if (filters.sort === "price-low") return left.price - right.price;
        if (filters.sort === "price-high") return right.price - left.price;
        if (filters.sort === "name") return left.name.localeCompare(right.name);
        return left.featured - right.featured;
      });
  }, [catalog, filters]);

  const groupedProducts = useMemo(() => {
    const configuredGroups = categoryDefinitions
      .map((categoryDef) => ({
        ...categoryDef,
        products: products.filter((product) => product.category === categoryDef.name)
      }))
      .filter((categoryDef) => categoryDef.products.length > 0);

    const configuredCategoryNames = new Set(configuredGroups.map((group) => group.name));
    const uncategorizedGroups = [...new Set(products.map((product) => product.category))]
      .filter((categoryName) => !configuredCategoryNames.has(categoryName))
      .map((categoryName) => ({
        id: categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: categoryName,
        title: categoryName,
        description: "Additional catalog products added through admin.",
        image: products.find((product) => product.category === categoryName)?.image || "/assets/images/gkb/Spotlight_BE_frame.webp",
        accentImage: products.find((product) => product.category === categoryName)?.image || "/assets/images/gkb/Spotlight_BE_frame.webp",
        products: products.filter((product) => product.category === categoryName)
      }));

    return [...configuredGroups, ...uncategorizedGroups];
  }, [products]);

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <main className="detail-page">
      <div className="container stack-layout">
        <section className="section-heading split">
          <div>
            <p className="eyebrow">Shop all</p>
            <h1>Browse the full optical catalog.</h1>
          </div>
          <div className="toolbar-actions">
            <Link href="/" className="ghost-button">
              Back to home
            </Link>
            <Link href="/cart" className="secondary-button">
              Go to cart
            </Link>
          </div>
        </section>

        <div className="shop-layout">
          <aside className="history-panel filter-panel">
            <h2>Filters</h2>
            <div className="admin-form compact-form">
              <label>
                <span>Search</span>
                <input
                  value={filters.search}
                  onChange={(event) => updateFilter("search", event.target.value)}
                  placeholder="Ray-Ban, readers, kids..."
                />
              </label>
              <label>
                <span>Category</span>
                <select
                  value={filters.category}
                  onChange={(event) => updateFilter("category", event.target.value)}
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Brand</span>
                <select
                  value={filters.brand}
                  onChange={(event) => updateFilter("brand", event.target.value)}
                >
                  {brands.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Price</span>
                <select
                  value={filters.price}
                  onChange={(event) => updateFilter("price", event.target.value)}
                >
                  <option value="All">All ranges</option>
                  <option value="under-5000">Under Rs. 5,000</option>
                  <option value="5000-10000">Rs. 5,000 - Rs. 10,000</option>
                  <option value="above-10000">Above Rs. 10,000</option>
                </select>
              </label>
              <label>
                <span>Sort</span>
                <select
                  value={filters.sort}
                  onChange={(event) => updateFilter("sort", event.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name</option>
                </select>
              </label>
            </div>
          </aside>

          <section className="stack-layout">
            <div className="products-toolbar">
              <p>{products.length} products found</p>
            </div>

            {groupedProducts.map((categoryDef) => (
              <section key={categoryDef.id} className="stack-layout category-shop-block">
                <article className="shop-category-banner">
                  <div className="shop-category-copy">
                    <p className="eyebrow">{categoryDef.name}</p>
                    <h2>{categoryDef.title}</h2>
                    <p>{categoryDef.description}</p>
                  </div>
                  <div className="shop-category-images">
                    <Image src={categoryDef.image} alt={categoryDef.name} width={360} height={220} />
                    <Image src={categoryDef.accentImage} alt={`${categoryDef.name} accent`} width={180} height={180} />
                  </div>
                </article>

                <div className="product-grid">
                  {categoryDef.products.map((product) => (
                    <article key={product.id} className="product-card">
                      <div className="product-media">
                        <Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 100vw, 33vw" />
                        <span className="product-badge">{product.badge}</span>
                      </div>
                      <div className="product-body">
                        <div className="product-meta">
                          <span>{product.category}</span>
                          <span>{product.brand}</span>
                        </div>
                        <h3>{product.name}</h3>
                        <p className="product-description">{product.description}</p>
                        <div className="product-actions">
                          <div className="price-stack">
                            <strong>{formatPrice(product.price)}</strong>
                            <span>{formatPrice(product.oldPrice)}</span>
                          </div>
                          <Link href={`/products/${product.slug}`} className="primary-button">
                            View Product
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}

function formatPrice(value) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}
