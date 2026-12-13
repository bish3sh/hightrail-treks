"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ChevronDown, TrendingUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "@/components/shared/Button";
import { EXPEDITIONS_DATA, EXPEDITION_CATEGORIES } from "@/data/expeditions";
import { TREKKING_DATA, TREKKING_CATEGORIES } from "@/data/trekking";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Add routes here if you give another page a full-bleed dark hero at the top
const HERO_ROUTES = ["/"];

export default function Navbar({ onSearchClick, onBookClick }) {
  const pathname = usePathname();
  const isHeroPage = HERO_ROUTES.includes(pathname);

  const [openMenu, setOpenMenu] = useState(null);
  const [activeExpTab, setActiveExpTab] = useState(
    EXPEDITION_CATEGORIES[0] || "8000m+"
  );
  const [activeTrekTab, setActiveTrekTab] = useState(
    TREKKING_CATEGORIES[0] || "Everest Region"
  );
  const [isScrolled, setIsScrolled] = useState(!isHeroPage);
  const navRef = useRef(null);

  const isExpeditionOpen = openMenu === "expedition";
  const isTrekkingOpen = openMenu === "trekking";
  const isMegaMenuOpen = isExpeditionOpen || isTrekkingOpen;

  useGSAP(
    () => {
      if (!isHeroPage) {
        gsap.set(navRef.current, {
          backgroundColor: "rgba(255, 255, 255, 1)",
          color: "#000000",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
        });
        setIsScrolled(true);
        return;
      }

      setIsScrolled(false);

      gsap.fromTo(
        navRef.current,
        {
          backgroundColor: "rgba(255, 255, 255, 0)",
          color: "#ffffff",
          boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
        },
        {
          backgroundColor: "rgba(255, 255, 255, 1)",
          color: "#000000",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "80px top",
            end: "320px top",
            scrub: 0.6,
            onUpdate: (self) => {
              setIsScrolled(self.progress > 0.5);
            },
            onLeaveBack: () => {
              setIsScrolled(false);
            },
          },
        }
      );
    },
    { scope: navRef, dependencies: [isHeroPage] }
  );

  const toggleMenu = (menuName) => {
    setOpenMenu((prev) => (prev === menuName ? null : menuName));
  };

  const activeExpeditions = EXPEDITIONS_DATA.filter(
    (item) => item.category === activeExpTab
  ).slice(0, 4);

  const activeTreks = TREKKING_DATA.filter(
    (item) => item.category === activeTrekTab
  ).slice(0, 4);

  return (
    <>
      {/* Blurred Page Backdrop Behind Mega-Dropdowns */}
      {isMegaMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setOpenMenu(null)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-md transition-opacity duration-200"
        />
      )}

      <nav
        ref={navRef}
        onMouseLeave={() => setOpenMenu(null)}
        style={
          isMegaMenuOpen
            ? {
                backgroundColor: "rgba(255, 255, 255, 1)",
                color: "#000000",
              }
            : undefined
        }
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-200 ${
          isMegaMenuOpen
            ? "bg-main2 text-main shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
            : isHeroPage
            ? "bg-transparent text-main2"
            : "bg-main2 text-main shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
        }`}
      >
        <div className="grid w-full grid-cols-2 items-center px-6 py-3 md:grid-cols-3 md:px-12">
          {/* Left: Logo */}
          <div className="justify-self-start">
            <Link
              href="/"
              onClick={() => setOpenMenu(null)}
              className="flex shrink-0 items-center"
            >
              <img
                src="/images/logo.png"
                alt="logo"
                className="h-12 w-auto object-contain md:h-15"
              />
            </Link>
          </div>

          {/* Center: Nav Links & Dropdowns */}
          <div className="hidden items-center justify-center gap-6 justify-self-center md:flex md:gap-15">
            {/* Expeditions Mega-Dropdown Trigger */}
            <div
              className="relative py-2"
              onMouseEnter={() => setOpenMenu("expedition")}
            >
              <button
                type="button"
                onClick={() => toggleMenu("expedition")}
                className="flex cursor-pointer items-center gap-1.5 font-heading text-lg text-current transition-opacity duration-200 hover:opacity-70"
              >
                <span>Expeditions</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isExpeditionOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* Trekking Mega-Dropdown Trigger */}
            <div
              className="relative py-2"
              onMouseEnter={() => setOpenMenu("trekking")}
            >
              <button
                type="button"
                onClick={() => toggleMenu("trekking")}
                className="flex cursor-pointer items-center gap-1.5 font-heading text-lg text-current transition-opacity duration-200 hover:opacity-70"
              >
                <span>Trekking</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isTrekkingOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* Company Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => setOpenMenu("company")}
            >
              <button
                type="button"
                onClick={() => toggleMenu("company")}
                className="flex cursor-pointer items-center gap-1.5 font-heading text-lg text-current transition-opacity duration-200 hover:opacity-70"
              >
                <span>Company</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMenu === "company" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "company" && (
                <div className="absolute left-1/2 top-full mt-1 w-48 -translate-x-1/2 rounded-xl border border-main/10 bg-main2 p-2 text-main shadow-lg">
                  <Link
                    href="/company/classic"
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3 py-2 font-heading text-sm hover:bg-sub2"
                  >
                    Our Team
                  </Link>
                  <Link
                    href="/company/custom"
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3 py-2 font-heading text-sm hover:bg-sub2"
                  >
                    About Us
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => setOpenMenu(null)}
              className="font-heading text-lg text-current transition-opacity duration-200 hover:opacity-70"
            >
              Contact
            </Link>
          </div>

          {/* Right: Search Icon & Book Now Button */}
          <div className="flex items-center gap-4 justify-self-end">
            <button
              type="button"
              onClick={onSearchClick}
              aria-label="Search"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-current transition-opacity duration-200 hover:opacity-70"
            >
              <Search className="h-5 w-5" />
            </button>

            <Button
              label="Book Now"
              variant={isScrolled || isMegaMenuOpen ? "solid" : "reverse"}
              href={onBookClick ? undefined : "/book"}
              onClick={onBookClick}
            />
          </div>
        </div>

        {/* Full-Width Expeditions Mega-Dropdown Panel */}
        {isExpeditionOpen && (
          <div
            onMouseEnter={() => setOpenMenu("expedition")}
            className="w-full border-t border-main/10 bg-main2 px-6 pt-5 pb-8 text-main shadow-xl md:px-12"
          >
            <div className="mx-auto w-full max-w-[1600px]">
              {/* Top Row: Height Filter Pills + View All Link */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  {EXPEDITION_CATEGORIES.map((tab) => {
                    const isActive = activeExpTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onMouseEnter={() => setActiveExpTab(tab)}
                        onClick={() => setActiveExpTab(tab)}
                        className={`cursor-pointer rounded-full px-5 py-2 font-heading text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "bg-primary text-main2"
                            : "text-main hover:bg-sub2"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/pages/expedition"
                  onClick={() => setOpenMenu(null)}
                  className="font-heading text-sm font-medium text-primary transition-opacity duration-200 hover:opacity-75"
                >
                  View All Expeditions &rarr;
                </Link>
              </div>

              {/* Bottom Row: 4 Expedition Image Cards (Name & Height Only) */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {activeExpeditions.map((peak) => (
                  <Link
                    key={peak.id}
                    href={peak.detailsHref}
                    onClick={() => setOpenMenu(null)}
                    className="group relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-main"
                  >
                    <img
                      src={peak.image}
                      alt={peak.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Bottom Dark Scrim for Text Contrast */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent"
                    />

                    {/* Name & Height Only */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-main2">
                      <h4 className="font-heading text-xl leading-tight font-bold tracking-wide uppercase">
                        {peak.shortName || peak.title}
                      </h4>
                      <div className="mt-2 flex items-center gap-1.5 font-para text-sm text-main2/90">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span>{peak.elevation}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Full-Width Trekking Mega-Dropdown Panel */}
        {isTrekkingOpen && (
          <div
            onMouseEnter={() => setOpenMenu("trekking")}
            className="w-full border-t border-main/10 bg-main2 px-6 pt-5 pb-8 text-main shadow-xl md:px-12"
          >
            <div className="mx-auto w-full max-w-[1600px]">
              {/* Top Row: Region Filter Pills + View All Link */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {TREKKING_CATEGORIES.map((tab) => {
                    const isActive = activeTrekTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onMouseEnter={() => setActiveTrekTab(tab)}
                        onClick={() => setActiveTrekTab(tab)}
                        className={`cursor-pointer rounded-full px-5 py-2 font-heading text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "bg-primary text-main2"
                            : "text-main hover:bg-sub2"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/pages/trekking"
                  onClick={() => setOpenMenu(null)}
                  className="font-heading text-sm font-medium text-primary transition-opacity duration-200 hover:opacity-75"
                >
                  View All Treks &rarr;
                </Link>
              </div>

              {/* Bottom Row: Trekking Image Cards (Name & Height Only) */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {activeTreks.map((trek) => (
                  <Link
                    key={trek.id}
                    href={trek.detailsHref}
                    onClick={() => setOpenMenu(null)}
                    className="group relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-main"
                  >
                    <img
                      src={trek.image}
                      alt={trek.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Bottom Dark Scrim for Text Contrast */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent"
                    />

                    {/* Name & Height Only */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-main2">
                      <h4 className="font-heading text-xl leading-tight font-bold tracking-wide uppercase">
                        {trek.shortName || trek.title}
                      </h4>
                      <div className="mt-2 flex items-center gap-1.5 font-para text-sm text-main2/90">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span>{trek.elevation}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}