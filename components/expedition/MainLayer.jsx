"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";
import { EXPEDITIONS_DATA, EXPEDITION_CATEGORIES } from "@/data/expeditions";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CATEGORIES = ["All", ...EXPEDITION_CATEGORIES];

const MainLayer = ({
  items = EXPEDITIONS_DATA,
  initialCount = 6,
  stepCount = 3,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(initialCount);

  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const filteredExpeditions =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const visibleExpeditions = filteredExpeditions.slice(0, visibleCount);
  const remainingCount = Math.max(
    0,
    filteredExpeditions.length - visibleExpeditions.length
  );

  const { contextSafe } = useGSAP(
    () => {
      gsap.from(".expedition-main-header", {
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

      gsap.from(".expedition-main-card", {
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

  const animateNewlyRevealed = contextSafe((prevCount) => {
    requestAnimationFrame(() => {
      const cards = gridRef.current?.querySelectorAll(".expedition-main-card");
      if (!cards || cards.length <= prevCount) return;

      const addedCards = Array.from(cards).slice(prevCount);
      gsap.fromTo(
        addedCards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    });
  });

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleCount(initialCount);
  };

  const handleLoadMore = () => {
    const prevCount = visibleExpeditions.length;
    setVisibleCount((prev) =>
      Math.min(prev + stepCount, filteredExpeditions.length)
    );
    animateNewlyRevealed(prevCount);
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-main2 pt-32 pb-20 text-main md:pt-36 md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12">
        {/* Top Row: Heading, Intro & Peak Tier Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-main/15 pb-8 lg:flex-row lg:items-end">
          <div className="expedition-main-header max-w-2xl">
            <p className="font-heading text-xs font-semibold tracking-widest text-primary uppercase">
              Himalayan Mountaineering
            </p>
            <Heading as="h1" size="lg" className="mt-2 text-main">
              All Expeditions
            </Heading>
            <Para size="sm" className="mt-3 text-sub">
              Guided ascents across Nepal&apos;s 8000m, 7000m, and 6000m peaks
              led by experienced Himalayan mountaineers.
            </Para>
          </div>

          <div className="expedition-main-header flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 font-heading text-xs font-medium tracking-wide transition-colors duration-200 sm:text-sm ${
                    active
                      ? "bg-primary text-main2"
                      : "border border-main/15 bg-main2 text-main hover:border-primary/60"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Expedition Cards Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleExpeditions.map((item) => (
            <div key={item.id} className="expedition-main-card flex">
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

        {/* Bottom Action Row: Reveal More Expeditions */}
        {remainingCount > 0 && (
          <div className="mt-12 flex justify-center border-t border-main/10 pt-8">
            <Button
              label={`Show More Expeditions (${remainingCount} more)`}
              variant="solid"
              size="md"
              onClick={handleLoadMore}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default MainLayer;