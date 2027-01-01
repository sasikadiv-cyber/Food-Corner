"use client";

import Image from "next/image";
import { ArrowIcon, BoxIcon, StarIcon } from "@/components/icons";
import { formatPrice, type MenuItem } from "@/lib/menu-data";

type HeroSectionProps = {
  hero: MenuItem;
  heroIndex: number;
  totalCount: number;
  onPrev: () => void;
  onNext: () => void;
  onOrderNow: () => void;
};

const stats = [
  { value: "4", label: "Stores" },
  { value: "30 min", label: "Avg. Delivery" },
  { value: "1,200+", label: "Happy Customers" },
  { value: "4.9", label: "Avg. Rating" },
];

export function HeroSection({ hero, heroIndex, totalCount, onPrev, onNext, onOrderNow }: HeroSectionProps) {
  return (
    <section className="hero" id="top" aria-label="Food Corner, real food made to crave">
      <div className="hero-copy">
        <p className="kicker entrance entrance-1">Home-cooked, made fresh daily</p>
        <h1 className="hero-title entrance entrance-2">
          Real food,
          <br />
          made to crave.
        </h1>
        <p className="hero-lead entrance entrance-3">
          No dull meals, no waiting too long — just fresh, delicious food made for every craving.
          Fresh ingredients, bold flavours, and satisfying bites delivered straight to your door.
        </p>
        <div className="hero-actions entrance entrance-4">
          <button className="btn btn-dark" onClick={onOrderNow}>
            Order Now <ArrowIcon />
          </button>
          <a className="btn btn-light" href="#menu">
            View Full Menu
          </a>
        </div>
        <dl className="hero-stats entrance entrance-5">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero-visual entrance entrance-3">
        <div className="hero-dish" key={hero.slug}>
          <Image
            src={hero.image}
            alt={`${hero.name}, served fresh on a plate`}
            fill
            priority
            sizes="(max-width: 960px) 88vw, 46vw"
          />
        </div>
        <div className="hero-chip">
          <span className="hero-chip-icon">
            <BoxIcon />
          </span>
          <div>
            <strong>{hero.name}</strong>
            <span>Ready in {hero.prepMinutes} min</span>
          </div>
        </div>
        <div className="hero-rating">
          <span className="hero-rating-star">
            <StarIcon />
          </span>
          <div>
            <strong>4.9/5.0</strong>
            <span>3,100+ reviews</span>
          </div>
        </div>
        <div className="hero-arrows">
          <button onClick={onPrev} aria-label={`Previous dish`}>
            <ArrowIcon style={{ transform: "rotate(180deg)" }} />
          </button>
          <span>
            {String(heroIndex + 1).padStart(2, "0")} / {String(totalCount).padStart(2, "0")}
          </span>
          <button onClick={onNext} aria-label={`Next dish`}>
            <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}

export function HeroPriceTag({ price }: { price: number }) {
  return <span className="sr-only">Current dish price {formatPrice(price)}</span>;
}
