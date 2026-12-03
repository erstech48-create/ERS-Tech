import React, { useEffect, useRef } from "react";
import Image from "next/image";
import PaidLeave from "@/../public/assets/images/paid-leave.png";
import LeaveEnchashment from "@/../public/assets/images/leave-encashment.png";
import Fule from "@/../public/assets/images/fuel.png";
import BIannualincrement from "@/../public/assets/images/bi-annual.png";
import MonthlyBonnus from "@/../public/assets/images/monthly-bonus.png";
import workHome from "@/../public/assets/images/work-home.png";
import AdvanceSalary from "@/../public/assets/images/advance-salary.png";
import PersonalLoan from "@/../public/assets/images/personal-loan.png";
import InternationlTour from "@/../public/assets/images/international-tour.png";
import NationalTour from "@/../public/assets/images/national-tour.png";
import Birthday from "@/../public/assets/images/birthday-celeb.png";
import Monthlydinner from "@/../public/assets/images/monthly-dinner.png";
import WeeklyRefreshment from "@/../public/assets/images/weekly-refreshment.png";
import workAnniversary from "@/../public/assets/images/work-anniversery.png";
import flexibletiming from "@/../public/assets/images/flexible-time.png";
import Vehiclepolicy from "@/../public/assets/images/vehicle-policy.png";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import SectionHeader from "@/components/ui/SectionHeader";

const perksData = [
  { img: PaidLeave, title: "Paid Leave" },
  { img: LeaveEnchashment, title: "Leave Encashment" },
  { img: Fule, title: "Fuel Allowance" },
  { img: BIannualincrement, title: "Bi-Annual Increments" },
  { img: MonthlyBonnus, title: "Monthly Bonus" },
  { img: workHome, title: "Work from Home" },
  { img: AdvanceSalary, title: "Advance Salary" },
  { img: PersonalLoan, title: "Personal Loans" },
  { img: InternationlTour, title: "International Tours" },
  { img: NationalTour, title: "Bi-Annual National Tours" },
  { img: Birthday, title: "Birthday Celebrations" },
  { img: Monthlydinner, title: "Monthly Dinner" },
  { img: WeeklyRefreshment, title: "Weekly Refreshments" },
  { img: workAnniversary, title: "Work Anniversary Celebrations" },
  { img: flexibletiming, title: "Flexible Timings" },
  { img: Vehiclepolicy, title: "Vehicle Ownership Program" },
];

function PerksAndBenefits() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const items = rootRef.current.querySelectorAll(".perk-grid-item");
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.04,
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

  return (
    <section ref={rootRef} className="ers-section">
      <div className="ers-container">
        <SectionHeader
          eyebrow="Life at ERS TECH"
          title="Our Perks & Benefits"
          highlight="Perks & Benefits"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {perksData.map((perk) => (
            <div
              key={perk.title}
              className="perk-grid-item ers-card ers-card--hover p-5 sm:p-6 flex flex-col items-center text-center gap-3.5"
            >
              <div className="ers-icon-tile ers-icon-tile--lg">
                <Image
                  src={perk.img}
                  width={26}
                  height={26}
                  className="object-contain"
                  alt={perk.title}
                />
              </div>
              <h3 className="text-[15px] sm:text-base font-semibold text-ers-ink leading-snug">
                {perk.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PerksAndBenefits;
