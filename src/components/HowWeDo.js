import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Meeting from "@/../public/assets/images/Meeting.png";
import desing from "@/../public/assets/images/desing.png";
import develop from "@/../public/assets/images/develop.png";
import test from "@/../public/assets/images/test.png";
import review from "@/../public/assets/images/review.png";
import live from "@/../public/assets/images/live.png";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import SectionHeader from "@/components/ui/SectionHeader";

const steps = [
  { img: Meeting, step: "Step 1", num: "01", title: "Discovery" },
  { img: desing, step: "Step 2", num: "02", title: "Design" },
  { img: develop, step: "Step 3", num: "03", title: "Develop" },
  { img: test, step: "Step 4", num: "04", title: "Test" },
  { img: review, step: "Step 5", num: "05", title: "Review" },
  { img: live, step: "Step 6", num: "06", title: "Launch" },
];

function HowWeDo() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = rootRef.current.querySelectorAll(".how-desktop-card");
      const line = rootRef.current.querySelector(".how-desktop-line");

      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }
    });

    mm.add("(max-width: 1023px)", () => {
      const items = rootRef.current.querySelectorAll(".how-mobile-step");
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} className="ers-section ers-section--light">
      <div className="ers-container">
        <SectionHeader
          eyebrow="Our Process"
          title="How We Work"
          highlight="Work"
        />

        {/* Desktop >= 1024px: 6-step row with brand-gradient dashed connector */}
        <div className="hidden lg:block relative">
          <div
            className="how-desktop-line absolute left-[8%] right-[8%] top-[56px] h-[2px] pointer-events-none"
            aria-hidden="true"
          >
            <svg className="w-full h-[6px] -top-[2px] relative" preserveAspectRatio="none" viewBox="0 0 1000 6" fill="none">
              <line
                x1="0"
                y1="3"
                x2="1000"
                y2="3"
                stroke="url(#howWeDoGrad)"
                strokeWidth="2.5"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="howWeDoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2e66f6" />
                  <stop offset="100%" stopColor="#26afed" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <ol className="grid grid-cols-6 gap-4 relative z-[1]">
            {steps.map((st) => (
              <li
                key={st.num}
                className="how-desktop-card ers-card ers-card--hover p-5 flex flex-col items-center text-center"
              >
                <div className="ers-icon-tile ers-icon-tile--lg mb-4">
                  <Image
                    src={st.img}
                    width={28}
                    height={28}
                    className="object-contain"
                    alt={st.title}
                  />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ers-blue">
                  {st.step}
                </span>
                <h3 className="ers-h3 text-ers-ink mt-1.5">{st.title}</h3>
                <span className="mt-3 h-[3px] w-10 rounded-full bg-ers-grad" />
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile & Tablet < 1024px: vertical timeline with left line and numbered dots */}
        <ol className="lg:hidden relative max-w-[640px] mx-auto pl-11 space-y-4">
          <span
            aria-hidden="true"
            className="absolute left-[18px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-ers-blue to-ers-cyan rounded-full"
          />
          {steps.map((st) => (
            <li key={st.num} className="how-mobile-step relative">
              <span
                aria-hidden="true"
                className="absolute -left-11 top-5 w-9 h-9 rounded-full bg-ers-grad text-white text-xs font-bold flex items-center justify-center shadow-[0_6px_18px_rgba(46,102,246,0.28)] ring-4 ring-ers-light"
              >
                {st.num}
              </span>
              <div className="ers-card p-4 sm:p-5 flex items-center gap-4">
                <div className="ers-icon-tile">
                  <Image
                    src={st.img}
                    width={24}
                    height={24}
                    className="object-contain"
                    alt={st.title}
                  />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ers-blue">
                    {st.step}
                  </span>
                  <h3 className="ers-h3 text-ers-ink mt-0.5">{st.title}</h3>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowWeDo;
