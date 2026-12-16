
import React from "react";
import {
  FaSolarPanel,
  FaBolt,
  FaWater,
  FaIndustry,
  FaArrowRight,
  FaCheckCircle
} from "react-icons/fa";

import solar1 from "../image/solar1.png";
import pump1 from "../image/pump1.png";
import cable1 from "../image/cable1.png";
import windingwire1 from "../image/about1.png";

export default function Solution() {
  const solutions = [
    {
      id: 1,
      title: "Solar Energy Solutions",
      subtitle: "Clean Energy for a Better Future",
      description:
        "Reliable solar energy solutions designed to support sustainable power generation for residential, commercial and industrial requirements.",
      image: solar1,
      icon: <FaSolarPanel />,
      link: "/products/solar-transmission",
      features: ["Solar Power Systems", "Solar Transmission", "Energy Solutions"]
    },
    {
      id: 2,
      title: "Solar Water Pump Solutions",
      subtitle: "Efficient Water Management",
      description:
        "Solar-powered water pumping solutions designed for agricultural, rural and industrial water requirements.",
      image: pump1,
      icon: <FaWater />,
      link: "/products/solar-water-pump",
      features: ["Solar Water Pumps", "Agricultural Applications", "Power Saving"]
    },
    {
      id: 3,
      title: "Armoured Cable Solutions",
      subtitle: "Strength You Can Depend On",
      description:
        "Armoured cable solutions for dependable electrical power distribution across industrial and infrastructure applications.",
      image: cable1,
      icon: <FaBolt />,
      link: "/products/armoured-cable",
      features: ["Power Cables", "Industrial Applications", "Reliable Performance"]
    },
    {
      id: 4,
      title: "Winding Wire Solutions",
      subtitle: "Precision for Electrical Applications",
      description:
        "Winding wire solutions for electrical and industrial applications, supporting a wide range of equipment requirements.",
      image: windingwire1,
      icon: <FaIndustry />,
      link: "/products/winding-wire",
      features: ["Electrical Applications", "Industrial Use", "Quality Focus"]
    }
  ];

  return (
    <div className="solution-page">

      {/* HERO SECTION */}
      <section className="solution-hero">
        <div className="solution-hero-overlay"></div>
        <div className="container solution-hero-content">
          <span className="solution-tag">ARTSUM INFRATECH PRIVATE LIMITED</span>
          <h1>
            Our <span>Solutions</span>
          </h1>
          <p>
            Delivering reliable energy, electrical and industrial solutions
            to support a smarter and sustainable future.
          </p>
          <a href="#our-solutions" className="solution-hero-btn">
            Explore Solutions <FaArrowRight />
          </a>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="solution-intro">
        <div className="container">
          <div className="solution-intro-content">
            <span className="solution-small-title">WHAT WE OFFER</span>
            <h2>
              Integrated Solutions for
              <span> Every Requirement</span>
            </h2>
            <p>
              At Artsum Infratech Private Limited, we focus on providing
              solutions across solar energy, power transmission and
              electrical applications. Explore our key business solutions
              below.
            </p>
          </div>
        </div>
      </section>

      {/* SOLUTIONS CARDS */}
      <section className="solution-section" id="our-solutions">
        <div className="container">

          <div className="solution-heading">
            <span className="solution-small-title">OUR EXPERTISE</span>
            <h2>Explore Our Solutions</h2>
            <p>
              Discover solutions designed to support diverse project and
              industry requirements.
            </p>
          </div>

          <div className="row g-4">
            {solutions.map((item) => (
              <div className="col-lg-6 col-md-6 col-12" key={item.id}>
                <div className="solution-card">

                  <div className="solution-card-image">
                    <img src={item.image} alt={item.title} />
                    <div className="solution-card-icon">
                      {item.icon}
                    </div>
                  </div>

                  <div className="solution-card-content">
                    <span className="solution-card-subtitle">
                      {item.subtitle}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <ul>
                      {item.features.map((feature, index) => (
                        <li key={index}>
                          <FaCheckCircle />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <a href={item.link} className="solution-link">
                      Explore More <FaArrowRight />
                    </a>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="solution-cta">
        <div className="container">
          <div className="solution-cta-content">
            <span>LET'S BUILD A BETTER FUTURE</span>
            <h2>
              Looking for the Right Solution
              for Your Project?
            </h2>
            <p>
              Connect with our team to discuss your project requirements.
            </p>
            <a href="/contact" className="solution-cta-btn">
              Contact Us <FaArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* CSS */}
      <style>{`
        .solution-page {
          font-family: Arial, sans-serif;
          color: #19352c;
          overflow: hidden;
        }

        .solution-hero {
          min-height: 430px;
          display: flex;
          align-items: center;
          position: relative;
          background:
            linear-gradient(90deg, rgba(5, 38, 27, .94), rgba(10, 75, 49, .70)),
            url(${solar1}) center/cover no-repeat;
        }

        .solution-hero-content {
          position: relative;
          z-index: 2;
          padding-top: 75px;
          padding-bottom: 75px;
          color: #fff;
        }

        .solution-tag,
        .solution-small-title {
          color: #79c942;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .solution-hero h1 {
          font-size: clamp(42px, 6vw, 68px);
          font-weight: 800;
          margin: 18px 0;
        }

        .solution-hero h1 span {
          color: #8bd64d;
        }

        .solution-hero p {
          max-width: 650px;
          font-size: 17px;
          line-height: 1.8;
          color: #e4eee8;
        }

        .solution-hero-btn,
        .solution-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 20px;
          padding: 14px 25px;
          background: #82c943;
          color: #123c2b;
          text-decoration: none;
          font-weight: 700;
          border-radius: 5px;
          transition: .3s;
        }

        .solution-hero-btn:hover,
        .solution-cta-btn:hover {
          background: #fff;
          color: #174c35;
          transform: translateY(-3px);
        }

        .solution-intro {
          padding: 75px 0 45px;
          text-align: center;
        }

        .solution-intro-content {
          max-width: 800px;
          margin: auto;
        }

        .solution-intro h2,
        .solution-heading h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          margin: 15px 0;
          color: #173d2e;
        }

        .solution-intro h2 span {
          color: #64ad37;
        }

        .solution-intro p,
        .solution-heading p {
          color: #68776f;
          font-size: 16px;
          line-height: 1.8;
        }

        .solution-section {
          padding: 55px 0 85px;
          background: #f5f8f5;
        }

        .solution-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 45px;
        }

        .solution-card {
          height: 100%;
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 30px rgba(20, 65, 42, .08);
          transition: .35s;
          border: 1px solid #e7eee8;
        }

        .solution-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(20, 65, 42, .15);
        }

        .solution-card-image {
          height: 260px;
          position: relative;
          overflow: hidden;
          background: #eaf1e9;
        }

        .solution-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: .5s;
        }

        .solution-card:hover .solution-card-image img {
          transform: scale(1.06);
        }

        .solution-card-icon {
          position: absolute;
          bottom: -1px;
          left: 25px;
          width: 58px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #78c442;
          color: #fff;
          font-size: 25px;
          border-radius: 10px 10px 0 0;
        }

        .solution-card-content {
          padding: 32px 28px;
        }

        .solution-card-subtitle {
          color: #69ad3d;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .solution-card-content h3 {
          margin: 12px 0;
          font-size: 24px;
          font-weight: 800;
          color: #193d2e;
        }

        .solution-card-content p {
          color: #69776f;
          line-height: 1.7;
          font-size: 14px;
        }

        .solution-card-content ul {
          list-style: none;
          padding: 0;
          margin: 20px 0;
        }

        .solution-card-content li {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 10px 0;
          font-size: 14px;
          color: #40594c;
        }

        .solution-card-content li svg {
          color: #70b83e;
        }

        .solution-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #398a3e;
          font-weight: 700;
          text-decoration: none;
          margin-top: 5px;
        }

        .solution-link:hover {
          color: #173d2e;
          gap: 15px;
        }

        .solution-cta {
          padding: 75px 0;
          background: linear-gradient(120deg, #103e2c, #17613e);
          text-align: center;
          color: #fff;
        }

        .solution-cta-content {
          max-width: 750px;
          margin: auto;
        }

        .solution-cta-content > span {
          color: #9cdd68;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .solution-cta h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          margin: 18px 0;
        }

        .solution-cta p {
          color: #d5e6dc;
          line-height: 1.8;
        }

        @media (max-width: 767px) {
          .solution-hero {
            min-height: 380px;
          }

          .solution-hero-content {
            padding-top: 60px;
            padding-bottom: 60px;
          }

          .solution-hero p {
            font-size: 15px;
          }

          .solution-intro {
            padding: 55px 0 30px;
          }

          .solution-section {
            padding: 45px 0 60px;
          }

          .solution-card-image {
            height: 220px;
          }

          .solution-card-content {
            padding: 25px 20px;
          }

          .solution-card-content h3 {
            font-size: 21px;
          }

          .solution-cta {
            padding: 55px 15px;
          }
        }
      `}</style>

    </div>
  );
}
