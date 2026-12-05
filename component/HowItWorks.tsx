
const steps = [
  {
    number: "01",
    icon: "⌂",
    title: "Create your workspace",
    description:
      "Set up your Inventra account and add your business details. Your workspace becomes the central home for your operations.",
    detail: "A workspace built around your business",
    accent: "cyan",
  },
  {
    number: "02",
    icon: "▦",
    title: "Add your products",
    description:
      "Build your product catalogue with names, prices, quantities, categories and other important details. You can also use barcode scanning.",
    detail: "Your products, organised in one place",
    accent: "violet",
  },
  {
    number: "03",
    icon: "⇄",
    title: "Manage your inventory",
    description:
      "Record incoming stock, track sales and monitor stock movements. Stay informed about low-stock products and changing quantities.",
    detail: "Know what comes in and what goes out",
    accent: "blue",
  },
  {
    number: "04",
    icon: "◈",
    title: "Understand your business",
    description:
      "Use clear reports and analytics to monitor stock value, review sales activity and make better-informed business decisions.",
    detail: "Turn business activity into insights",
    accent: "purple",
  },
];

export default function HowItWorks() {
  return (
    <section className="how-section section-padding" id="how-it-works">
      <div className="container">
        <div className="how-heading">
          <div className="how-intro">
            <span className="section-eyebrow">
              <span className="eyebrow-line" />
              SIMPLE BY DESIGN
            </span>

            <h2>
              From setup to
              <br />
              <span className="gradient-text">complete control.</span>
            </h2>
          </div>

          <p className="section-description">
            Getting your business organised shouldn't be complicated. Inventra
            gives you a straightforward path from your first product entry to
            complete inventory visibility.
          </p>
        </div>

        <div className="steps-container">
          <div className="steps-connector" aria-hidden="true" />

          {steps.map((step) => (
            <article
              className={`step-card step-${step.accent}`}
              key={step.number}
            >
              <div className="step-number-wrap">
                <span className="step-number">{step.number}</span>
                <span className="step-icon" aria-hidden="true">
                  {step.icon}
                </span>
              </div>

              <div className="step-content">
                <span className="step-label">STEP {step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>

                <div className="step-detail">
                  <span className="step-check">✓</span>
                  {step.detail}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="how-bottom">
          <div className="how-bottom-line" />
          <p>
            Your business doesn't have to be complicated.
            <strong> Your tools shouldn't be either.</strong>
          </p>
          <div className="how-bottom-line" />
        </div>
      </div>
    </section>
  );
}
