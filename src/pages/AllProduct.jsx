import React from "react";

import cable1 from "../image/cable1.png";
import solar1 from "../image/solar1.png";
import pump1 from "../image/pump1.png";
import windingwire1 from "../image/about1.png";
import hero3 from "../image/hero3.mp4";

import {
  FaArrowRight,
  FaBolt,
  FaSolarPanel,
  FaWater,
  FaIndustry,
} from "react-icons/fa";

export default function AllProduct() {
  const products = [
    {
      id: 1,
      title: "Armoured Cable",
      subtitle: "Strong & Reliable Cable Solutions",
      description:
        "Explore durable armoured cable solutions designed for electrical power distribution and industrial applications.",
      image: cable1,
      icon: <FaBolt />,
      link: "/products/armoured-cable",
    },
    {
      id: 2,
      title: "Solar Transmission",
      subtitle: "Powering a Sustainable Future",
      description:
        "Discover solar transmission solutions supporting efficient power connectivity and renewable energy projects.",
      image: solar1,
      icon: <FaSolarPanel />,
      link: "/products/solar-transmission",
    },
    {
      id: 3,
      title: "Solar Water Pump",
      subtitle: "Smart Solar Pumping Solutions",
      description:
        "Explore solar water pumping solutions for agricultural, irrigation and other suitable applications.",
      image: pump1,
      icon: <FaWater />,
      link: "/products/solar-water-pump",
    },
    {
      id: 4,
      title: "Winding Wire",
      subtitle: "Quality Electrical Winding Solutions",
      description:
        "Explore winding wire solutions for electrical equipment and industrial applications.",
      image: windingwire1,
      icon: <FaIndustry />,
      link: "/products/winding-wire",
    },
  ];

  return (
    <div className="all-product-page">

      {/* HERO VIDEO SECTION */}

      <section className="ap-hero">

        <video
          className="ap-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={hero3} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="ap-hero-overlay"></div>

        <div className="container ap-hero-container">
          <div className="ap-hero-content">

            <span className="ap-tag">
              ARTSUM INFRATECH PRIVATE LIMITED
            </span>

            <h1>
              Our <span>Products</span>
            </h1>

            <p>
              Discover our range of electrical, solar and industrial
              solutions designed to meet diverse project requirements.
            </p>

            <a href="#all-products" className="ap-hero-btn">
              Explore Products <FaArrowRight />
            </a>

          </div>
        </div>

      </section>

      {/* PRODUCTS SECTION */}

      <section className="ap-products-section" id="all-products">

        <div className="container">

          <div className="ap-heading">

            <span className="ap-section-tag">
              WHAT WE OFFER
            </span>

            <h2>
              Our Product <span>Range</span>
            </h2>

            <p>
              Innovative and dependable solutions for electrical,
              renewable energy and industrial applications.
            </p>

          </div>

          <div className="row g-4">

            {products.map((product) => (

              <div className="col-lg-6 col-md-6" key={product.id}>

                <div className="ap-product-card">

                  {/* PRODUCT IMAGE */}

                  <div className="ap-product-image">

                    <img
                      src={product.image}
                      alt={product.title}
                    />

                    <div className="ap-product-icon">
                      {product.icon}
                    </div>

                    <span className="ap-product-number">
                      0{product.id}
                    </span>

                  </div>

                  {/* PRODUCT DETAILS */}

                  <div className="ap-product-content">

                    <span className="ap-product-subtitle">
                      {product.subtitle}
                    </span>

                    <h3>{product.title}</h3>

                    <p>{product.description}</p>

                    <a
                      href={product.link}
                      className="ap-product-link"
                    >
                      Explore More <FaArrowRight />
                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* BOTTOM CTA */}

      <section className="ap-cta-section">

        <div className="container">

          <div className="ap-cta-box">

            <div className="ap-cta-content">

              <span>LET'S WORK TOGETHER</span>

              <h2>
                Looking for the Right Product Solution?
              </h2>

              <p>
                Connect with our team to discuss your project
                and product requirements.
              </p>

            </div>

            <a href="/contact" className="ap-cta-btn">
              Contact Us <FaArrowRight />
            </a>

          </div>

        </div>

      </section>

      {/* PAGE CSS */}

      <style>{`

        .all-product-page {
          width: 100%;
          overflow: hidden;
          font-family: 'Poppins', sans-serif;
          color: #173c2b;
        }

        .all-product-page * {
          box-sizing: border-box;
        }

        .all-product-page a {
          text-decoration: none;
        }

        /* HERO VIDEO */

        .ap-hero {
          position: relative;
          width: 100%;
          min-height: 650px;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: #002a18;
        }

        .ap-hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
        }

        .ap-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            90deg,
            rgba(0, 28, 16, 0.88) 0%,
            rgba(0, 55, 29, 0.68) 50%,
            rgba(0, 35, 20, 0.30) 100%
          );
        }

        .ap-hero-container {
          position: relative;
          z-index: 2;
        }

        .ap-hero-content {
          max-width: 750px;
          padding: 90px 0;
        }

        .ap-tag {
          display: inline-block;
          color: #a8e9b5;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 22px;
        }

        .ap-hero h1 {
          color: #fff;
          font-size: clamp(42px, 6vw, 68px);
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 20px;
        }

        .ap-hero h1 span {
          color: #82e49b;
        }

        .ap-hero-content p {
          color: #f0f5f1;
          max-width: 620px;
          font-size: 16px;
          line-height: 1.9;
          margin-bottom: 30px;
        }

        .ap-hero-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px 28px;
          background: #15934b;
          color: #fff;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 700;
          transition: 0.3s ease;
        }

        .ap-hero-btn:hover {
          background: #fff;
          color: #08743a;
          transform: translateY(-4px);
        }

        /* PRODUCTS SECTION */

        .ap-products-section {
          padding: 100px 0;
          background: #f7faf7;
        }

        .ap-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 55px;
        }

        .ap-section-tag {
          color: #15934b;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .ap-heading h2 {
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 800;
          color: #163c2a;
          margin: 15px 0;
        }

        .ap-heading h2 span {
          color: #15934b;
        }

        .ap-heading p {
          color: #75867b;
          font-size: 14px;
          line-height: 1.8;
        }

        /* PRODUCT CARDS */

        .ap-product-card {
          height: 100%;
          background: #fff;
          border: 1px solid #e5eee7;
          border-radius: 20px;
          overflow: hidden;
          transition: 0.35s ease;
        }

        .ap-product-card:hover {
          transform: translateY(-9px);
          box-shadow: 0 20px 45px rgba(0,70,35,0.12);
          border-color: #b6ddc1;
        }

        .ap-product-image {
          position: relative;
          height: 310px;
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(
            135deg,
            #edf7ef,
            #dcefe1
          );
          overflow: hidden;
        }

        .ap-product-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: 0.5s ease;
        }

        .ap-product-card:hover .ap-product-image img {
          transform: scale(1.07);
        }

        .ap-product-icon {
          position: absolute;
          bottom: 18px;
          right: 20px;
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          background: #087a3b;
          color: #fff;
          font-size: 20px;
          box-shadow: 0 7px 20px rgba(0,70,35,0.2);
        }

        .ap-product-number {
          position: absolute;
          top: 18px;
          left: 20px;
          color: #087a3b;
          background: rgba(255,255,255,0.9);
          border-radius: 30px;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 800;
        }

        .ap-product-content {
          padding: 30px;
        }

        .ap-product-subtitle {
          color: #15934b;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .ap-product-content h3 {
          color: #173d2b;
          font-size: 23px;
          font-weight: 800;
          margin: 12px 0;
        }

        .ap-product-content p {
          color: #77877d;
          font-size: 13px;
          line-height: 1.9;
          min-height: 75px;
        }

        .ap-product-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #0a8541;
          font-size: 13px;
          font-weight: 800;
          margin-top: 10px;
          transition: 0.3s;
        }

        .ap-product-link:hover {
          color: #004b26;
          gap: 16px;
        }

        /* CTA SECTION */

        .ap-cta-section {
          padding: 0 0 90px;
          background: #f7faf7;
        }

        .ap-cta-box {
          padding: 55px;
          border-radius: 24px;
          background: linear-gradient(
            115deg,
            #003d21,
            #087b3d
          );
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .ap-cta-content span {
          color: #a7e9b5;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .ap-cta-content h2 {
          color: #fff;
          font-size: clamp(25px, 3vw, 36px);
          font-weight: 800;
          margin: 12px 0;
        }

        .ap-cta-content p {
          color: #d2e8d9;
          font-size: 13px;
          margin: 0;
          line-height: 1.8;
        }

        .ap-cta-btn {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #fff;
          color: #08783b;
          padding: 15px 25px;
          border-radius: 50px;
          font-size: 13px;
          font-weight: 800;
          transition: 0.3s;
        }

        .ap-cta-btn:hover {
          background: #a7e9b5;
          color: #004b26;
          transform: translateY(-4px);
        }

        /* TABLET */

        @media (max-width: 991px) {
          .ap-hero {
            min-height: 560px;
          }

          .ap-products-section {
            padding: 75px 0;
          }

          .ap-product-image {
            height: 260px;
          }

          .ap-cta-box {
            padding: 40px;
          }
        }

        /* MOBILE */

        @media (max-width: 767px) {
          .ap-hero {
            min-height: 520px;
          }

          .ap-hero-overlay {
            background: rgba(0, 35, 19, 0.72);
          }

          .ap-hero-content {
            padding: 75px 12px;
          }

          .ap-hero h1 {
            font-size: 43px;
          }

          .ap-hero-content p {
            font-size: 14px;
          }

          .ap-products-section {
            padding: 65px 0;
          }

          .ap-heading {
            margin-bottom: 35px;
          }

          .ap-product-image {
            height: 250px;
          }

          .ap-product-content {
            padding: 24px;
          }

          .ap-product-content h3 {
            font-size: 21px;
          }

          .ap-cta-box {
            padding: 30px 24px;
            flex-direction: column;
            align-items: flex-start;
          }

          .ap-cta-btn {
            width: 100%;
            justify-content: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .all-product-page *,
          .all-product-page *::before,
          .all-product-page *::after {
            transition: none !important;
          }
        }

      `}</style>

    </div>
  );
}
