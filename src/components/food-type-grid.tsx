"use client";

import { ArrowIcon, BowlIcon, CupIcon, DonutIcon, GrainIcon, LeafIcon, MoonIcon } from "@/components/icons";
import { foodTypes, matchesFilter, type FilterState, type FoodTypeIcon } from "@/lib/food-types";
import type { MenuItem } from "@/lib/menu-data";

const icons: Record<FoodTypeIcon, typeof CupIcon> = {
  cup: CupIcon,
  bowl: BowlIcon,
  moon: MoonIcon,
  leaf: LeafIcon,
  grain: GrainIcon,
  donut: DonutIcon,
};

type FoodTypeGridProps = {
  items: MenuItem[];
  activeFilter: FilterState;
  onPick: (filter: FilterState) => void;
};

export function FoodTypeGrid({ items, activeFilter, onPick }: FoodTypeGridProps) {
  return (
    <section className="food-types" aria-labelledby="food-types-title">
      <div className="section-intro" data-reveal="">
        <div>
          <p className="kicker">What are you craving?</p>
          <h2 id="food-types-title">Browse by food type</h2>
        </div>
        <button className="text-link" onClick={() => onPick({ kind: "all" })}>
          See full menu <ArrowIcon />
        </button>
      </div>
      <div className="food-type-grid" data-reveal="">
        {foodTypes.map((type) => {
          const Icon = icons[type.icon];
          const count = items.filter((item) => matchesFilter(item, type.filter)).length;
          const active =
            (activeFilter.kind === "category" && type.filter.kind === "category" && type.filter.value === activeFilter.value) ||
            (activeFilter.kind === "tag" && type.filter.kind === "tag" && type.filter.value === activeFilter.value);
          return (
            <button className="food-type-card" key={type.id} data-active={active} onClick={() => onPick(type.filter)}>
              <span className="food-type-icon">
                <Icon />
              </span>
              <strong>{type.label}</strong>
              <span className="food-type-count">{count} dishes</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
