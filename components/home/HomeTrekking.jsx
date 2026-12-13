"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const trendingTrekkings = [
  {
    id: "everest-three-passes",
    title: "EVEREST THREE PASSES TREK",
    image: "/images/three-passes.webp",
    elevation: "5545m",
    duration: "20 Days",
    groupSize: "2-10",
    detailsHref: "/trekking/three-passes",
    bookHref: "/book/three-passes",
  },
  {
    id: "langtang",
    title: "LANGTANG VALLEY TREK",
    image: "/images/langtang.webp",
    elevation: "4984m",
    duration: "11 Days",
    groupSize: "12-18",
    detailsHref: "/trekking/langtang",
    bookHref: "/book/langtang",
  },
  {
    id: "everest-base",
    title: "EVEREST BASE CAMP",
    image: "/images/everest-base.webp",
    elevation: "5364m",
    duration: "14 Days",
    groupSize: "10-20",
    detailsHref: "/trekking/everest-base",
    bookHref: "/book/everest-base",
  },
];

const HomeTrekking = () => {
  const router = useRouter();
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".trekking-header", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".trekking-card-item", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const handleViewMore = () => {
    router.push("/trekking");
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-background py-10 md:py-25"
    >
      <div className="mx-auto max-w-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center">
          <Heading
            as="h2"
            size="lg"
            className="trekking-header text-main uppercase"
          >
            Trending Trekks
          </Heading>

          <Para
            size="md"
            className="trekking-header mx-auto mt-3 max-w-2xl text-sub"
          >
            High-altitude Himalayan ascents led by experienced mountain guides
            with full logistics, safety support, and summit preparation.
          </Para>
        </div>

        {/* 3-Column Card Grid */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3"
        >
          {trendingTrekkings.map((trekking) => (
            <div key={trekking.id} className="trekking-card-item">
              <Card
                title={trekking.title}
                image={trekking.image}
                elevation={trekking.elevation}
                duration={trekking.duration}
                groupSize={trekking.groupSize}
                detailsHref={trekking.detailsHref}
                bookHref={trekking.bookHref}
              />
            </div>
          ))}
        </div>

        {/* View More CTA */}
        {/* <div className="mt-12 flex justify-center">
          <Button 
            label={"View More"}
            variant="outline"
          />
        </div> */}
      </div>
    </section>
  );
};

export default HomeTrekking;