"use client";

import { useState } from "react";
import { ArrowIcon, BrandMark, PlusIcon, SocialIcon } from "@/components/icons";

const questions = [
  {
    question: "Do I need to reserve a table?",
    answer: "Not always. We keep several tables for walk-ins every day. For dinner after 19:00, weekend brunch and groups of five or more, use the table planner to prepare your details, then call us before your visit.",
  },
  {
    question: "Can you cater for allergies and dietary needs?",
    answer: "Our menu includes vegetarian, plant-based and gluten-free choices. Tell the team about allergies when requesting a table or ordering; because our kitchen handles nuts, gluten and dairy, we cannot guarantee a completely allergen-free environment.",
  },
  {
    question: "Can I order the menu for takeaway?",
    answer: "Yes. Most dishes are available for pickup throughout the day, and local delivery carries a $4 fee. Build a demo order summary in your browser, then call the restaurant directly to place it.",
  },
  {
    question: "Is the dining room accessible?",
    answer: "The restaurant has a step-free entrance and an accessible restroom. Add any particular requirements to your table request and our team will help arrange a comfortable seating position.",
  },
  {
    question: "What about larger groups and private dining?",
    answer: "Online requests are for one to eight guests. For nine or more, birthdays, team dinners or full-room hire, call us so we can discuss a set menu, timing and the best part of the room for your group.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="faq-section landing-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-layout">
        <div className="faq-intro">
          <p className="section-kicker">06 / Good to know</p>
          <h2 id="faq-title">Before<br /><em>you visit.</em></h2>
          <p>A few useful details. If your question isn’t here, our team is one call away.</p>
          <a className="text-link" href="tel:+15550142424">Call the restaurant <ArrowIcon /></a>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <article className="faq-item" data-open={isOpen} key={item.question}>
                <h3>
                  <button onClick={() => setOpenIndex(isOpen ? null : index)} aria-expanded={isOpen} aria-controls={panelId}>
                    <span><small>{String(index + 1).padStart(2, "0")}</small>{item.question}</span>
                    <PlusIcon />
                  </button>
                </h3>
                <div className="faq-answer" id={panelId} aria-hidden={!isOpen}>
                  <div><p>{item.answer}</p></div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="#top" aria-label="Foodzone, back to top"><BrandMark /><span>Good food.<br /><em>No noise.</em></span></a>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#menu">Menu</a><a href="#reserve">Table planner</a><a href="#visit">Visit</a><a href="#faq">FAQs</a>
          </nav>
          <div className="footer-contact"><a href="tel:+15550142424">+1 555 014 2424</a><a href="mailto:hello@foodzone.co">hello@foodzone.co</a><span>24 King Street · Old Market District</span></div>
          <a className="back-to-top" href="#top">Back to top <span>↑</span></a>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Foodzone. All rights reserved.</p>
          <p>Breakfast · Lunch · Dinner</p>
          <div className="social-links">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><SocialIcon name="facebook" /></a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><SocialIcon name="twitter" /></a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon name="instagram" /></a>
          </div>
        </div>
      </footer>
    </section>
  );
}
