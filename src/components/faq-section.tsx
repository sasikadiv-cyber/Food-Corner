"use client";

import { useState } from "react";
import { PlusIcon } from "@/components/icons";

const questions = [
  {
    question: "How long does delivery take?",
    answer:
      "Most orders arrive in 25–35 minutes. During the dinner rush it can take a little longer — the checkout shows the current estimate for your area before you confirm.",
  },
  {
    question: "Do you deliver to my area?",
    answer:
      "We currently deliver from four stores across the district, covering roughly a 6 km radius around each one. Enter your address at checkout and we’ll confirm instantly whether a store covers you.",
  },
  {
    question: "Can I order pickup instead?",
    answer:
      "Yes. Choose pickup at checkout, and we’ll have your order packed and waiting at the counter. Pickup orders have no delivery fee.",
  },
  {
    question: "How do I use my 20% first-order discount?",
    answer:
      "The 20% welcome offer is applied automatically to your first order — no code needed. It works on pickup and delivery, every item on the menu.",
  },
  {
    question: "Can you cater for allergies and dietary needs?",
    answer:
      "Vegetarian, plant-based and gluten-free dishes are marked on the menu. Add your allergy notes in the kitchen notes field at checkout and the kitchen will take it from there.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <p className="kicker" data-reveal="">
        Good to know
      </p>
      <h2 data-reveal="">Quick questions, answered.</h2>
      <div className="faq-list" data-reveal="">
        {questions.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          return (
            <article className="faq-item" data-open={isOpen} key={item.question}>
              <h3>
                <button onClick={() => setOpenIndex(isOpen ? null : index)} aria-expanded={isOpen} aria-controls={panelId}>
                  {item.question}
                  <PlusIcon />
                </button>
              </h3>
              <div className="faq-answer" id={panelId} aria-hidden={!isOpen}>
                <div>
                  <p>{item.answer}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
