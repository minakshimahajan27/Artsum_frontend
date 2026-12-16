
// import React from "react";
// import {
//   FaSolarPanel,
//   FaBolt,
//   FaNetworkWired,
//   FaShieldAlt,
//   FaCheckCircle,
//   FaIndustry,
//   FaBuilding,
//   FaArrowRight,
//   FaLeaf,
//   FaTools,
//   FaLightbulb
// } from "react-icons/fa";

// export default function SolarTransmission() {
//   const features = [
//     {
//       icon: <FaNetworkWired />,
//       title: "Reliable Power Infrastructure",
//       desc: "Solutions designed to support dependable electricity transmission and distribution."
//     },
//     {
//       icon: <FaShieldAlt />,
//       title: "Safety & Reliability",
//       desc: "Focus on dependable infrastructure, quality standards and safe electrical operations."
//     },
//     {
//       icon: <FaSolarPanel />,
//       title: "Solar Integration",
//       desc: "Supporting the integration of renewable energy into modern power infrastructure."
//     },
//     {
//       icon: <FaTools />,
//       title: "Engineering Support",
//       desc: "Practical engineering-focused solutions for electrical and infrastructure requirements."
//     }
//   ];

//   const applications = [
//     {
//       icon: <FaIndustry />,
//       title: "Industrial Projects",
//       desc: "Electrical infrastructure solutions for industrial facilities."
//     },
//     {
//       icon: <FaBuilding />,
//       title: "Commercial Infrastructure",
//       desc: "Power infrastructure requirements for commercial developments."
//     },
//     {
//       icon: <FaLeaf />,
//       title: "Renewable Energy",
//       desc: "Infrastructure supporting solar and renewable energy projects."
//     }
//   ];

//   return (
//     <main className="solar-transmission">

//       {/* HERO SECTION */}
//       <section className="st-hero">
//         <div className="container">
//           <div className="row align-items-center g-5">

//             <div className="col-lg-7">
//               <span className="st-tag">
//                 <FaBolt /> POWERING CONNECTIVITY
//               </span>

//               <h1>
//                 Solar & Power
//                 <span> Transmission</span>
//                 Solutions
//               </h1>

//               <p>
//                 Supporting modern electrical infrastructure with
//                 dependable engineering solutions for power
//                 transmission, distribution and renewable energy
//                 integration.
//               </p>

//               <a href="/contact" className="st-button">
//                 Discuss Your Project <FaArrowRight />
//               </a>

//               <div className="st-trust">
//                 <span><FaCheckCircle /> Quality Focus</span>
//                 <span><FaCheckCircle /> Reliable Solutions</span>
//                 <span><FaCheckCircle /> Customer Commitment</span>
//               </div>
//             </div>

//             <div className="col-lg-5">
//               <div className="st-hero-visual">
//                 <img
//                   src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1000&q=85"
//                   alt="Electrical power transmission infrastructure"
//                 />
//                 <div className="st-image-caption">
//                   <FaBolt />
//                   <div>
//                     <strong>Powering Progress</strong>
//                     <small>Infrastructure for tomorrow</small>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* INTRODUCTION */}
//       <section className="st-intro">
//         <div className="container">
//           <div className="row align-items-center g-5">

//             <div className="col-lg-5">
//               <div className="st-intro-image">
//                 <img
//                   src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1000&q=85"
//                   alt="Renewable energy and electrical infrastructure"
//                 />
//                 <div className="st-image-label">
//                   <FaLeaf /> Sustainable Energy Future
//                 </div>
//               </div>
//             </div>

//             <div className="col-lg-7">
//               <span className="st-eyebrow">ABOUT OUR SOLUTIONS</span>

//               <h2>
//                 Connecting Energy
//                 <span> With Reliability</span>
//               </h2>

//               <div className="st-divider"></div>

//               <p>
//                 ARTSUM INFRATECH PRIVATE LIMITED focuses on
//                 industrial, electrical and renewable energy-related
//                 solutions. Our approach emphasizes quality,
//                 dependable performance and customer requirements.
//               </p>

//               <p>
//                 We aim to support modern power infrastructure and
//                 solar energy development through practical,
//                 engineering-oriented solutions.
//               </p>

//               <div className="st-check-list">
//                 <span><FaCheckCircle /> Quality-oriented approach</span>
//                 <span><FaCheckCircle /> Customer-focused solutions</span>
//                 <span><FaCheckCircle /> Commitment to reliability</span>
//                 <span><FaCheckCircle /> Sustainable energy focus</span>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section className="st-features">
//         <div className="container">

//           <div className="st-section-heading text-center">
//             <span className="st-eyebrow">OUR CAPABILITIES</span>
//             <h2>
//               Solutions Built Around
//               <span> Your Requirements</span>
//             </h2>
//             <p>
//               Our approach combines quality, engineering focus
//               and dependable infrastructure solutions.
//             </p>
//           </div>

