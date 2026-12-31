"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { keepFocusInside } from "@/lib/dialog-utils";
import { formatPrice, type MenuItem } from "@/lib/menu-data";

type SearchDialogProps = {
  open: boolean;
  items: MenuItem[];
  onClose: () => void;
  onSelect: (item: MenuItem) => void;
};

export function SearchDialog({ open, items, onClose, onSelect }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    return items.filter((item) =>
      [item.name, item.description, item.category, ...item.ingredients, ...item.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [items, query]);

  return (
    <div className="modal-layer search-layer" data-open={open} aria-hidden={!open} inert={!open} onKeyDown={keepFocusInside}>
      <button className="modal-backdrop" onClick={onClose} aria-label="Close search" tabIndex={-1} />
      <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
        <div className="dialog-topline">
          <p id="search-title">Find your plate</p>
          <button className="icon-button" onClick={onClose} aria-label="Close search">
            <CloseIcon />
          </button>
        </div>
        <div className="search-field">
          <SearchIcon />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && results[0]) onSelect(results[0]);
            }}
            placeholder="Dish, ingredient or craving…"
            aria-label="Search the menu"
            autoComplete="off"
          />
          <span>{String(results.length).padStart(2, "0")}</span>
        </div>
        <div className="search-caption">
          <span>{query ? "Matching dishes" : "The full menu"}</span>
          <span>Press enter for first result</span>
        </div>
        <div className="search-results" aria-live="polite">
          {results.map((item, index) => (
            <button
              className="search-result"
              key={item.slug}
              onClick={() => onSelect(item)}
              style={{ "--result-index": index } as React.CSSProperties}
            >
              <span className="search-result-image">
                <Image src={item.image} alt="" fill sizes="64px" />
              </span>
              <span className="search-result-copy">
                <strong>{item.name}</strong>
                <small>{item.ingredients.slice(0, 3).join(" · ")}</small>
              </span>
              <span className="search-result-meta">
                <small>{item.category}</small>
                <strong>{formatPrice(item.price)}</strong>
              </span>
            </button>
          ))}
          {results.length === 0 && (
            <div className="search-empty">
              <p>No plates found for “{query}”.</p>
              <span>Try “vegetarian”, “mushroom” or “avocado”.</span>
              <button onClick={() => setQuery("")}>See the full menu</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
