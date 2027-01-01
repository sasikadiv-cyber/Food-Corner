const testimonials = [
  {
    quote: "Honestly one of the best meals I’ve had in a long time. Everything tasted fresh and delicious.",
    name: "Amaya Perera",
    meta: "Verified guest",
    initials: "AP",
  },
  {
    quote: "The monthly plan pays for itself. On-time every single day for two months straight now.",
    name: "Daniel Mendis",
    meta: "Verified guest",
    initials: "DM",
  },
  {
    quote: "Ordered the roast salmon on a whim — genuinely the best meal delivery I’ve had delivered.",
    name: "Priya Nandasena",
    meta: "Verified guest",
    initials: "PN",
  },
];

export function TestimonialsSection() {
  return (
    <section className="testimonials" id="reviews" aria-labelledby="reviews-title">
      <p className="kicker" data-reveal="">
        Guest notes
      </p>
      <h2 data-reveal="">What people are saying</h2>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <figure className="testimonial-card" key={item.name} data-reveal="">
            <blockquote>“{item.quote}”</blockquote>
            <figcaption>
              <span className="testimonial-avatar" aria-hidden="true">
                {item.initials}
              </span>
              <div>
                <strong>{item.name}</strong>
                <small>{item.meta}</small>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