//           <div className="row g-4">
//             {features.map((item, index) => (
//               <div className="col-lg-3 col-md-6" key={index}>
//                 <div className="st-feature-card">
//                   <div className="st-feature-icon">{item.icon}</div>
//                   <h4>{item.title}</h4>
//                   <p>{item.desc}</p>
//                   <span className="st-feature-number">
//                     0{index + 1}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* APPLICATIONS */}
//       <section className="st-applications">
//         <div className="container">

//           <div className="st-section-heading text-center">
//             <span className="st-eyebrow">WHERE WE ADD VALUE</span>
//             <h2>
//               Areas of <span>Application</span>
//             </h2>
//             <p>
//               Supporting a wide range of electrical and
//               renewable energy infrastructure requirements.
//             </p>
//           </div>

//           <div className="row g-4">
//             {applications.map((item, index) => (
//               <div className="col-lg-4 col-md-6" key={index}>
//                 <div className="st-application-card">
//                   <div>{item.icon}</div>
//                   <h4>{item.title}</h4>
//                   <p>{item.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* CTA */}
//       <section className="st-cta">
//         <div className="container">
//           <div className="st-cta-content">
//             <span>ARTSUM INFRATECH PRIVATE LIMITED</span>
//             <h2>Let's Build a Reliable Energy Future Together.</h2>
//             <p>
//               Connect with our team to discuss your electrical,
//               solar and infrastructure requirements.
//             </p>
//             <a href="/contact">
//               Get in Touch <FaArrowRight />
//             </a>
//           </div>
//         </div>
//       </section>

//       <style>{`
//         .solar-transmission {
//           --st-green: #176b3a;
//           --st-dark: #123c29;
//           --st-accent: #80b85b;
//           --st-soft: #f3f8f2;
//           font-family: 'Plus Jakarta Sans', sans-serif;
//           color: #183b2b;
//           overflow: hidden;
//         }

//         .solar-transmission * {
//           box-sizing: border-box;
//         }

//         .st-hero {
//           padding: 85px 0;
//           background: linear-gradient(120deg, #f3f8f2, #fff);
//         }

//         .st-tag, .st-eyebrow {
//           color: var(--st-green);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: 1.7px;
//         }

//         .st-tag {
//           display: inline-flex;
//           gap: 9px;
//           align-items: center;
//           background: #e4f0e2;
//           border-radius: 30px;
//           padding: 10px 17px;
//           margin-bottom: 22px;
//         }

//         .st-hero h1 {
//           font-size: clamp(37px, 5vw, 59px);
//           font-weight: 800;
//           line-height: 1.13;
//           color: var(--st-dark);
//           margin-bottom: 22px;
//         }

//         .st-hero h1 span,
//         .st-intro h2 span,
//         .st-section-heading h2 span {
//           color: var(--st-green);
//         }

//         .st-hero p {
//           color: #68756d;
//           max-width: 570px;
//           line-height: 1.9;
//           font-size: 15px;
//         }

//         .st-button {
//           display: inline-flex;
//           gap: 13px;
//           align-items: center;
//           padding: 15px 24px;
//           background: var(--st-green);
//           color: white;
//           text-decoration: none;
//           border-radius: 5px;
//           font-size: 13px;
//           font-weight: 700;
//           margin-top: 15px;
//           transition: .3s;
//         }

//         .st-button:hover {
//           background: var(--st-dark);
//           color: white;
//           transform: translateY(-4px);
//         }

//         .st-trust {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 17px;
//           margin-top: 30px;
//         }

//         .st-trust span {
//           font-size: 11px;
//           color: #45634e;
//           font-weight: 700;
//         }

//         .st-trust svg {
//           color: var(--st-green);
//           margin-right: 5px;
//         }

//         .st-hero-visual {
//           height: 430px;
//           position: relative;
//           border-radius: 12px;
//           overflow: hidden;
//           box-shadow: 0 25px 55px rgba(15,60,35,.16);
//         }

//         .st-hero-visual img,
//         .st-intro-image img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .st-image-caption {
//           position: absolute;
//           bottom: 18px;
//           left: 18px;
//           right: 18px;
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           background: rgba(18,60,41,.91);
//           color: white;
//           padding: 17px;
//           border-radius: 8px;
//           backdrop-filter: blur(10px);
//         }

//         .st-image-caption > svg {
//           font-size: 27px;
//           color: #a9d889;
//         }

//         .st-image-caption strong,
//         .st-image-caption small {
//           display: block;
//         }

//         .st-image-caption small {
//           color: #d5e6d6;
//           margin-top: 4px;
//         }

//         .st-intro {
//           padding: 90px 0;
//           background: white;
//         }

//         .st-intro-image {
//           height: 390px;
//           position: relative;
//           border-radius: 10px;
//           overflow: hidden;
//         }

