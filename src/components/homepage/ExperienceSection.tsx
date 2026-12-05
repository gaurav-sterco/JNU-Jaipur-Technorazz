export default function ExperienceSection() {
  return (
    <>
      <section className="experience_university">
        <div className="container">
          <div className="experience_header">
            <div className="head_title">
              <h3 className="font18" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                EXPERIENCE THE TECHNORAZZ
              </h3>
              <blockquote data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                Technorazz 2025 After Movie
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section
        className="video_tab custom-tabs"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="200"
      >
        <div className="container-lg">
          <div className="video_section">
            <video autoPlay muted loop playsInline controls>
              <source
                src="https://technorazz.jnujaipur.ac.in/images/technorazz-2025-all-days.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
