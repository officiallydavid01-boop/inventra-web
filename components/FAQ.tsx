
"use client";

import { useState } from "react";

const questions = [
  {
    question: "What is Inventra?",
    answer:
      "Inventra is a smart business inventory management platform that helps you organise products, monitor stock levels, track sales, manage suppliers and understand your business performance from one place.",
  },
  {
    question: "Who can use Inventra?",
    answer:
      "Inventra is designed for businesses of different sizes and industries, including retail stores, wholesalers, distributors, supermarkets and growing businesses that need better control over their stock.",
  },
  {
    question: "Does Inventra support barcode and QR scanning?",
    answer:
      "Yes. Inventra is designed to let you scan product barcodes and QR codes using your phone camera. You can also create custom Inventra QR labels for products that don't have existing barcodes.",
  },
  {
    question: "Can I upgrade or downgrade my subscription?",
    answer:
      "Yes. You will be able to change your subscription as your business needs change. Available plan features and limits will depend on the plan you choose.",
  },
  {
    question: "Can I manage multiple business locations?",
    answer:
      "Yes. Multi-location inventory management is included in selected paid plans, allowing eligible businesses to manage stock across different branches.",
  },
  {
    question: "Can my team members access Inventra?",
    answer:
      "Yes. You can invite team members based on your subscription's user limit. Higher plans are designed to provide more advanced team permissions and access control.",
  },
  {
    question: "Is my business data secure?",
    answer:
      "Protecting business information is important to us. Inventra is being built with security and access control in mind. Specific security and data protection features will be documented as they are implemented.",
  },
  {
    question: "Can I use Inventra on my phone?",
    answer:
      "Inventra is being designed with responsive layouts so you can access the web platform on mobile devices, tablets and desktop screens. A dedicated mobile app is part of the longer-term roadmap.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="faq-section section-padding" id="faq">
      <div className="container">
        <div className="section-heading faq-heading">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            GOT QUESTIONS?
          </span>

          <h2>
            Questions?
            <br />
            <span className="gradient-text">We've got answers.</span>
          </h2>

          <p className="section-description">
            Everything you need to know about getting started with Inventra.
          </p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                key={item.question}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>

                  <span className="faq-icon">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