//         .st-image-label {
//           position: absolute;
//           bottom: 18px;
//           left: 18px;
//           background: white;
//           color: var(--st-green);
//           padding: 12px 17px;
//           border-radius: 5px;
//           font-size: 12px;
//           font-weight: 800;
//         }

//         .st-intro h2,
//         .st-section-heading h2 {
//           color: var(--st-dark);
//           font-size: clamp(28px, 3.5vw, 39px);
//           font-weight: 800;
//           line-height: 1.25;
//           margin: 15px 0;
//         }

//         .st-divider {
//           width: 65px;
//           height: 4px;
//           border-radius: 5px;
//           background: var(--st-accent);
//           margin: 20px 0;
//         }

//         .st-intro p {
//           color: #68756d;
//           font-size: 14px;
//           line-height: 1.9;
//         }

//         .st-check-list {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 14px;
//           margin-top: 23px;
//         }

//         .st-check-list span {
//           font-size: 12px;
//           font-weight: 700;
//           color: var(--st-dark);
//         }

//         .st-check-list svg {
//           color: var(--st-green);
//           margin-right: 7px;
//         }

//         .st-features,
//         .st-applications {
//           padding: 85px 0;
//           background: var(--st-soft);
//         }

//         .st-section-heading {
//           max-width: 680px;
//           margin: 0 auto 45px;
//         }

//         .st-section-heading p {
//           color: #68756d;
//           font-size: 14px;
//           line-height: 1.8;
//         }

//         .st-feature-card {
//           background: white;
//           border: 1px solid #e2ece2;
//           padding: 28px 23px;
//           height: 100%;
//           min-height: 260px;
//           position: relative;
//           overflow: hidden;
//           transition: .35s;
//         }

//         .st-feature-card:hover {
//           transform: translateY(-8px);
//           border-color: var(--st-accent);
//           box-shadow: 0 18px 35px rgba(23,107,58,.10);
//         }

//         .st-feature-icon {
//           width: 54px;
//           height: 54px;
//           background: #eaf4eb;
//           color: var(--st-green);
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           font-size: 23px;
//           border-radius: 12px;
//           margin-bottom: 22px;
//         }

//         .st-feature-card h4,
//         .st-application-card h4 {
//           font-size: 17px;
//           font-weight: 800;
//           color: var(--st-dark);
//           margin-bottom: 12px;
//         }

//         .st-feature-card p,
//         .st-application-card p {
//           font-size: 12.5px;
//           line-height: 1.85;
//           color: #68756d;
//         }

//         .st-feature-number {
//           position: absolute;
//           right: 15px;
//           bottom: -10px;
//           font-size: 55px;
//           font-weight: 800;
//           color: #f0f5ef;
//         }

//         .st-applications {
//           background: white;
//         }

//         .st-application-card {
//           height: 100%;
//           padding: 30px;
//           border: 1px solid #e1ece3;
//           transition: .3s;
//         }

//         .st-application-card:hover {
//           background: var(--st-soft);
//           transform: translateY(-6px);
//           border-color: var(--st-accent);
//         }

//         .st-application-card > div {
//           color: var(--st-green);
//           font-size: 30px;
//           margin-bottom: 20px;
//         }

//         .st-cta {
//           padding: 75px 0;
//           background: linear-gradient(120deg, #104d2b, #258348);
//           color: white;
//           text-align: center;
//         }

//         .st-cta-content {
//           max-width: 760px;
//           margin: auto;
//         }

