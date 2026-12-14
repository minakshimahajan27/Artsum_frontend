
import React from "react";
import {
  FaCog,
  FaShieldAlt,
  FaUsers,
  FaIndustry,
  FaAward,
  FaLayerGroup,
  FaLeaf,
  FaCheckCircle
} from "react-icons/fa";

import about1 from "../image/about1.png";
import about2 from "../image/about2.png";
import about3 from "../image/about3.png";
import bgImage from "../image/bgiamge.png";

export default function Mission() {

  const focus = [
    {
      icon: <FaLayerGroup />,
      title: "Quality Wires",
      text: "Manufacturing durable and precise wire products as per industry standards."
    },
    {
      icon: <FaCog />,
      title: "Advanced Technology",
      text: "Using modern machinery for consistent quality and better efficiency."
    },
    {
      icon: <FaShieldAlt />,
      title: "Reliability",
      text: "Delivering products that meet application and performance needs."
    },
    {
      icon: <FaUsers />,
      title: "Customer Satisfaction",
      text: "Ensuring timely supply, consistent quality and long-term association."
    }
  ];

  const strengths = [
    {
      icon: <FaIndustry />,
      title: "In-house",
      text: "Manufacturing"
    },
    {
      icon: <FaAward />,
      title: "Quality",
      text: "Control"
    },
    {
      icon: <FaLayerGroup />,
      title: "Custom",
      text: "Wire Solutions"
    },
    {
      icon: <FaLeaf />,
      title: "Responsible",
      text: "& Sustainable Practices"
    }
  ];

  return (
    <div className="artsum-mission">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .artsum-mission {
          --green: #176B3A;
          --dark-green: #183B2B;
          --light-green: #258348;
          --accent-green: #80B85B;
          --soft-green: #EAF4EB;
          --surface: #F7F9F5;

          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #294C37;
          background: #FFFFFF;
          overflow-x: hidden;
        }

        .artsum-mission * {
          box-sizing: border-box;
        }

        /* HERO SECTION */

        .artsum-mission .mission-hero {
          position: relative;
          padding: 80px 0 70px;
          background:
            radial-gradient(circle at 90% 10%, rgba(128,184,91,0.15), transparent 45%),
            linear-gradient(180deg, #F7F9F5 0%, #FFFFFF 100%);
        }

        .artsum-mission .mission-tag {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 18px;
          background: #EAF4EB;
          border: 1px solid #D5E8D7;
          border-radius: 999px;
          color: #176B3A;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .artsum-mission .mission-tag svg {
          font-size: 16px;
          animation: spinSlow 10s linear infinite;
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .artsum-mission .mission-title {
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 800;
          color: #183B2B;
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin: 22px 0 18px;
        }

        .artsum-mission .mission-title span {
          color: #258348;
        }

        .artsum-mission .mission-line {
          height: 5px;
          width: 72px;
          border-radius: 10px;
          background: linear-gradient(90deg, #176B3A, #80B85B);
          margin-bottom: 24px;
        }

        .artsum-mission .mission-description {
          font-size: 15px;
          line-height: 1.9;
          color: #68756D;
          max-width: 530px;
          font-weight: 400;
          margin: 0;
        }

        /* HERO IMAGE */

        .artsum-mission .hero-img-wrapper {
          position: relative;
          padding: 12px;
        }

        .artsum-mission .hero-img-wrapper::before {
          content: "";
          position: absolute;
          top: 0;
          right: 0;
          width: 75%;
          height: 85%;
          background: linear-gradient(
            135deg,
            rgba(23,107,58,0.14),
            rgba(128,184,91,0.08)
          );
          border-radius: 28px;
          z-index: 0;
        }

        .artsum-mission .mission-hero-img {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 390px;
          object-fit: cover;
          object-position: center;
          border-radius: 24px;
          box-shadow: 0 24px 48px -12px rgba(23,107,58,0.15);
          border: 4px solid #FFFFFF;
        }

        .artsum-mission .hero-floating-badge {
          position: absolute;
          bottom: -10px;
          left: 0;
          z-index: 2;
          background: #176B3A;
          color: #FFFFFF;
          padding: 14px 22px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 30px rgba(23,107,58,0.20);
        }

        .artsum-mission .hero-floating-badge svg {
          color: #C5E6B0;
          font-size: 24px;
        }

        .artsum-mission .hero-floating-badge span {
          font-size: 13px;
          font-weight: 600;
          line-height: 1.5;
        }

        /* MANUFACTURING FOCUS */

        .artsum-mission .mission-focus {
          padding: 75px 0 85px;
          background: #F7F9F5;
          border-top: 1px solid #E1ECE3;
          border-bottom: 1px solid #E1ECE3;
        }

        .artsum-mission .mission-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        .artsum-mission .mission-heading h2 {
          font-size: clamp(28px, 3.5vw, 38px);
          font-weight: 800;
          color: #183B2B;
          letter-spacing: -0.02em;
        }

        .artsum-mission .mission-heading h2 span {
          color: #258348;
        }

        .artsum-mission .mission-heading .mission-line {
          width: 64px;
          margin: 14px auto 0;
        }

        /* FOCUS CARDS */

        .artsum-mission .focus-card {
          height: 100%;
          padding: 30px 24px;
          text-align: left;
          background: #FFFFFF;
          border: 1px solid #E1ECE3;
          border-radius: 18px;
          box-shadow: 0 4px 20px rgba(23,107,58,0.04);
          transition: all 0.35s ease;
          position: relative;
          overflow: hidden;
        }

        .artsum-mission .focus-card::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, #176B3A, #80B85B);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
        }

        .artsum-mission .focus-card:hover {
          transform: translateY(-8px);
          border-color: #258348;
          box-shadow: 0 15px 35px rgba(23,107,58,0.10);
        }

        .artsum-mission .focus-card:hover::after {
          transform: scaleX(1);
        }

        .artsum-mission .focus-icon {
          width: 58px;
          height: 58px;
          border-radius: 15px;
          background: #EAF4EB;
          color: #258348;
          font-size: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          transition: all 0.3s ease;
        }

        .artsum-mission .focus-card:hover .focus-icon {
          background: #176B3A;
          color: #FFFFFF;
          transform: scale(1.05);
        }

        .artsum-mission .focus-card h3 {
          color: #183B2B;
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .artsum-mission .focus-card p {
          color: #68756D;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        /* CORE STRENGTHS WITH BACKGROUND IMAGE */

        .artsum-mission .mission-strength {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 80px 0;
          color: #FFFFFF;
          background: #176B3A;
        }

        /* BLURRED BACKGROUND IMAGE */

        .artsum-mission .mission-strength::before {
          content: "";
          position: absolute;
          inset: -8px;
          z-index: -2;

          background-image: url(${bgImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

        
       
        }

        /* GREEN OVERLAY */

        .artsum-mission .mission-strength::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;

          background: linear-gradient(
            135deg,
            rgba(16, 77, 43, 0.78),
            rgba(23, 107, 58, 0.72),
            rgba(37, 131, 72, 0.80)
          );
        }

        .artsum-mission .mission-strength .container {
          position: relative;
          z-index: 2;
        }

        .artsum-mission .strength-title {
          text-align: center;
          font-size: clamp(28px, 3.5vw, 38px);
          font-weight: 800;
          color: #FFFFFF;
          letter-spacing: -0.02em;
          margin-bottom: 48px;
        }

        .artsum-mission .strength-title span {
          color: #C5E6B0;
        }

        .artsum-mission .strength-layout {
          display: flex;
          align-items: center;
          gap: 36px;
        }

        .artsum-mission .strength-image-box {
          position: relative;
          flex-shrink: 0;
        }

        .artsum-mission .strength-image {
          width: 220px;
          height: 220px;
          object-fit: cover;
          border-radius: 50%;
          border: 4px solid rgba(197,230,176,0.8);
          box-shadow: 0 0 0 10px rgba(255,255,255,0.07),
                      0 20px 40px rgba(0,0,0,0.20);
        }

        .artsum-mission .strength-item {
          text-align: center;
          height: 100%;
          padding: 26px 16px;
          background: rgba(255,255,255,0.09);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 18px;
          transition: all 0.3s ease;
        }

        .artsum-mission .strength-item:hover {
          background: rgba(255,255,255,0.16);
          border-color: #C5E6B0;
          transform: translateY(-5px);
        }

        .artsum-mission .strength-icon {
          font-size: 32px;
          color: #C5E6B0;
          margin-bottom: 14px;
        }

        .artsum-mission .strength-item h4 {
          font-size: 17px;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 4px;
        }

        .artsum-mission .strength-item p {
          font-size: 13px;
          color: #E1ECE3;
          margin: 0;
        }

        /* BOTTOM BANNER */

        .artsum-mission .mission-bottom-wrapper {
          padding: 60px 15px;
          background: #FFFFFF;
        }

        .artsum-mission .mission-bottom {
          max-width: 1140px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          background: #F7F9F5;
          border: 1px solid #E1ECE3;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 12px 30px rgba(23,107,58,0.07);
        }

        .artsum-mission .mission-bottom-content {
          display: flex;
          align-items: center;
          gap: 22px;
          padding: 32px 20px 32px 42px;
          flex: 1;
        }

        .artsum-mission .mission-bottom-icon-box {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          background: #176B3A;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          flex-shrink: 0;
          box-shadow: 0 10px 20px rgba(23,107,58,0.20);
        }

        .artsum-mission .mission-bottom h3 {
          color: #183B2B;
          font-size: clamp(20px, 2.4vw, 26px);
          font-weight: 800;
          line-height: 1.4;
          margin: 0;
        }

        .artsum-mission .mission-bottom h3 span {
          color: #258348;
        }

        .artsum-mission .mission-bottom-img {
          width: 40%;
          height: 185px;
          object-fit: cover;
          object-position: center;
          clip-path: polygon(12% 0, 100% 0, 100% 100%, 0% 100%);
        }

        /* TABLET */

        @media(max-width: 991px) {
          .artsum-mission .mission-hero {
            padding: 55px 0;
          }

          .artsum-mission .mission-hero-img {
            height: 320px;
            margin-top: 20px;
          }

          .artsum-mission .strength-layout {
            flex-direction: column;
          }

          .artsum-mission .strength-image {
            width: 185px;
            height: 185px;
          }

          .artsum-mission .mission-bottom-content {
            padding: 25px;
          }
        }

        /* MOBILE */

        @media(max-width: 767px) {

          .artsum-mission .mission-hero {
            padding: 40px 10px 50px;
          }

          .artsum-mission .mission-title {
            font-size: 32px;
          }

          .artsum-mission .mission-description {
            font-size: 14px;
          }

          .artsum-mission .mission-hero-img {
            height: 240px;
            border-radius: 18px;
          }

          .artsum-mission .hero-floating-badge {
            padding: 10px 16px;
            bottom: -5px;
            left: 8px;
          }

          .artsum-mission .hero-floating-badge span {
            font-size: 12px;
          }

          .artsum-mission .mission-focus {
            padding: 50px 10px;
          }

          .artsum-mission .mission-heading {
            margin-bottom: 30px;
          }

          .artsum-mission .focus-card {
            padding: 22px 12px;
            text-align: center;
          }

          .artsum-mission .focus-icon {
            margin: 0 auto 16px;
            width: 48px;
            height: 48px;
            font-size: 21px;
          }

          .artsum-mission .focus-card h3 {
            font-size: 15px;
          }

          .artsum-mission .focus-card p {
            font-size: 12px;
          }

          .artsum-mission .mission-strength {
            padding: 55px 10px;
          }

          .artsum-mission .mission-strength::before {
            background-position: center;
            filter: blur(5px);
          }

          .artsum-mission .strength-item {
            padding: 20px 10px;
          }

          .artsum-mission .strength-item h4 {
            font-size: 15px;
          }

          .artsum-mission .strength-item p {
            font-size: 12px;
          }

          .artsum-mission .mission-bottom-wrapper {
            padding: 40px 15px;
          }

          .artsum-mission .mission-bottom {
            flex-direction: column;
            text-align: center;
          }

          .artsum-mission .mission-bottom-content {
            flex-direction: column;
            padding: 28px 20px 15px;
          }

          .artsum-mission .mission-bottom-img {
            width: 100%;
            height: 150px;
            clip-path: none;
          }
        }

      `}</style>

      {/* HERO SECTION */}

      <section className="mission-hero">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <div className="mission-tag">
                <FaCog />
                OUR MISSION
              </div>

              <h1 className="mission-title">
                Precision Wires Built for{" "}
                <span>Lasting Performance</span>
              </h1>

              <div className="mission-line"></div>

              <p className="mission-description">
                To manufacture high-quality industrial wires and wire products
                with a focus on quality, reliability and customer satisfaction,
                while adopting modern technology and responsible practices.
              </p>

            </div>

            <div className="col-lg-6">

              <div className="hero-img-wrapper">

                <img
                  src={about1}
                  alt="White wire coils in manufacturing factory"
                  className="mission-hero-img"
                />

                <div className="hero-floating-badge">
                  <FaCheckCircle />
                  <span>
                    ISO Standard Quality &<br />
                    Precision Manufacturing
                  </span>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* MANUFACTURING FOCUS */}

      <section className="mission-focus">
        <div className="container">

          <div className="mission-heading">
            <h2>
              Our Manufacturing <span>Focus</span>
            </h2>

            <div className="mission-line"></div>
          </div>

          <div className="row g-4">

            {focus.map((item, index) => (
              <div className="col-6 col-lg-3" key={index}>

                <div className="focus-card">
                  <div className="focus-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CORE STRENGTHS */}

      <section className="mission-strength">
        <div className="container">

          <h2 className="strength-title">
            Our Core <span>Strengths</span>
          </h2>

          <div className="strength-layout">

            <div className="strength-image-box">

              <img
                src={about2}
                alt="White wire coil product"
                className="strength-image"
              />

            </div>

            <div className="row flex-grow-1 g-3 w-100">

              {strengths.map((item, index) => (
                <div className="col-6 col-lg-3" key={index}>

                  <div className="strength-item">
                    <div className="strength-icon">{item.icon}</div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM BANNER */}

      <div className="mission-bottom-wrapper">

        <section className="mission-bottom">

          <div className="mission-bottom-content">

            <div className="mission-bottom-icon-box">
              <FaLayerGroup />
            </div>

            <h3>
              Delivering Strong, Reliable and{" "}
              <span>High-Quality Wire Solutions.</span>
            </h3>

          </div>

          <img
            src={about3}
            alt="White insulated copper wires"
            className="mission-bottom-img"
          />

        </section>

      </div>

    </div>
  );
}
