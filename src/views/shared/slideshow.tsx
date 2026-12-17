import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from "react-icons/fi";
import type { ReactNode } from "react";

function slideWidth(list: HTMLUListElement) {
  if (list.children.length < 2) return 0;
  return (
    list.children[1].getBoundingClientRect().left -
    list.children[0].getBoundingClientRect().left
  );
}

type Props = {
  label: string;
  headingId?: string;
  description?: string;
  itemLabel: string;
  trackClass: string;
  children: ReactNode;
};

export default function Slideshow({
  label,
  headingId,
  description,
  itemLabel,
  trackClass,
  children,
}: Props) {
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [range, setRange] = useState("");

  useEffect(() => {
    const list = track.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => setPlaying(!motion.matches);
    reset();
    motion.addEventListener("change", reset);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.5),
      { threshold: 0.5 },
    );
    observer.observe(list);
    function update() {
      const step = slideWidth(list);
      if (!step) return;
      const start = Math.round(list.scrollLeft / step);
      setRange(
        `${start + 1}–${start + Math.round(list.clientWidth / step)} of ${list.children.length}`,
      );
    }
    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", reset);
      list.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const list = track.current!;
    const end = list.scrollWidth - list.clientWidth;
    const step = slideWidth(list);
    if (!step) return;
    if (direction > 0 && list.scrollLeft >= end - 1) list.scrollLeft = 0;
    else if (direction < 0 && list.scrollLeft <= 1) list.scrollLeft = end;
    else list.scrollBy({ left: direction * step });
  }

  useEffect(() => {
    if (!playing || hover || !visible) return;
    const timer = window.setInterval(() => move(1), 5500);
    return () => window.clearInterval(timer);
  }, [playing, hover, visible]);

  const control =
    "inline-grid h-11 w-11 place-items-center rounded-full border border-current hover:bg-sky-500/10";
  return (
    <div
      role="group"
      aria-label={label}
      aria-roledescription="carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          setPlaying(false);
          const direction = event.key === "ArrowLeft" ? -1 : 1;
          move(direction);
        }
      }}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          {headingId && <h2 id={headingId}>{label}</h2>}
          {description && (
            <p className="mt-3 text-muted-foreground max-w-xl">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span
            className="mr-2 text-sm tabular-nums"
            aria-live={playing ? "off" : "polite"}
          >
            {range}
          </span>
          <button
            type="button"
            className={control}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <FiPause /> : <FiPlay />}
          </button>
          {([-1, 1] as const).map((direction) => (
            <button
              type="button"
              key={direction}
              className={control}
              aria-label={(direction < 0 ? "Previous " : "Next ") + itemLabel}
              onClick={() => {
                setPlaying(false);
                move(direction);
              }}
            >
              {direction < 0 ? <FiArrowLeft /> : <FiArrowRight />}
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={track}
        onFocus={() => setPlaying(false)}
        onPointerDown={() => setPlaying(false)}
        aria-label={label}
        className={`grid snap-x snap-mandatory grid-flow-col overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${trackClass}`}
      >
        {children}
      </ul>
    </div>
  );
}
