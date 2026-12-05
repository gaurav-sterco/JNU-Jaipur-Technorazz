"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { imagePath, newEvents } from "./homepage-data";

export default function NewEventsCarousel() {
  return (
    <div className="research_slider_section">
      <Swiper
        className="research_swiper"
        spaceBetween={12}
        slidesPerView={1.2}
        breakpoints={{
          576: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
          1200: { slidesPerView: 4 },
        }}
      >
        {newEvents.map((item) => (
          <SwiperSlide key={item.title}>
            <div className="research_slider_bx image">
              <figure>
                <Image
                  src={item.image}
                  width={636}
                  height={610}
                  alt={item.title}
                  className="img-fluid"
                />
              </figure>
              <div className="research_bx_bottom">
                <p>{item.title}</p>
              </div>
              <Link href="/events" className="overlap_btn" aria-label={item.title} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
