"use client";

import React, { useRef } from "react";
import { Star } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const TestCard = (props) => {
  const {
    quote = "An unforgettable expedition in the Himalayas. The guides were calm, experienced, and kept us safe at every altitude.",
    rating = 5,
    name = "Karan",
    timeAgo = "1 week ago",
    avatar = "/images/avatar-1.jpg",
  } = props;

  const cardRef = useRef(null);
  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleMouseEnter = contextSafe(() => {
    gsap.to(cardRef.current, {
      y: -6,
      duration: 0.35,
      ease: "power2.out",
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(cardRef.current, {
      y: 0,
      duration: 0.35,
      ease: "power2.out",
    });
  });

  const safeRating = Math.max(0, Math.min(5, Number(rating) || 5));

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="flex h-full flex-col justify-between rounded-3xl border border-main/15 bg-main2 p-6 text-main shadow-sm transition-colors duration-200 hover:border-main/30 will-change-transform sm:p-7"
    >
      {/* Top Content: Quote + Stars */}
      <div>
        <p className="font-para text-sm leading-relaxed text-main/85 sm:text-base">
          {quote}
        </p>

        <div
          aria-label={`${safeRating} out of 5 stars`}
          className="mt-5 flex items-center gap-1.5 text-primary"
        >
          {Array.from({ length: 5 }).map((_, index) => {
            const filled = index < safeRating;
            return (
              <Star
                key={index}
                className={`h-4 w-4 ${
                  filled ? "fill-primary text-primary" : "text-main/20"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Bottom User Info Inside Card */}
      <div className="mt-6 flex items-center gap-3.5 border-t border-main/10 pt-4">
        <img
          src={avatar}
          alt={name}
          className="h-11 w-11 shrink-0 rounded-full border border-main/15 object-cover"
        />
        <div className="min-w-0">
          <h3 className="font-heading truncate text-base font-semibold tracking-wide text-main">
            {name}
          </h3>
          <p className="font-para truncate text-xs text-sub">
            {timeAgo}
          </p>
        </div>
      </div>
    </article>
  );
};

export default TestCard;