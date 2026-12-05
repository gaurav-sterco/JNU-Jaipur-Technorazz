import NewEventsCarousel from "./NewEventsCarousel";

export default function NewEventsSection() {
  return (
    <section className="research_section">
      <div className="container">
        <div className="research_header">
          <div className="head_title">
            <blockquote data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
              Introducing New Events
            </blockquote>
          </div>
        </div>
      </div>
      <NewEventsCarousel />
    </section>
  );
}
