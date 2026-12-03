import React, { useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Aconomy from "@/../public/assets/projects/Mockups/aconomy-portfolio.png";
import BCCOIN from "@/../public/assets/projects/Mockups/bccoin-portfolio.png";
import Focusmonk from "@/../public/assets/projects/Mockups/focusmonk-portfolio.png";
import Salharo from "@/../public/assets/projects/Mockups/salharo-portfolio.png";
import Wise1HRM from "@/../public/assets/projects/Mockups/wise1ne-portfolio.png";
import ABot from "@/../public/assets/projects/Mockups/a-bot-portfolio.png";
import Link from "next/link";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import Reveal from "@/components/motion/Reveal";

const PROJECTS_LIST = [
  {
    name: "Aconomy",
    img: Aconomy,
    alt: "Aconomy project preview",
    desc: "A blockchain and fintech platform offering crypto trading, exchange, debit cards, and a marketplace for crypto payments.",
    liveUrl: "https://aconomy.com/",
    detailsUrl: "/portfolio/aconomy",
  },
  {
    name: "BlackCardCoin",
    img: BCCOIN,
    alt: "BlackCardCoin project preview",
    desc: "A crypto-based platform enabling users to buy BCCOIN for staking and participate in global crypto initiatives.",
    liveUrl: "https://blackcardcoin.com/",
    detailsUrl: "/portfolio/bccoin",
  },
  {
    name: "FocusMonk",
    img: Focusmonk,
    alt: "FocusMonk project preview",
    desc: "An intuitive productivity app designed to help users block distractions and stay focused on tasks.",
    liveUrl: "https://focusmonk.io",
    detailsUrl: "/portfolio/focusmonk",
  },
  {
    name: "Salharo",
    img: Salharo,
    alt: "Salharo project preview",
    desc: "An eCommerce platform offering sustainable fashion, focusing on ethical production and zero-waste designs.",
    liveUrl: "https://salharo.com/",
    detailsUrl: "/portfolio/salharo",
  },
  {
    name: "Wise1HRM",
    img: Wise1HRM,
    alt: "Wise1HRM project preview",
    desc: "A comprehensive HRM system with all essential features for efficient workforce management.",
    liveUrl: "https://app.wise1ne.com",
    detailsUrl: "/portfolio/wise1ne",
  },
  {
    name: "A-Bot",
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

    // Autoplay only while in viewport to save CPU / frame rate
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

  return (
    <Box ref={rootRef} className="relative mb-[2rem]">
      <Box className="block text-center pb-6 lg:w-[70%] md:w-[70%] sm:w-[85%] xsm:w-[85%] xxs:w-[85%] xxxs:w-[85%] m-auto mb-8">
        <Reveal direction="up" distance={25}>
          <Typography
            className="capitalize !text-3xl !font-[600] font-poppins !leading-[140%] text-center"
            variant="h2"
            component={"h2"}
            gutterBottom
          >
            {title?.titleOne || "Our Latest"}{" "}
            <span className="text-ersPrimary">{title?.titleTwo || "Projects"}</span>
          </Typography>
          <Typography
            className="!text-base !font-[400] font-poppins !leading-[130%] !tracking-[-0.16px]"
            variant="subtitle1"
            component={"p"}
            gutterBottom
          >
            Our latest projects showcase innovative solutions in fintech and
            blockchain development, driving digital transformation and
            delivering cutting-edge technology for businesses worldwide.
          </Typography>
        </Reveal>
      </Box>

      <Box className="projects-bg-img relative py-14 md:py-20 px-4 sm:px-6 overflow-hidden">
        <Box className="w-full max-w-[1320px] mx-auto relative lg:px-14">
          <button
            type="button"
            aria-label="Previous project"
            className="projects-nav-prev hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-white/95 text-[#0f172a] shadow-lg hover:bg-ersPrimary hover:text-white transition-colors absolute left-0 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          >
            <FaChevronLeft size={16} />
          </button>

          <button
            type="button"
            aria-label="Next project"
            className="projects-nav-next hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-white/95 text-[#0f172a] shadow-lg hover:bg-ersPrimary hover:text-white transition-colors absolute right-0 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
          >
            <FaChevronRight size={16} />
          </button>

          <Swiper
            ref={swiperRef}
            className="!py-2"
            navigation={{
              nextEl: ".projects-nav-next",
              prevEl: ".projects-nav-prev",
            }}
            loop={true}
            modules={[Navigation, Autoplay]}
            speed={900}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 1.4,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 28,
              },
            }}
          >
            {PROJECTS_LIST.map((project) => (
              <SwiperSlide key={project.name}>
                <Box className="w-full bg-white rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(6,24,68,0.22)] border border-white/30 flex flex-col h-full">
                  <Link
                    href={project.detailsUrl}
                    onPointerDown={(e) => e.stopPropagation()}
                    className="block w-full aspect-[4/3] bg-white overflow-hidden"
                  >
                    <Image
                      src={project.img}
                      className="w-full h-full object-contain"
                      alt={project.alt}
                      priority
                      loading="eager"
                      unoptimized
                    />
                  </Link>
                  <Box className="p-5 md:p-6 flex flex-col flex-1 justify-between text-start">
                    <Box>
                      <Typography
                        variant="h6"
                        component={"h3"}
                        className="!text-lg !font-[600] font-poppins !leading-[140%] text-[#0f172a] !mb-2"
                      >
                        {project.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        component={"p"}
                        className="!text-[14px] !font-[400] font-poppins !leading-[155%] text-[#475569] !mb-4"
                      >
                        {project.desc}
                      </Typography>
                    </Box>
                    <Box className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                      <Link
                        className="capitalize !text-sm text-[#0f172a] !font-[600] font-poppins hover:text-ersPrimary transition-colors"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerDown={(e) => e.stopPropagation()}
                      >
                        View Project ↗
                      </Link>
                      <Link
                        className="capitalize !text-sm text-ersPrimary !font-[600] font-poppins hover:underline"
                        href={project.detailsUrl}
                        onPointerDown={(e) => e.stopPropagation()}
                      >
                        View Details &rarr;
                      </Link>
                    </Box>
                  </Box>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Box>
    </Box>
  );
}

export default Projects;
