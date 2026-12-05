
"use client";

import { useState } from "react";

const plans = [
  {
    name: "Free",
    monthly: 0,
    annual: 0,
    description: "Explore Inventra and organise your business.",
    products: "50 products",
    users: "1 team member",
    locations: "1 location",
    features: [
      "Product management",
      "Stock tracking and adjustments",
      "Supplier management",
      "Customer management",
      "Sales tracking",
      "Basic reports",
    ],
  },
  {
    name: "Starter",
    monthly: 7500,
    annual: 75000,
    description: "Everything you need to run a small business.",
    products: "500 products",
    users: "2 team members",
    locations: "1 location",
    features: [
      "Everything in Free",
      "Barcode and QR scanning",
      "Stock alerts",
      "Basic inventory analytics",
    ],
  },
  {
    name: "Professional",
    monthly: 20000,
    annual: 200000,
    description: "More control for growing businesses.",
    products: "5,000 products",
    users: "10 team members",
    locations: "Up to 3 locations",
    features: [
      "Everything in Starter",
      "Purchasing management",
      "Advanced analytics",
      "Advanced inventory reports",
      "Priority support",
    ],
  },
  {
    name: "Business",
    monthly: 50000,
    annual: 500000,
    description: "Powerful management for bigger operations.",
    products: "Unlimited products",
    users: "20 team members",
    locations: "Up to 10 locations",
    recommended: true,
    features: [
      "Everything in Professional",
      "Advanced team permissions",
      "Multi-location management",
      "Advanced business analytics",
      "Priority support",
    ],
  },
];

const comparisons = [
  { feature: "Product management", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Stock tracking", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Stock adjustments", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Supplier management", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Customer management", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Sales tracking", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Basic reports", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Barcode & QR scanning", values: ["—", "✓", "✓", "✓"] },
  { feature: "Stock alerts", values: ["—", "✓", "✓", "✓"] },
  { feature: "Purchasing management", values: ["—", "—", "✓", "✓"] },
  { feature: "Advanced analytics", values: ["—", "—", "✓", "✓"] },
  { feature: "Multi-location management", values: ["—", "—", "Limited", "✓"] },
  { feature: "Advanced team permissions", values: ["—", "—", "—", "✓"] },
];

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const formatPrice = (price: number) =>
  `₦${price.toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;

  return (
    <main className="pricing-page section-padding">
      <div className="container">
        <div className="pricing-heading">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            INVENTRA PRICING
          </span>

          <h1>
            The right tools.
            <br />
            <span className="gradient-text">The right plan.</span>
          </h1>

          <p className="section-description">
            Start with what you need today. Upgrade when your business
            is ready for more.
          </p>

          <div className="pricing-billing-toggle">
            <button
              type="button"
              className={billing === "monthly" ? "active" : ""}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>

            <button
              type="button"
              className={billing === "yearly" ? "active" : ""}
              onClick={() => setBilling("yearly")}
            >
              Yearly
              <span className="billing-save">Save 2 months</span>
            </button>
          </div>

          <p className="pricing-billing-note">
            Choose annual billing and get two months free.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => {
            const price =
  billing === "monthly" ?
  plan.monthly :
  Math.round(plan.annual / 12);

            const annualSavings =
              plan.monthly * 12 - plan.annual;

            return (
              <article
                className={`pricing-card ${
                  plan.recommended ? "pricing-card-featured" : ""
                }`}
                key={plan.name}
              >
                {plan.recommended && (
                  <div className="pricing-popular">
                    MOST POPULAR
                  </div>
                )}

                <div className="pricing-card-heading">
                  <h2>{plan.name}</h2>
                  <p>{plan.description}</p>
                </div>

                <div className="pricing-price">
                  <strong>{formatPrice(price)}</strong>
                  <span>/ month</span>
                </div>

                {plan.monthly === 0 ? (
                  <p className="pricing-billing-detail">
                    Free forever
                  </p>
                ) : billing === "yearly" ? (
                  <p className="pricing-billing-detail">
                    {formatPrice(plan.annual)} billed yearly
                  </p>
                ) : (
                  <p className="pricing-billing-detail">
                    Billed monthly
                  </p>
                )}

                {billing === "yearly" && annualSavings > 0 && (
                  <p className="pricing-savings">
                    You save {formatPrice(annualSavings)} per year
                  </p>
                )}

                <div className="pricing-limits">
                  <div>
                    <span>Products</span>
                    <strong>{plan.products}</strong>
                  </div>
                  <div>
                    <span>Team</span>
                    <strong>{plan.users}</strong>
                  </div>
                  <div>
                    <span>Locations</span>
                    <strong>{plan.locations}</strong>
                  </div>
                </div>

                <a
                  href={`/signup?plan=${plan.name.toLowerCase()}`}
                  className={
                    plan.recommended
                      ? "btn-primary pricing-button"
                      : "btn-secondary pricing-button"
                  }
                >
                  {plan.name === "Free"
                    ? "Get started free"
                    : "Choose " + plan.name}
                </a>

                <div className="pricing-features">
                  <strong>What's included</strong>

                  {plan.features.map((feature) => (
                    <div className="pricing-feature" key={feature}>
                      <span>✓</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="pricing-enterprise glass">
          <div>
            <span className="eyebrow">BUILT FOR BIGGER OPERATIONS</span>
            <h2>Need something more powerful?</h2>
            <p>
              Get a tailored Inventra experience with custom limits,
              dedicated onboarding and specialised support.
            </p>
          </div>

          <a href="mailto:sales@inventra.com" className="btn-secondary">
            Contact sales
          </a>
        </div>

        <section className="pricing-comparison">
          <div className="section-heading">
            <span className="eyebrow">
              COMPARE YOUR OPTIONS
            </span>

            <h2>
              Know exactly
              <br />
              <span className="gradient-text">what you're getting.</span>
            </h2>

            <p className="section-description">
              Every plan gives you the essential tools to manage
              your inventory and business.
            </p>
          </div>

          <div className="comparison-table-wrap glass">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Features</th>
                  <th>Free</th>
                  <th>Starter</th>
                  <th>Professional</th>
                  <th>Business</th>
                </tr>
              </thead>

              <tbody>
                {comparisons.map((item) => (
                  <tr key={item.feature}>
                    <td>{item.feature}</td>
                    {item.values.map((value, index) => (
                      <td
                        key={index}
                        className={value === "✓" ? "comparison-yes" : ""}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="pricing-trial-note">
          <span>✦</span>
          <div>
            <strong>Try Professional for 14 days.</strong>
            <p>
              Experience advanced Inventra features before choosing
              the plan that works for you.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
