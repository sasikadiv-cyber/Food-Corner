import Image from "next/image";
import { LeafIcon, CheckIcon, BowlIcon } from "@/components/icons";

const features = [
  {
    icon: LeafIcon,
    title: "Fresh ingredients",
    text: "Carefully selected ingredients make every meal taste better.",
  },
  {
    icon: CheckIcon,
    title: "Made to order",
    text: "Every dish is prepared fresh when you place your order.",
  },
  {
    icon: BowlIcon,
    title: "Real, simple flavors",
    text: "No unnecessary extras — just delicious food made right.",
  },
];

export function CareSection() {
  return (
    <section className="care-section" id="about" aria-labelledby="care-title">
      <div className="care-image" data-reveal="">
        <Image
          src="/images/chef.jpg"
          alt="A Food Corner chef in a grey apron and black toque, arms crossed and smiling"
          fill
          sizes="(max-width: 900px) 100vw, 44vw"
        />
      </div>
      <div className="care-copy" data-reveal="">
        <p className="kicker">Why Food Corner</p>
        <h2 id="care-title">Cooked with care, served with flavor.</h2>
        <p className="care-lead">
          Every dish is made with fresh ingredients, bold flavors and recipes we truly love.
          That’s the difference you can taste in every bite.
        </p>
        <ul className="care-list">
          {features.map((feature) => (
            <li key={feature.title}>
              <span className="care-icon">
                <feature.icon />
              </span>
              <div>
                <strong>{feature.title}</strong>
                <p>{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
