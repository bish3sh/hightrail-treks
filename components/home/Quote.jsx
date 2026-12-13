"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Quote = ({
  topImage = "/trek.webp",
  bottomImage = "/summit.webp",
}) => {
  const sectionRef = useRef(null);
  const revealLayerRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        revealLayerRef.current,
        {
          clipPath: "inset(0% 50% 0% 50%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            end: "bottom 80%",
            scrub: 0.6,
            // markers: true,
            // pin: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-main"
    >
      {/* LAYER 1: Stationary initial image */}
      <div className="absolute inset-0 z-0">
        <img
          src={topImage}
          alt="Trek Journey"
          className="h-full w-full object-cover brightness-55"
        />
      </div>

      {/* LAYER 2: Stationary second image revealed from the center line outward */}
      <div
        ref={revealLayerRef}
        style={{ clipPath: "inset(0% 50% 0% 50%)" }}
        className="pointer-events-none absolute inset-0 z-10 will-change-[clip-path]"
      >
        <img
          src={bottomImage}
          alt="Revealed Himalayan expedition view"
          className="h-full w-full object-cover brightness-55"
        />
      </div>

      {/* LAYER 3: Centered quote block */}
      <div className="relative z-20 flex h-full w-full items-center justify-center px-8 text-main2 md:px-12">
        <div className="w-full max-w-4xl">
          <Heading
            as="h2"
            size="lg"
            className="text-center uppercase text-main2"
          >
            &ldquo;It is not the mountain we conquer, but ourselves.&rdquo;
          </Heading>
          <Para size="lg" className="mt-4 text-right text-sub2">
            &mdash; Sir Edmund Percival Hillary
          </Para>
        </div>
      </div>
    </section>
  );
};

export default Quote;