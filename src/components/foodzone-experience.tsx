"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { CartDrawer, type CartState } from "@/components/cart-drawer";
import { FaqSection } from "@/components/faq-section";
import { ArrowIcon, BagIcon, BrandMark, PlusIcon, SearchIcon, SocialIcon } from "@/components/icons";
import { MenuSection } from "@/components/menu-section";
import { ReservationSection } from "@/components/reservation-section";
import { SearchDialog } from "@/components/search-dialog";
import { VisitSection } from "@/components/visit-section";
import {
  DELIVERY_FEE,
  formatPrice,
  mealCategories,
  type MealCategory,
  type MenuItem,
} from "@/lib/menu-data";

type FoodzoneExperienceProps = { items: MenuItem[] };

type SavedPreference = { category: MealCategory; slug: string };

export function FoodzoneExperience({ items }: FoodzoneExperienceProps) {
  const [category, setCategory] = useState<MealCategory>("breakfast");
  const [selectedSlug, setSelectedSlug] = useState("avocado-poached-egg");
  const [cart, setCart] = useState<CartState>({});
  const [storageReady, setStorageReady] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);
  const [storyProgress, setStoryProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const touchStart = useRef<number | null>(null);

  const visibleItems = useMemo(() => items.filter((item) => item.category === category), [category, items]);
  const selected = visibleItems.find((item) => item.slug === selectedSlug) ?? visibleItems[0] ?? items[0];
  const selectedIndex = Math.max(0, visibleItems.findIndex((item) => item.slug === selected?.slug));
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedCart = window.localStorage.getItem("foodzone-cart-v1");
        if (savedCart) {
          const parsed = JSON.parse(savedCart) as CartState;
          const validCart = Object.fromEntries(
            Object.entries(parsed).filter(
              ([slug, quantity]) => items.some((item) => item.slug === slug) && Number.isInteger(quantity) && quantity > 0,
            ),
          );
          setCart(validCart);
        }
        const savedPreference = window.localStorage.getItem("foodzone-selection-v1");
        if (savedPreference) {
          const preference = JSON.parse(savedPreference) as SavedPreference;
          const item = items.find((candidate) => candidate.slug === preference.slug);
          if (item) {
            setSelectedSlug(item.slug);
            setCategory(item.category);
          }
        }
      } catch {
        // Invalid or unavailable storage falls back to the first breakfast plate.
      } finally {
        setStorageReady(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [items]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem("foodzone-cart-v1", JSON.stringify(cart));
    } catch {
      // The basket still works for this session if storage is blocked.
    }
  }, [cart, storageReady]);

  useEffect(() => {
    if (storageReady && selected) {
      const preference: SavedPreference = { category, slug: selected.slug };
      try {
        window.localStorage.setItem("foodzone-selection-v1", JSON.stringify(preference));
      } catch {
        // Selection persistence is an enhancement, not a requirement for ordering.
      }
    }
  }, [category, selected, storageReady]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener("change", updateMotion);

    let frame = 0;
    const updateScroll = () => {
      frame = 0;
      if (motionQuery.matches) {
        setHeroProgress(0);
        setStoryProgress(1);
        return;
      }
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        // The hero is roughly one viewport tall, so scroll across ~75% of its
        // height instead of (height - viewport) to keep the parallax smooth.
        const distance = Math.max(1, rect.height * 0.75);
        setHeroProgress(Math.min(1, Math.max(0, -rect.top / distance)));
      }
      if (storyRef.current) {
        const rect = storyRef.current.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height * 0.55);
        setStoryProgress(Math.min(1, Math.max(0, progress)));
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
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
      } else if (event.key === "/" && !typing && !cartOpen) {
        event.preventDefault();
        setSearchOpen(true);
      } else if (!typing && !searchOpen && !cartOpen && event.key === "ArrowRight") {
        navigate(1);
      } else if (!typing && !searchOpen && !cartOpen && event.key === "ArrowLeft") {
        navigate(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function changeCategory(nextCategory: MealCategory) {
    const first = items.find((item) => item.category === nextCategory);
    setCategory(nextCategory);
    if (first) setSelectedSlug(first.slug);
  }

  function selectItem(item: MenuItem) {
    setCategory(item.category);
    setSelectedSlug(item.slug);
    setSearchOpen(false);
  }

  function navigate(direction: number) {
    if (!visibleItems.length || !selected) return;
    const current = visibleItems.findIndex((item) => item.slug === selected.slug);
    const next = (current + direction + visibleItems.length) % visibleItems.length;
    setSelectedSlug(visibleItems[next].slug);
  }

  function updateQuantity(slug: string, quantity: number) {
    setCart((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[slug];
      else next[slug] = Math.min(20, quantity);
      return next;
    });
  }

  function orderSelected() {
    if (selected) addItemToOrder(selected);
  }

  function addItemToOrder(item: MenuItem) {
    updateQuantity(item.slug, (cart[item.slug] ?? 0) + 1);
    setAnnouncement(`${item.name} added to your order.`);
    setCartOpen(true);
  }

  function handleSwipe(event: TouchEvent) {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) navigate(distance > 0 ? -1 : 1);
    touchStart.current = null;
  }

  function exploreCategory(nextCategory: MealCategory) {
    changeCategory(nextCategory);
    document.getElementById("menu")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  if (!selected) {
    return <main className="menu-unavailable"><BrandMark /><p>Our menu is being refreshed. Please check back shortly.</p></main>;
  }

  const effectiveStoryProgress = reducedMotion ? 1 : storyProgress;
  const converge = Math.min(1, Math.max(0, (effectiveStoryProgress - 0.08) / 0.6));
  const storyPlates = [
    { slug: "avocado-poached-egg", startX: -210, startY: -105, startR: -18, endX: -140, endY: 16, endR: -7 },
    { slug: "citrus-roast-salmon", startX: 15, startY: 145, startR: 12, endX: 0, endY: -18, endR: 1 },
    { slug: "duck-carrot-jus", startX: 215, startY: -100, startR: 18, endX: 140, endY: 16, endR: 7 },
  ];

  return (
    <main className="site-shell">
      <section className="hz-hero" ref={heroRef} id="top" aria-label="Foodzone seasonal menu">
        <div className="hz-glow hz-glow-a" aria-hidden="true" />
        <div className="hz-glow hz-glow-b" aria-hidden="true" />

        <header className="hz-header">
          <a className="brand-mark hz-fade hz-fade-1" href="#top" aria-label="Foodzone, back to top">
            <BrandMark />
          </a>

          <nav className="hz-nav hz-fade hz-fade-2" aria-label="Page sections">
            <a href="#menu">Menu</a>
            <a href="#philosophy">Our way</a>
            <a href="#reserve">Reservations</a>
            <a href="#visit">Visit</a>
          </nav>

          <div className="hz-header-actions hz-fade hz-fade-3">
            <button className="hz-search" onClick={() => setSearchOpen(true)} aria-label="Search the menu">
              <SearchIcon />
              <span>Search</span>
              <kbd>/</kbd>
            </button>
            <button className="hz-bag" onClick={() => setCartOpen(true)} aria-label={`Open order, ${cartCount} items`}>
              <BagIcon />
              <span key={cartCount} data-empty={cartCount === 0}>{cartCount}</span>
            </button>
          </div>
        </header>

        <div className="hz-body">
          <div className="hz-copy">
            <p className="hz-eyebrow hz-fade hz-fade-3">
              <i aria-hidden="true" />
              Open now · {mealCategories.find((meal) => meal.id === category)?.time}
            </p>

            <h1 className="hz-title">
              <span className="hz-title-line hz-rise-1">Good food.</span>
              <span className="hz-title-line hz-title-accent hz-rise-2">No noise.</span>
            </h1>

            <p className="hz-lede hz-fade hz-fade-4">{selected.description}</p>

            <div className="hz-meals hz-fade hz-fade-4" role="group" aria-label="Meal menus">
              {mealCategories.map((meal) => (
                <button
                  key={meal.id}
                  data-active={category === meal.id}
                  onClick={() => changeCategory(meal.id)}
                  aria-pressed={category === meal.id}
                >
                  {meal.label}
                  <small>{meal.time}</small>
                </button>
              ))}
            </div>

            <div className="hz-actions hz-fade hz-fade-5">
              <button className="hz-btn-primary" onClick={orderSelected}>
                Order now
                <strong>{formatPrice(selected.price)}</strong>
              </button>
              <a className="hz-btn-ghost" href="#menu">
                Browse the full menu
                <ArrowIcon />
              </a>
            </div>

            <dl className="hz-stats hz-fade hz-fade-6">
              <div>
                <dt>Kitchen</dt>
                <dd>7:00 — 22:30</dd>
              </div>
              <div>
                <dt>Local delivery</dt>
                <dd>{formatPrice(DELIVERY_FEE)}</dd>
              </div>
              <div>
                <dt>Guest rating</dt>
                <dd>4.9 / 5</dd>
              </div>
            </dl>
          </div>

          <div className="hz-gallery">
            <div
              className="hz-photo-wrap"
              style={{ transform: `translate3d(0, ${heroProgress * -26}px, 0) scale(${1 - heroProgress * 0.03})` }}
            >
              <figure className="hz-photo">
                <Image
                  key={selected.slug}
                  className="hz-photo-img"
                  src={selected.image}
                  alt={selected.name}
                  fill
                  priority
                  sizes="(max-width: 1080px) 92vw, 46vw"
                />
                <figcaption className="hz-photo-tag">
                  {mealCategories.find((meal) => meal.id === category)?.label} · {selected.tags[0]}
                </figcaption>
                <div className="hz-dish-card">
                  <div className="hz-dish-copy">
                    <p>{selected.name}</p>
                    <small>{selected.ingredients.slice(0, 3).join(" · ")}</small>
                  </div>
                  <span className="hz-dish-price">{formatPrice(selected.price)}</span>
                  <button
                    className="hz-dish-add"
                    onClick={orderSelected}
                    aria-label={`Add ${selected.name} to your order`}
                  >
                    <PlusIcon />
                  </button>
                </div>
              </figure>
            </div>

            <div className="hz-thumbs hz-fade hz-fade-5">
              <div className="hz-thumb-track" role="group" aria-label={`${category} dishes`}>
                {visibleItems.map((item) => (
                  <button
                    key={item.slug}
                    className="hz-thumb"
                    data-active={selected.slug === item.slug}
                    onClick={() => setSelectedSlug(item.slug)}
                    aria-pressed={selected.slug === item.slug}
                  >
                    <span className="hz-thumb-img">
                      <Image src={item.image} alt="" fill sizes="38px" />
                    </span>
                    <span className="hz-thumb-copy">
                      <strong>{item.shortName.split("\n")[0]}</strong>
                      <small>{formatPrice(item.price)}</small>
                    </span>
                  </button>
                ))}
              </div>
              <div className="hz-thumb-nav">
                <button onClick={() => navigate(-1)} aria-label="Previous dish">‹</button>
                <span>
                  {String(selectedIndex + 1).padStart(2, "0")} / {String(visibleItems.length).padStart(2, "0")}
                </span>
                <button onClick={() => navigate(1)} aria-label="Next dish">›</button>
              </div>
            </div>
          </div>
        </div>

        <footer className="hz-foot">
          <p>© 2026 Foodzone · 24 King Street</p>
          <a className="hz-foot-link" href="#menu">
            Scroll for the menu <span aria-hidden="true">↓</span>
          </a>
          <div className="hz-social">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><SocialIcon name="facebook" /></a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><SocialIcon name="twitter" /></a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon name="instagram" /></a>
          </div>
        </footer>
      </section>

      <section className="story-section" id="philosophy" ref={storyRef} aria-labelledby="story-title">
        <div className="story-heading">
          <div>
            <p className="section-kicker">02 / The Foodzone way <span>Our philosophy</span></p>
            <h2 id="story-title">Less fuss.<br /><em>More flavour.</em></h2>
          </div>
          <div className="story-intro">
            <p>Good ingredients do not need a loud introduction. We cook with the seasons, keep our menu concise and let every plate speak for itself.</p>
            <button className="text-link" onClick={() => exploreCategory("lunch")}>Explore lunch <ArrowIcon /></button>
          </div>
        </div>

        <div className="convergence-scene" aria-label="A selection of plates from morning to evening">
          {storyPlates.map((plate, index) => {
            const item = items.find((candidate) => candidate.slug === plate.slug);
            if (!item) return null;
            const x = plate.startX + (plate.endX - plate.startX) * converge;
            const y = plate.startY + (plate.endY - plate.startY) * converge;
            const rotation = plate.startR + (plate.endR - plate.startR) * converge;
            return (
              <button
                key={plate.slug}
                className={`story-plate story-plate-${index + 1}`}
                onClick={() => {
                  selectItem(item);
                  heroRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
                }}
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rotation}deg) scale(${0.84 + converge * 0.16})`,
                  zIndex: index === 1 ? 2 : 1,
                }}
                aria-label={`View ${item.name}`}
              >
                <Image src={item.image} alt={item.name} fill sizes="(max-width: 760px) 48vw, 28vw" />
                <span>{item.category} · {formatPrice(item.price)}</span>
              </button>
            );
          })}
          <p className="scene-note" style={{ opacity: converge }}>Morning to evening, one considered menu.</p>
        </div>

        <div className="principles-grid">
          <article style={{ "--reveal": converge, "--delay": 0 } as CSSProperties}>
            <span>01</span><h3>Local first</h3><p>We buy from twelve independent growers and choose the best of each morning’s harvest.</p>
          </article>
          <article style={{ "--reveal": converge, "--delay": 1 } as CSSProperties}>
            <span>02</span><h3>Open daily</h3><p>Breakfast from 7:00, lunch through the afternoon, and dinner until 22:30.</p>
          </article>
          <article style={{ "--reveal": converge, "--delay": 2 } as CSSProperties}>
            <span>03</span><h3>At our table</h3><p>24 King Street, in the old market district. Walk-ins are always welcome.</p>
          </article>
        </div>

      </section>

      <MenuSection items={visibleItems} category={category} onCategoryChange={changeCategory} onAdd={addItemToOrder} />
      <ReservationSection />
      <VisitSection />
      <FaqSection />

      <SearchDialog open={searchOpen} items={items} onClose={() => setSearchOpen(false)} onSelect={selectItem} />
      <CartDrawer
        open={cartOpen}
        items={items}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdate={updateQuantity}
        onClear={() => setCart({})}
      />
      <div className="sr-only" aria-live="polite">{announcement}</div>
    </main>
  );
}
