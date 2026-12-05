import Image from "next/image";
import { headliners, imagePath } from "./homepage-data";

export default function HeadlinersSection() {
  return (
    <section className="jnu_social_wall">
      <div className="container">
        <div className="head_title">
          <h4 className="font18">JUST THE BEST</h4>
          <blockquote data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
            The Lineup Artists-Headliners
          </blockquote>
        </div>
        <ul className="social_wall_grid">
          {headliners.map((artist) => (
            <li key={artist.image}>
              <Image
                src={artist.image}
                width={640}
                height={640}
                alt={artist.alt}
                className="img-fluid image"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
