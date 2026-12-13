"use client";

import React, { useRef } from "react";
import { TrendingUp, Clock, Users } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Button from "./Button";

gsap.registerPlugin(useGSAP);

const Card = (props) => {
  const {
    title = "MANASLU EXPEDITION",
    image = "/images/manaslu.jpg",
    elevation = "8163m",
    duration = "35 Days+",
    groupSize = "1-10",
    detailsHref = "#",
    bookHref = "#",
    onBookClick,
  } = props;

  const cardRef = useRef(null);
  const imageRef = useRef(null);

  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleMouseEnter = contextSafe(() => {
    gsap.to(imageRef.current, {
      scale: 1.06,
      duration: 0.55,
      ease: "power3.out",
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(imageRef.current, {
      scale: 1,
      duration: 0.55,
      ease: "power3.out",
    });
  });

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative aspect-[4/4.6] w-full overflow-hidden rounded-[28px] bg-main shadow-lg"
    >
      {/* Background Image */}
      <img
        ref={imageRef}
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />

      {/* Dark Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/90 via-black/45 to-black/15"
      />

      {/* Content Overlay */}
      <div className="relative z-10 flex h-full flex-col justify-end p-5 text-main2 sm:p-6">
        <h3 className="font-heading text-xl font-bold tracking-wide text-main2 uppercase sm:text-2xl">
          {title}
        </h3>

        {/* Expedition Metrics */}
        <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-main2/15 pt-3.5 text-center">
          <div className="flex flex-col items-center">
            <span className="font-para flex items-center gap-1 text-[11px] text-main2/75 sm:text-xs">
              <TrendingUp className="h-3.5 w-3.5 text-primary" />
              Elevation
            </span>
            <span className="font-heading mt-0.5 text-sm font-semibold tracking-wide text-main2 sm:text-base">
              {elevation}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-para flex items-center gap-1 text-[11px] text-main2/75 sm:text-xs">
              <Clock className="h-3.5 w-3.5 text-primary" />
              Duration
            </span>
            <span className="font-heading mt-0.5 text-sm font-semibold tracking-wide text-main2 sm:text-base">
              {duration}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-para flex items-center gap-1 text-[11px] text-main2/75 sm:text-xs">
              <Users className="h-3.5 w-3.5 text-primary" />
              Group Size
            </span>
            <span className="font-heading mt-0.5 text-sm font-semibold tracking-wide text-main2 sm:text-base">
              {groupSize}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {/* <Link
            href={detailsHref}
            className="font-para flex items-center justify-center rounded-xl border border-main2/25 bg-main2/15 px-3.5 py-2.5 text-xs font-medium text-main2 backdrop-blur-md transition-colors duration-200 hover:bg-main2/25 sm:text-sm"
          >
            View Details
          </Link> */}
          <Button label={"View Details"} variant="glass" />
          
            <Button label="Book Now" />

          {/* {onBookClick ? (
            
            <>

            <Button>Book Now</Button>
            </>
          ) : (
            <Link
              href={bookHref}
              className="font-para flex items-center justify-center rounded-xl bg-primary px-3.5 py-2.5 text-xs font-semibold text-main2 transition-opacity duration-200 hover:opacity-90 sm:text-sm"
            >
              Book Now
            </Link>
          )} */}
        </div>
      </div>
    </article>
  );
};

export default Card;