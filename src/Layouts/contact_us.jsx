import { useEffect } from "react";
import contact_style from "./contact_us.module.css";
import Footer from "../Components/footer";
import contactimg from "../assets/contact/contactmain1.webp";
import callimg from "../assets/contact/contactcall.png";
import mailimg from "../assets/contact/contactmsg.png";
import locationimg from "../assets/contact/contactlocation.png";
import Galleryimg2 from "../assets/gallery/galleryimg2.webp";
import build_gif from "../assets/gallery/buliding_500.gif";
import ScrollToTop from "../Function/scrollfunction";
import Aos from "aos";

const ContactUs = () => {
  useEffect(() => {
    Aos.init({
      once: false, // enables animation every time element scrolls into view
      mirror: true, // triggers animation on scroll up and down
      duration: 700,
    });
    Aos.refresh();
  }, []);

  return (
    <>
      <ScrollToTop />
      <div className={contact_style.main}>
        <img
          src={contactimg}
          alt="Contact Us"
          className={contact_style.contactimg}
          // loading="eager"
          title="Contact Us"
        />
        <div className={contact_style.container}>
          <div className={contact_style.content} data-aos="fade-right">
            <p className="fs-2 fw-semibold">Get in Touch With Us</p>
            <p className={`fs-5 text-secondary ${contact_style.description}`}>
              For high-quality, economical solutions in Scaffold and Formwork,
              contact Nextgen Engineering & Scaffolding Pte Ltd. Our expert team
              is ready to assist with your project needs.
            </p>
            <div className={contact_style.info}>
              <div>
                <img
                  src={callimg}
                  className={contact_style.infoIcon}
                  alt="Call"
                  title="Call"
                  // loading="eager"
                />
              </div>
              <div className={contact_style.infoText}>
                <p className={contact_style.infoQuestion}>Have any question?</p>
                <p className={contact_style.infoAnswer}>6241 3140</p>
              </div>
            </div>
            <div className={contact_style.info}>
              <div>
                <img
                  src={mailimg}
                  className={contact_style.infoIcon}
                  alt="Call"
                  title="Call"
                  // loading="eager"
                />
              </div>
              <div className={contact_style.infoText}>
                <p className={contact_style.infoQuestion}>Write email</p>
                <p className={contact_style.infoAnswer}>
                  admin@nextgenscaffold.com.sg
                </p>
              </div>
            </div>
            <div className={contact_style.info}>
              <div>
                <img
                  src={locationimg}
                  alt="Call"
                  title="Call"
                  // loading="eager"
                  className={contact_style.infoIcon}
                />
              </div>
              <div className={contact_style.infoText}>
                <p className={contact_style.infoQuestion}>Visit anytime</p>
                <p className={contact_style.infoAnswer}>
                  2 Defu Lane 10, #02-501 Defu Industrial Estate, Singapore
                  539183
                </p>
              </div>
            </div>
          </div>
          <div className={contact_style.formContainer} data-aos="fade-left">
            <p className="fs-2 fw-semibold text-center">Request A Call Back!</p>
            <form className={contact_style.form}>
              <input
                type="text"
                placeholder="Your Name"
                className={contact_style.input}
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                className={contact_style.input}
                required
              />
              <input
                type="text"
                placeholder="Phone Number"
                className={contact_style.input}
                required
              />
              <input
                type="email"
                placeholder="Subject"
                className={contact_style.input}
                required
              />
              <textarea
                placeholder="Message..."
                className={contact_style.textarea}
                required
              ></textarea>
              <button type="submit" className={contact_style.button}>
                Submit
              </button>
            </form>
          </div>
        </div>
        <div className={contact_style.gif_container}>
          <img
            src={build_gif}
            alt="Building GIF"
            className={contact_style.gallerygif}
          />
          <img
            src={Galleryimg2}
            alt="Gallery"
            className={contact_style.galleryimg}
            // loading="eager"
            title="Gallery"
          />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;
