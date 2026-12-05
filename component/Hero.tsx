
"use client";

import { useState } from "react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState("Overview");

  const tabs = ["Overview", "Inventory", "Sales"];

  return (
    <section className="hero-section app-background">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot" />
            THE SMARTER WAY TO RUN YOUR BUSINESS
          </div>

          <h1 className="hero-title">
            Your business,
            <br />
            <span className="gradient-text">under control.</span>
          </h1>

          <p className="hero-description">
            Manage your inventory, track sales, monitor performance and make
            smarter decisions — all from one powerful platform.
          </p>

          <div className="hero-actions">
            <a href="#get-started" className="btn-primary hero-primary">
              Start Managing Smarter
              <span aria-hidden="true">↗</span>
            </a>

            <a href="#features" className="btn-secondary hero-secondary">
              Explore Features
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars" aria-hidden="true">
              <span>A</span>
              <span>B</span>
              <span>C</span>
              <span>+</span>
            </div>
            <p>
              <strong>One platform.</strong> Complete business visibility.
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="dashboard-window glass">
            <div className="dashboard-topbar">
              <div className="dashboard-brand">
                <span className="mini-brand-icon">I</span>
                <span>inventra</span>
              </div>

              <div className="dashboard-top-actions">
                <span className="dashboard-indicator" />
                <span className="dashboard-avatar">JD</span>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dashboard-heading">
                <div>
                  <span className="dashboard-eyebrow">BUSINESS OVERVIEW</span>
                  <h3>Your Dashboard</h3>
                  <p>Here's what's happening with your business.</p>
                </div>

                <span className="dashboard-date">Today</span>
              </div>

              <div className="dashboard-tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={activeTab === tab ? "active" : ""}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="dashboard-stats">
                <div className="stat-card">
                  <span className="stat-icon inventory-icon">▦</span>
                  <span className="stat-label">
                    {activeTab === "Sales"
                      ? "Total Orders"
                      : activeTab === "Inventory"
                        ? "Total Products"
                        : "Total Products"}
                  </span>
                  <strong>
                    {activeTab === "Sales"
                      ? "1,284"
                      : activeTab === "Inventory"
                        ? "2,450"
                        : "2,450"}
                  </strong>
                  <span className="stat-growth">↗ 12.8% this month</span>
                </div>

                <div className="stat-card">
                  <span className="stat-icon revenue-icon">₦</span>
                  <span className="stat-label">
                    {activeTab === "Inventory" ? "Stock Value" : "Total Revenue"}
                  </span>
                  <strong>
                    {activeTab === "Inventory" ? "₦8.4M" : "₦4.8M"}
                  </strong>
                  <span className="stat-growth">↗ 8.2% this month</span>
                </div>
              </div>

              <div className="dashboard-lower">
                <div className="chart-card">
                  <div className="chart-heading">
                    <div>
                      <strong>
                        {activeTab === "Inventory"
                          ? "Stock Movement"
                          : activeTab === "Sales"
                            ? "Sales Performance"
                            : "Business Performance"}
                      </strong>
                      <span>Last 7 days</span>
                    </div>
                    <span className="chart-menu">•••</span>
                  </div>

                  <div className="chart">
                    <div className="chart-grid">
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <svg
                      viewBox="0 0 400 130"
                      preserveAspectRatio="none"
                      role="img"
                      aria-label="Illustrative upward business performance chart"
                    >
                      <defs>
                        <linearGradient
                          id="chartFill"
                          x1="0"
                          x2="0"
                          y1="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#45D9FF" stopOpacity=".3" />
                          <stop offset="100%" stopColor="#45D9FF" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 105 C35 95 45 80 80 87 S130 95 160 65 S215 82 245 50 S300 65 330 30 S370 42 400 10 L400 130 L0 130 Z"
                        fill="url(#chartFill)"
                      />
                      <path
                        d="M0 105 C35 95 45 80 80 87 S130 95 160 65 S215 82 245 50 S300 65 330 30 S370 42 400 10"
                        fill="none"
                        stroke="#45D9FF"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="chart-labels">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </div>

                <div className="activity-card">
                  <strong>Stock Status</strong>
                  <div className="stock-status">
                    <span className="stock-dot healthy" />
                    <span>In Stock</span>
                    <strong>78%</strong>
                  </div>
                  <div className="stock-status">
                    <span className="stock-dot low" />
                    <span>Low Stock</span>
                    <strong>16%</strong>
                  </div>
                  <div className="stock-status">
                    <span className="stock-dot out" />
                    <span>Out of Stock</span>
                    <strong>6%</strong>
                  </div>
                  <div className="stock-progress">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-card floating-stock glass">
            <span className="floating-icon">✓</span>
            <div>
              <strong>Inventory synced</strong>
              <span>Everything is up to date</span>
            </div>
          </div>

          <div className="floating-card floating-growth glass">
            <span className="growth-icon">↗</span>
            <div>
              <strong>+18.6%</strong>
              <span>Business growth</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-bottom-glow" />
    </section>
  );
}
