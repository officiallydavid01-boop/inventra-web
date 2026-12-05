
const features = [
  {
    number: "01",
    icon: "▦",
    title: "Smart Inventory Management",
    description:
      "Keep every product organised. Track quantities, monitor stock levels, manage product variations and maintain accurate inventory records.",
    tag: "CORE FEATURE",
    accent: "cyan",
  },
  {
    number: "02",
    icon: "⌗",
    title: "Barcode & QR Scanning",
    description:
      "Scan existing product barcodes with your phone camera or create custom QR labels for products that don't have one.",
    tag: "SMART SCANNING",
    accent: "violet",
  },
  {
    number: "03",
    icon: "◈",
    title: "Sales Tracking",
    description:
      "Record sales, monitor transactions and understand how products perform over time without needing a full POS setup.",
    tag: "BUSINESS INSIGHTS",
    accent: "blue",
  },
  {
    number: "04",
    icon: "⇧",
    title: "Purchases & Restocking",
    description:
      "Track incoming stock, manage purchase records and stay ahead of replenishment before important products run out.",
    tag: "STOCK CONTROL",
    accent: "purple",
  },
  {
    number: "05",
    icon: "◎",
    title: "Supplier Management",
    description:
      "Keep supplier information, purchase history and important business contacts organised in one accessible place.",
    tag: "RELATIONSHIPS",
    accent: "cyan",
  },
  {
    number: "06",
    icon: "⌁",
    title: "Reports & Analytics",
    description:
      "Turn your business activity into useful insights. Understand stock value, sales trends, product performance and more.",
    tag: "DATA INTELLIGENCE",
    accent: "violet",
  },
  {
    number: "07",
    icon: "♧",
    title: "Customer Management",
    description:
      "Maintain customer records and purchase histories so you can better understand the people buying from your business.",
    tag: "CUSTOMER RECORDS",
    accent: "blue",
  },
  {
    number: "08",
    icon: "◉",
    title: "Team & Access Control",
    description:
      "Bring your team into one workspace. Assign roles and permissions while keeping important business operations organised.",
    tag: "TEAM MANAGEMENT",
    accent: "purple",
  },
  {
    number: "09",
    icon: "⌂",
    title: "Multi-Location Management",
    description:
      "Manage stock across multiple branches or storage locations and get a clearer picture of your entire operation.",
    tag: "GROW WITH CONFIDENCE",
    accent: "cyan",
  },
];

export default function Features() {
  return (
    <section className="features-section section-padding" id="features">
      <div className="container">
        <div className="section-heading features-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line" />
            EVERYTHING IN ONE PLACE
          </span>

          <h2>
            More control.
            <br />
            <span className="gradient-text">Less complexity.</span>
          </h2>

          <p className="section-description">
            Everything you need to organise your inventory, understand your
            business and make confident decisions — without juggling multiple
            tools.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article
              className={`feature-card feature-${feature.accent}`}
              key={feature.number}
            >
              <div className="feature-card-top">
                <span className="feature-icon" aria-hidden="true">
                  {feature.icon}
                </span>
                <span className="feature-number">{feature.number}</span>
              </div>

              <span className="feature-tag">{feature.tag}</span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <div className="feature-card-bottom">
                <span>Explore capability</span>
                <span className="feature-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="features-footer glass">
          <div>
            <span className="features-footer-label">
              BUILT TO GROW WITH YOU
            </span>
            <h3>
              Start organised.
              <span className="gradient-text"> Scale confidently.</span>
            </h3>
            <p>
              Whether you're managing a small shop or a growing operation,
              Inventra gives you a clearer view of your business.
            </p>
          </div>

          <a href="#get-started" className="btn-primary features-cta">
            Get Started <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
