const quotes = [
  {
    quote:
      "Beyond skills, Data Fellows has given me hope, clarity, and confidence in my data journey. And for that, I'm certain success is only a matter of time.",
    name: "Jeremiah Colman, Data Fellow",
  },
  {
    quote:
      "Family through and through. The connections, insights, and knowledge shared here have shaped the way I approach my career and goals.",
    name: "Hephzibah Otuene, Data Fellow",
  },
];

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="df-sky py-14">
      <div className="df-frame">
        <h2 id="who-we-are-heading" className="mb-9">
          In their own words
        </h2>
        <div className="grid gap-10 md:grid-cols-2">
          {quotes.map(({ quote, name }) => (
            <figure key={name} className="border-t border-[#b8cbd9] pt-6">
              <blockquote className="font-display text-xl sm:text-2xl tracking-tight">
                “{quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm">{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
