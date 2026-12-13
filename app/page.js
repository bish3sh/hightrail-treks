import React from 'react'
import HeroSection from "@/components/home/HeroSection";
import HomeAbout from "@/components/home/HomeAbout";
import Gallery from "@/components/home/Gallery";
import Quote from "@/components/home/Quote";
import HomeExpedition from '@/components/home/HomeExpedition';
import HomeTrekking from '@/components/home/HomeTrekking';
import Testimonial from '@/components/home/Testimonial';

const page = () => {
  return (
    <div>
      <HeroSection />
      <HomeAbout />
      
      {/* <Gallery /> */}
      <HomeExpedition />
      <HomeTrekking />
            <Quote />

      <Testimonial />
    </div>
  )
}

export default page
