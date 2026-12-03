import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Aconomy from "@/../public/assets/projects/Mockups/aconomy-portfolio.png";
import BCCOIN from "@/../public/assets/projects/Mockups/bccoin-portfolio.png";
import Focusmonk from "@/../public/assets/projects/Mockups/focusmonk-portfolio.png";
import Salharo from "@/../public/assets/projects/Mockups/salharo-portfolio.png";
import Wise1HRM from "@/../public/assets/projects/Mockups/wise1ne-portfolio.png";
import ABot from "@/../public/assets/projects/Mockups/a-bot-portfolio.png";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import SectionHeader from "@/components/ui/SectionHeader";

const PROJECTS_LIST = [
  {
    name: "Aconomy",
    tag: "Fintech · Crypto",
    img: Aconomy,
    alt: "Aconomy project preview",
    desc: "A blockchain and fintech platform offering crypto trading, exchange, debit cards, and a marketplace for crypto payments.",
    liveUrl: "https://aconomy.com/",
    detailsUrl: "/portfolio/aconomy",
  },
  {
    name: "BlackCardCoin",
    tag: "Fintech · Crypto",
    img: BCCOIN,
    alt: "BlackCardCoin project preview",
    desc: "A crypto-based platform enabling users to buy BCCOIN for staking and participate in global crypto initiatives.",
    liveUrl: "https://blackcardcoin.com/",
    detailsUrl: "/portfolio/bccoin",
  },
  {
    name: "FocusMonk",
    tag: "Productivity · AI",
    img: Focusmonk,
    alt: "FocusMonk project preview",
    desc: "An intuitive productivity app designed to help users block distractions and stay focused on tasks.",
    liveUrl: "https://focusmonk.io",
    detailsUrl: "/portfolio/focusmonk",
  },
  {
    name: "Salharo",
    tag: "E-commerce",
    img: Salharo,
    alt: "Salharo project preview",
    desc: "An eCommerce platform offering sustainable fashion, focusing on ethical production and zero-waste designs.",
    liveUrl: "https://salharo.com/",
    detailsUrl: "/portfolio/salharo",
  },
  {
    name: "Wise1HRM",
    tag: "HR Tech · SaaS",
    img: Wise1HRM,
    alt: "Wise1HRM project preview",
    desc: "A comprehensive HRM system with all essential features for efficient workforce management.",
    liveUrl: "https://app.wise1ne.com",
    detailsUrl: "/portfolio/wise1ne",
  },
  {
    name: "A-Bot",
    tag: "AI · Crypto",
    img: ABot,
    alt: "A-Bot AI Telegram Crypto Bot",
    desc: "An AI-powered Crypto Agent for Telegram bringing multi-asset wallet management, trading, and AML verification into one interface.",
    liveUrl: "https://t.me/vymopay_bot",
    detailsUrl: "/portfolio/a-bot",
  },
];

function Projects({ title }) {
  const rootRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const st = ScrollTrigger.create({
      trigger: rootRef.current,
      start: "top bottom",
      end: "bottom top",
      onEnter: () => swiperRef.current?.swiper?.autoplay?.start(),
      onLeave: () => swiperRef.current?.swiper?.autoplay?.stop(),
      onEnterBack: () => swiperRef.current?.swiper?.autoplay?.start(),
      onLeaveBack: () => swiperRef.current?.swiper?.autoplay?.stop(),
    });

    return () => st.kill();
  }, []);

  const titleOne = title?.titleOne || "Our Latest";
  const titleTwo = title?.titleTwo || "Projects";

  return (
    <section ref={rootRef} className="ers-section">
      <div className="ers-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <SectionHeader
            eyebrow="Featured Work"
            title={`${titleOne} ${titleTwo}`}
            highlight={titleTwo}
            subtitle="Our latest projects showcase innovative solutions in fintech and blockchain development, driving digital transformation and delivering cutting-edge technology for businesses worldwide."
            align="left"
            className="!mb-0"
          />

          <div className="hidden md:flex items-center gap-3 flex-none">
            <button
              type="button"
              aria-label="Previous project"
              className="projects-nav-prev w-11 h-11 rounded-full bg-white border border-ers-border text-ers-ink shadow-sm hover:bg-ers-grad hover:text-white hover:border-transparent transition-all flex items-center justify-center cursor-pointer"
            >
              <FaChevronLeft size={15} />
            </button>
            <button
              type="button"
              aria-label="Next project"
              className="projects-nav-next w-11 h-11 rounded-full bg-white border border-ers-border text-ers-ink shadow-sm hover:bg-ers-grad hover:text-white hover:border-transparent transition-all flex items-center justify-center cursor-pointer"
            >
              <FaChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="ers-projects-swiper relative">
          <Swiper
            ref={swiperRef}
            className="!pb-12"
            navigation={{
              nextEl: ".projects-nav-next",
              prevEl: ".projects-nav-prev",
            }}
            pagination={{ clickable: true }}
            loop={true}
            modules={[Navigation, Pagination, Autoplay]}
            speed={800}
            autoplay={
              prefersReducedMotion()
                ? false
                : {
                    delay: 3500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
          >
            {PROJECTS_LIST.map((project) => (
              <SwiperSlide key={project.name} className="!h-auto flex">
                <article className="ers-card ers-card--hover w-full flex flex-col overflow-hidden">
                  <Link
                    href={project.detailsUrl}
                    onPointerDown={(e) => e.stopPropagation()}
                    className="block w-full aspect-[4/3] bg-ers-light overflow-hidden border-b border-ers-border"
                  >
                    <Image
                      src={project.img}
                      className="w-full h-full object-contain p-3 transition-transform duration-300 hover:scale-[1.03]"
                      alt={project.alt}
                      priority
                      unoptimized
                    />
                  </Link>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="ers-tag mb-3">{project.tag}</span>
                      <h3 className="ers-h3 text-ers-ink">{project.name}</h3>
                      <p className="text-[15px] text-ers-muted leading-[1.65] mt-2 line-clamp-3">
                        {project.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-ers-border flex items-center justify-between gap-3">
                      <Link
                        className="text-sm font-semibold text-ers-ink hover:text-ers-blue transition-colors"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerDown={(e) => e.stopPropagation()}
                      >
                        View Project ↗
                      </Link>
                      <Link
                        className="text-sm font-semibold text-ers-blue hover:underline"
                        href={project.detailsUrl}
                        onPointerDown={(e) => e.stopPropagation()}
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .ers-projects-swiper .swiper-pagination-bullet {
          background: #cbd5e1;
          opacity: 1;
          width: 8px;
          height: 8px;
          transition: width 0.25s ease, background-color 0.25s ease;
        }
        .ers-projects-swiper .swiper-pagination-bullet-active {
          background: #2e66f6;
          width: 22px;
          border-radius: 999px;
        }
      `}</style>
    </section>
  );
}

export default Projects;
