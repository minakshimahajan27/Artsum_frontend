
import React, { useEffect } from "react";
import {
  FaSolarPanel,
  FaWater,
  FaLeaf,
  FaBolt,
  FaCheckCircle,
  FaArrowRight,
  FaTractor,
  FaIndustry,
  FaTint,
  FaTools,
  FaSun,
  FaSeedling,
} from "react-icons/fa";

import pump1 from "../image/pump1.png";
import pump2 from "../image/pump2.png";

const pumpFeatures = [
  {
    icon: <FaSun />,
    title: "Solar Powered",
    description:
      "Uses solar energy to support water pumping with reduced dependence on conventional electricity.",
  },
  {
    icon: <FaWater />,
    title: "Efficient Water Pumping",
    description:
      "Designed to support agricultural irrigation and other water supply requirements.",
  },
  {
    icon: <FaLeaf />,
    title: "Clean Energy",
    description:
      "Promotes renewable energy use and supports environmentally responsible water management.",
  },
  {
    icon: <FaTools />,
    title: "Practical Solutions",
    description:
      "Solar water pumping solutions can be selected according to project and site requirements.",
  },
];

const applications = [
  {
    icon: <FaTractor />,
    title: "Agriculture & Irrigation",
    description:
      "Supporting irrigation requirements for farms and agricultural fields.",
  },
  {
    icon: <FaTint />,
    title: "Water Supply",
    description:
      "Solutions for water pumping and supply requirements.",
  },
  {
    icon: <FaIndustry />,
    title: "Industrial Applications",
    description:
      "Solar-powered pumping options for suitable industrial applications.",
  },
];

