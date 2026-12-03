import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import defaultStackData from "../../public/stackdata.json";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import SectionHeader from "@/components/ui/SectionHeader";

const TABS = [
  { key: "web-dev", label: "Web Development" },
  { key: "app-dev", label: "App Development" },
  { key: "dev-ops", label: "DevOps" },
  { key: "uiux", label: "UI/UX Design" },
  { key: "technical-support", label: "Technical Support" },
];

const PREPARED_STACKS = defaultStackData.reduce((acc, item) => {
  if (item.category && item.imageUrl) {
    const cat = item.category.toLowerCase();
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item.imageUrl);
  }
  return acc;
}, {});

function OurStack({ initialStack = null, allStacks = null }) {
  const stacksMap = allStacks || PREPARED_STACKS;
  const [selected, setSelected] = useState("web-dev");
  const [activeCategory, setActiveCategory] = useState("web-dev");
  const [isFading, setIsFading] = useState(false);
  const gridContainerRef = useRef(null);
  const tabsRef = useRef(null);

  const handleTabChange = (category) => {
    if (category === selected) return;
    setSelected(category);
    setIsFading(true);
    setTimeout(() => {
      setActiveCategory(category);
      setIsFading(false);
    }, 140);

    if (tabsRef.current && window.innerWidth < 768) {
      const btn = tabsRef.current.querySelector(`[data-tab-key="${category}"]`);
      if (btn) {
        btn.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          inline: "center",
          block: "nearest",
        });
      }
    }
  };

  const currentUrls =
    stacksMap[activeCategory] ||
    (activeCategory === "web-dev" && initialStack?.imageUrls) ||
    [];

  useEffect(() => {
    if (prefersReducedMotion() || !gridContainerRef.current) return;

    const ctx = gsap.context(() => {
      const items = gridContainerRef.current.querySelectorAll(".stack-logo-item");
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 18, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridContainerRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, gridContainerRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section className="ers-section ers-section--light">
      <div className="ers-container">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Our Stacks"
          highlight="Stacks"
        />

        {/* Pill segmented control (horizontally scrollable on mobile with snap) */}
        <div className="flex justify-center mb-10">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Technology stack categories"
            className="ers-tabs-bar bg-white"
          >
            {TABS.map((tab) => {
              const isActive = selected === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  data-tab-key={tab.key}
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.key)}
                  className={`ers-tab-pill ${isActive ? "ers-tab-pill--active" : ""}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridContainerRef}>
          <div
            className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 transition-opacity duration-200 ${
              isFading ? "opacity-0" : "opacity-100"
            }`}
          >
            {currentUrls.map((url, i) => (
              <div
                key={`${activeCategory}-${url}-${i}`}
                className="stack-logo-item ers-card ers-card--hover h-[108px] px-5 py-4 flex items-center justify-center"
              >
                <Image
                  src={url}
                  width={120}
                  height={72}
                  className="max-h-[54px] w-auto object-contain"
                  alt="Technology stack logo"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurStack;
