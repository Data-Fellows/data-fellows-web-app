import Image from "next/image";
import Link from "next/link";
import Slideshow from "../shared/slideshow";

const fellows = [
  { name: "Osaretin Ebuehi", file: "osaretin-ebuehi" },
  { name: "Bisma Aji Manggala", file: "BISMA" },
  { name: "Yumna Gamal", file: "Yumna-BigDatafacilitator" },
  { name: "Chiamaka Aniagor", file: "chiamaka-aniagor" },
  { name: "Iyinoluwa Soleye", file: "iyinoluwa-soleye" },
  { name: "Favour Falade", file: "favour-falade" },
];

export default function Fellows() {
  return (
    <section
      className="df-frame"
      id="fellows"
      aria-labelledby="fellows-heading"
    >
      <Slideshow
        label="Some of our Fellows"
        headingId="fellows-heading"
        itemLabel="Fellow"
        trackClass="mb-4 gap-4 auto-cols-[calc(50%-8px)] sm:auto-cols-[calc(33.333%-10.667px)] lg:auto-cols-[calc(25%-12px)]"
      >
        {fellows.map(({ name, file }) => (
          <li key={file} className="flex min-w-0 snap-start flex-col">
            <div className="relative aspect-[4/5]">
              <Image
                src={"/images/community/" + file + ".jpg"}
                alt=""
                fill
                sizes="(max-width:640px) 46vw,(max-width:1024px) 30vw,280px"
                className="object-cover object-top"
              />
            </div>
            <strong className="mb-1 mt-3 text-base leading-tight md:text-lg">
              {name}
            </strong>
          </li>
        ))}
      </Slideshow>
      <Link className="df-link" href="/community#community-leads-heading">
        Meet the founding community leads →
      </Link>
    </section>
  );
}
