import React, { useState, useRef } from "react";
import Image from "next/image";
import aboutOneImg from "@/../public/assets/images/about-h-img.webp";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import CountUp from "@/components/motion/CountUp";
import PageHero from "@/components/ui/PageHero";

const ABOUT_TABS = [
  {
    id: "1",
    label: "Our Mission",
    body: "We aim to deliver innovative, tailored tech solutions in app development, blockchain, and software. By partnering with businesses, we help them achieve growth, efficiency, and a competitive edge in the digital world.",
  },
  {
    id: "2",
    label: "Our Vision",
    body: "Our vision is to become a global leader in technology innovation, empowering businesses of all sizes with scalable, sustainable, and future-ready digital solutions that transform ideas into reality.",
  },
  {
    id: "3",
    label: "Our Values",
    body: "We uphold innovation, integrity, and excellence in everything we do. Our commitment to delivering high-quality solutions drives us to embrace creativity and cutting-edge technologies. We build strong relationships through honesty and transparency, ensuring client success remains at the core of our approach.",
  },
];

function AboutHero() {
  const [value, setValue] = useState("1");
  const tabContentRef = useRef(null);

  const handleChange = (newValue) => {
    if (newValue === value) return;
    setValue(newValue);
    if (tabContentRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        tabContentRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
    }
  };

  const activeTab = ABOUT_TABS.find((t) => t.id === value) || ABOUT_TABS[0];

  const visualSlot = (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-[14px] bg-white/95 p-3">
        <Image
          src={aboutOneImg}
          className="w-full h-auto max-h-[290px] object-contain mx-auto"
          priority
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 480px, 420px"
          alt="About ERS TECH software engineering team"
        />
      </div>
      <div className="grid grid-cols-2 divide-x divide-white/15 rounded-[14px] bg-white/5 border border-white/10 py-3.5 px-3 text-center">
        <div className="px-2">
          <div className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            <CountUp value={10} />
          </div>
          <p className="text-xs sm:text-[13px] text-ers-muted-dark mt-1 leading-snug">
            Years of Experience
          </p>
        </div>
        <div className="px-2">
          <div className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            <CountUp value="50+" />
          </div>
          <p className="text-xs sm:text-[13px] text-ers-muted-dark mt-1 leading-snug">
            Team of Experts
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <PageHero
      btnText="About Us"
      Mainheading={"Your Partner for <br /> Software Innovation"}
      highlight="Software Innovation"
      subHeading="We serve as a strategic technology partner to organizations worldwide, delivering long-term value well beyond product launch."
      visual={visualSlot}
    >
      <div className="max-w-[560px]">
        <div
          role="tablist"
          aria-label="About ERS TECH mission, vision, and values"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 rounded-full bg-white/5 border border-white/15 max-w-full overflow-x-auto"
        >
          {ABOUT_TABS.map((tab) => {
            const isSelected = tab.id === value;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`about-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`about-panel-${tab.id}`}
                onClick={() => handleChange(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ers-cyan ${
                  isSelected
                    ? "bg-ers-grad text-white shadow-[0_8px_20px_rgba(46,102,246,0.3)]"
                    : "text-ers-muted-dark hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          ref={tabContentRef}
          role="tabpanel"
          id={`about-panel-${activeTab.id}`}
          aria-labelledby={`about-tab-${activeTab.id}`}
          className="mt-4 rounded-[16px] bg-white/[0.04] border border-white/10 p-4 sm:p-5"
        >
          <p className="text-sm sm:text-[15px] leading-[1.7] text-ers-muted-dark">
            {activeTab.body}
          </p>
        </div>
      </div>
    </PageHero>
  );
}

export default AboutHero;
