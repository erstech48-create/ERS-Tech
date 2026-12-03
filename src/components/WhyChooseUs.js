import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Innovation from "@/../public/assets/images/innovation.png";
import quality from "@/../public/assets/images/quality.png";
import teamwork from "@/../public/assets/images/teamwork.png";
import support from "@/../public/assets/images/support.png";
import TeamMember from "@/../public/assets/icons/boss.png";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import SectionHeader from "@/components/ui/SectionHeader";

const REASONS = [
  {
    icon: Innovation,
    title: "Innovators & Doers",
    description:
      "We are more than just thinkers, we are doers who take actionable steps to turn big ideas into reality. By leveraging our expertise, strategic planning, and attention to detail, we ensure every project is unique, impactful, and successful.",
  },
  {
    icon: quality,
    title: "Quality & Growth Focused",
    description:
      "Our dedication to quality ensures that every solution we deliver is not only exceptional but also contributes to growth and long-term success. With a focus on detail and excellence, we aim to make every project a stepping stone to greater achievements.",
  },
  {
    icon: teamwork,
    title: "Teamwork & Organized Approach",
    description:
      "Collaboration and organization are at the heart of everything we do. By working together with a structured approach, we maximize efficiency and creativity, ensuring that every task is handled with precision and professionalism.",
  },
  {
    icon: support,
    title: "24/7 Support",
    description:
      "We are always here for you. Our round-the-clock support ensures that you never face challenges alone. Whether it’s troubleshooting or guidance, our team is ready to assist you anytime, anywhere.",
  },
];

function WhyChooseUs() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const cards = rootRef.current.querySelectorAll(".choose-card-item");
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

      const ceoCard = rootRef.current.querySelector(".choose-ceo-card");
      if (ceoCard) {
        gsap.fromTo(
          ceoCard,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ceoCard,
              start: "top 85%",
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
          eyebrow="Why Choose Us"
          title="Why Choose Us?"
          highlight="Us?"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: 4 Value Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {REASONS.map((item) => (
              <div
                key={item.title}
                className="choose-card-item ers-card ers-card--hover ers-card--accent p-6 flex flex-col"
              >
                <div className="ers-icon-tile ers-icon-tile--lg mb-4">
                  <Image
                    src={item.icon}
                    width={26}
                    height={26}
                    className="object-contain"
                    alt=""
                  />
                </div>
                <h3 className="ers-h3 text-ers-ink mb-2.5">{item.title}</h3>
                <p className="text-[15px] leading-[1.65] text-ers-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right: CEO / Leadership Message */}
          <div className="lg:col-span-5 flex">
            <figure className="choose-ceo-card ers-card ers-card--accent p-6 sm:p-8 flex flex-col justify-between w-full bg-gradient-to-b from-white to-ers-light/60">
              <div>
                <div
                  aria-hidden="true"
                  className="text-6xl leading-none font-bold ers-grad select-none mb-2"
                >
                  “
                </div>
                <p className="text-[15px] font-semibold text-ers-blue mb-3">
                  Welcome to ERS TECH.
                </p>
                <blockquote className="text-[15px] sm:text-base leading-[1.75] text-ers-text">
                  Our mission is simple: to deliver innovative solutions that
                  drive success. We focus on providing cutting-edge technology and
                  personalized services that meet the unique needs of each client.
                  With a team of dedicated professionals, we’re committed to
                  staying ahead of the curve and helping our clients achieve their
                  goals. Thank you for being part of our journey.
                </blockquote>
                <p className="text-sm font-medium text-ers-ink mt-4">
                  Warm regards,
                </p>
              </div>

              <figcaption className="flex items-center gap-4 pt-6 mt-6 border-t border-ers-border">
                <div className="h-14 w-14 flex-none rounded-full bg-ers-grad flex items-center justify-center overflow-hidden shadow-md">
                  <Image
                    src={TeamMember}
                    width={48}
                    height={48}
                    className="w-12 h-12 object-cover translate-y-1"
                    alt="Haider Ali Mughal, Chief Executive Officer at ERS TECH"
                  />
                </div>
                <div>
                  <h3 className="ers-h3 text-ers-ink">Haider Ali Mughal</h3>
                  <p className="text-[13px] font-medium text-ers-blue mt-0.5">
                    Chief Executive Officer
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
