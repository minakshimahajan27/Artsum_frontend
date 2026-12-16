import React from "react";
import {
  FaBullseye,
  FaEye,
  FaLeaf,
  FaHandshake,
  FaAward,
  FaLightbulb,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

export default function MissionVision() {
  const coreValues = [
    {
      icon: <FaAward />,
      title: "Engineering Precision",
      desc: "Delivering every infrastructure and solar project with strict adherence to technical standards and durability.",
    },
    {
      icon: <FaLeaf />,
      title: "Green Sustainability",
      desc: "Promoting clean renewable energy and eco-friendly construction practices to reduce carbon footprints.",
    },
    {
      icon: <FaHandshake />,
      title: "Client Integrity",
      desc: "Building long-term trust through transparent pricing, honest communication, and ethical business conduct.",
    },
    {
      icon: <FaLightbulb />,
      title: "Modern Innovation",
      desc: "Adopting high-efficiency solar technologies, superior electrical products, and modern civil methods.",
    },
  ];

  return (
    <div className="artsum-mv">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .artsum-mv {
          --brand-green: #176B3A;
          --brand-green-dark: #183B2B;
          --brand-green-light: #258348;
          --brand-accent: #80B85B;
          --brand-soft: #EAF4EB;
          --surface-bg: #F7F9F5;

          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #294C37;
          background: #FFFFFF;
          padding: 85px 0;
          overflow-x: hidden;
        }

        .artsum-mv * {
          box-sizing: border-box;
        }

        .artsum-mv .section-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 16px;
          border-radius: 999px;
          background: #EAF4EB;
          color: #176B3A;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .artsum-mv .section-heading {
          color: #183B2B;
          font-size: clamp(28px, 3.6vw, 38px);
          font-weight: 800;
          line-height: 1.2;
          margin-top: 14px;
          margin-bottom: 14px;
        }

        .artsum-mv .section-heading span {
          color: #258348;
        }

        .artsum-mv .center-line {
          height: 5px;
          width: 68px;
          background: linear-gradient(90deg, #176B3A, #80B85B);
          border-radius: 20px;
          margin: 0 auto 20px;
        }

        .artsum-mv .section-subtitle {
          color: #68756D;
          font-size: 15px;
          max-width: 620px;
          margin: auto;
          line-height: 1.8;
        }

        /* MISSION & VISION CARDS */
        .artsum-mv .mv-card {
          background: #FFFFFF;
          border-radius: 22px;
          border: 1px solid #E1ECE3;
          padding: 36px 32px;
          height: 100%;
          position: relative;
          overflow: hidden;
          box-shadow: 0 15px 38px -12px rgba(23, 107, 58, 0.10);
          transition: all 0.35s ease;
        }

        .artsum-mv .mv-card:hover {
          transform: translateY(-6px);
          border-color: #258348;
          box-shadow: 0 22px 45px -12px rgba(23, 107, 58, 0.16);
        }

        .artsum-mv .mv-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: linear-gradient(90deg, #176B3A, #80B85B);
        }

        /* Vision Card Highlight Variant */
        .artsum-mv .mv-card.vision-highlight {
          background: linear-gradient(145deg, #104D2B 0%, #176B3A 65%, #1E7A44 100%);
          color: #FFFFFF;
          border: none;
        }

        .artsum-mv .mv-card.vision-highlight::before {
          background: #80B85B;
        }

        .artsum-mv .mv-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .artsum-mv .mv-icon {
          width: 60px;
          height: 60px;
          border-radius: 16px;
          background: #EAF4EB;
          color: #176B3A;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          flex-shrink: 0;
        }

        .artsum-mv .vision-highlight .mv-icon {
          background: rgba(255, 255, 255, 0.14);
          color: #C5E6B0;
          border: 1px solid rgba(255, 255, 255, 0.25);
        }

        .artsum-mv .mv-header h3 {
          font-size: 24px;
          font-weight: 800;
          margin: 0 0 4px;
          color: #183B2B;
        }

        .artsum-mv .vision-highlight .mv-header h3 {
          color: #FFFFFF;
        }

        .artsum-mv .mv-header span {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #258348;
        }

        .artsum-mv .vision-highlight .mv-header span {
          color: #C5E6B0;
        }

        .artsum-mv .mv-desc {
          font-size: 15px;
          line-height: 1.85;
          color: #68756D;
          margin-bottom: 22px;
        }

        .artsum-mv .vision-highlight .mv-desc {
          color: #E1ECE3;
        }

        .artsum-mv .mv-points {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .artsum-mv .mv-points li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13.5px;
          font-weight: 600;
          color: #183B2B;
        }

        .artsum-mv .mv-points li svg {
          color: #258348;
          font-size: 15px;
          flex-shrink: 0;
        }

        .artsum-mv .vision-highlight .mv-points li {
          color: #FFFFFF;
        }

        .artsum-mv .vision-highlight .mv-points li svg {
          color: #80B85B;
        }

        /* CORE VALUES STRIP */
        .artsum-mv .values-wrapper {
          margin-top: 65px;
          padding: 45px 35px;
          background: #F7F9F5;
          border-radius: 24px;
          border: 1px solid #E1ECE3;
        }

        .artsum-mv .values-title {
          text-align: center;
          margin-bottom: 35px;
        }

        .artsum-mv .values-title h4 {
          font-size: 24px;
          font-weight: 800;
          color: #183B2B;
          margin-bottom: 6px;
        }

        .artsum-mv .values-title p {
          color: #68756D;
          font-size: 14px;
          margin: 0;
        }

        .artsum-mv .value-box {
          background: #FFFFFF;
          border: 1px solid #E1ECE3;
          border-radius: 18px;
          padding: 24px 20px;
          height: 100%;
          transition: all 0.3s ease;
        }

        .artsum-mv .value-box:hover {
          transform: translateY(-5px);
          border-color: #258348;
          box-shadow: 0 12px 26px rgba(23, 107, 58, 0.08);
        }

        .artsum-mv .value-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: #EAF4EB;
          color: #176B3A;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          margin-bottom: 16px;
          transition: all 0.3s ease;
        }

        .artsum-mv .value-box:hover .value-icon {
          background: #176B3A;
          color: #FFFFFF;
        }

        .artsum-mv .value-box h5 {
          font-size: 17px;
          font-weight: 800;
          color: #183B2B;
          margin-bottom: 8px;
        }

        .artsum-mv .value-box p {
          font-size: 13.5px;
          color: #68756D;
          line-height: 1.7;
          margin: 0;
        }

        @media (max-width: 768px) {
          .artsum-mv {
            padding: 55px 0;
          }

          .artsum-mv .mv-card {
            padding: 26px 22px;
          }

          .artsum-mv .values-wrapper {
            padding: 30px 20px;
            margin-top: 45px;
          }
        }
      `}</style>

      <div className="container">
        {/* SECTION HEADER */}
        <div className="text-center mb-5">
          <span className="section-pill">
            <FaShieldAlt /> PURPOSE & DIRECTION
          </span>
          <h2 className="section-heading">
            Our Mission, <span>Vision & Values</span>
          </h2>
          <div className="center-line"></div>
          <p className="section-subtitle">
            Guided by engineering excellence and environmental responsibility,
            ARTSUM INFRATECH PRIVATE LIMITED strives to build resilient
            infrastructure and sustainable energy systems.
          </p>
        </div>

        {/* MISSION & VISION 2-COLUMN CARDS */}
        <div className="row g-4">
          {/* OUR MISSION */}
          <div className="col-lg-6">
            <div className="mv-card">
              <div className="mv-header">
                <div className="mv-icon">
                  <FaBullseye />
                </div>
                <div>
                  <span>What Drives Us Today</span>
                  <h3>Our Mission</h3>
                </div>
              </div>

              <p className="mv-desc">
                To deliver high-precision civil infrastructure, reliable
                electrical products, and cost-effective solar energy solutions
                that empower industries, agriculture, and communities across
                India while maintaining uncompromised quality and safety.
              </p>

              <ul className="mv-points">
                <li>
                  <FaCheckCircle />
                  <span>Execute civil & road projects with timely precision</span>
                </li>
                <li>
                  <FaCheckCircle />
                  <span>Supply durable solar pumps, cables & winding wires</span>
                </li>
                <li>
                  <FaCheckCircle />
                  <span>Ensure 100% client satisfaction & regulatory compliance</span>
                </li>
              </ul>
            </div>
          </div>

          {/* OUR VISION */}
          <div className="col-lg-6">
            <div className="mv-card vision-highlight">
              <div className="mv-header">
                <div className="mv-icon">
                  <FaEye />
                </div>
                <div>
                  <span>Where We Are Headed</span>
                  <h3>Our Vision</h3>
                </div>
              </div>

              <p className="mv-desc">
                To become a trusted national leader in sustainable
                infrastructure development and clean renewable energy —
                creating a greener, energy-independent future powered by
                innovative engineering and enduring craftsmanship.
              </p>

              <ul className="mv-points">
                <li>
                  <FaCheckCircle />
                  <span>Accelerate clean solar adoption in rural & urban India</span>
                </li>
                <li>
                  <FaCheckCircle />
                  <span>Set benchmarks in eco-conscious civil engineering</span>
                </li>
                <li>
                  <FaCheckCircle />
                  <span>Build long-lasting value for partners & society</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CORE VALUES SECTION */}
        <div className="values-wrapper">
          <div className="values-title">
            <h4>Our Core Principles</h4>
            <p>The foundational pillars behind every project and product we deliver</p>
          </div>

          <div className="row g-4">
            {coreValues.map((val, idx) => (
              <div className="col-lg-3 col-md-6" key={idx}>
                <div className="value-box">
                  <div className="value-icon">{val.icon}</div>
                  <h5>{val.title}</h5>
                  <p>{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}