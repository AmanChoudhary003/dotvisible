"use client";

import { useState, useEffect } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";

const cards = [
  {
    heading: "Airport Branding",
    imgSrc: "fdsfgasd.png",
  },
  {
    heading: "Theater Ad",
    imgSrc: "fdshfs.jpg",
  },
  {
    heading: "Tenant Signage",
    imgSrc: "fdfdksflgsd.jpeg",
  },
    {
    heading: "Facade Hoarding",
    imgSrc: "fjsdkhfsdlf.jpg",
  },
];

export default function SwiperCards({ sliderCards = cards }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // or a static skeleton matching your container height
  }
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      slidesPerView={3}
      loop={true}
      breakpoints={{
        0: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1440: { slidesPerView: 3 },
      }}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
    >
      {sliderCards.map((slide, index) => {
        return (
          <SwiperSlide>
            <div key={index} className="m-2">
              <div className="w-full h-65 lg:h-80 relative rounded-2xl  overflow-hidden">
                <Image
                  fill
                  sizes="90vw"
                  src={`/images/${slide.imgSrc}`}
                  alt="dotvisible_ad_placement_location"
                  loading="eager"
                />
              </div>
              <p className="mt-2">{slide.heading}</p>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
