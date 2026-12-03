import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import TeamMember from "@/../public/assets/images/abrar.png";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import SectionHeader from "@/components/ui/SectionHeader";

function ClientsAboutUs({ Heading, Testimonials }) {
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

  return (
    <section ref={rootRef} className="ers-section ers-section--light">
      <div className="ers-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <SectionHeader
            eyebrow="Team Voices"
            title={`${Heading} About Us`}
            highlight="About Us"
            align="left"
            className="!mb-0"
          />

          <div className="hidden md:flex items-center gap-3 flex-none">
            <button
              type="button"
              aria-label="Previous testimonial"
              className="ers-testi-prev w-11 h-11 rounded-full bg-white border border-ers-border text-ers-ink shadow-sm hover:bg-ers-grad hover:text-white hover:border-transparent transition-all flex items-center justify-center cursor-pointer"
            >
              <FaChevronLeft size={15} />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              className="ers-testi-next w-11 h-11 rounded-full bg-white border border-ers-border text-ers-ink shadow-sm hover:bg-ers-grad hover:text-white hover:border-transparent transition-all flex items-center justify-center cursor-pointer"
            >
              <FaChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="ers-testi-swiper">
          <Swiper
            ref={swiperRef}
            className="!pb-12"
            navigation={{
              nextEl: ".ers-testi-next",
              prevEl: ".ers-testi-prev",
            }}
            pagination={{ clickable: true }}
            loop={Testimonials?.length > 1}
            modules={[Navigation, Autoplay, Pagination]}
            speed={800}
            autoplay={
              prefersReducedMotion()
                ? false
                : {
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {Testimonials?.map((data, index) => (
              <SwiperSlide key={data.id || index} className="!h-auto flex">
                <figure className="ers-card ers-card--accent p-6 sm:p-7 flex flex-col justify-between w-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="ers-tag">{data.designation}</span>
                      <span
                        aria-hidden="true"
                        className="text-4xl leading-none font-bold ers-grad select-none"
                      >
                        “
                      </span>
                    </div>
                    <blockquote className="text-[15px] leading-[1.7] text-ers-text">
                      {data.description}
                    </blockquote>
                  </div>

                  <figcaption className="flex items-center gap-3.5 pt-5 mt-6 border-t border-ers-border">
                    <div className="w-12 h-12 flex-none rounded-full bg-ers-grad p-[2px] overflow-hidden">
                      <div className="w-full h-full rounded-full overflow-hidden bg-white">
                        <Image
                          src={data.image ? data.image : TeamMember}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                          alt={data.name || "Team testimonial"}
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-ers-ink leading-snug">
                        {data.name}
                      </h3>
                      <p className="text-[13px] font-medium text-ers-blue">
                        {data.designation}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .ers-testi-swiper .swiper-pagination-bullet {
          background: #cbd5e1;
          opacity: 1;
          width: 8px;
          height: 8px;
          transition: width 0.25s ease, background-color 0.25s ease;
        }
        .ers-testi-swiper .swiper-pagination-bullet-active {
          background: #2e66f6;
          width: 22px;
          border-radius: 999px;
        }
      `}</style>
    </section>
  );
}

export default ClientsAboutUs;