export default function SolarWaterPump() {
  useEffect(() => {
    const elements = document.querySelectorAll(".swp-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("swp-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("swp-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .swp-page {
          --swp-green: #16834b;
          --swp-dark: #082d20;
          font-family: "Plus Jakarta Sans", "Poppins", sans-serif;
          color: #193a2b;
          overflow: hidden;
        }

        .swp-page * {
          box-sizing: border-box;
        }

        .swp-container {
          width: min(1200px, 90%);
          margin: auto;
        }

        .swp-section {
          padding: 95px 0;
        }

        /* HERO */

        .swp-hero {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #06251a, #0b5031 65%, #16834b);
          color: white;
        }

        .swp-hero::before {
          content: "";
          position: absolute;
          width: 450px;
          height: 450px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          right: -120px;
          top: -180px;
        }

        .swp-hero::after {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          border: 1px solid rgba(255,255,255,.1);
          border-radius: 50%;
          left: -120px;
          bottom: -180px;
        }

        .swp-hero-orb {
          position: absolute;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: rgba(75,220,130,.15);
          filter: blur(70px);
          right: 35%;
          top: 15%;
          animation: swpGlow 6s ease-in-out infinite alternate;
        }

        @keyframes swpGlow {
          from { transform: scale(.8); opacity: .4; }
          to { transform: scale(1.3); opacity: .9; }
        }

        .swp-hero-content {
          min-height: 650px;
          padding: 90px 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 65px;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .swp-tag {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #8ce5ad;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .swp-hero-text h1 {
          color: white;
          font-size: clamp(42px, 5.2vw, 68px);
          line-height: 1.12;
          font-weight: 800;
          letter-spacing: -2px;
          margin: 25px 0;
        }

        .swp-hero-text h1 span {
          display: block;
          color: #78e3a0;
        }

        .swp-hero-text p {
          color: #c9dfd1;
          max-width: 510px;
          font-size: 15px;
          line-height: 1.9;
        }

        .swp-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .swp-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px 23px;
          margin-top: 25px;
          background: #45bd75;
          color: white;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          transition: .35s;
        }

        .swp-btn:hover {
          background: white;
          color: #08713d;
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(0,0,0,.2);
        }

        .swp-btn-outline {
          background: transparent;
          border: 1px solid rgba(255,255,255,.5);
        }

        .swp-btn-outline:hover {
          background: white;
          color: #08713d;
        }

        .swp-hero-points {
          display: flex;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 30px;
          color: #d7e9de;
          font-size: 12px;
        }

        .swp-hero-points span {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .swp-hero-points svg {
          color: #7ce3a2;
        }

        .swp-hero-image {
          position: relative;
          padding: 20px;
          animation: swpFloat 5s ease-in-out infinite;
        }

        @keyframes swpFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        .swp-hero-image img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          border-radius: 22px;
          border: 1px solid rgba(255,255,255,.3);
          box-shadow: 0 25px 65px rgba(0,0,0,.3);
          transition: .6s;
        }

        .swp-hero-image img:hover {
          transform: scale(1.035);
        }

        .swp-floating-box {
          position: absolute;
          bottom: 0;
          left: -5px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          background: white;
          color: #153d2a;
          border-radius: 12px;
          box-shadow: 0 15px 35px rgba(0,0,0,.2);
          animation: swpFloat 4s ease-in-out infinite;
        }

        .swp-floating-icon {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          background: #e3f6e9;
          color: #16834b;
          border-radius: 10px;
          font-size: 21px;
        }

        .swp-floating-box strong,
        .swp-floating-box small {
          display: block;
        }

        .swp-floating-box strong {
          font-size: 13px;
        }

        .swp-floating-box small {
          color: #718078;
          font-size: 10px;
          margin-top: 4px;
        }

        /* COMMON HEADING */

        .swp-heading {
          max-width: 700px;
          margin: 0 auto 55px;
          text-align: center;
        }

        .swp-heading .swp-tag {
          color: #16834b;
          background: #e8f6ed;
          padding: 10px 17px;
          border-radius: 40px;
        }

        .swp-heading h2 {
          color: #123c29;
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 800;
          line-height: 1.2;
          margin: 20px 0 14px;
        }

        .swp-heading h2 span {
          color: #219b59;
        }

        .swp-heading p {
          color: #75847b;
          font-size: 14px;
          line-height: 1.9;
        }

        /* ABOUT */

        .swp-about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 75px;
          align-items: center;
        }

        .swp-about-image {
          position: relative;
        }

        .swp-about-image img {
          width: 100%;
          height: 440px;
          object-fit: cover;
          border-radius: 18px;
          box-shadow: 18px 18px 0 #e3f2e8;
          transition: .6s;
        }

        .swp-about-image:hover img {
          transform: scale(1.025);
        }

        .swp-image-label {
          position: absolute;
          bottom: -15px;
          left: -15px;
          padding: 17px 22px;
          background: #0b4930;
          color: white;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          font-weight: 700;
        }

        .swp-image-label svg {
          color: #8ce5ad;
          font-size: 20px;
        }

        .swp-about-content h2 {
          color: #123c29;
          font-size: clamp(30px, 4vw, 42px);
          font-weight: 800;
          line-height: 1.2;
          margin: 18px 0;
        }

        .swp-about-content h2 span {
          color: #219b59;
        }

        .swp-about-content p {
          color: #75847b;
          font-size: 14px;
          line-height: 1.9;
          margin-bottom: 16px;
        }

        .swp-checks {
          display: grid;
          gap: 14px;
          margin-top: 25px;
        }

        .swp-checks div {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #294b39;
          font-size: 13px;
          font-weight: 700;
        }

        .swp-checks svg {
          color: #20a65b;
          flex-shrink: 0;
        }

        /* FEATURES */

        .swp-features {
          background: #f2f8f4;
        }

        .swp-feature-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .swp-feature-card {
          padding: 30px 24px;
          background: white;
          border: 1px solid #e4eee7;
          border-radius: 15px;
          min-height: 260px;
          transition: .4s ease;
          position: relative;
          overflow: hidden;
        }

        .swp-feature-card::after {
          content: "";
          position: absolute;
          width: 0;
          height: 4px;
          bottom: 0;
          left: 0;
          background: #27a65d;
          transition: .4s;
        }

        .swp-feature-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 20px 40px rgba(20,80,45,.12);
          border-color: #bde5ca;
        }

        .swp-feature-card:hover::after {
          width: 100%;
        }

        .swp-feature-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          background: #e6f6eb;
          color: #16894a;
          font-size: 24px;
          border-radius: 13px;
          transition: .4s;
        }

        .swp-feature-card:hover .swp-feature-icon {
          color: white;
          background: #16894a;
          transform: rotate(-8deg) scale(1.08);
        }

        .swp-feature-card h3 {
          color: #183e2c;
          font-size: 16px;
          font-weight: 800;
          margin: 23px 0 12px;
        }

        .swp-feature-card p {
          color: #78867e;
          font-size: 12px;
          line-height: 1.9;
          margin: 0;
        }

        /* PRODUCT SHOWCASE */

        .swp-product-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }

        .swp-product-card {
          background: white;
          border: 1px solid #e5eee8;
          border-radius: 18px;
          overflow: hidden;
          transition: .4s;
          box-shadow: 0 8px 25px rgba(20,80,45,.05);
        }

        .swp-product-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 22px 45px rgba(20,80,45,.13);
        }

        .swp-product-image {
          height: 330px;
          overflow: hidden;
          background: #eef6f0;
        }

        .swp-product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .7s ease;
        }

        .swp-product-card:hover .swp-product-image img {
          transform: scale(1.08);
        }

        .swp-product-info {
          padding: 25px 28px 30px;
        }

        .swp-product-label {
          display: inline-block;
          color: #16834b;
          background: #e8f6ed;
          padding: 7px 12px;
          border-radius: 30px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .swp-product-info h3 {
          color: #153d2a;
          font-size: 21px;
          font-weight: 800;
          margin: 15px 0 10px;
        }

        .swp-product-info p {
          color: #75847b;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* APPLICATIONS */

        .swp-applications {
          background: #f2f8f4;
        }

        .swp-app-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .swp-app-card {
          padding: 32px 27px;
          background: white;
          border: 1px solid #e3eee6;
          border-radius: 15px;
          transition: .4s;
        }

        .swp-app-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(20,80,45,.1);
        }

        .swp-app-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          background: #e5f5e9;
          color: #16894a;
          border-radius: 13px;
          font-size: 24px;
          transition: .4s;
        }

        .swp-app-card:hover .swp-app-icon {
          background: #16894a;
          color: white;
          transform: rotate(-8deg);
        }

        .swp-app-card h3 {
          color: #183e2c;
          font-size: 17px;
          font-weight: 800;
          margin: 22px 0 12px;
        }

        .swp-app-card p {
          color: #78867e;
          font-size: 13px;
          line-height: 1.9;
          margin: 0;
        }

        /* CTA */

        .swp-cta {
          padding: 75px 0;
          background: linear-gradient(110deg, #082e20, #116c40);
          color: white;
        }

        .swp-cta-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
        }

        .swp-cta .swp-tag {
          color: #8de4ae;
        }

        .swp-cta h2 {
          color: white;
          font-size: clamp(27px, 4vw, 40px);
          font-weight: 800;
          margin: 15px 0;
        }

        .swp-cta p {
          color: #c5dbce;
          font-size: 13px;
          line-height: 1.8;
          max-width: 650px;
        }

        .swp-cta .swp-btn {
          background: white;
          color: #116b3e;
          flex-shrink: 0;
        }

        .swp-cta .swp-btn:hover {
          background: #75d99e;
        }

        /* SCROLL ANIMATION */

        .swp-reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity .8s ease, transform .8s ease;
        }

        .swp-reveal.swp-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* RESPONSIVE */

        @media (max-width: 992px) {
          .swp-hero-content {
            gap: 35px;
          }

          .swp-feature-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .swp-about-grid {
            gap: 45px;
          }
        }

        @media (max-width: 768px) {
          .swp-section {
            padding: 70px 0;
          }

          .swp-hero-content,
          .swp-about-grid {
            grid-template-columns: 1fr;
          }

          .swp-hero-content {
            padding: 75px 0 90px;
          }

          .swp-hero-text h1 {
            font-size: 43px;
          }

          .swp-hero-image img {
            height: 320px;
          }

          .swp-about-grid {
            gap: 45px;
          }

          .swp-about-image img {
            height: 340px;
          }

          .swp-product-grid {
            grid-template-columns: 1fr;
          }

          .swp-app-grid {
            grid-template-columns: 1fr;
          }

          .swp-cta-content {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .swp-feature-grid {
            grid-template-columns: 1fr;
          }

          .swp-hero-text h1 {
            font-size: 36px;
          }

          .swp-hero-points {
            gap: 12px;
          }

          .swp-floating-box {
            left: 0;
            padding: 12px;
          }

          .swp-product-image {
            height: 250px;
          }

          .swp-product-info {
            padding: 22px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .swp-page *,
          .swp-page *::before,
          .swp-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <main className="swp-page">

        {/* HERO SECTION */}

        <section className="swp-hero">
          <div className="swp-hero-orb"></div>

          <div className="swp-container swp-hero-content">
            <div className="swp-hero-text">
              <span className="swp-tag">
                <FaSun /> CLEAN ENERGY • SMART WATER SOLUTIONS
              </span>

              <h1>
                Solar Water
                <span>Pump Solutions</span>
              </h1>

              <p>
                Harness the power of the sun for water pumping.
                Explore solar-powered solutions for agriculture,
                irrigation and water supply applications.
              </p>

              <div className="swp-buttons">
                <a href="#swp-products" className="swp-btn">
                  Explore Products <FaArrowRight />
                </a>

                <a href="/contact" className="swp-btn swp-btn-outline">
                  Contact Us
                </a>
              </div>

              <div className="swp-hero-points">
                <span><FaCheckCircle /> Renewable Energy</span>
                <span><FaCheckCircle /> Water Solutions</span>
              </div>
            </div>

            <div className="swp-hero-image">
              <img src={pump1} alt="Solar water pump system" />

              <div className="swp-floating-box">
                <div className="swp-floating-icon">
                  <FaWater />
                </div>
                <div>
                  <strong>Solar Water Pumping</strong>
                  <small>Powered by Clean Energy</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}

        <section className="swp-section">
          <div className="swp-container swp-about-grid">

            <div className="swp-about-image swp-reveal">
              <img src={pump2} alt="Solar powered water pumping solution" />

              <div className="swp-image-label">
                <FaLeaf />
                Sustainable Water Solutions
              </div>
            </div>

            <div className="swp-about-content swp-reveal">
              <span className="swp-tag">
                ABOUT OUR SOLUTIONS
              </span>

              <h2>
                Powering Water.
                <span> Growing Tomorrow.</span>
              </h2>

              <p>
                ARTSUM INFRATECH PRIVATE LIMITED presents solar
                water pumping solutions that use solar energy
                to support water pumping requirements.
              </p>

              <p>
                These solutions can support agricultural irrigation,
                water supply and suitable project applications.
                System selection depends on site conditions and
                project requirements.
              </p>

              <div className="swp-checks">
                <div><FaCheckCircle /> Solar energy based operation</div>
                <div><FaCheckCircle /> Agricultural water pumping applications</div>
                <div><FaCheckCircle /> Renewable energy focused solutions</div>
                <div><FaCheckCircle /> Project-specific system selection</div>
              </div>
            </div>

          </div>
        </section>

        {/* FEATURES */}

        <section className="swp-features swp-section">
          <div className="swp-container">

            <div className="swp-heading swp-reveal">
              <span className="swp-tag">
                WHY SOLAR WATER PUMP
              </span>

              <h2>
                Smart Features. <span>Clean Energy.</span>
              </h2>

              <p>
                Solar-powered pumping solutions designed around
                practical water management needs.
              </p>
            </div>

            <div className="swp-feature-grid">
              {pumpFeatures.map((item, index) => (
                <div
                  className="swp-feature-card swp-reveal"
                  key={item.title}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="swp-feature-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* PRODUCT SHOWCASE */}

        <section className="swp-section" id="swp-products">
          <div className="swp-container">

            <div className="swp-heading swp-reveal">
              <span className="swp-tag">
                OUR SOLAR PUMP PRODUCTS
              </span>

              <h2>
                Explore Our <span>Solutions</span>
              </h2>

              <p>
                Discover our solar water pump product visuals
                and connect with our team for project requirements.
              </p>
            </div>

            <div className="swp-product-grid">

              <div className="swp-product-card swp-reveal">
                <div className="swp-product-image">
                  <img src={pump1} alt="Solar water pump product one" />
                </div>

                <div className="swp-product-info">
                  <span className="swp-product-label">
                    SOLAR PUMP SOLUTION 01
                  </span>

                  <h3>Solar Water Pump System</h3>

                  <p>
                    Solar-powered water pumping solution for
                    suitable agricultural and water supply needs.
                  </p>
                </div>
              </div>

              <div className="swp-product-card swp-reveal">
                <div className="swp-product-image">
                  <img src={pump2} alt="Solar water pump product two" />
                </div>

                <div className="swp-product-info">
                  <span className="swp-product-label">
                    SOLAR PUMP SOLUTION 02
                  </span>

                  <h3>Solar Pumping Application</h3>

                  <p>
                    A renewable-energy-based pumping option
                    for project-specific water requirements.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* APPLICATIONS */}

        <section className="swp-applications swp-section">
          <div className="swp-container">

            <div className="swp-heading swp-reveal">
              <span className="swp-tag">
                APPLICATION AREAS
              </span>

              <h2>
                Where Solar Pumps <span>Make a Difference</span>
              </h2>

              <p>
                Solar water pumping solutions for a range of
                suitable applications.
              </p>
            </div>

            <div className="swp-app-grid">
              {applications.map((item, index) => (
                <div
                  className="swp-app-card swp-reveal"
                  key={item.title}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <div className="swp-app-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}

        <section className="swp-cta">
          <div className="swp-container swp-cta-content swp-reveal">
            <div>
              <span className="swp-tag">
                LET'S POWER A BETTER TOMORROW
              </span>

              <h2>Harness the Sun. Empower Every Drop.</h2>

              <p>
                Connect with ARTSUM INFRATECH PRIVATE LIMITED
                for solar water pumping enquiries and project discussions.
              </p>
            </div>

            <a href="/contact" className="swp-btn">
              Contact Our Team <FaArrowRight />
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
