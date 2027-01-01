"use client";

import { BagIcon, CloseIcon, LogoMark, MenuBarsIcon, SearchIcon } from "@/components/icons";

type SiteHeaderProps = {
  cartCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
};

const links = [
  { href: "#top", label: "Home" },
  { href: "#menu", label: "Our Menu" },
  { href: "#offers", label: "Offers" },
  { href: "#contact", label: "Contact" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader({ cartCount, onOpenSearch, onOpenCart, mobileOpen, onToggleMobile, onCloseMobile }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Food Corner, back to top">
        <LogoMark className="brand-mark" />
        <span>Food Corner</span>
      </a>

      <nav className="header-nav" aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button className="icon-pill" onClick={onOpenSearch} aria-label="Search the menu">
          <SearchIcon />
        </button>
        <button className="icon-pill" onClick={onOpenCart} aria-label={`Open your order, ${cartCount} items`}>
          <BagIcon />
          <span className="bag-count" data-empty={cartCount === 0} key={cartCount}>
            {cartCount}
          </span>
        </button>
        <a className="btn btn-dark btn-sm header-order" href="#menu">
          Order Now
        </a>
        <button
          className="icon-pill mobile-toggle"
          onClick={onToggleMobile}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <CloseIcon /> : <MenuBarsIcon />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={onCloseMobile}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
