"use client";

import Image from "next/image";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { InitMaxContent } from "@/lib/cms/initMaxContent";

declare global {
  interface Window {
    lightbox?: {
      option: (options: {
        resizeDuration: number;
        wrapAround: boolean;
        fadeDuration: number;
        imageFadeDuration: number;
        albumLabel: string;
        alwaysShowNavOnTouchDevices: boolean;
        disableScrolling: boolean;
      }) => void;
    };
  }
}

export interface GalleryImage {
  id: number;
  image: string;
}

interface GalleryCarouselProps {
  images: GalleryImage[];
}

export default function GalleryCarousel({ images }: GalleryCarouselProps) {
  const [jqueryLoaded, setJqueryLoaded] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = carouselRef.current?.closest("section");
    if (!section) return;

    return InitMaxContent(section);
  }, []);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.4/css/lightbox.min.css"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"
        strategy="afterInteractive"
        onReady={() => setJqueryLoaded(true)}
      />
      {jqueryLoaded && (
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.4/js/lightbox.min.js"
          strategy="afterInteractive"
          onReady={() => {
            if (!window.lightbox) {
              throw new Error("Lightbox2 failed to initialize");
            }

            window.lightbox.option({
              resizeDuration: 300,
              wrapAround: true,
              fadeDuration: 300,
              imageFadeDuration: 300,
              albumLabel: "Image %1 of %2",
              alwaysShowNavOnTouchDevices: true,
              disableScrolling: true,
            });
          }}
        />
      )}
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
