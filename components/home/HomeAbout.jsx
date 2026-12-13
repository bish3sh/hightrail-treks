"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HomeAbout = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".about-stat-item", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Heading as="h2" size="lg" className="text-main uppercase">
          About Us
        </Heading>

        <div className="mx-auto mt-6 max-w-3xl space-y-6">
          <Para size="lg" className="text-sub">
            Founded by IFMGA-certified mountain guide{" "}
            <span className="font-medium text-main">
              Prem Sherpa,
            </span>{" "}
            our comapny is dedicated to crafting extraordinary mountaineering expeditions
            and trekking adventures in the world&apos;s greatest mountain range.
          </Para>

          <Para size="lg" className="text-sub">
            With over 12 years of experience leading explorers through iconic
            routes like Everest Base Camp, Annapurna Circuit, and technical
            peaks, we ensure every journey delivers unmatched safety, authentic
            local culture, and memories that last a lifetime.
          </Para>
        </div>

        {/* Stats Row */}
        <div
          ref={statsRef}
          className="mt-25 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6"
        >
          <div className="about-stat-item flex flex-col items-center">
            <span className="font-heading text-4xl font-bold tracking-tight text-primary md:text-5xl">
              19+
            </span>
            <span className="font-para mt-2 text-xs font-medium tracking-[0.2em] text-main uppercase md:text-sm">
              Years of Experience
            </span>
          </div>

          <div className="about-stat-item flex flex-col items-center">
            <span className="font-heading text-4xl font-bold tracking-tight text-primary md:text-5xl">
              32+
            </span>
            <span className="font-para mt-2 text-xs font-medium tracking-[0.2em] text-main uppercase md:text-sm">
              Number of Trips
            </span>
          </div>

          <div className="about-stat-item flex flex-col items-center">
            <span className="font-heading text-4xl font-bold tracking-tight text-primary md:text-5xl">
              2,000+
            </span>
            <span className="font-para mt-2 text-xs font-medium tracking-[0.2em] text-main uppercase md:text-sm">
              Customers
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;