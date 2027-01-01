"use client";

import Image from "next/image";
import { ArrowIcon } from "@/components/icons";

export function PromoSection({ onOrderNow }: { onOrderNow: () => void }) {
  return (
    <section className="promo-section" id="offers" aria-labelledby="promo-title">
      <div className="promo-copy" data-reveal="">
        <p className="kicker">Limited time offer</p>
        <h2 id="promo-title">Get 20% off your first order.</h2>
        <p className="promo-lead">
          Craving something delicious? Enjoy 20% off your first order and discover your new
          favorite meals, made fresh and delivered straight to your door.
        </p>
        <button className="btn btn-dark" onClick={onOrderNow}>
          Order Now <ArrowIcon />
        </button>
      </div>
      <div className="promo-visual" data-reveal="">
        <Image
          src="/dishes/pumpkin-grains.png"
          alt="A freshly prepared plate from the Food Corner kitchen"
          fill
          sizes="(max-width: 900px) 80vw, 380px"
        />
      </div>
    </section>
  );
}
