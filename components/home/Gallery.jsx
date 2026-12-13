import React from "react";
import AccordionGallery from "../layout/Accordian";
import Heading from "@/components/shared/Heading";
import Para from "@/components/shared/Paragrapgh";
import Card from "../shared/Card";

const Gallery = () => {
  return (
    <section className="flex min-h-screen w-full flex-col justify-center bg-neutral-50 py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Heading as="h2" size="lg" className="text-neutral-900 uppercase">
            Trekking
          </Heading>
          <Para size="lg" className="text-neutral-600 mt-3 md:text-base">
            Curated expeditions, guided treks, and mountain experiences tailored
            for every explorer.
          </Para>
        </div>

        <div className="mt-10 w-full overflow-hidden rounded-3xl border border-neutral-200/80 bg-white py-2 shadow-sm sm:p-3 md:mt-12">
          {/* <AccordionGallery /> */}
        </div>
      </div>
    </section>
  );
};

export default Gallery;