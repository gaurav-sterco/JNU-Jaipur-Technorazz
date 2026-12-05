
import InnerHead from "@/components/header/InnerHead/InnerHead";

import '@/styles/inner.css'
import '@/styles/home.css'


export default async function NewsEventsPage() {
  
  const headData = {
    tab_title:"Events"
  };

  return (
    <>
      <main className="site_main">
        <InnerHead headData={headData} />

        <section className="contact_bottom_sec">
          <div className="container">
            <h2>Connected Perfectly.<br />Closer To Everything That Matters</h2>
            <div className="vehicl_grid">
              <div className="vehicles_box_main">
                <div className="vehicles_box airplane_bx">
                  <figure>
                    <img src="/images/icons/call-icon.svg" alt="phone" />
                  </figure>
                  <h3>Phone</h3>
                  <div className="cont_phone">
                    <a href="tel:8603933369">8603933369,</a>
                    <a href="tel:9155256952">9155256952,</a>
                    <a href="tel:9950414483">9950414483,</a>
                    <a href="tel:9929390806">9929390806</a>
                  </div>
                </div>
                <div className="vehicles_box">
                  <figure>
                    <img src="/images/icons/mail-icon.svg" alt="email" />
                  </figure>
                  <h3>E-mail</h3>
                  <a href="mailto:technorazz@jnujaipur.ac.in">technorazz@jnujaipur.ac.in</a>
                </div>
                <div className="vehicles_box">
                  <figure>
                    <img src="/images/icons/location-icon.svg" alt="address" />
                  </figure>
                  <h3>Address</h3>
                  <p className="title24_36">Jaipur-Agra Bypass, Near New RTO Office, Jagatpura, Jaipur-302017</p>
                </div>
              </div>
              <div className="contact_form_wrap">
                <form>
                  <h3>Submit Your Request</h3>
                  <input type="text" placeholder="Name" />
                  <input type="email" placeholder="Email Address" />
                  <input type="text" placeholder="Telephone Number" />
                  <input type="text" placeholder="Course Interested in" />
                  <textarea rows={3} placeholder="How can we help?"></textarea>
                  <div className="not_robo">
                    <figure>
                      <img src="images/robo.svg" alt="" />
                    </figure>
                  </div>
                  <button type="submit">
                    Submit
                  </button>
                </form>
              </div>

            </div>


            <div className="map">
              <iframe src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d14237.464095462372!2d75.86160095483743!3d26.860109676853583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sjnu%20hospital%20NGH%20extension%2C%20SADTM%20Vollyball%20Court%2C%20Ghati%20Karolan%2C%20Jaipur%2C%20Rajasthan%20302017!5e0!3m2!1sen!2sin!4v1795689676047!5m2!1sen!2sin" height="600" style={{border:0}} allowFullScreen={true} loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
