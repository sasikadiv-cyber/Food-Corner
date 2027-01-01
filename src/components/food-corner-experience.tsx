"use client";

import { useEffect, useRef, useState } from "react";
import { CartDrawer, type CartState } from "@/components/cart-drawer";
import { CareSection } from "@/components/care-section";
import { FaqSection } from "@/components/faq-section";
import { FoodTypeGrid } from "@/components/food-type-grid";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { LogoMark } from "@/components/icons";
import { MenuCards } from "@/components/menu-cards";
import { PromoSection } from "@/components/promo-section";
import { SearchDialog } from "@/components/search-dialog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TestimonialsSection } from "@/components/testimonials-section";
import { type FilterState } from "@/lib/food-types";
import type { MenuItem } from "@/lib/menu-data";

type FoodCornerExperienceProps = { items: MenuItem[] };

type SavedFilter = Exclude<FilterState, { kind: "all" }>;

export function FoodCornerExperience({ items }: FoodCornerExperienceProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [filter, setFilter] = useState<FilterState>({ kind: "all" });
  const [cart, setCart] = useState<CartState>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const shellRef = useRef<HTMLDivElement>(null);

  const hero = items[heroIndex % items.length];
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedCart = window.localStorage.getItem("foodcorner-cart-v1");
        if (savedCart) {
          const parsed = JSON.parse(savedCart) as CartState;
          const validCart = Object.fromEntries(
            Object.entries(parsed).filter(
              ([slug, quantity]) => items.some((item) => item.slug === slug) && Number.isInteger(quantity) && quantity > 0,
            ),
          );
          setCart(validCart);
        }
        const savedWishlist = window.localStorage.getItem("foodcorner-wishlist-v1");
        if (savedWishlist) {
          const parsed = JSON.parse(savedWishlist) as unknown;
          if (Array.isArray(parsed)) {
            setWishlist(parsed.filter((slug) => typeof slug === "string" && items.some((item) => item.slug === slug)));
          }
        }
        const savedFilter = window.localStorage.getItem("foodcorner-filter-v1");
        if (savedFilter) {
          const parsed = JSON.parse(savedFilter) as SavedFilter;
          if (parsed && (parsed.kind === "category" || parsed.kind === "tag")) setFilter(parsed);
        }
      } catch {
        // Invalid or unavailable storage falls back to a fresh experience.
      } finally {
        setStorageReady(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [items]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem("foodcorner-cart-v1", JSON.stringify(cart));
    } catch {
      // The basket still works for this session if storage is blocked.
    }
  }, [cart, storageReady]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem("foodcorner-wishlist-v1", JSON.stringify(wishlist));
    } catch {
      // Wishlist persistence is an enhancement, not a requirement.
    }
  }, [wishlist, storageReady]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      if (filter.kind === "all") {
        window.localStorage.removeItem("foodcorner-filter-v1");
      } else {
        window.localStorage.setItem("foodcorner-filter-v1", JSON.stringify(filter));
      }
    } catch {
      // Filter persistence is an enhancement, not a requirement.
    }
  }, [filter, storageReady]);

  // Reveal-on-scroll for section content.
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const targets = Array.from(shell.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!searchOpen && !cartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [cartOpen, searchOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.matches("input, textarea, select, [contenteditable='true']");
      if (event.key === "Escape") {
        setSearchOpen(false);
        setCartOpen(false);
        setMobileNavOpen(false);
      } else if (event.key === "/" && !typing && !cartOpen && !searchOpen) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen, searchOpen]);

  function setQuantity(slug: string, quantity: number) {
    setCart((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[slug];
      else next[slug] = Math.min(20, quantity);
      return next;
    });
  }

  function addToOrder(item: MenuItem, openBasket = false) {
    setQuantity(item.slug, (cart[item.slug] ?? 0) + 1);
    setAnnouncement(`${item.name} added to your order.`);
    if (openBasket) setCartOpen(true);
  }

  function scrollToMenu() {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  }

  function orderNow() {
    if (cartCount > 0) setCartOpen(true);
    else scrollToMenu();
  }

  function toggleWishlist(slug: string) {
    setWishlist((current) => (current.includes(slug) ? current.filter((entry) => entry !== slug) : [...current, slug]));
  }

  function navigateHero(direction: number) {
    setHeroIndex((current) => (current + direction + items.length) % items.length);
  }

  function selectSearchResult(item: MenuItem) {
    setFilter({ kind: "category", value: item.category });
    setSearchOpen(false);
    window.requestAnimationFrame(() => {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (!hero) {
    return (
      <main className="menu-unavailable">
        <LogoMark />
        <p>Our menu is being refreshed. Please check back shortly.</p>
      </main>
    );
  }

  return (
    <div className="site-shell" ref={shellRef}>
      <div className="hero-frame">
        <SiteHeader
          cartCount={cartCount}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          mobileOpen={mobileNavOpen}
          onToggleMobile={() => setMobileNavOpen((open) => !open)}
          onCloseMobile={() => setMobileNavOpen(false)}
        />
        <HeroSection
          hero={hero}
          heroIndex={heroIndex}
          totalCount={items.length}
          onPrev={() => navigateHero(-1)}
          onNext={() => navigateHero(1)}
          onOrderNow={() => addToOrder(hero, true)}
        />
      </div>

      <FoodTypeGrid items={items} activeFilter={filter} onPick={setFilter} />
      <MenuCards
        items={items}
        filter={filter}
        cart={cart}
        wishlist={wishlist}
        onToggleWishlist={toggleWishlist}
        onSetQuantity={setQuantity}
        onClearFilter={() => setFilter({ kind: "all" })}
      />
      <HowItWorks />
      <CareSection />
      <PromoSection onOrderNow={orderNow} />
      <TestimonialsSection />
      <FaqSection />
      <SiteFooter onOrderNow={orderNow} />

      <SearchDialog open={searchOpen} items={items} onClose={() => setSearchOpen(false)} onSelect={selectSearchResult} />
      <CartDrawer
        open={cartOpen}
        items={items}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdate={setQuantity}
        onClear={() => setCart({})}
      />
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </div>
  );
}
