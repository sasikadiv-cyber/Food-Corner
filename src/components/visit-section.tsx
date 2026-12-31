import Image from "next/image";
import { ArrowIcon } from "@/components/icons";

export function VisitSection() {
  return (
    <section className="visit-section landing-section" id="visit" aria-labelledby="visit-title">
      <div className="visit-image">
        <Image
          src="https://images.pexels.com/photos/20184678/pexels-photo-20184678.jpeg?auto=compress&cs=tinysrgb&w=1000"
          alt="Foodzone’s light-filled dining room with pale timber tables and white walls"
          fill
          sizes="(max-width: 760px) 100vw, 58vw"
        />
        <span>The old market district · Est. 2018</span>
      </div>
      <div className="visit-copy">
        <p className="section-kicker">05 / Come by</p>
        <h2 id="visit-title">A quiet room.<br /><em>A warm welcome.</em></h2>
        <p className="visit-description">Natural light, pale timber and no unnecessary noise. Come as you are, settle in and stay for another coffee.</p>
        <div className="visit-details">
          <div>
            <span>Find us</span>
            <p>24 King Street<br />Old Market District</p>
            <a href="https://www.google.com/maps/search/?api=1&query=24+King+Street" target="_blank" rel="noreferrer">Get directions <ArrowIcon /></a>
          </div>
          <div>
            <span>Opening hours</span>
            <dl>
              <div><dt>Mon — Fri</dt><dd>07:00 — 22:30</dd></div>
              <div><dt>Sat — Sun</dt><dd>08:00 — 22:30</dd></div>
              <div><dt>Kitchen closes</dt><dd>22:00</dd></div>
            </dl>
          </div>
        </div>
        <div className="visit-bottom">
          <p>Step-free entrance · Accessible restroom<br />Walk-ins welcome · Dinner requests recommended</p>
          <a className="outline-button" href="#reserve">Plan a table <ArrowIcon /></a>
        </div>
      </div>
    </section>
  );
}
