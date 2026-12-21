"use client";

import Image from "next/image";
import Link from "next/link";
import {
  type CSSProperties,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { getInitials, teamMembers } from "./team-data";

type Progress = {
  left: number;
  width: number;
  current: number;
  canScrollBack: boolean;
  canScrollForward: boolean;
};

const initialProgress: Progress = {
  left: 0,
  width: 25,
  current: 1,
  canScrollBack: false,
  canScrollForward: true,
};

function ArrowIcon({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "previous" ? "M15 5 8 12l7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export default function TeamSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [openCard, setOpenCard] = useState<number | null>(null);
  const [progress, setProgress] = useState(initialProgress);

  const updateProgress = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(track.scrollWidth - track.clientWidth, 0);
    const width =
      maxScroll > 4
        ? Math.max((track.clientWidth / track.scrollWidth) * 100, 14)
        : 100;
    const ratio = maxScroll > 0 ? track.scrollLeft / maxScroll : 0;
    const current =
      maxScroll > 4
        ? Math.round(ratio * (teamMembers.length - 1)) + 1
        : teamMembers.length;

    setProgress({
      left: ratio * (100 - width),
      width,
      current,
      canScrollBack: track.scrollLeft > 2,
      canScrollForward: track.scrollLeft < maxScroll - 2,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateProgress();
    const observer = new ResizeObserver(updateProgress);
    observer.observe(track);
    track.addEventListener("scroll", updateProgress, { passive: true });

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateProgress);
    };
  }, [updateProgress]);

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (!carouselRef.current?.contains(event.target as Node)) {
        setOpenCard(null);
      }
    }

    function closeOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setOpenCard(null);
    }

    document.addEventListener("click", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function scrollByCard(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-team-card]");
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 20;
    const distance = card ? card.offsetWidth + gap : track.clientWidth * 0.8;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollBy({
      left: direction * distance,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  function handleTrackKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  const progressStyle: CSSProperties = {
    left: `${progress.left}%`,
    width: `${progress.width}%`,
  };

  return (
    <section
      className="scroll-mt-16 overflow-hidden bg-white py-portfolio-section text-portfolio-muted"
      id="team"
    >
      <div className="portfolio-container">
        <header className="section-heading" data-reveal-group>
          <div className="flex flex-col border-b border-portfolio-line pb-10 justify-between">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-3 text-sm font-medium tracking-[.14em] text-portfolio-accent uppercase" data-reveal>
                <span className="h-px w-8 bg-portfolio-accent" aria-hidden="true" />
                Team
              </p>
              <h2 className="team-title" data-reveal>
                A hands-on team across
                <em className="font-medium text-portfolio-accent"> management, investment &amp; community</em>.
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] min-[900px]:items-center min-[900px]:gap-16" data-reveal-group>
            <p className="max-w-[60ch] border-l-2 border-portfolio-accent pl-6 text-[17px] leading-relaxed text-portfolio-muted" data-reveal>
              Bringing operational, financial, and community experience to every
              client relationship. Hover or tap a card for more details.
            </p>
            <div className="flex items-center gap-4 bg-portfolio-paper p-5 pr-6" data-reveal>
              <div className="h-12 w-12 shrink-0 bg-gradient-to-br from-portfolio-accent to-portfolio-ink/70" aria-hidden="true" />
              <div>
                <strong className="block text-[15px] font-medium text-portfolio-ink">Our people-first approach</strong>
                <span className="mt-0.5 block text-[13px] leading-snug text-portfolio-muted">Experienced across operations, finance and community work.</span>
              </div>
            </div>
          </div>
        </header>


        <div ref={carouselRef} data-reveal>
          <div
            ref={trackRef}
            className="-mr-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pr-5 [scrollbar-width:none] sm:-mr-6 sm:pr-6 [&::-webkit-scrollbar]:hidden"
            tabIndex={0}
            role="region"
            aria-label="Team members"
            aria-describedby="team-carousel-status"
            onKeyDown={handleTrackKeyDown}
          >
            {teamMembers.map((member, index) => {
              const isOpen = openCard === index;
              const bioId = `team-bio-${index + 1}`;

              return (
                <article
                  key={`${member.role}-${index}`}
                  data-team-card
                  className="relative h-93 basis-4/5 shrink-0 snap-start overflow-hidden border border-portfolio-line bg-portfolio-paper sm:basis-65 lg:h-100 lg:basis-75"
                  onMouseEnter={() => setOpenCard(index)}
                  onMouseLeave={() =>
                    setOpenCard((current) =>
                      current === index ? null : current,
                    )
                  }
                >
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt=""
                      fill
                      sizes="(max-width: 560px) 82vw, 300px"
                      quality={90}
                      className="object-cover object-top"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 grid place-items-center bg-linear-to-br from-portfolio-accent to-portfolio-ink text-6xl font-medium text-white/85"
                      aria-hidden="true"
                    >
                      {getInitials(member.name)}
                    </div>
                  )}

                  <div
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-t from-black/85 via-black/40 to-transparent transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}
                    aria-hidden="true"
                  />

                  <div
                    id={bioId}
                    className={`absolute inset-0 flex items-end bg-portfolio-accent/50 p-6 pb-24 text-white backdrop-blur-md transition-opacity duration-400 motion-reduce:transition-none ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    aria-hidden={!isOpen}
                  >
                    <p className="text-sm leading-[1.6] text-white/95">
                      {member.bio ?? member.role}
                    </p>
                  </div>

                  <div className="absolute inset-x-6 bottom-6 z-10 flex flex-col gap-1 text-white">
                    <span className="text-lg font-medium tracking-tight">
                      {member.name}
                    </span>
                    <span className="text-[12.5px] font-medium tracking-[.04em] text-white/70 uppercase">
                      {member.role}
                    </span>
                  </div>

                  <span
                    className={`pointer-events-none absolute top-5 right-5 z-10 grid size-9 place-items-center text-2xl leading-none transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45 text-white" : "text-portfolio-ink"
                      }`}
                    aria-hidden="true"
                  >
                    +
                  </span>

                  <button
                    type="button"
                    className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent focus-visible:ring-inset"
                    aria-expanded={isOpen}
                    aria-controls={bioId}
                    onClick={() => setOpenCard(isOpen ? null : index)}
                  >
                    <span className="sr-only">
                      {member.name} — {member.role}.{" "}
                      {isOpen ? "Hide bio" : "Show bio"}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>

          <div className="mt-7 flex items-center gap-6">
            <div
              className="relative h-0.5 flex-1 overflow-hidden bg-portfolio-line"
              aria-hidden="true"
            >
              <span
                className="absolute inset-y-0 bg-portfolio-accent transition-[left,width] duration-200 motion-reduce:transition-none"
                style={progressStyle}
              />
            </div>
            <p className="sr-only" id="team-carousel-status" aria-live="polite">
              Team member {progress.current} of {teamMembers.length}
            </p>
            <Link
              href="/team"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 border border-portfolio-line px-5 text-[15px] font-medium text-portfolio-ink transition hover:border-portfolio-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent focus-visible:ring-offset-2"
            >
              Show all
              <ArrowIcon direction="next" />
            </Link>
            <div className="flex shrink-0 gap-2.5">
              <button
                type="button"
                className="inline-flex size-12 items-center justify-center border border-portfolio-line text-portfolio-ink transition hover:border-portfolio-ink disabled:cursor-default disabled:opacity-30 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent focus-visible:ring-offset-2"
                aria-label="Previous team member"
                disabled={!progress.canScrollBack}
                onClick={() => scrollByCard(-1)}
              >
                <ArrowIcon direction="previous" />
              </button>
              <button
                type="button"
                className="inline-flex size-12 items-center justify-center border border-portfolio-line text-portfolio-ink transition hover:border-portfolio-ink disabled:cursor-default disabled:opacity-30 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent focus-visible:ring-offset-2"
                aria-label="Next team member"
                disabled={!progress.canScrollForward}
                onClick={() => scrollByCard(1)}
              >
                <ArrowIcon direction="next" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
