import React, { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

function renderTitleWithHighlight(title, highlight) {
  if (typeof title !== "string" || !highlight) return title;
  const idx = title.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return title;
  const before = title.slice(0, idx);
  const match = title.slice(idx, idx + highlight.length);
  const after = title.slice(idx + highlight.length);
  return (
    <>
      {before}
      <span className="ers-grad">{match}</span>
      {after}
    </>
  );
}

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  dark = false,
  as: HeadingTag = "h2",
  className = "",
  animate = true,
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!animate || prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const eyebrowEl = rootRef.current.querySelector(".ers-sh-eyebrow");
      const titleEl = rootRef.current.querySelector(".ers-sh-title");
      const subEl = rootRef.current.querySelector(".ers-sh-sub");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 86%",
          once: true,
        },
      });

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
        );
      }

      if (titleEl) {
        tl.fromTo(
          titleEl,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
          eyebrowEl ? "-=0.3" : 0
        );
      }

      if (subEl) {
        tl.fromTo(
          subEl,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
          "-=0.35"
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [animate]);

  const isCenter = align === "center";
  const wrapperAlign = isCenter
    ? "text-center mx-auto max-w-2xl flex flex-col items-center"
    : "text-left max-w-2xl flex flex-col items-start";

  return (
    <div
      ref={rootRef}
      className={`${wrapperAlign} ${dark ? "ers-dark" : ""} mb-10 md:mb-14 ${className}`.trim()}
    >
      {eyebrow && (
        <span className="ers-eyebrow ers-sh-eyebrow mb-3.5">{eyebrow}</span>
      )}
      <HeadingTag
        className={`ers-h2 ers-sh-title ${dark ? "text-white" : "text-ers-ink"}`}
      >
        {renderTitleWithHighlight(title, highlight)}
      </HeadingTag>
      {subtitle && (
        <p
          className={`ers-lead ers-sh-sub mt-4 ${
            isCenter ? "max-w-[620px]" : "max-w-[580px]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
