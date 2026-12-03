import React from "react";
import Image from "next/image";
import CLD10 from "@/../public/assets/images/CLD-10.png";
import CLD9 from "@/../public/assets/images/CLD-09.png";
import CLD8 from "@/../public/assets/images/CLD-08.png";
import CLD7 from "@/../public/assets/images/CLD-07.png";
import CLD6 from "@/../public/assets/images/CLD-06.png";
import CLD5 from "@/../public/assets/images/CLD-05.png";
import CLD4 from "@/../public/assets/images/CLD-04.png";
import CLD3 from "@/../public/assets/images/CLD-03.png";
import CLD2 from "@/../public/assets/images/CLD-02.png";
import CLD1 from "@/../public/assets/images/CLD-01.png";
import SectionHeader from "@/components/ui/SectionHeader";

const clientLogos = [
  { src: CLD5, alt: "Bakri International Energy logo" },
  { src: CLD4, alt: "Euro Oil logo" },
  { src: CLD3, alt: "Alkaram Studio logo" },
  { src: CLD2, alt: "GSK Pakistan logo" },
  { src: CLD1, alt: "JS Bank logo" },
  { src: CLD6, alt: "QuikiPay logo" },
  { src: CLD7, alt: "Fintech Cashier logo" },
  { src: CLD8, alt: "FocusMonk logo" },
  { src: CLD9, alt: "Salharo logo" },
  { src: CLD10, alt: "LiftSplit logo" },
];

const marqueeTrack = [...clientLogos, ...clientLogos];

function TrustedBy() {
  return (
    <section className="ers-section ers-section--light">
      <div className="ers-container">
        <SectionHeader
          eyebrow="Trusted Partners"
          title="Trusted By"
          highlight="By"
        />
      </div>

      {/* Marquee with edge fade mask and grayscale-to-color hover */}
      <div
        className="relative w-full overflow-hidden py-2"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          maskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="ers-trusted-track flex items-center gap-5 w-max">
          {marqueeTrack.map((client, idx) => (
            <div
              key={`trusted-${idx}`}
              className="flex-none w-[190px] sm:w-[210px] h-[88px] rounded-[18px] bg-white border border-ers-border shadow-[0_8px_24px_rgba(20,40,90,0.05)] flex items-center justify-center px-6 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(20,40,90,0.1)] group"
            >
              <Image
                src={client.src}
                width={150}
                height={60}
                alt={client.alt}
                className="max-h-[48px] w-auto object-contain grayscale opacity-60 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .ers-trusted-track {
          animation: ersMarquee 38s linear infinite;
        }
        .ers-trusted-track:hover {
          animation-play-state: paused;
        }
        @keyframes ersMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ers-trusted-track {
            animation: none;
            width: 100%;
            max-width: 1240px;
            margin-inline: auto;
            padding-inline: 20px;
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}

export default TrustedBy;
