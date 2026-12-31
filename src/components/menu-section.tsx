"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { PlusIcon } from "@/components/icons";
import { formatPrice, mealCategories, type MealCategory, type MenuItem } from "@/lib/menu-data";

type MenuSectionProps = {
  items: MenuItem[];
  category: MealCategory;
  onCategoryChange: (category: MealCategory) => void;
  onAdd: (item: MenuItem) => void;
};

export function MenuSection({ items, category, onCategoryChange, onAdd }: MenuSectionProps) {
  const service = mealCategories.find((meal) => meal.id === category);

  return (
    <section className="menu-section landing-section" id="menu" aria-labelledby="menu-title">
      <div className="section-heading menu-heading">
        <div>
          <p className="section-kicker">03 / Seasonal menu <span>{service?.time}</span></p>
          <h2 id="menu-title">Today’s <em>menu.</em></h2>
        </div>
        <p>A short menu, written around the best produce of the week. Every dish is prepared to order and available for dining in, pickup or local delivery.</p>
      </div>

      <div className="section-menu-tabs" role="tablist" aria-label="Choose a menu">
        {mealCategories.map((meal) => (
          <button
            key={meal.id}
            role="tab"
            id={`menu-tab-${meal.id}`}
            aria-controls="seasonal-menu-panel"
            aria-selected={category === meal.id}
            data-active={category === meal.id}
            onClick={() => onCategoryChange(meal.id)}
          >
            <span>{meal.label}</span>
            <small>{meal.time}</small>
          </button>
        ))}
      </div>

      <div className="full-menu-list" id="seasonal-menu-panel" role="tabpanel" aria-labelledby={`menu-tab-${category}`} key={category}>
        {items.map((item, index) => (
          <article className="full-menu-row" key={item.slug} style={{ "--menu-index": index } as CSSProperties}>
            <span className="menu-row-number">{String(index + 1).padStart(2, "0")}</span>
            <div className="menu-row-image">
              <Image src={item.image} alt={item.name} fill sizes="88px" />
            </div>
            <div className="menu-row-copy">
              <div className="menu-row-title">
                <h3>{item.name}</h3>
                <div>{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <p>{item.description}</p>
              <small>{item.ingredients.join(" · ")}</small>
            </div>
            <strong className="menu-row-price">{formatPrice(item.price)}</strong>
            <button className="menu-add-button" onClick={() => onAdd(item)} aria-label={`Add ${item.name} to your order`}>
              <PlusIcon /> <span>Add</span>
            </button>
          </article>
        ))}
      </div>
      <div className="menu-footnote">
        <p>Please tell our team about any allergies before ordering. We’ll always do our best to accommodate dietary requirements.</p>
        <span>Prices in USD · Taxes included</span>
      </div>
    </section>
  );
}
