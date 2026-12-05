import Image from "next/image";
import Link from "next/link";
import { imagePath } from "./homepage-data";

export default function HeroSection() {
  return (
    <section className="hero_banner">
      <div className="hero_swiper">
        <div className="slider_inner">
          <div className="slidetitle_container">
            <div className="slider_title">
              <blockquote>
                Technorazz
                <br />
                2026
              </blockquote>
              <h4>Proudly Presents</h4>
              <p>A Fest of Tech, Talent &amp; Culture</p>
              <div className="logo_banner">
                <Image
                  src={'/images/homepage/hero/qr-code.webp'}
                  width={320}
                  height={320}
                  alt="Scan to register"
                  priority
                />
              </div>
              <div className="banner_btn">
                <Link href="#0" className="explore_btn">
                  Registration Form
                </Link>
                <a
                  href="/images/pdf/technorazz01-01-09-2026-brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apply_now"
                >
                  Brochure
                </a>
              </div>
            </div>
          </div>
          <picture>
            <source media="(max-width: 767px)" srcSet={'/images/homepage/hero/slider03.webp'} />
            <Image
              src={'/images/homepage/hero/slider03.webp'}
              width={1920}
              height={900}
              alt="Technorazz festival"
              className="img-fluid w-100"
              priority
            />
          </picture>
        </div>
        <div className="hero_pagination swiper-pagination" aria-hidden="true">
          <span className="swiper-pagination-bullet swiper-pagination-bullet-active">
            <span className="bullet-dot" />
            <span className="bullet-content">
              <span className="bullet-num">1</span>
              <svg className="progress-ring" width="24" height="24" viewBox="0 0 24 24">
                <circle className="progressbg" cx="12" cy="12" r="11" />
                <circle className="progress" cx="12" cy="12" r="11" />
              </svg>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
