import React, { useEffect, useRef, useState } from "react";

export default function SlidingUnderlineTabs({
  tabs,
  activeKey,
  onChange,
  className = "",
  buttonClassName = "",
  indicatorColor = "#26AFED",
}) {
  const containerRef = useRef(null);
  const [indicatorStyle, setIndicatorStyle] = useState({
    top: 0,
    left: 0,
    width: 0,
    opacity: 0,
  });

  const updateIndicator = () => {
    if (!containerRef.current) return;
    const activeBtn = containerRef.current.querySelector(
      `[data-tab-key="${activeKey}"]`
    );
    if (activeBtn) {
      setIndicatorStyle({
        top: activeBtn.offsetTop + activeBtn.offsetHeight - 3,
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        opacity: 1,
      });
    }
  };

  useEffect(() => {
    updateIndicator();
    if (containerRef.current && window.innerWidth < 768) {
      const container = containerRef.current;
      const activeBtn = container.querySelector(`[data-tab-key="${activeKey}"]`);
      if (activeBtn) {
        const targetLeft = activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.offsetWidth / 2;
        container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
    }
    const handleResize = () => updateIndicator();
    window.addEventListener("resize", handleResize);
    let ro;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      ro = new ResizeObserver(updateIndicator);
      ro.observe(containerRef.current);
    }
    return () => {
      window.removeEventListener("resize", handleResize);
      ro?.disconnect();
    };
  }, [activeKey, tabs]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-start md:justify-center flex-nowrap md:flex-wrap overflow-x-auto md:overflow-visible gap-2 md:gap-3 lg:gap-8 py-1 md:pb-2 px-1 md:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = activeKey === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            data-tab-key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`flex-shrink-0 whitespace-nowrap !capitalize !text-[13px] sm:!text-[14px] md:!text-[14px] lg:!text-[18px] !font-[600] font-poppins !leading-[140%] !tracking-[-0.16px] px-3.5 py-2 md:px-2 md:py-1 rounded-full md:rounded-none transition-all duration-200 cursor-pointer ${
              isActive
                ? "bg-gradient-to-r from-[#29BCF1] to-[#0F53CE] text-white shadow-sm md:bg-none md:shadow-none md:text-ersPrimary"
                : "bg-slate-100 text-gray-700 hover:bg-slate-200/70 md:bg-transparent md:hover:bg-transparent md:hover:text-ersPrimary"
            } ${buttonClassName}`}
          >
            {tab.label}
          </button>
        );
      })}

      {/* Moving Underline Indicator (Tablet/Desktop >= 768px) */}
      <span
        className="hidden md:block absolute h-[3px] rounded-full pointer-events-none transition-all duration-300 ease-out"
        style={{
          top: `${indicatorStyle.top}px`,
          left: `${indicatorStyle.left}px`,
          width: `${indicatorStyle.width}px`,
          backgroundColor: indicatorColor,
          opacity: indicatorStyle.opacity,
          transform: "translateZ(0)",
        }}
      />
    </div>
  );
}

