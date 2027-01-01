"use client";

import Image from "next/image";
import { HeartIcon, MinusIcon, PlusIcon, StarIcon } from "@/components/icons";
import { filterLabel, matchesFilter, type FilterState } from "@/lib/food-types";
import { formatPrice, type MenuItem } from "@/lib/menu-data";

type MenuCardsProps = {
  items: MenuItem[];
  filter: FilterState;
  cart: Record<string, number>;
  wishlist: string[];
  onToggleWishlist: (slug: string) => void;
  onSetQuantity: (slug: string, quantity: number) => void;
  onClearFilter: () => void;
};

export function MenuCards({ items, filter, cart, wishlist, onToggleWishlist, onSetQuantity, onClearFilter }: MenuCardsProps) {
  const visible = items.filter((item) => matchesFilter(item, filter));

  return (
    <section className="menu-cards-section" id="menu" aria-labelledby="menu-title">
      <div className="section-intro" data-reveal="">
        <div>
          <p className="kicker">Cooked fresh · Served hot</p>
          <h2 id="menu-title">{filter.kind === "all" ? "Today’s menu" : filterLabel(filter)}</h2>
        </div>
        {filter.kind !== "all" ? (
          <button className="text-link" onClick={onClearFilter}>
            Clear filter
          </button>
        ) : (
          <p className="section-note">{visible.length} dishes ready for the stove right now.</p>
        )}
      </div>

      {visible.length === 0 ? (
        <p className="menu-empty">Nothing on this shelf right now — try another food type above.</p>
      ) : (
        <div className="menu-grid" key={filter.kind === "all" ? "all" : `${filter.kind}:${filter.value}`}>
          {visible.map((item, index) => {
            const quantity = cart[item.slug] ?? 0;
            const liked = wishlist.includes(item.slug);
            return (
              <article
                className="menu-card"
                key={item.slug}
                style={{ "--card-delay": Math.min(index, 7) } as React.CSSProperties}
              >
                <div className="menu-card-media">
                  {item.badge && <span className="menu-badge">{item.badge}</span>}
                  <button
                    className="heart-button"
                    data-active={liked}
                    onClick={() => onToggleWishlist(item.slug)}
                    aria-label={liked ? `Remove ${item.name} from favourites` : `Save ${item.name} to favourites`}
                    aria-pressed={liked}
                  >
                    <HeartIcon />
                  </button>
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 640px) 50vw, 300px" />
                </div>
                <div className="menu-card-head">
                  <h3>{item.name}</h3>
                  <strong>{formatPrice(item.price)}</strong>
                </div>
                <div className="menu-card-meta">
                  <span>
                    {(item.tags.includes("Vegetarian") || item.tags.includes("Plant based")) && (
                      <>
                        <i className="meta-veg" aria-hidden="true" /> Veg
                      </>
                    )}
                    <i className="meta-dot" aria-hidden="true" /> {item.prepMinutes} min
                  </span>
                  <span className="menu-card-rating">
                    <StarIcon /> {item.rating.toFixed(1)}
                  </span>
                </div>
                <div className="menu-card-foot">
                  <p>{item.description}</p>
                  {quantity === 0 ? (
                    <button className="btn btn-dark btn-sm" onClick={() => onSetQuantity(item.slug, 1)}>
                      Add <PlusIcon />
                    </button>
                  ) : (
                    <div className="quantity-stepper" aria-label={`Quantity for ${item.name}`}>
                      <button onClick={() => onSetQuantity(item.slug, quantity - 1)} aria-label={`Remove one ${item.name}`}>
                        <MinusIcon />
                      </button>
                      <span aria-live="polite">{quantity}</span>
                      <button onClick={() => onSetQuantity(item.slug, quantity + 1)} aria-label={`Add one ${item.name}`} disabled={quantity >= 20}>
                        <PlusIcon />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
