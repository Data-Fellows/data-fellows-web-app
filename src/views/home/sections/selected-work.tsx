import { projects, ProjectRows } from "@/views/shared/project-index";
import Link from "next/link";
export default function SelectedWork() {
  return (
    <section id="selected-work" className="df-frame">
      <span className="df-label">Selected work</span>
      <h2 id="selected-work-heading" className="mb-9">
        What contributors build
      </h2>
      <ProjectRows
        items={projects.filter((p) =>
          [
            "ont-communities",
            "hr-platform",
            "pi-ampersand",
            "pidginnuance",
          ].includes(p.slug),
        )}
      />
      <Link className="df-link" href="/work">
        Explore all projects →
      </Link>
    </section>
  );
}
