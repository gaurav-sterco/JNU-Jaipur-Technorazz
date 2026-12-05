import GalleryCarousel from "./GalleryCarousel";
import type { GalleryImage } from "./GalleryCarousel";
import apiFetch from "@/lib/api";

interface GalleryResponse {
  status: boolean;
  data: {
    data: GalleryImage[];
  };
}

export default async function GallerySection() {
  const { data, error } = await apiFetch("technorazz-gallery", {
    revalidate: 120,
  });

  if (error) {
    throw new Error(`Failed to load homepage gallery: ${error}`);
  }

  const galleryResponse = data as GalleryResponse | null;
  const galleryImages = galleryResponse?.data?.data?.slice(0, 10) ?? [];

  return (
    <section className="our_alumni_section">
      <div className="container">
        <div className="alumni_header">
          <div className="head_title">
            <h3 className="font18" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
              Gallery
            </h3>
            <blockquote data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
              JUST THE BEST
            </blockquote>
          </div>
          <div
            className="alumni_header_right"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div
              className="alumni-prev swiper-button-prev technorazz-gallery-prev"
              aria-label="Previous gallery images"
            />
            <div
              className="alumni-next swiper-button-next technorazz-gallery-next"
              aria-label="Next gallery images"
            />
          </div>
        </div>
      </div>
      <div className="full-width">
        <div className="max-content-lg pe-lg-0 me-lg-0">
          <GalleryCarousel images={galleryImages} />
        </div>
      </div>
    </section>
  );
}
