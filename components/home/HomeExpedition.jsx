"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";
import Card from "@/components/shared/Card";
import { EXPEDITIONS_DATA } from "@/data/expeditions";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HomeExpedition = () => {
  const router = useRouter();
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const featuredList = EXPEDITIONS_DATA.filter((item) => item.featured);
  const trendingExpeditions = (
    featuredList.length > 0 ? featuredList : EXPEDITIONS_DATA
  ).slice(0, 3);

  useGSAP(
    () => {
      gsap.from(".expedition-header", {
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

      gsap.from(".expedition-card-item", {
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
    router.push("/expedition");
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-background py-10 md:py-15"
    >
      <div className="mx-auto max-w-auto px-8 md:px-12">
        {/* Section Heading */}
        <div className="text-center">
          <Heading
            as="h2"
            size="lg"
            className="expedition-header text-main uppercase"
          >
            Trending Expedition
          </Heading>

          <Para
            size="md"
            className="expedition-header mx-auto mt-3 max-w-2xl text-sub"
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
          {trendingExpeditions.map((expedition) => (
            <div key={expedition.id} className="expedition-card-item">
              <Card
                title={expedition.title}
                image={expedition.image}
                elevation={expedition.elevation}
                duration={expedition.duration}
                groupSize={expedition.groupSize}
                detailsHref={expedition.detailsHref}
                bookHref={expedition.bookHref}
              />
            </div>
          ))}
        </div>

        {/* View More CTA */}
        {/* <div className="mt-12 flex justify-center">
          <Button 
            label={"View More"}
            variant="outline"
            onClick={handleViewMore}
          />
        </div> */}
      </div>
    </section>
  );
};

export default HomeExpedition;