import { BagIcon, BikeIcon, BoxIcon, SearchIcon } from "@/components/icons";

const steps = [
  {
    number: "01",
    icon: SearchIcon,
    title: "Pick your food",
    text: "Choose from our fresh burgers, crispy fries, salads, snacks and drinks.",
  },
  {
    number: "02",
    icon: BagIcon,
    title: "Add to your cart",
    text: "Build your order with your favorite meals, sides and drinks.",
  },
  {
    number: "03",
    icon: BoxIcon,
    title: "Packed with care",
    text: "Every order is freshly prepared and packed hot for delivery.",
  },
  {
    number: "04",
    icon: BikeIcon,
    title: "Delivered to you",
    text: "Track your order and enjoy your favorite food at your doorstep.",
  },
];

export function HowItWorks() {
  return (
    <section className="how-it-works" id="how" aria-labelledby="how-title">
      <p className="kicker" data-reveal="">
        From your order to your door
      </p>
      <h2 data-reveal="">How it works</h2>
      <ol className="how-grid">
        {steps.map((step) => (
          <li className="how-step" key={step.number} data-reveal="">
            <span className="how-number">{step.number}</span>
            <span className="how-icon">
              <step.icon />
            </span>
            <strong>{step.title}</strong>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
