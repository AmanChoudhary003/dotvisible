"use client";

import { useState, useEffect } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";

const cards = [
  {
    heading: "Be visible",
    imgSrc: "asdfwetrghfh.jpg",
  },
  {
    heading: "Be Remembered",
    imgSrc: "asfsdfsadfsdaf.jpg",
  },
  {
    heading: "Be connected",
    imgSrc: "gfdjhgjgjhgfhfg.jpg",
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
        1024: { slidesPerView: 3 },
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
              <div className="max-w-130 h-80 sm:h-60 lg:h-80 relative rounded-2xl  overflow-hidden">
                <Image
                  fill
                  sizes="50vw"
                  src={`/images/${slide.imgSrc}`}
                  alt="dotvisible_ad_placement_location"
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
