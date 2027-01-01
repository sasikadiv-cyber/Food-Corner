import { ArrowIcon, LogoMark, MailIcon, MapPinIcon, PhoneIcon, SocialIcon } from "@/components/icons";

export function SiteFooter({ onOrderNow }: { onOrderNow: () => void }) {
  return (
    <footer className="site-footer-wrap" id="contact" aria-label="Contact and company information">
      <div className="site-footer" data-reveal="">
        <div className="footer-top">
          <div className="footer-cta">
            <a className="brand brand-inverted" href="#top" aria-label="Food Corner, back to top">
              <LogoMark inverted className="brand-mark" />
              <span>Food Corner</span>
            </a>
            <p className="footer-tagline">Real food, made to crave. Cooked fresh daily, delivered hot to your door.</p>
            <button className="btn btn-light footer-order" onClick={onOrderNow}>
              Order Now <ArrowIcon />
            </button>
          </div>
          <nav className="footer-col" aria-label="Explore">
            <strong>Explore</strong>
            <a href="#top">Home</a>
            <a href="#menu">Our Menu</a>
            <a href="#offers">Offers</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="footer-col" aria-label="Contact details">
            <strong>Contact</strong>
            <a href="tel:+94675550142">
              <PhoneIcon /> +94 67 555 0142
            </a>
            <a href="mailto:hello@foodcorner.lk">
              <MailIcon /> hello@foodcorner.lk
            </a>
            <span>
              <MapPinIcon /> 45 Main Street, Kalmunai
            </span>
          </div>
          <div className="footer-col" aria-label="Opening hours">
            <strong>Hours</strong>
            <span>Mon — Fri · 7:00 — 22:30</span>
            <span>Sat — Sun · 8:00 — 22:30</span>
            <span>Kitchen closes 22:00</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2027 Food Corner. All rights reserved.</p>
          <div className="social-links">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <SocialIcon name="facebook" />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <SocialIcon name="twitter" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <SocialIcon name="instagram" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
