
"use client";

import { useMemo, useState } from "react";

const products = [
  {
    name: "Wireless Headphones",
    sku: "INV-001",
    category: "Electronics",
    stock: 124,
    price: "₦45,000",
    status: "In stock",
    initials: "WH",
    tone: "blue",
  },
  {
    name: "Classic Leather Bag",
    sku: "INV-002",
    category: "Fashion",
    stock: 8,
    price: "₦32,500",
    status: "Low stock",
    initials: "LB",
    tone: "purple",
  },
  {
    name: "Smart Watch Pro",
    sku: "INV-003",
    category: "Electronics",
    stock: 56,
    price: "₦78,000",
    status: "In stock",
    initials: "SW",
    tone: "cyan",
  },
  {
    name: "Premium Coffee Beans",
    sku: "INV-004",
    category: "Groceries",
    stock: 0,
    price: "₦12,000",
    status: "Out of stock",
    initials: "CB",
    tone: "orange",
  },
  {
    name: "Minimalist Desk Lamp",
    sku: "INV-005",
    category: "Home",
    stock: 32,
    price: "₦25,000",
    status: "In stock",
    initials: "DL",
    tone: "green",
  },
];

const categories = ["All products", "Electronics", "Fashion", "Groceries", "Home"];

export default function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState("All products");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All products" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <section className="product-showcase section-padding" id="product-showcase">
      <div className="container">
        <div className="product-showcase-heading">
          <div className="section-heading">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              YOUR INVENTORY, VISUALISED
            </span>

            <h2>
              Every product.
              <br />
              <span className="gradient-text">Every detail.</span>
              One place.
            </h2>

            <p className="section-description">
              Get a clear picture of what you own, what is moving, and what
              needs your attention. Your entire product catalogue, organised
              and ready when you need it.
            </p>
          </div>

          <div className="product-showcase-note glass">
            <span className="note-icon">✦</span>
            <div>
              <strong>Stay ahead of stock shortages</strong>
              <p>
                Spot low-stock products before they become a problem.
              </p>
            </div>
          </div>
        </div>

        <div className="inventory-window glass">
          <div className="inventory-window-top">
            <div className="window-title">
              <span className="window-status-dot" />
              <span>Product catalogue</span>
              <span className="window-demo-label">DEMO DATA</span>
            </div>

            <div className="inventory-window-actions">
              <span className="inventory-action-icon">⌕</span>
              <span className="inventory-action-icon">⚙</span>
              <button type="button" className="inventory-add-button">
                + Add product
              </button>
            </div>
          </div>

          <div className="inventory-summary">
            <div className="inventory-summary-card">
              <span>Total products</span>
              <strong>248</strong>
              <small>Across all categories</small>
            </div>

            <div className="inventory-summary-card">
              <span>Total stock units</span>
              <strong>3,842</strong>
              <small className="summary-positive">Inventory quantities</small>
            </div>

            <div className="inventory-summary-card">
              <span>Inventory value</span>
              <strong>₦18.6M</strong>
              <small>Illustrative total value</small>
            </div>

            <div className="inventory-summary-card warning-summary">
              <span>Stock alerts</span>
              <strong>12</strong>
              <small className="summary-warning">Needs attention</small>
            </div>
          </div>

          <div className="inventory-toolbar">
            <div className="inventory-tabs">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={activeCategory === category ? "active" : ""}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <label className="inventory-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>

          <div className="inventory-table-wrap">
            <div className="inventory-table-header">
              <span>PRODUCT</span>
              <span>CATEGORY</span>
              <span>UNIT PRICE</span>
              <span>QUANTITY</span>
              <span>STATUS</span>
            </div>

            <div className="inventory-product-list">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div className="inventory-product-row" key={product.sku}>
                    <div className="inventory-product-info">
                      <div className={`product-avatar ${product.tone}`}>
                        {product.initials}
                      </div>
                      <div>
                        <strong>{product.name}</strong>
                        <small>{product.sku}</small>
                      </div>
                    </div>

                    <span className="inventory-category">
                      {product.category}
                    </span>

                    <strong className="inventory-price">
                      {product.price}
                    </strong>

                    <span className="inventory-quantity">
                      {product.stock} units
                    </span>

                    <span
                      className={`inventory-status ${
                        product.status === "Low stock"
                          ? "low"
                          : product.status === "Out of stock"
                            ? "out"
                            : "available"
                      }`}
                    >
                      <span />
                      {product.status}
                    </span>
                  </div>
                ))
              ) : (
                <div className="inventory-empty">
                  No products match your search.
                </div>
              )}
            </div>
          </div>

          <div className="inventory-window-bottom">
            <span>
              Showing {filteredProducts.length} of {products.length} demo
              products
            </span>
            <span className="inventory-view-all">
              Explore your inventory <span>↗</span>
            </span>
          </div>
        </div>

        <div className="product-showcase-footer">
          <div>
            <span className="footer-check">✓</span>
            Easy product organisation
          </div>
          <div>
            <span className="footer-check">✓</span>
            Clear stock visibility
          </div>
          <div>
            <span className="footer-check">✓</span>
            Faster product searches
          </div>
        </div>
      </div>
    </section>
  );
}
