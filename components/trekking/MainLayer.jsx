"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";
import { TREKKING_DATA, TREKKING_CATEGORIES } from "@/data/trekking";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MainLayer = ({
  items = TREKKING_DATA,
  categories = TREKKING_CATEGORIES,
  eyebrow = "Himalayan Mountaineering",
  heading = "All Trekking",
  description = "Guided treks across Nepal's iconic trails, high passes, and base camps\nled by experienced Himalayan guides.",
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const filterOptions = ["All", ...categories];

  const displayedItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const { contextSafe } = useGSAP(
    () => {
      gsap.from(".trekking-main-header", {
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

      gsap.from(".trekking-main-card", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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

  const animateFilterChange = contextSafe(() => {
    requestAnimationFrame(() => {
      const cards = gridRef.current?.querySelectorAll(".trekking-main-card");
      if (!cards || cards.length === 0) return;

      gsap.killTweensOf(cards);
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    });
  });

  const handleSelectCategory = (category) => {
    if (category === selectedCategory) return;
    setSelectedCategory(category);
    animateFilterChange();
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-main2 pt-32 pb-20 text-main md:pt-36 md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12">
        {/* Top Row: Heading, Intro & Region Filter Buttons */}
        <div className="flex flex-col justify-between gap-6 border-b border-main/15 pb-8 lg:flex-row lg:items-end">
          <div className="trekking-main-header max-w-2xl">
            <p className="font-heading text-xs font-semibold tracking-widest text-primary uppercase">
              {eyebrow}
            </p>
            <Heading as="h1" size="lg" className="mt-2 text-main">
              {heading}
            </Heading>
            <Para size="sm" className="mt-3 text-sub whitespace-pre-line">
              {description}
            </Para>
          </div>

          <div className="trekking-main-header flex flex-wrap items-center gap-2">
            {filterOptions.map((category) => {
              const active = selectedCategory === category;
              return (
                <Button
                  key={category}
                  label={category}
                  variant={active ? "solid" : "subtle"}
                  size="sm"
                  onClick={() => handleSelectCategory(category)}
                />
              );
            })}
          </div>
        </div>

        {/* Trekking Cards Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {displayedItems.map((item) => (
            <div key={item.id} className="trekking-main-card flex">
              <div className="w-full">
                <Card
                  title={item.title}
                  elevation={item.elevation}
                  duration={item.duration}
                  groupSize={item.groupSize}
                  image={item.image}
                  detailsHref={item.detailsHref}
                  bookHref={item.bookHref}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainLayer;