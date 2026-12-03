import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { FaLocationDot } from "react-icons/fa6";
import { HiOutlineBriefcase, HiOutlineClock } from "react-icons/hi2";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const FormModal = dynamic(() => import("./Modal/FormModal"));

const jobs = [
  {
    id: 1,
    title: "React.js Developer",
    department: "Engineering",
    type: "Full-time",
    experience: "2-3",
    location: "Lahore, Pakistan",
  },
  {
    id: 2,
    title: "SQA Engineer",
    department: "Quality Assurance",
    type: "Full-time",
    experience: "2-3",
    location: "Lahore, Pakistan",
  },
  {
    id: 3,
    title: "Node.js Developer",
    department: "Engineering",
    type: "Full-time",
    experience: "2-3",
    location: "Lahore, Pakistan",
  },
  {
    id: 4,
    title: "MERN Stack Developer",
    department: "Engineering",
    type: "Full-time",
    experience: "3-4",
    location: "Lahore, Pakistan",
  },
  {
    id: 5,
    title: "Project Manager",
    department: "Management",
    type: "Full-time",
    experience: "10",
    location: "Lahore, Pakistan",
  },
  {
    id: 6,
    title: "Tech Lead",
    department: "Leadership",
    type: "Full-time",
    experience: "8",
    location: "Lahore, Pakistan",
  },
];

function CurrentOpening() {
  const [openForm, setOpenForm] = useState(false);
  const [sendData, setSendData] = useState(null);
  const rootRef = useRef(null);

  const handleOpenForm = (data) => {
    if (data) {
      setOpenForm(true);
      setSendData(data);
    }
  };

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const cards = rootRef.current.querySelectorAll(".ers-job-card");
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
  }, []);

  return (
    <>
      <section ref={rootRef} className="ers-section ers-section--light">
        <div className="ers-container">
          <SectionHeader
            eyebrow="Open Roles"
            title="Current Openings"
            highlight="Openings"
          />

          {jobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((data) => (
                <article
                  key={data.id}
                  className="ers-job-card ers-card ers-card--hover ers-card--accent p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="ers-tag">{data.department}</span>
                      <span className="text-xs font-semibold text-ers-blue">
                        Experience: {data.experience} Years
                      </span>
                    </div>

                    <h3 className="ers-h3 text-ers-ink">{data.title}</h3>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ers-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <FaLocationDot size={14} className="text-ers-blue flex-none" />
                        {data.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <HiOutlineClock size={16} className="text-ers-blue flex-none" />
                        {data.type}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-ers-border flex items-center justify-between">
                    <Button
                      size="sm"
                      onClick={() => handleOpenForm(data)}
                      className="w-full"
                    >
                      Apply Now →
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ers-card max-w-xl mx-auto p-8 sm:p-10 text-center">
              <div className="ers-icon-tile ers-icon-tile--lg mx-auto mb-4">
                <HiOutlineBriefcase size={24} />
              </div>
              <h3 className="ers-h3 text-ers-ink">No Open Positions Right Now</h3>
              <p className="text-[15px] text-ers-muted mt-2 leading-relaxed">
                We are always excited to meet talented engineers, designers, and leaders. Send us your resume and we will keep you in mind for upcoming roles.
              </p>
              <div className="mt-6">
                <Button onClick={() => handleOpenForm("other")}>
                  Send General Application →
                </Button>
              </div>
            </div>
          )}

          <div className="mt-10 text-center">
            <p className="text-[15px] text-ers-muted inline-flex flex-wrap items-center justify-center gap-2">
              <span>Other Field?</span>
              <button
                type="button"
                onClick={() => handleOpenForm("other")}
                className="font-semibold text-ers-blue hover:underline cursor-pointer min-h-[44px] px-2 inline-flex items-center"
              >
                Apply Now →
              </button>
            </p>
          </div>
        </div>
      </section>

      <FormModal open={openForm} onClose={setOpenForm} data={sendData} />
    </>
  );
}

export default CurrentOpening;
