"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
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
  return (
    <Swiper
      modules={[Pagination]}
      slidesPerView={3}
      loop
      breakpoints={{
        0: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
          >
      {sliderCards.map((slide, index) => {
        return (
          <SwiperSlide>
            <div key={index} className="m-2">
              <div className="w-full h-80 sm:h-60 lg:h-80 relative rounded-2xl  overflow-hidden">
                <Image
                  fill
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
