import React, { useState, useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import SectionHeader from "@/components/ui/SectionHeader";

const faqsData = [
  {
    question: "What services do you offer?",
    answer:
      "We specialize in Android App Development, Blockchain Solutions, Hybrid Apps Development, Website Development, WordPress Development, and Software Development. We also provide solutions in Fintech and HRM systems.",
  },
  {
    question: "How do I start a project with your company?",
    answer:
      "Simply reach out to us through the contact form or our business email. We’ll schedule a consultation to understand your requirements and then craft a tailored solution for your project.",
  },
  {
    question: "Do you provide post-launch support?",
    answer:
      "Yes, we offer ongoing support after the launch of the project. This includes maintenance, troubleshooting, and any updates you may require.",
  },
  {
    question: "Do you work with clients globally?",
    answer:
      "Yes, we serve clients worldwide. Our team has the expertise to collaborate remotely and manage projects across different time zones.",
  },
  {
    question: "What types of technologies does ERS support?",
    answer:
      "ERS caters for the following technologies:\n" +
      "PHP / Laravel\n" +
      "Blockchain\n" +
      "JavaScript\n" +
      "Node.js\n" +
      "iOS & Android\n" +
      "ReactJS\n" +
      "React Native",
  },
  {
    question: "What are the major products developed by ERS?",
    answer:
      "ERS has developed a diverse number of products, which are as follows:\n" +
      "Quikipay\n" +
      "CardHolder\n" +
      "FocusMonk\n" +
      "Salharo\n" +
      "LiftSplit\n" +
      "Wise1HRM\n" +
      "Mukaf",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "The timeline depends on the complexity and scope of the project. We provide an estimated timeline during the initial consultation and work with you closely to meet your deadlines.",
  },
  {
    question: "How do you manage communication with clients?",
    answer:
      "Our dedicated development teams align seamlessly with your time zone and manage daily communication through modern collaboration tools such as Slack, Jira, Microsoft Teams, and Zoom.",
  },
];

function Faqs() {
  const rootRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const items = rootRef.current.querySelectorAll(".ers-faq-card");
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
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 360);
  };

  return (
    <section ref={rootRef} className="ers-section">
      <div className="ers-container">
        <SectionHeader
          eyebrow="FAQ"
          title="Want To Know More?"
          highlight="Know More?"
        />

        <div className="max-w-[880px] mx-auto space-y-3.5">
          {faqsData.map((faq, index) => {
            const isOpen = activeIndex === index;
            const panelId = `faq-panel-${index}`;
            const num = String(index + 1).padStart(2, "0");

            return (
              <div
                key={faq.question}
                className={`ers-faq-card faq-item !mb-0 !border-b-0 ers-card transition-colors ${
                  isOpen ? "open border-ers-blue/30" : ""
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFAQ(index)}
                  className="w-full min-h-[64px] px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left cursor-pointer rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ers-blue/40"
                >
                  <div className="flex items-center gap-4 sm:gap-5 flex-1 min-w-0">
                    <span className="text-lg sm:text-xl font-bold text-ers-blue tabular-nums flex-none">
                      {num}
                    </span>
                    <h3 className="ers-h3 text-ers-ink">{faq.question}</h3>
                  </div>

                  <span
                    className={`flex-none w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 ${
                      isOpen
                        ? "border-ers-blue bg-ers-blue/10 text-ers-blue"
                        : "border-ers-border text-ers-muted"
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <line
                        x1="2.5"
                        y1="7"
                        x2="11.5"
                        y2="7"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                      <line
                        x1="7"
                        y1="2.5"
                        x2="7"
                        y2="11.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        style={{
                          transformOrigin: "7px 7px",
                          transform: isOpen ? "scaleY(0)" : "scaleY(1)",
                          opacity: isOpen ? 0 : 1,
                          transition:
                            "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease",
                        }}
                      />
                    </svg>
                  </span>
                </button>

                <div id={panelId} className="faq-answer-wrapper">
                  <div className="faq-answer-inner">
                    <div className="px-5 sm:px-7 pb-6 pt-0 sm:pl-[4.75rem]">
                      {faq.answer.includes("\n") ? (
                        <ul className="space-y-1.5 text-[15px] text-ers-muted leading-[1.65]">
                          {faq.answer.split("\n").map((item, i) =>
                            i === 0 ? (
                              <li key={i} className="font-medium text-ers-ink mb-2 list-none">
                                {item}
                              </li>
                            ) : (
                              <li key={i} className="ml-5 list-disc">
                                {item}
                              </li>
                            )
                          )}
                        </ul>
                      ) : (
                        <p className="text-[15px] text-ers-muted leading-[1.65]">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Faqs;
