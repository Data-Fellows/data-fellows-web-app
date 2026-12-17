import Link from "next/link";
export default function StudioSection() {
  return (
    <section className="df-lead df-ink">
      <div className="df-frame">
        <div>
          <span className="df-label">Data Fellows Studio</span>
          <h2 id="home-studio-heading" className="mt-5">
            Have a project for us?
          </h2>
        </div>
        <div>
          <p>
            Our Studio takes on paid client work. Bring a product idea or a
            process that has your team copying data between tools.
          </p>
          <Link className="df-button" href="/studio">
            Explore Studio →
          </Link>
        </div>
      </div>
    </section>
  );
}
