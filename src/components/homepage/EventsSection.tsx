import Image from "next/image";
import Link from "next/link";
import { eventCards, imagePath } from "./homepage-data";

export default function EventsSection() {
  return (
    <section className="stats_section">
      <div className="container">
        <div className="stats_wrapper">
          <h2>
            Events
            <span>Celebrating Experiences, Creating Memories</span>
          </h2>
          <ul>
            {eventCards.map((item) => (
              <li key={item.title}>
                <figure>
                  <Image
                    src={item.image}
                    width={760}
                    height={600}
                    alt={item.title}
                    className="img-fluid"
                  />
                </figure>
                <p>{item.title}</p>
                <Link href={item.href} className="overlap_btn" aria-label={item.title} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
