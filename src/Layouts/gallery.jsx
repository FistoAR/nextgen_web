import React, { useEffect, useState } from "react";
import gallery_style from "./gallery.module.css";
import Footer from "../Components/footer";
import galleryimg from "../assets/gallery/gallerymain1.webp";
import projectimg from "../assets/gallery/galleryimg1.png";
import GalleryGrid from "../Function/gallery_grid";
import Galleryimg2 from "../assets/gallery/galleryimg2.webp";
import build_gif from "../assets/gallery/buliding_500.gif";
import ScrollToTop from "../Function/scrollfunction";
import Aos from "aos";

const Gallery = () => {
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
      <div className={gallery_style.main}>
        <div>
          <img
            src={galleryimg}
            alt="Gallery"
            // loading="eager"
            title="Gallery"
            className={gallery_style.galleryimg}
          />
        </div>
        <div className={gallery_style.project_section}>
          <p
            className="fs-2 fw-semibold m-0 text-md-start text-center "
            data-aos="fade-right"
          >
            Take a peek at the exceptional
          </p>
          <img
            src={projectimg}
            alt="Project"
            className={gallery_style.galleryimg}
            // loading="eager"
            title="Project"
            data-aos="fade-up"
          />
          <p
            className="fs-2 fw-semibold m-0 text-md-end text-center"
            data-aos="fade-left"
          >
            we've created for our beloved clients!
          </p>
        </div>
        <div>
          <GalleryGrid />
        </div>
        <div className={gallery_style.gif_container}>
          <img
            src={build_gif}
            alt="Building GIF"
            className={gallery_style.gallerygif}
          />
          <img
            src={Galleryimg2}
            alt="Gallery"
            className={gallery_style.galleryimg}
            // loading="eager"
            title="Gallery"
          />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Gallery;
