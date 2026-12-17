import type { ProductSlide } from "@/constants/products";
import Image from "next/image";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

export default function ProductSlideshow({
  slides,
}: {
  slides: ProductSlide[];
}) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  if (!slide) return null;
  return (
    <figure>
      <div className="bg-navy-deep p-4 sm:p-9">
        <Image
          src={slide.image}
          alt={slide.title}
          width={1024}
          height={800}
          className="w-full h-auto"
          priority
        />
      </div>
      <figcaption className="flex items-start gap-3 mt-5">
        <div className="mr-auto" aria-live="polite">
          <strong>{slide.title}</strong>
          <p className="mt-1 text-muted-foreground">{slide.caption}</p>
        </div>
        {slides.length > 1 &&
          [-1, 1].map((dir) => (
            <button
              key={dir}
              aria-label={dir === 1 ? "Next screen" : "Previous screen"}
              className="p-3 border border-border cursor-pointer hover:border-foreground"
              onClick={() =>
                setIndex((index + dir + slides.length) % slides.length)
              }
            >
              {dir === 1 ? <FiArrowRight /> : <FiArrowLeft />}
            </button>
          ))}
      </figcaption>
    </figure>
  );
}
