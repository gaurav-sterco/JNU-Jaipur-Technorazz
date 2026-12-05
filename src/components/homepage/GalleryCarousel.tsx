"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { InitMaxContent } from "@/lib/cms/initMaxContent";
import Lightbox2 from "@/components/common/Lightbox2";

export interface GalleryImage {
  id: number;
  image: string;
}

interface GalleryCarouselProps {
  images: GalleryImage[];
}

export default function GalleryCarousel({ images }: GalleryCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = carouselRef.current?.closest("section");
    if (!section) return;

    return InitMaxContent(section);
  }, []);

  return (
    <>
      <Lightbox2 />
      <div className="alumni_slider_section" ref={carouselRef}>
        <Swiper
          modules={[Navigation]}
          className="alumni_swiper"
          navigation={{
            prevEl: ".technorazz-gallery-prev",
            nextEl: ".technorazz-gallery-next",
          }}
          spaceBetween={12}
          slidesPerView={1.2}
          breakpoints={{
            576: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
        >
          {images.map((galleryImage, index) => (
            <SwiperSlide key={galleryImage.id}>
              <figure className="gallery_boxx">
                <a
                  href={galleryImage.image}
                  data-lightbox="event-gallery"
                  aria-label={`Open gallery image ${index + 1}`}
                >
                  <Image
                    src={galleryImage.image}
                    width={500}
                    height={400}
                    alt={`Technorazz gallery image ${index + 1}`}
                    className="img-fluid w-100"
                  />
                </a>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
