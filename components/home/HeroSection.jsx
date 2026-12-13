"use client";

import React from 'react'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useGSAP } from '@gsap/react'
import Heading from '../shared/Heading';

gsap.registerPlugin(ScrollTrigger)

const HeroSection = () => {

    const wrapperRef=useRef()
    const imgRef=useRef()

    useGSAP(()=>{
        gsap.to(imgRef.current,{
            yPercent: -14,
            ease: 'none',
            scrollTrigger:{
                trigger: wrapperRef.current,
                start:'top top',
                end:'bottom 60%',
                scrub:2,
            }
        })
    },{scope:wrapperRef})

  return (
    <section ref={wrapperRef} className="relative h-screen w-full overflow-hidden bg-background">
      {/* LAYER 1: full screen background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/mount.webp"
          alt="Mountain landscape"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div
        ref={imgRef}
        id="hero-parallax"
        className="pointer-events-none absolute inset-0 z-20 translate-y-1/7 will-change-transform "
      >
        <img
          src="/hiker.webp"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* UI CONTENT (above all layers) */}
      <div className="absolute inset-0 z-40 p-8 md:p-12 text-main2">
        {/* bottom left: tagline + button */}
        <div className="absolute bottom-28 left-8 md:left-12">
          <Heading
            as="h2"
            size="md"
            className="max-w-md text-4xl uppercase leading-[1.05] md:text-5xl"
          >
            Explore the beauty of nature like never before
          </Heading>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
