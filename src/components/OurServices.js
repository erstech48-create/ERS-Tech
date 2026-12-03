import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { MdArrowRightAlt } from "react-icons/md";
import Weblogo from "@/../public/assets/icons/web-dev.png";
import UIlogo from "@/../public/assets/icons/ui-ux.png";
import Blockchain from "@/../public/assets/icons/blockChain.png";
import AIRobots from "../../public/assets/icons/Ai-Robots.png";
import softwareDev from "@/../public/assets/icons/software.png";
import MobApp from "@/../public/assets/icons/mob-app.png";
import TechnicalSupport from "@/../public/assets/icons/technical-support.png";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useLenis } from "@/components/motion/SmoothScroll";
import SectionHeader from "@/components/ui/SectionHeader";

const SERVICES = [
  {
    image: Weblogo,
    title: "Web Development",
    description:
      "Empowering your business with dynamic, user-friendly websites tailored to deliver seamless experiences and drive growth effectively.",
  },
  {
    image: UIlogo,
    title: "UI/UX Design",
    description:
      "We craft seamless, user-friendly interfaces that enhance digital experiences, focusing on aesthetics and functionality for your business growth.",
  },
  {
    image: MobApp,
    title: "Mobile App Development",
    description:
      "We create intuitive, high-performance mobile apps tailored to your business needs, ensuring seamless user experiences and innovation.",
  },
  {
    image: softwareDev,
    title: "Software Development",
    description:
      "We deliver robust and tailored software solutions, simplifying complex challenges to empower businesses with innovation and efficiency.",
  },
  {
    image: AIRobots,
    title: "AI / Robotics",
    description:
      "We deliver AI-driven and robotic solutions, revolutionizing industries with intelligent automation and smart technologies for enhanced productivity.",
  },
  {
    image: Blockchain,
    title: "Blockchain Development",
    description:
      "We deliver secure, scalable blockchain solutions tailored to your business, ensuring seamless integration and transformative results.",
  },
];

const SUPPORT_SERVICE = {
  image: TechnicalSupport,
  title: "Technical Support",
  description:
    "We provide reliable technical support to ensure your systems run smoothly, addressing issues promptly and enhancing overall efficiency.",
};

function OurServices({ title, page }) {
  const { scrollTo } = useLenis();
  const rootRef = useRef(null);

  const items = page === "services" ? [...SERVICES, SUPPORT_SERVICE] : SERVICES;

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const cards = rootRef.current.querySelectorAll(".service-batch-card");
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
  }, [page]);

  const handleContactClick = (e) => {
    e.preventDefault();
    scrollTo("#contact", { offset: -90 });
  };

  const titleOne = title?.titleOne || "Our";
  const titleTwo = title?.titleTwo || "Services";

  return (
    <section ref={rootRef} className="ers-section">
      <div className="ers-container">
        <SectionHeader
          eyebrow="Our Services"
          title={`${titleOne} ${titleTwo}`}
          highlight={titleTwo}
          subtitle="We provide innovative software solutions, including web and mobile app development, cloud computing, and custom software design, to empower businesses with cutting-edge technology."
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
          {items.map((data) => (
            <article
              key={data.title}
              className="service-batch-card ers-card ers-card--hover ers-card--accent p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="ers-icon-tile ers-icon-tile--lg mb-5">
                  <Image
                    src={data.image}
                    width={28}
                    height={28}
                    className="object-contain"
                    alt={`${data.title} icon`}
                  />
                </div>
                <h3 className="ers-h3 text-ers-ink mb-2.5">{data.title}</h3>
                <p className="text-[15px] leading-[1.65] text-ers-muted line-clamp-3">
                  {data.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-ers-border">
                {page === "services" ? (
                  <Link
                    href="#contact"
                    onClick={handleContactClick}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ers-blue group"
                  >
                    Get Started
                    <MdArrowRightAlt
                      size={20}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                ) : (
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ers-blue group"
                  >
                    Learn More
                    <MdArrowRightAlt
                      size={20}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurServices;
