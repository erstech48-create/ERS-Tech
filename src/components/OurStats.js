import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Pen from "@/../public/assets/images/pen.png";
import Search from "@/../public/assets/images/search.png";
import Avatar from "@/../public/assets/images/avatar.png";
import Graph from "@/../public/assets/images/graph.png";
import Menu from "@/../public/assets/images/menu.png";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import CountUp from "@/components/motion/CountUp";
import SectionHeader from "@/components/ui/SectionHeader";

const PRIMARY_STATS = [
  {
    value: "600",
    suffix: "+",
    label: "Projects Completed",
    description: "Web, mobile, blockchain & fintech solutions delivered globally.",
    icon: Pen,
    alt: "Projects",
    fill: 0.92,
  },
  {
    value: "100",
    suffix: "+",
    label: "Positive Reviews",
    description: "Top-rated customer satisfaction across global enterprise clients.",
    icon: Search,
    alt: "Reviews",
    fill: 0.88,
  },
  {
    value: "97",
    suffix: "%",
    label: "Satisfaction Rate",
    description: "Repeat business and long-term client retention across all projects.",
    icon: Menu,
    alt: "Satisfaction",
    fill: 0.97,
  },
  {
    value: "100",
    suffix: "+",
    label: "Happy Clients",
    description: "Powering high-growth startups, scale-ups, and established brands.",
    icon: Graph,
    alt: "Clients",
    fill: 0.9,
  },
];

export default function OurStats() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const cards = rootRef.current.querySelectorAll(".ers-stat-reveal");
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
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="ers-section">
      <div className="ers-container">
        <SectionHeader
          eyebrow="Proven Track Record"
          title="Our Numbers & Impact"
          highlight="Numbers & Impact"
          subtitle="A decade of technical excellence, enterprise delivery, and global client trust."
        />

        {/* 4-column trust stats matching home page .hs-stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {PRIMARY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="ers-stat-reveal ers-card ers-card--hover ers-card--accent p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="ers-icon-tile ers-icon-tile--sm">
                  <Image
                    src={stat.icon}
                    alt={stat.alt}
                    width={22}
                    height={22}
                    className="object-contain"
                  />
                </div>
                <div className="mt-4 font-bold tracking-[-0.03em] leading-[1.05] text-ers-ink text-[clamp(36px,5vw,56px)]">
                  <CountUp value={stat.value} />
                  <sup className="ers-grad text-[0.55em] align-top leading-[1.35]">
                    {stat.suffix}
                  </sup>
                </div>
                <h3 className="ers-h3 text-ers-ink mt-2">{stat.label}</h3>
                <p className="text-[13px] sm:text-sm text-ers-muted leading-relaxed mt-1.5">
                  {stat.description}
                </p>
              </div>
              <div className="mt-5 h-1 rounded-full bg-ers-blue/10 overflow-hidden">
                <span
                  className="block h-full rounded-full bg-ers-grad origin-left"
                  style={{ transform: `scaleX(${stat.fill})` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Milestone + In-House Team row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mt-5 lg:mt-6">
          <div className="ers-stat-reveal lg:col-span-7 ers-card ers-card--hover ers-card--accent p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="flex-none flex items-center justify-center w-24 h-24 rounded-2xl bg-ers-soft border border-ers-border text-center">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-ers-ink leading-none">
                  <CountUp value={10} />
                </div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-ers-blue mt-1">
                  Years
                </span>
              </div>
            </div>
            <div>
              <span className="ers-tag mb-2">Active Since 2014 · 100% In-House Team</span>
              <h3 className="ers-h3 text-ers-ink">
                A Decade of Software Innovation
              </h3>
              <p className="text-sm text-ers-muted leading-relaxed mt-1.5">
                Transforming bold ideas into intuitive, high-performance systems with modern architectures and 24/7 reliability.
              </p>
            </div>
          </div>

          <div className="ers-stat-reveal lg:col-span-5 ers-card ers-card--hover ers-card--accent p-6 sm:p-7 flex items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="ers-icon-tile ers-icon-tile--lg">
                <Image
                  src={Avatar}
                  alt="Team"
                  width={26}
                  height={26}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="ers-h3 text-ers-ink">
                  50+ Dedicated In-House Engineers & Architects
                </h3>
                <p className="text-sm text-ers-muted leading-relaxed mt-1">
                  Full-stack developers, UI/UX designers, blockchain specialists, and QA engineers working as your extended team.
                </p>
              </div>
            </div>
            <div className="hidden sm:block flex-none font-bold tracking-[-0.03em] text-[clamp(32px,3.6vw,44px)] ers-grad leading-none">
              <CountUp value="50+" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
