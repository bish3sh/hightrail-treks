"use client";

import React, { useRef } from "react";
import { TrendingUp, Clock, Users, Mountain } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";
import Button from "@/components/shared/Button";
import { EXPEDITIONS_DATA } from "@/data/expeditions";

gsap.registerPlugin(useGSAP);

const defaultEverest =
  EXPEDITIONS_DATA.find((item) => item.id === "everest-8848") ||
  EXPEDITIONS_DATA[0];

const PackHero = ({
  pkg = defaultEverest,
  subtitle = "Stand atop the world's highest peak with IFMGA-certified guides, full Sherpa support, and proven high-altitude logistics.",
  ctaLabel = "Book This Expedition",
  onBookClick,
}) => {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const wheelRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.08 },
        { scale: 1, duration: 1.4, ease: "power3.out" }
      );

      gsap.from(".pack-hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.to(wheelRef.current, {
        y: 6,
        opacity: 0.25,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    },
    { scope: heroRef }
  );

  const metaPills = [
    {
      icon: TrendingUp,
      label: pkg.elevation,
    },
    {
      icon: Clock,
      label: pkg.duration,
    },
    {
      icon: Users,
      label: `${pkg.groupSize} Climbers`,
    },
    {
      icon: Mountain,
      label: `${pkg.category} Peak`,
    },
  ].filter((item) => Boolean(item.label));

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-main text-main2"
    >
      {/* Full-Bleed Background Image */}
      <img
        ref={bgRef}
        src={pkg.image}
        alt={pkg.title}
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Atmospheric Dark Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/65 via-black/45 to-black/75"
      />

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 pt-24 pb-20 text-center md:px-12">
        {/* Top Glass Badge */}
        <span className="pack-hero-stagger inline-flex items-center rounded-full border border-main2/20 bg-main2/15 px-4 py-1.5 font-heading text-xs font-semibold tracking-widest text-main2 uppercase backdrop-blur-md">
          {pkg.category} Expedition
        </span>

        {/* Package Title */}
        <Heading
          as="h1"
          size="xl"
          className="pack-hero-stagger mt-5 text-main2 drop-shadow-sm"
        >
          {pkg.title}
        </Heading>

        {/* Supporting Tagline */}
        <Para
          size="md"
          className="pack-hero-stagger mt-4 max-w-2xl text-main2/90"
        >
          {pkg.description || subtitle}
        </Para>

        {/* Glass Info Pills Row (Elevation, Duration, Group Size, Category) */}
        <div className="pack-hero-stagger mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {metaPills.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-xl border border-main2/15 bg-black/35 px-3.5 py-2 font-para text-xs font-medium text-main2 backdrop-blur-md sm:text-sm"
            >
              <Icon className="h-3.5 w-3.5 text-primary" />
              <span>{label}</span>
            </span>
          ))}
        </div>

        {/* Primary Booking CTA */}
        <div className="pack-hero-stagger mt-8">
          <Button
            label={ctaLabel}
            variant="solid"
            size="lg"
            href={onBookClick ? undefined : pkg.bookHref}
            onClick={onBookClick}
          />
        </div>
      </div>

      {/* Bottom Scroll Mouse Indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-main2/40 bg-black/20 p-1.5 backdrop-blur-xs">
          <span
            ref={wheelRef}
            className="h-2 w-1 rounded-full bg-main2"
          />
        </div>
      </div>
    </section>
  );
};

export default PackHero;