//         .st-cta-content > span {
//           color: #b8df9d;
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .st-cta h2 {
//           font-size: clamp(27px, 4vw, 40px);
//           font-weight: 800;
//           margin: 18px 0;
//         }

//         .st-cta p {
//           color: #e0ede2;
//           font-size: 14px;
//           line-height: 1.8;
//         }

//         .st-cta a {
//           display: inline-flex;
//           align-items: center;
//           gap: 12px;
//           background: white;
//           color: var(--st-green);
//           text-decoration: none;
//           padding: 14px 24px;
//           margin-top: 18px;
//           border-radius: 5px;
//           font-size: 13px;
//           font-weight: 800;
//           transition: .3s;
//         }

//         .st-cta a:hover {
//           background: #dff0d7;
//           transform: translateY(-4px);
//         }

//         @media(max-width: 767px) {
//           .st-hero,
//           .st-intro,
//           .st-features,
//           .st-applications {
//             padding: 55px 0;
//           }

//           .st-hero-visual {
//             height: 300px;
//           }

//           .st-intro-image {
//             height: 280px;
//           }

//           .st-check-list {
//             grid-template-columns: 1fr;
//           }

//           .st-trust {
//             gap: 12px;
//           }

//           .st-cta {
//             padding: 55px 15px;
//           }
//         }

//         @media(prefers-reduced-motion: reduce) {
//           .st-feature-card,
//           .st-application-card,
//           .st-button,
//           .st-cta a {
//             transition: none;
//           }
//         }
//       `}</style>

//     </main>
//   );
// }

import React, { useEffect } from "react";
import {
  FaBolt,
  FaNetworkWired,
  FaShieldAlt,
  FaLeaf,
  FaArrowRight,
  FaCheckCircle,
  FaIndustry,
  FaBuilding,
  FaSolarPanel,
  FaTools,
  FaLightbulb,
  FaPlug,
} from "react-icons/fa";
import solar1 from "../image/solar1.png";
import solar2 from "../image/solar2.png";
import solar3 from "../image/solar3.png";
 import solar4 from "../image/solar4.png";
 import solar5 from "../image/solar5.png";
 import solar6 from "../image/solar6.png";
const capabilities = [
  {
    icon: <FaNetworkWired />,
    title: "Power Transmission",
    description:
      "Infrastructure-focused solutions supporting dependable power transmission and electrical networks.",
  },
  {
    icon: <FaBolt />,
    title: "Electrical Infrastructure",
    description:
      "Reliable electrical infrastructure solutions for industrial and commercial requirements.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Safety & Reliability",
    description:
      "A quality-focused approach to dependable electrical systems and infrastructure.",
  },
  {
    icon: <FaLeaf />,
    title: "Renewable Integration",
    description:
      "Supporting infrastructure for a cleaner and more sustainable energy future.",
  },
];

const applications = [
  {
    title: "Industrial Projects",
    subtitle: "Infrastructure for industries",
    image:solar3,
    icon: <FaIndustry />,
  },
  {
    title: "Power Infrastructure",
    subtitle: "Electrical network solutions",
    image:solar4,
    icon: <FaPlug />,
  },
  {
    title: "Renewable Energy",
    subtitle: "Sustainable energy ecosystem",
    image:solar5,
    icon: <FaSolarPanel />,
  },
];

const features = [
  "Quality-focused approach",
  "Reliable infrastructure solutions",
  "Customer-oriented execution",
  "Sustainable energy vision",
];

export default function SolarTransmission() {
  useEffect(() => {
    const elements = document.querySelectorAll(".st-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("st-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("st-visible");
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
        .st-page {
          --st-green: #16834b;
          --st-dark: #092d20;
          font-family: "Plus Jakarta Sans", "Poppins", sans-serif;
          color: #183329;
          overflow: hidden;
        }

        .st-page * {
          box-sizing: border-box;
        }

        .st-container {
          width: min(1200px, 90%);
          margin: auto;
        }

        .st-section {
          padding: 100px 0;
        }

        /* HERO */

        .st-hero {
          min-height: 680px;
          background: linear-gradient(115deg, #061f18, #0b4930 65%, #116c42);
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          color: white;
        }

        .st-hero-grid {
          position: absolute;
          inset: 0;
          opacity: .12;
          background-image:
            linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to right, black, transparent);
        }

        .st-hero-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          animation: stOrb 9s ease-in-out infinite alternate;
        }

        .st-orb-one {
          width: 380px;
          height: 380px;
          background: rgba(80,220,140,.12);
          top: -150px;
          right: 5%;
        }

        .st-orb-two {
          width: 250px;
          height: 250px;
          background: rgba(120,230,160,.12);
          bottom: -120px;
          left: 25%;
          animation-delay: 2s;
        }

        @keyframes stOrb {
          from { transform: translate(0,0) scale(1); }
          to { transform: translate(35px,25px) scale(1.15); }
        }

        .st-hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 65px;
          align-items: center;
          position: relative;
          z-index: 2;
          padding: 90px 0 110px;
        }

        .st-eyebrow,
        .st-section-tag {
          color: #31a968;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
        }

        .st-eyebrow {
          color: #9de8bd;
        }

        .st-hero-text h1 {
          font-size: clamp(42px,5.3vw,72px);
          line-height: 1.1;
          font-weight: 800;
          letter-spacing: -2.5px;
          margin: 25px 0;
          color: white;
        }

        .st-hero-text h1 span {
          display: block;
          color: #75d99e;
        }

        .st-hero-text > p {
          color: #c5d9ce;
          font-size: 16px;
          line-height: 1.9;
          max-width: 510px;
        }

        .st-hero-buttons {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .st-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          background: #39b66e;
          color: white;
          padding: 16px 25px;
          margin-top: 25px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          border-radius: 7px;
          transition: .35s ease;
        }

        .st-primary-btn:hover {
          background: white;
          color: #08713d;
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(0,0,0,.2);
        }

        .st-outline-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          border: 1px solid rgba(255,255,255,.45);
          border-radius: 7px;
          padding: 15px 23px;
          margin-top: 25px;
          font-size: 13px;
          font-weight: 700;
          transition: .3s;
        }

        .st-outline-btn:hover {
          background: white;
          color: #0b4930;
        }

        .st-hero-points {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          margin-top: 35px;
          color: #d4e8dc;
          font-size: 12px;
        }

        .st-hero-points span {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .st-hero-points svg {
          color: #6de19a;
        }

        /* HERO IMAGE */

        .st-hero-visual {
          position: relative;
          padding: 20px;
          animation: stFloat 5s ease-in-out infinite;
        }

        @keyframes stFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        .st-image-frame {
          height: 410px;
          overflow: hidden;
          border-radius: 22px;
          border: 1px solid rgba(255,255,255,.3);
          box-shadow: 0 25px 70px rgba(0,0,0,.3);
          transform: rotate(2deg);
        }

        .st-image-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .8s ease;
        }

        .st-image-frame:hover img {
          transform: scale(1.1);
        }

        .st-image-glow {
          position: absolute;
          inset: 10%;
          background: #51d78b;
          filter: blur(90px);
          opacity: .2;
        }

        .st-floating-card {
          position: absolute;
          bottom: 0;
          left: -10px;
          display: flex;
          align-items: center;
          gap: 13px;
          background: white;
          color: #143a29;
          padding: 17px 22px;
          border-radius: 12px;
          box-shadow: 0 15px 45px rgba(0,0,0,.2);
          animation: stCardFloat 4s ease-in-out infinite;
        }

        @keyframes stCardFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .st-floating-card strong,
        .st-floating-card small {
          display: block;
        }

        .st-floating-card strong {
          font-size: 13px;
        }

        .st-floating-card small {
          color: #718078;
          margin-top: 4px;
          font-size: 10px;
        }

        .st-floating-icon {
          width: 43px;
          height: 43px;
          background: #e2f6e9;
          color: #15904e;
          display: grid;
          place-items: center;
          border-radius: 10px;
          font-size: 20px;
        }

        .st-round-decoration {
          position: absolute;
          right: -5px;
          top: 5px;
          height: 70px;
          width: 70px;
          border: 1px solid rgba(255,255,255,.5);
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: #a0edbb;
          font-size: 25px;
          animation: stSpin 12s linear infinite;
        }

        @keyframes stSpin {
          to { transform: rotate(360deg); }
        }

        .st-hero-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 17px 5%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 25px;
          background: rgba(0,0,0,.13);
          color: #b6d6c3;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .st-bottom-line {
          width: 45px;
          height: 1px;
          background: #6eaa85;
        }

        /* INTRODUCTION */

        .st-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 85px;
          align-items: center;
        }

        .st-intro-visual {
          position: relative;
          padding: 0 15px 15px 0;
        }

        .st-intro-image-wrap {
          height: 440px;
          overflow: hidden;
          border-radius: 18px;
          box-shadow: 18px 18px 0 #e2f2e8;
        }

        .st-intro-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .8s ease;
        }

        .st-intro-image-wrap:hover img {
          transform: scale(1.07);
        }

        .st-intro-label {
          position: absolute;
          bottom: 0;
          left: -20px;
          padding: 17px 22px;
          background: #0d4930;
          color: white;
          border-radius: 9px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          font-weight: 700;
          box-shadow: 0 12px 25px rgba(0,0,0,.15);
        }

        .st-intro-label svg {
          color: #7de4a5;
          font-size: 20px;
        }

        .st-intro-outline {
          position: absolute;
          width: 110px;
          height: 110px;
          border: 3px solid #2ca760;
          right: -5px;
          top: -15px;
          z-index: -1;
          border-radius: 15px;
        }

        .st-intro-content h2,
        .st-section-heading h2 {
          font-size: clamp(30px,4vw,43px);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -1.5px;
          margin: 18px 0;
          color: #123c29;
        }

        .st-intro-content h2 span,
        .st-section-heading h2 span {
          color: #219b59;
        }

        .st-intro-content p {
          color: #718078;
          font-size: 14px;
          line-height: 1.9;
          margin-bottom: 15px;
        }

        .st-check-list {
          display: grid;
          gap: 14px;
          margin-top: 25px;
        }

        .st-check-item {
          display: flex;
          gap: 12px;
          align-items: center;
          font-size: 13px;
          font-weight: 700;
          color: #294b39;
        }

        .st-check-item svg {
          color: #20a65b;
          flex-shrink: 0;
        }

        .st-text-link {
          margin-top: 30px;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: #16834b;
          font-size: 13px;
          font-weight: 800;
        }

        .st-text-link svg {
          transition: .3s;
        }

        .st-text-link:hover svg {
          transform: translateX(7px);
        }

        /* CAPABILITIES */

        .st-capabilities {
          background: #f3f9f5;
        }

        .st-section-heading {
          text-align: center;
          max-width: 680px;
          margin: 0 auto 55px;
        }

        .st-section-heading p {
          color: #75847b;
          font-size: 14px;
          line-height: 1.8;
        }

        .st-capability-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 20px;
        }

        .st-capability-card {
          background: white;
          padding: 30px 25px;
          min-height: 280px;
          border: 1px solid #e5eee8;
          border-radius: 13px;
          position: relative;
          overflow: hidden;
          transition: .4s ease;
        }

        .st-capability-card::before {
          content: "";
          position: absolute;
          height: 4px;
          width: 0;
          left: 0;
          top: 0;
          background: #25a75c;
          transition: .4s;
        }

        .st-capability-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 22px 45px rgba(20,80,45,.12);
          border-color: #c8e8d3;
        }

        .st-capability-card:hover::before {
          width: 100%;
        }

        .st-capability-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .st-cap-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #e7f6ec;
          color: #16894a;
          font-size: 23px;
          transition: .4s;
        }

        .st-capability-card:hover .st-cap-icon {
          background: #16894a;
          color: white;
          transform: rotate(-8deg) scale(1.08);
        }

        .st-card-number {
          color: #e4eee7;
          font-size: 28px;
          font-weight: 800;
        }

        .st-capability-card h3 {
          font-size: 16px;
          color: #183e2c;
          margin: 24px 0 12px;
          font-weight: 800;
        }

        .st-capability-card p {
          color: #78867e;
          font-size: 12px;
          line-height: 1.8;
        }

        .st-card-arrow {
          color: #199651;
          margin-top: 18px;
          transition: .3s;
        }

        .st-capability-card:hover .st-card-arrow {
          transform: translateX(8px);
        }

        /* APPLICATIONS */

        .st-applications {
          background: white;
        }

        .st-app-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 22px;
        }

        .st-app-card {
          height: 340px;
          border-radius: 15px;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          isolation: isolate;
        }

        .st-app-card::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          background: linear-gradient(
            transparent 15%,
            rgba(3,30,18,.9)
          );
        }

        .st-app-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .8s ease;
        }

        .st-app-card:hover img {
          transform: scale(1.12);
        }

        .st-app-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          align-items: flex-start;
          padding: 28px;
          color: white;
        }

        .st-app-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(255,255,255,.18);
          color: #a0edbb;
          margin-bottom: 18px;
          backdrop-filter: blur(8px);
          font-size: 20px;
        }

        .st-app-overlay > span {
          color: #91e8b1;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .st-app-overlay h3 {
          font-size: 21px;
          font-weight: 800;
          margin: 9px 0 4px;
          color: white;
        }

        .st-app-overlay p {
          color: #d2e5d9;
          font-size: 12px;
          margin: 0;
        }

        .st-app-arrow {
          color: #83e7a8;
          margin-top: 15px;
          transition: .3s;
        }

        .st-app-card:hover .st-app-arrow {
          transform: translateX(8px);
        }

        /* WHY CHOOSE US */

        .st-why-section {
          background: #f3f9f5;
        }

        .st-why-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 75px;
          align-items: center;
        }

        .st-why-content h2 {
          color: #123c29;
          font-size: clamp(30px,4vw,43px);
          line-height: 1.2;
          letter-spacing: -1.5px;
          font-weight: 800;
          margin: 18px 0;
        }

        .st-why-content h2 span {
          color: #219b59;
        }

        .st-why-content > p {
          color: #718078;
          font-size: 14px;
          line-height: 1.9;
        }

        .st-why-points {
          display: grid;
          gap: 22px;
          margin-top: 30px;
        }

        .st-why-points > div {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .st-why-points > div > svg {
          width: 48px;
          height: 48px;
          padding: 13px;
          background: #dff3e6;
          border-radius: 10px;
          color: #16894a;
          font-size: 22px;
          flex-shrink: 0;
        }

        .st-why-points strong,
        .st-why-points small {
          display: block;
        }

        .st-why-points strong {
          color: #183e2c;
          font-size: 14px;
        }

        .st-why-points small {
          color: #829087;
          font-size: 12px;
          margin-top: 5px;
        }

        .st-why-visual {
          height: 450px;
          position: relative;
          border-radius: 18px;
        }

        .st-why-visual > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 18px;
        }

        .st-why-badge {
          position: absolute;
          bottom: 25px;
          left: -25px;
          padding: 20px 25px;
          background: #0d4930;
          color: white;
          border-radius: 12px;
          box-shadow: 0 15px 35px rgba(0,0,0,.2);
        }

        .st-why-badge svg {
          color: #81e4a6;
          font-size: 22px;
          display: block;
          margin-bottom: 10px;
        }

        .st-why-badge span,
        .st-why-badge strong {
          display: block;
        }

        .st-why-badge span {
          color: #b8d8c5;
          font-size: 11px;
        }

        .st-why-badge strong {
          font-size: 15px;
          margin-top: 4px;
        }

        /* CTA */

        .st-cta {
          background: linear-gradient(110deg,#082e20,#116c40);
          color: white;
          padding: 75px 0;
          position: relative;
          overflow: hidden;
        }

        .st-cta-pattern {
          position: absolute;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          right: -120px;
          top: -180px;
        }

        .st-cta-pattern::before,
        .st-cta-pattern::after {
          content: "";
          position: absolute;
          inset: 35px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
        }

        .st-cta-pattern::after {
          inset: 75px;
        }

        .st-cta-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          position: relative;
          z-index: 1;
        }

        .st-cta .st-section-tag {
          color: #8de4ae;
        }

        .st-cta h2 {
          font-size: clamp(26px,4vw,40px);
          font-weight: 800;
          max-width: 650px;
          margin: 15px 0;
          color: white;
        }

        .st-cta p {
          color: #c5dbce;
          font-size: 13px;
          line-height: 1.8;
          max-width: 600px;
        }

        .st-cta .st-primary-btn {
          flex-shrink: 0;
          background: white;
          color: #116b3e;
        }

        .st-cta .st-primary-btn:hover {
          background: #75d99e;
          color: #07331f;
        }

        /* SCROLL REVEAL */

        .st-reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity .8s ease, transform .8s ease;
        }

        .st-reveal.st-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* RESPONSIVE */

        @media (max-width: 992px) {
          .st-hero-content {
            gap: 30px;
          }

          .st-capability-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .st-intro-grid,
          .st-why-grid {
            gap: 45px;
          }

          .st-image-frame {
            height: 340px;
          }
        }

        @media (max-width: 768px) {
          .st-section {
            padding: 70px 0;
          }

          .st-hero-content,
          .st-intro-grid,
          .st-why-grid {
            grid-template-columns: 1fr;
          }

          .st-hero-content {
            padding: 75px 0 100px;
          }

          .st-hero-text h1 {
            font-size: 44px;
          }

          .st-hero-visual {
            margin-top: 20px;
          }

          .st-image-frame {
            height: 300px;
          }

          .st-intro-grid,
          .st-why-grid {
            gap: 45px;
          }

          .st-intro-image-wrap {
            height: 330px;
          }

          .st-intro-label {
            left: 0;
          }

          .st-app-grid {
            grid-template-columns: 1fr;
          }

          .st-app-card {
            height: 300px;
          }

          .st-why-visual {
            height: 350px;
          }

          .st-why-badge {
            left: 0;
          }

          .st-cta-content {
            align-items: flex-start;
            flex-direction: column;
          }

          .st-hero-bottom {
            gap: 10px;
            font-size: 8px;
            letter-spacing: 1px;
          }

          .st-bottom-line {
            width: 20px;
          }
        }

        @media (max-width: 480px) {
          .st-capability-grid {
            grid-template-columns: 1fr;
          }

          .st-hero-text h1 {
            font-size: 38px;
          }

          .st-floating-card {
            left: 0;
            padding: 12px;
          }

          .st-hero-points {
            gap: 12px;
          }

          .st-primary-btn,
          .st-outline-btn {
            padding: 14px 17px;
            font-size: 12px;
          }

          .st-section-heading {
            margin-bottom: 35px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .st-page *,
          .st-page *::before,
          .st-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <main className="st-page">

        {/* HERO SECTION */}

        <section className="st-hero">
          <div className="st-hero-grid"></div>
          <div className="st-hero-orb st-orb-one"></div>
          <div className="st-hero-orb st-orb-two"></div>

          <div className="st-container st-hero-content">
            <div className="st-hero-text">
              <span className="st-eyebrow">
                <FaLeaf /> POWERING A CONNECTED FUTURE
              </span>

              <h1>
                Solar & Power
                <span>Transmission</span>
              </h1>

              <p>
                Building a stronger energy future through reliable
                power infrastructure and sustainable energy solutions.
              </p>

              <div className="st-hero-buttons">
                <a href="#st-capabilities" className="st-primary-btn">
                  Explore Solutions <FaArrowRight />
                </a>

                <a href="/contact" className="st-outline-btn">
                  Get In Touch
                </a>
              </div>

              <div className="st-hero-points">
                <span><FaCheckCircle /> Quality Focus</span>
                <span><FaCheckCircle /> Reliable Solutions</span>
              </div>
            </div>

            <div className="st-hero-visual">
              <div className="st-image-glow"></div>

              <div className="st-image-frame">
                <img
                  src={solar1}
                  alt="Power transmission infrastructure"
                />
              </div>

              <div className="st-floating-card">
                <div className="st-floating-icon">
                  <FaBolt />
                </div>
                <div>
                  <strong>Powering Progress</strong>
                  <small>Energy Infrastructure</small>
                </div>
              </div>

              <div className="st-round-decoration">
                <FaLightbulb />
              </div>
            </div>
          </div>

          <div className="st-hero-bottom">
            <span>ENGINEERING</span>
            <div className="st-bottom-line"></div>
            <span>ENERGY</span>
            <div className="st-bottom-line"></div>
            <span>INNOVATION</span>
          </div>
        </section>

        {/* INTRODUCTION */}

        <section className="st-intro st-section">
          <div className="st-container st-intro-grid">
            <div className="st-intro-visual st-reveal">
              <div className="st-intro-image-wrap">
                <img
                  src={solar2}
                  alt="Electrical power infrastructure"
                />
              </div>

              <div className="st-intro-label">
                <FaLightbulb />
                <span>Building Tomorrow's Energy</span>
              </div>

              <div className="st-intro-outline"></div>
            </div>

            <div className="st-intro-content st-reveal">
              <span className="st-section-tag">
                ABOUT OUR SOLUTIONS
              </span>

              <h2>
                Connecting Energy.
                <span> Empowering Progress.</span>
              </h2>

              <p>
                ARTSUM INFRATECH PRIVATE LIMITED focuses on power
                and energy infrastructure solutions designed to
                support industrial, commercial and renewable energy
                requirements.
              </p>

              <p>
                Our approach emphasizes dependable solutions,
                quality practices and a commitment to supporting
                India's evolving energy landscape.
              </p>

              <div className="st-check-list">
                {features.map((feature) => (
                  <div className="st-check-item" key={feature}>
                    <FaCheckCircle />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <a href="/contact" className="st-text-link">
                Discuss Your Requirements <FaArrowRight />
              </a>
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}

        <section
          className="st-capabilities st-section"
          id="st-capabilities"
        >
          <div className="st-container">
            <div className="st-section-heading st-reveal">
              <span className="st-section-tag">
                WHAT WE FOCUS ON
              </span>

              <h2>
                Our Core <span>Capabilities</span>
              </h2>

              <p>
                Infrastructure-focused solutions for a dependable
                and sustainable energy future.
              </p>
            </div>

            <div className="st-capability-grid">
              {capabilities.map((item, index) => (
                <div
                  className="st-capability-card st-reveal"
                  key={item.title}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="st-capability-top">
                    <div className="st-cap-icon">{item.icon}</div>
                    <span className="st-card-number">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="st-card-arrow">
                    <FaArrowRight />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* APPLICATIONS */}

        <section className="st-applications st-section">
          <div className="st-container">
            <div className="st-section-heading st-reveal">
              <span className="st-section-tag">
                WHERE WE ADD VALUE
              </span>

              <h2>
                Energy for <span>Every Sector</span>
              </h2>

              <p>
                Supporting the infrastructure needs of a growing
                and energy-conscious economy.
              </p>
            </div>

            <div className="st-app-grid">
              {applications.map((item, index) => (
                <div
                  className="st-app-card st-reveal"
                  key={item.title}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <img src={item.image} alt={item.title} />

                  <div className="st-app-overlay">
                    <div className="st-app-icon">{item.icon}</div>
                    <span>0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                    <FaArrowRight className="st-app-arrow" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}

        <section className="st-why-section st-section">
          <div className="st-container st-why-grid">
            <div className="st-why-content st-reveal">
              <span className="st-section-tag">
                OUR COMMITMENT
              </span>

              <h2>
                Driven By Quality.
                <span> Focused On The Future.</span>
              </h2>

              <p>
                We believe that dependable infrastructure,
                responsible practices and a customer-focused
                approach are essential to building long-term value.
              </p>

              <div className="st-why-points">
                <div>
                  <FaShieldAlt />
                  <span>
                    <strong>Dependable Approach</strong>
                    <small>Focus on reliability and quality.</small>
                  </span>
                </div>

                <div>
                  <FaTools />
                  <span>
                    <strong>Practical Solutions</strong>
                    <small>Solutions aligned with project needs.</small>
                  </span>
                </div>

                <div>
                  <FaLeaf />
                  <span>
                    <strong>Sustainable Vision</strong>
                    <small>Supporting a cleaner energy future.</small>
                  </span>
                </div>
              </div>
            </div>

            <div className="st-why-visual st-reveal">
              <img
                src={solar6}
                alt="Energy infrastructure"
              />

              <div className="st-why-badge">
                <FaBuilding />
                <span>Infrastructure</span>
                <strong>For Tomorrow</strong>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}

        <section className="st-cta">
          <div className="st-cta-pattern"></div>

          <div className="st-container st-cta-content st-reveal">
            <div>
              <span className="st-section-tag">
                LET'S BUILD THE FUTURE
              </span>

              <h2>
                Powering Progress Through Innovation.
              </h2>

              <p>
                Connect with ARTSUM INFRATECH PRIVATE LIMITED
                for your business and infrastructure enquiries.
              </p>
            </div>

            <a href="/contact" className="st-primary-btn">
              Contact Us <FaArrowRight />
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
