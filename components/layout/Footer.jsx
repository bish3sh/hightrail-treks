"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Footer = ({
  brandName = "Hightrail Treks",
  address = "Kathmandu, Nepal",
  phone = "+977 987-654321",
  email = "info@highttailtreks.com",
  creditText = "Hightrail Treks",
}) => {
  const footerRef = useRef(null);

  const [year, setYear] = React.useState("2026");

React.useEffect(() => {
  setYear(String(new Date().getFullYear()));
}, []);

  useGSAP(
    () => {
      gsap.from(".footer-col", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="w-full bg-main pt-20 pb-10 text-main2 md:pt-24"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: About Us */}
          <div className="footer-col">
            <h3 className="font-heading text-base font-semibold tracking-wide text-main2">
              About Us
            </h3>
            <ul className="mt-5 space-y-3 font-para text-sm text-sub2">
              <li>
                <Link
                  href="/about"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/company/team"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  Our Team
                </Link>
              </li>
              <li>
                <Link
                  href="/company/founder-message"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  Message from Founder
                </Link>
              </li>
              <li>
                <Link
                  href="/company/certificates"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  Certificates
                </Link>
              </li>
              <li>
                <Link
                  href="/company/partner"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  Become a Partner
                </Link>
              </li>
              <li>
                <Link
                  href="/useful-information"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  Useful Information
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Trekking */}
          <div className="footer-col">
            <h3 className="font-heading text-base font-semibold tracking-wide text-main2">
              Trekking
            </h3>
            <ul className="mt-5 space-y-3 font-para text-sm text-sub2">
              <li>
                <Link
                  href="/trekking/langtang-region"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  Langtang Region
                </Link>
              </li>
              <li>
                <Link
                  href="/trekking/annapurna-region"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  Annapurna Region
                </Link>
              </li>
              <li>
                <Link
                  href="/trekking/everest-region"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  Everest Region
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Expeditions */}
          <div className="footer-col">
            <h3 className="font-heading text-base font-semibold tracking-wide text-main2">
              Expeditions
            </h3>
            <ul className="mt-5 space-y-3 font-para text-sm text-sub2">
              <li>
                <Link
                  href="/expedition/8000+"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  8000m+
                </Link>
              </li>
              <li>
                <Link
                  href="/expedition/7000+"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  7000m+
                </Link>
              </li>
              <li>
                <Link
                  href="/expedition/6000+"
                  className="transition-colors duration-200 hover:text-main2"
                >
                  6000m+
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Brand Contact Info */}
          <div className="footer-col">
            <h3 className="font-heading text-base font-semibold tracking-wide text-main2">
              {brandName}
            </h3>
            <ul className="mt-5 space-y-4 font-para text-sm text-sub2">
              <li className="flex items-center gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-main2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>{address}</span>
              </li>

              <li className="flex items-center gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-main2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <a
                  href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors duration-200 hover:text-main2"
                >
                  {phone}
                </a>
              </li>

              <li className="flex items-center gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-main2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <a
                  href={`mailto:${email}`}
                  className="break-all transition-colors duration-200 hover:text-main2"
                >
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Single-Row Bottom Bar (Socials Left, Legal Center, Copyright & Credit Right) */}
        <div className="mt-14 border-t border-sub2/25 pt-6">
          <div className="flex flex-col items-start justify-between gap-5 font-para text-xs text-sub2 lg:flex-row lg:items-center">
            {/* Left: Primary-Colored Social Icons */}
            <div className="flex items-center gap-5 text-primary">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="transition-opacity duration-200 hover:opacity-75"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="transition-opacity duration-200 hover:opacity-75"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.8v3.2h2.8V22h2.9z" />
                </svg>
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="transition-opacity duration-200 hover:opacity-75"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.1V8.9l5.4 3.1-5.4 3.1z" />
                </svg>
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="transition-opacity duration-200 hover:opacity-75"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M22 5.8a8.5 8.5 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.6 1 4.2 4.2 0 0 0-7.1 3.8A11.8 11.8 0 0 1 3.1 4.7a4.2 4.2 0 0 0 1.3 5.6 4.1 4.1 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.3 4.3 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2 18.8a11.8 11.8 0 0 0 6.4 1.9c7.7 0 11.9-6.4 11.9-11.9v-.5A8.5 8.5 0 0 0 22 5.8z" />
                </svg>
              </a>
            </div>

            {/* Center: Legal Links */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <Link
                href="/terms-and-conditions"
                className="transition-colors duration-200 hover:text-main2"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/privacy-policy"
                className="transition-colors duration-200 hover:text-main2"
              >
                Privacy Policy
              </Link>
              <Link
                href="/cookie-policy"
                className="transition-colors duration-200 hover:text-main2"
              >
                Cookie Policy
              </Link>
            </div>

            {/* Right: Copyright & Credit */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              <span>
                &copy; {brandName} {year}
              </span>
              <span>
                Made in <span className="text-main2">{creditText}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;