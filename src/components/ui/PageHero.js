import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

function wrapWordMasks(htmlString) {
  if (!htmlString) return "";
  // Split around HTML tags (<br/>, <span ...>, </span>) while wrapping text words in mask spans
  const tokens = String(htmlString).split(/(<[^>]+>)/g);
  return tokens
    .map((tok) => {
      if (!tok) return "";
      if (tok.startsWith("<")) return tok;
      return tok
        .split(/(\s+)/)
        .map((part) => {
          if (!part) return "";
          if (/^\s+$/.test(part)) return part;
          return `<span class="word-mask-wrapper"><span class="word-mask-inner">${part}</span></span>`;
        })
        .join("");
    })
    .join("");
}

function injectHighlight(htmlString, highlight) {
  if (!htmlString || !highlight) return htmlString;
  const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${escaped})`, "i");
  return String(htmlString).replace(re, '<span class="ers-grad">$1</span>');
}

export default function PageHero({
  btnText,
  Mainheading,
  highlight,
  subHeading,
  subHeading2,
  img,
  imgAlt,
  width,
  visual,
  children,
  actions,
  hideMobileImage = false,
}) {
  const rootRef = useRef(null);
  const headingRef = useRef(null);
  const visualRef = useRef(null);

  const rawHtml = injectHighlight(Mainheading || "", highlight);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const pill = rootRef.current.querySelector(".ers-hero-pill");
      if (pill) {
        gsap.fromTo(
          pill,
          { opacity: 0, y: 12, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }
        );
      }

      if (headingRef.current && rawHtml) {
        headingRef.current.innerHTML = wrapWordMasks(rawHtml);
        const words = headingRef.current.querySelectorAll(".word-mask-inner");
        if (words.length) {
          gsap.fromTo(
            words,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.06,
              ease: "power3.out",
              delay: 0.08,
            }
          );
        }
      }

      const subEls = rootRef.current.querySelectorAll(".ers-hero-sub");
      if (subEls.length) {
        gsap.fromTo(
          subEls,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.28,
          }
        );
      }

      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { opacity: 0, y: 28, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
            delay: 0.22,
            onComplete: () => {
              const floatTween = gsap.to(visualRef.current, {
                y: "+=6",
                duration: 3.2,
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
              });
              ScrollTrigger.create({
                trigger: rootRef.current,
                start: "top bottom",
                end: "bottom top",
                onEnter: () => floatTween.resume(),
                onLeave: () => floatTween.pause(),
                onEnterBack: () => floatTween.resume(),
                onLeaveBack: () => floatTween.pause(),
              });
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [rawHtml]);

  const visualWidthStyle =
    width && width !== "" ? { width, maxWidth: "100%" } : undefined;

  const hasVisual = Boolean(img || visual);

  return (
    <section
      ref={rootRef}
      className={`ers-hero ${hasVisual ? "ers-hero--split" : ""}`}
    >
      <div className="ers-gridfade" aria-hidden="true" />
      <div
        className="ers-orb ers-orb--cyan"
        style={{ right: "-8%", top: "-18%", width: "52vw", height: "52vw", maxWidth: 680, maxHeight: 680 }}
        aria-hidden="true"
      />

      <div className="ers-container relative z-[1]">
        <div
          className={`grid grid-cols-1 ${
            hasVisual ? "lg:grid-cols-12 lg:items-center gap-10 lg:gap-12" : ""
          }`}
        >
          <div className={hasVisual ? "lg:col-span-7" : "max-w-[780px]"}>
            {btnText && <div className="ers-pill ers-hero-pill">{btnText}</div>}

            {Mainheading && (
              <h1 className="ers-h1 text-white mt-5 sm:mt-6">
                <span
                  ref={headingRef}
                  dangerouslySetInnerHTML={{ __html: rawHtml }}
                  suppressHydrationWarning
                />
              </h1>
            )}

            {subHeading && (
              <p className="ers-lead ers-hero-sub mt-5 max-w-[560px]">
                {subHeading}
              </p>
            )}

            {subHeading2 && (
              <p className="ers-lead ers-hero-sub mt-3 max-w-[560px]">
                {subHeading2}
              </p>
            )}

            {actions && (
              <div className="ers-hero-sub flex flex-wrap gap-3.5 mt-7">
                {actions}
              </div>
            )}

            {children && <div className="ers-hero-sub mt-7">{children}</div>}
          </div>

          {hasVisual && (
            <div
              className={`lg:col-span-5 ${
                hideMobileImage ? "hidden md:block" : "block"
              }`}
            >
              <div
                ref={visualRef}
                className="ers-hero-visual mx-auto w-full max-w-[520px] lg:max-w-none"
              >
                <div className="ers-hero-visual-glow" aria-hidden="true" />
                {visual ? (
                  <div className="relative z-[1]">{visual}</div>
                ) : (
                  <div className="relative z-[1] flex items-center justify-center overflow-hidden rounded-[14px]">
                    <Image
                      src={img}
                      alt={
                        imgAlt ||
                        (btnText
                          ? `${btnText} banner illustration`
                          : "ERS TECH illustration")
                      }
                      priority
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 520px, 460px"
                      style={visualWidthStyle}
                      className="w-full h-auto max-h-[380px] object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
