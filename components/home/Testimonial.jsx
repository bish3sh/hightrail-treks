"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";
import TestCard from "@/components/shared/TestCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const testimonialsData = [
  {
    id: "ivan",
    quote:
      "My expedition experience was so well organized, and the crew received us very warmly. Reaching high camp felt safe and supported the whole way. Never experienced a better mountain team.",
    rating: 5,
    name: "Ivan",
    timeAgo: "1 week ago",
    avatar: "/images/ivan.webp",
  },
  {
    id: "marina",
    quote:
      "I loved every single day on the trail and the guidance was exceptional. They responded in a timely manner with clear acclimatization schedules, gear checks, and daily briefings.",
    rating: 5,
    name: "Marina",
    timeAgo: "10 days ago",
    avatar: "/images/marina.webp",
  },
  {
    id: "brooke",
    quote:
      "Visited the team before departure and went over every detail of the route. From permits to high-altitude logistics, everything ran smoothly and exceeded what we hoped for.",
    rating: 5,
    name: "Brooke",
    timeAgo: "2 weeks ago",
    avatar: "/images/brooke.webp",
  },
  {
    id: "ben",
    quote:
      "Prem and the climbing Sherpas brought calm confidence on steep ice and ridge sections. Pace, nutrition, and safety checks were spot-on from Kathmandu back to base camp.",
    rating: 5,
    name: "Ben",
    timeAgo: "3 weeks ago",
    avatar: "/images/ben.webp",
  },
];

const Testimonial = () => {
  // trackIndex can reach `total` (4) during a forward wrap, then silently resets to 0
  const [trackIndex, setTrackIndex] = useState(0);
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const stripRef = useRef(null);

  const total = testimonialsData.length;
  const activeIndex = trackIndex % total;

  // Duplicate the 4 users so index `total` matches index `0` visually
  const carouselItems = [...testimonialsData, ...testimonialsData];

  const { contextSafe } = useGSAP(
    () => {
      gsap.from(".testimonial-intro", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".testimonial-carousel-card", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: viewportRef.current,
          start: "top 78%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const getStepPercent = () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    return isMobile ? 100 : 100 / 3;
  };

  const handleNext = contextSafe(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const stepPercent = getStepPercent();
    const currentPos = Math.round(
      Math.abs(gsap.getProperty(strip, "xPercent") || 0) / stepPercent
    );
    const nextTrack = (currentPos >= total ? 0 : currentPos) + 1;

    setTrackIndex(nextTrack);

    gsap.to(strip, {
      xPercent: -nextTrack * stepPercent,
      duration: 0.65,
      ease: "power3.out",
      overwrite: "auto",
      onComplete: () => {
        if (nextTrack >= total) {
          gsap.set(strip, { xPercent: 0 });
          setTrackIndex(0);
        }
      },
    });
  });

  const handlePrev = contextSafe(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const stepPercent = getStepPercent();
    let currentPos = Math.round(
      Math.abs(gsap.getProperty(strip, "xPercent") || 0) / stepPercent
    );

    if (currentPos <= 0) {
      currentPos = total;
      gsap.set(strip, { xPercent: -total * stepPercent });
    }

    const prevTrack = currentPos - 1;
    setTrackIndex(prevTrack);

    gsap.to(strip, {
      xPercent: -prevTrack * stepPercent,
      duration: 0.65,
      ease: "power3.out",
      overwrite: "auto",
    });
  });

  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-main2 py-10 text-main md:py-10"
    >
      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Left-Aligned Heading, Description & Controls */}
          <div className="flex flex-col justify-between text-left lg:col-span-3">
            <div className="testimonial-intro">
              <Heading as="h2" size="lg" className="text-main">
                What our climbers are
                saying
              </Heading>

              <Para size="sm" className="mt-4 max-w-xs text-sub">
                Stories from trekkers and mountaineers across Nepal&apos;s
                highest peaks.
              </Para>
            </div>

            {/* Prev / Next Arrows + Progress Track */}
            <div className="testimonial-intro mt-10 flex items-center gap-4 lg:mt-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-main/20 bg-main2 text-main transition-colors duration-200 hover:border-primary hover:bg-primary/10"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <div className="h-1 max-w-28 flex-1 overflow-hidden rounded-full bg-main/15">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="h-full rounded-full bg-primary transition-all duration-300"
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-main/20 bg-main2 text-main transition-colors duration-200 hover:border-primary hover:bg-primary/10"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Seamless Infinite 4-User Carousel */}
          <div
            ref={viewportRef}
            className="overflow-hidden pt-2 pb-4 lg:col-span-9"
          >
            <div
              ref={stripRef}
              className="flex items-stretch will-change-transform"
            >
              {carouselItems.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="testimonial-carousel-card flex w-full shrink-0 px-0 md:w-1/3 md:px-3"
                >
                  <div className="w-full">
                    <TestCard
                      quote={item.quote}
                      rating={item.rating}
                      name={item.name}
                      timeAgo={item.timeAgo}
                      avatar={item.avatar}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;