

// import React from "react";
// import {
//   FaBuilding,
//   FaSolarPanel,
//   FaDraftingCompass,
//   FaRoad,
//   FaCheckCircle,
//   FaLeaf,
//   FaCity,
//   FaShieldAlt,
// } from "react-icons/fa";

// export default function About() {
//   const activities = [
//     {
//       icon: <FaDraftingCompass />,
//       title: "Architecture & Engineering",
//       desc: "Architectural and engineering activities and related technical consultancy.",
//       code: "NIC 71100",
//     },
//     {
//       icon: <FaRoad />,
//       title: "Civil Engineering",
//       desc: "Construction of specialized and large-scale civil engineering projects.",
//       code: "NIC 42909",
//     },
//     {
//       icon: <FaSolarPanel />,
//       title: "Solar Energy",
//       desc: "Clean electric power generation using modern solar energy solutions.",
//       code: "NIC 35105",
//     },
//     {
//       icon: <FaCity />,
//       title: "Road Construction",
//       desc: "Construction and maintenance of roads, highways, bridges and tunnels.",
//       code: "NIC 42101",
//     },
//   ];

//   const details = [
//     ["Udyam Registration No.", "UDYAM-MH-14-0045023"],
//     ["Enterprise Name", "ARTSUM INFRATECH PRIVATE LIMITED"],
//     ["Enterprise Type", "Micro Enterprise"],
//     ["Major Activity", "Manufacturing"],
//     ["Social Category", "General"],
//     ["Incorporation Date", "17 June 2022"],
//     ["Business Commencement", "17 June 2022"],
//     ["Udyam Registration Date", "26 July 2022"],
//     ["Classification Year", "2025-26"],
//   ];

//   return (
//     <div className="artsum-about">

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

//         .artsum-about {
//           --brand-green: #176B3A;
//           --brand-green-dark: #183B2B;
//           --brand-green-light: #258348;
//           --brand-accent: #80B85B;
//           --brand-soft: #EAF4EB;
//           --surface-bg: #F7F9F5;

//           font-family: 'Plus Jakarta Sans', sans-serif;
//           color: #294C37;
//           background: #FFFFFF;
//           overflow-x: hidden;
//         }

//         .artsum-about * {
//           box-sizing: border-box;
//         }

//         /* HERO SECTION */

//         .artsum-about .about-hero {
//           background:
//             radial-gradient(circle at 85% 20%, rgba(128,184,91,0.25), transparent 45%),
//             radial-gradient(circle at 15% 85%, rgba(37,131,72,0.20), transparent 40%),
//             linear-gradient(135deg, #104D2B 0%, #176B3A 55%, #258348 100%);
//           padding: 95px 20px 85px;
//           color: #FFFFFF;
//           position: relative;
//           overflow: hidden;
//         }

//         .artsum-about .about-hero::before {
//           content: "";
//           position: absolute;
//           top: -60px;
//           right: 8%;
//           width: 340px;
//           height: 340px;
//           background: linear-gradient(180deg, rgba(255,255,255,0.12), transparent);
//           clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
//         }

//         .artsum-about .hero-content {
//           position: relative;
//           z-index: 2;
//           max-width: 820px;
//           margin: auto;
//         }

//         .artsum-about .hero-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           background: rgba(255,255,255,0.12);
//           border: 1px solid rgba(255,255,255,0.35);
//           color: #EAF4EB;
//           padding: 8px 20px;
//           border-radius: 999px;
//           font-size: 12.5px;
//           font-weight: 700;
//           letter-spacing: 1.2px;
//           margin-bottom: 24px;
//         }

//         .artsum-about .about-hero h1 {
//           font-size: clamp(32px, 5vw, 54px);
//           font-weight: 800;
//           line-height: 1.15;
//           letter-spacing: -0.02em;
//           margin-bottom: 16px;
//         }

//         .artsum-about .about-hero h1 span {
//           color: #C5E6B0;
//         }

//         .artsum-about .hero-pillars {
//           display: inline-flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           align-items: center;
//           gap: 12px;
//           margin: 18px 0 22px;
//           font-size: 15px;
//           font-weight: 600;
//           color: #EAF4EB;
//         }

//         .artsum-about .hero-pillars .dot {
//           width: 6px;
//           height: 6px;
//           border-radius: 50%;
//           background: #80B85B;
//         }

//         .artsum-about .hero-subtext {
//           color: #E1ECE3;
//           font-size: 15px;
//           line-height: 1.9;
//           max-width: 660px;
//           margin: auto;
//         }

//         /* ABOUT SECTION */

//         .artsum-about .about-section {
//           padding: 85px 0;
//           background: #FFFFFF;
//         }

//         .artsum-about .section-pill {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           padding: 7px 16px;
//           border-radius: 999px;
//           background: #EAF4EB;
//           color: #176B3A;
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 1px;
//           text-transform: uppercase;
//         }

//         .artsum-about .section-heading {
//           color: #183B2B;
//           font-size: clamp(28px, 3.6vw, 38px);
//           font-weight: 800;
//           line-height: 1.2;
//           margin-top: 14px;
//           margin-bottom: 14px;
//         }

//         .artsum-about .section-heading span {
//           color: #258348;
//         }

//         .artsum-about .heading-line {
//           height: 5px;
//           width: 68px;
//           background: linear-gradient(90deg, #176B3A, #80B85B);
//           border-radius: 20px;
//           margin-bottom: 24px;
//         }

//         .artsum-about .center-line {
//           margin: 0 auto 20px;
//         }

//         .artsum-about .about-text {
//           color: #68756D;
//           line-height: 1.9;
//           font-size: 15px;
//           margin-bottom: 16px;
//         }

//         .artsum-about .about-text strong {
//           color: #183B2B;
//         }

//         /* CHECK GRID */

//         .artsum-about .check-grid {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 14px;
//           margin-top: 28px;
//         }

//         .artsum-about .about-check {
//           display: flex;
//           align-items: center;
//           gap: 11px;
//           padding: 12px 14px;
//           background: #F7F9F5;
//           border: 1px solid #E1ECE3;
//           border-radius: 12px;
//           color: #183B2B;
//           font-size: 13px;
//           font-weight: 700;
//           transition: all 0.25s ease;
//         }

//         .artsum-about .about-check:hover {
//           border-color: #258348;
//           background: #FFFFFF;
//           box-shadow: 0 6px 16px rgba(23,107,58,0.08);
//         }

//         .artsum-about .about-check svg {
//           color: #258348;
//           font-size: 17px;
//           flex-shrink: 0;
//         }

//         /* OVERVIEW CARD */

//         .artsum-about .overview-card {
//           background: #FFFFFF;
//           border-radius: 22px;
//           border: 1px solid #E1ECE3;
//           box-shadow: 0 20px 45px -15px rgba(23,107,58,0.12);
//           overflow: hidden;
//         }

//         .artsum-about .overview-header {
//           background: linear-gradient(120deg, #104D2B 0%, #176B3A 65%, #258348 100%);
//           padding: 24px 28px;
//           color: #FFFFFF;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 15px;
//           border-bottom: 4px solid #80B85B;
//         }

//         .artsum-about .overview-header h4 {
//           font-size: 20px;
//           font-weight: 800;
//           margin: 0 0 4px;
//         }

//         .artsum-about .overview-header p {
//           font-size: 12px;
//           color: #E1ECE3;
//           margin: 0;
//         }

//         .artsum-about .overview-header-icon {
//           width: 48px;
//           height: 48px;
//           border-radius: 14px;
//           background: rgba(255,255,255,0.15);
//           color: #C5E6B0;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 22px;
//           flex-shrink: 0;
//         }

//         .artsum-about .overview-body {
//           padding: 12px 26px 22px;
//         }

//         .artsum-about .detail-row {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           gap: 16px;
//           padding: 13px 8px;
//           border-bottom: 1px solid #E1ECE3;
//           font-size: 13px;
//           transition: background 0.2s ease;
//         }

//         .artsum-about .detail-row:last-child {
//           border-bottom: none;
//         }

//         .artsum-about .detail-row:hover {
//           background: #F7F9F5;
//           border-radius: 8px;
//         }

//         .artsum-about .detail-row span {
//           color: #718078;
//           font-weight: 500;
//         }

//         .artsum-about .detail-row strong {
//           color: #183B2B;
//           font-weight: 700;
//           text-align: right;
//           overflow-wrap: anywhere;
//         }

//         .artsum-about .detail-row:first-child strong {
//           background: #EAF4EB;
//           color: #176B3A;
//           padding: 4px 10px;
//           border-radius: 6px;
//           font-family: monospace;
//           font-size: 12px;
//         }

//         /* ACTIVITIES SECTION */

//         .artsum-about .activities-section {
//           background: #F7F9F5;
//           border-top: 1px solid #E1ECE3;
//         }

//         .artsum-about .section-subtitle {
//           color: #68756D;
//           font-size: 15px;
//           max-width: 580px;
//           margin: auto;
//           line-height: 1.8;
//         }

//         .artsum-about .activity-card {
//           background: #FFFFFF;
//           border-radius: 18px;
//           padding: 28px 24px;
//           height: 100%;
//           border: 1px solid #E1ECE3;
//           box-shadow: 0 4px 20px rgba(23,107,58,0.04);
//           transition: all 0.35s ease;
//           display: flex;
//           flex-direction: column;
//           position: relative;
//           overflow: hidden;
//         }

//         .artsum-about .activity-card::after {
//           content: "";
//           position: absolute;
//           bottom: 0;
//           left: 0;
//           width: 100%;
//           height: 4px;
//           background: linear-gradient(90deg, #176B3A, #80B85B);
//           transform: scaleX(0);
//           transform-origin: left;
//           transition: transform 0.35s ease;
//         }

//         .artsum-about .activity-card:hover {
//           transform: translateY(-8px);
//           border-color: #258348;
//           box-shadow: 0 15px 35px rgba(23,107,58,0.10);
//         }

//         .artsum-about .activity-card:hover::after {
//           transform: scaleX(1);
//         }

//         .artsum-about .activity-top {
//           display: flex;
//           align-items: flex-start;
//           justify-content: space-between;
//           gap: 12px;
//           margin-bottom: 22px;
//         }

//         .artsum-about .activity-icon {
//           height: 56px;
//           width: 56px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: #EAF4EB;
//           color: #258348;
//           border-radius: 16px;
//           font-size: 24px;
//           transition: all 0.3s ease;
//         }

//         .artsum-about .activity-card:hover .activity-icon {
//           background: #176B3A;
//           color: #FFFFFF;
//           transform: scale(1.05);
//         }

//         .artsum-about .nic-badge {
//           display: inline-block;
//           padding: 6px 12px;
//           border-radius: 999px;
//           background: #EAF4EB;
//           color: #176B3A;
//           border: 1px solid #D5E8D7;
//           font-size: 11px;
//           font-weight: 800;
//         }

//         .artsum-about .activity-card h5 {
//           color: #183B2B;
//           font-weight: 800;
//           font-size: 18px;
//           margin-bottom: 10px;
//         }

//         .artsum-about .activity-card p {
//           color: #68756D;
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* RESPONSIVE */

//         @media(max-width: 768px) {
//           .artsum-about .about-hero {
//             padding: 70px 15px 65px;
//           }

//           .artsum-about .about-section {
//             padding: 55px 0;
//           }

//           .artsum-about .check-grid {
//             grid-template-columns: 1fr;
//           }

//           .artsum-about .overview-header {
//             padding: 20px;
//           }

//           .artsum-about .overview-body {
//             padding: 10px 18px 18px;
//           }

//           .artsum-about .detail-row {
//             flex-direction: column;
//             align-items: flex-start;
//             gap: 5px;
//           }

//           .artsum-about .detail-row strong {
//             text-align: left;
//           }

//           .artsum-about .about-hero h1 {
//             font-size: 34px;
//           }

//           .artsum-about .section-heading {
//             font-size: 29px;
//           }

//           .artsum-about .activity-card {
//             padding: 24px 20px;
//           }
//         }
//       `}</style>

//       {/* HERO SECTION */}

//       <section className="about-hero text-center">
//         <div className="container hero-content">
//           <span className="hero-badge">
//             <FaLeaf />
//             ABOUT OUR COMPANY
//           </span>

//           <h1>
//             ARTSUM <span>INFRATECH</span>
//             <br />
//             PRIVATE LIMITED
//           </h1>

//           <div className="hero-pillars">
//             <span>Engineering Excellence</span>
//             <span className="dot"></span>
//             <span>Infrastructure</span>
//             <span className="dot"></span>
//             <span>Solar Energy</span>
//           </div>

//           <p className="hero-subtext">
//             Building a better future through precision engineering,
//             infrastructure development and sustainable renewable energy
//             solutions.
//           </p>
//         </div>
//       </section>

//       {/* ABOUT COMPANY */}

//       <section className="about-section">
//         <div className="container">
//           <div className="row align-items-center g-5">

//             <div className="col-lg-6">
//               <span className="section-pill">
//                 <FaBuilding />
//                 WHO WE ARE
//               </span>

//               <h2 className="section-heading">
//                 About Our <span>Company</span>
//               </h2>

//               <div className="heading-line"></div>

//               <p className="about-text">
//                 <strong>M/S ARTSUM INFRATECH PRIVATE LIMITED</strong> is a
//                 registered Micro Enterprise established on 17 June 2022 in
//                 Jalgaon, Maharashtra.
//               </p>

//               <p className="about-text">
//                 The company is engaged in manufacturing-related activities,
//                 engineering consultancy, civil engineering, solar power
//                 generation and modern infrastructure development.
//               </p>

//               <p className="about-text">
//                 Our focus is on delivering reliable, quality-driven and
//                 sustainable solutions through disciplined engineering and
//                 infrastructure execution.
//               </p>

//               <div className="check-grid">
//                 <div className="about-check">
//                   <FaCheckCircle /> Udyam Registered MSME
//                 </div>
//                 <div className="about-check">
//                   <FaCheckCircle /> Established in 2022
//                 </div>
//                 <div className="about-check">
//                   <FaCheckCircle /> Jalgaon, Maharashtra
//                 </div>
//                 <div className="about-check">
//                   <FaCheckCircle /> Registered Manufacturing
//                 </div>
//               </div>
//             </div>

//             {/* COMPANY OVERVIEW */}

//             <div className="col-lg-6">
//               <div className="overview-card">

//                 <div className="overview-header">
//                   <div>
//                     <h4>Company Overview</h4>
//                     <p>M/S ARTSUM INFRATECH PRIVATE LIMITED</p>
//                   </div>

//                   <div className="overview-header-icon">
//                     <FaShieldAlt />
//                   </div>
//                 </div>

//                 <div className="overview-body">
//                   {details.map((item, index) => (
//                     <div className="detail-row" key={index}>
//                       <span>{item[0]}</span>
//                       <strong>{item[1]}</strong>
//                     </div>
//                   ))}
//                 </div>

//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* BUSINESS ACTIVITIES */}

//       <section className="about-section activities-section">
//         <div className="container">

//           <div className="text-center mb-5">
//             <span className="section-pill">OUR EXPERTISE</span>

//             <h2 className="section-heading">
//               Our Business <span>Activities</span>
//             </h2>

//             <div className="heading-line center-line"></div>

//             <p className="section-subtitle">
//               Our registered areas of business activities as certified in the
//               Udyam Registration Certificate.
//             </p>
//           </div>

//           <div className="row g-4">
//             {activities.map((item, index) => (
//               <div className="col-md-6 col-lg-3" key={index}>
//                 <div className="activity-card">

//                   <div className="activity-top">
//                     <div className="activity-icon">{item.icon}</div>
//                     <span className="nic-badge">{item.code}</span>
//                   </div>

//                   <h5>{item.title}</h5>
//                   <p>{item.desc}</p>

//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//     </div>
//   );
// }



import React from "react";
import {
  FaBuilding,
  FaSolarPanel,
  FaDraftingCompass,
  FaRoad,
  FaCheckCircle,
  FaLeaf,
  FaCity,
  FaShieldAlt,
} from "react-icons/fa";

import bgImage from "../image/bgiamge.png";

export default function About() {
  const activities = [
    {
      icon: <FaDraftingCompass />,
      title: "Architecture & Engineering",
      desc: "Architectural and engineering activities and related technical consultancy.",
      code: "NIC 71100",
    },
    {
      icon: <FaRoad />,
      title: "Civil Engineering",
      desc: "Construction of specialized and large-scale civil engineering projects.",
      code: "NIC 42909",
    },
    {
      icon: <FaSolarPanel />,
      title: "Solar Energy",
      desc: "Clean electric power generation using modern solar energy solutions.",
      code: "NIC 35105",
    },
    {
      icon: <FaCity />,
      title: "Road Construction",
      desc: "Construction and maintenance of roads, highways, bridges and tunnels.",
      code: "NIC 42101",
    },
  ];

  const details = [
    ["Udyam Registration No.", "UDYAM-MH-14-0045023"],
    ["Enterprise Name", "ARTSUM INFRATECH PRIVATE LIMITED"],
    ["Enterprise Type", "Micro Enterprise"],
    ["Major Activity", "Manufacturing"],
    ["Social Category", "General"],
    ["Incorporation Date", "17 June 2022"],
    ["Business Commencement", "17 June 2022"],
    ["Udyam Registration Date", "26 July 2022"],
    ["Classification Year", "2025-26"],
  ];

  return (
    <div className="artsum-about">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .artsum-about {
          --brand-green: #176B3A;
          --brand-green-dark: #183B2B;
          --brand-green-light: #258348;
          --brand-accent: #80B85B;
          --brand-soft: #EAF4EB;
          --surface-bg: #F7F9F5;

          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #294C37;
          background: #FFFFFF;
          overflow-x: hidden;
        }

        .artsum-about * {
          box-sizing: border-box;
        }

        /* HERO SECTION */

        .artsum-about .about-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 95px 20px 85px;
          color: #FFFFFF;
          background: #176B3A;
        }

        /* BACKGROUND IMAGE */

        .artsum-about .about-hero::before {
          content: "";
          position: absolute;
          inset: -8px;
          z-index: -2;

          background-image: url(${bgImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          filter: blur(4px);
          transform: scale(1.03);
        }

        /* GREEN OVERLAY */

        .artsum-about .about-hero::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;

          background: linear-gradient(
            135deg,
            rgba(16, 77, 43, 0.68),
            rgba(23, 107, 58, 0.58),
            rgba(37, 131, 72, 0.68)
          );
        }

        .artsum-about .hero-content {
          position: relative;
          z-index: 2;
          max-width: 820px;
          margin: auto;
        }

        .artsum-about .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.35);
          color: #EAF4EB;
          padding: 8px 20px;
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 1.2px;
          margin-bottom: 24px;
        }

        .artsum-about .about-hero h1 {
          font-size: clamp(32px, 5vw, 54px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin-bottom: 16px;
        }

        .artsum-about .about-hero h1 span {
          color: #C5E6B0;
        }

        .artsum-about .hero-pillars {
          display: inline-flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin: 18px 0 22px;
          font-size: 15px;
          font-weight: 600;
          color: #EAF4EB;
        }

        .artsum-about .hero-pillars .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #80B85B;
        }

        .artsum-about .hero-subtext {
          color: #E1ECE3;
          font-size: 15px;
          line-height: 1.9;
          max-width: 660px;
          margin: auto;
        }

        /* ABOUT SECTION */

        .artsum-about .about-section {
          padding: 85px 0;
          background: #FFFFFF;
        }

        .artsum-about .section-pill {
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

        .artsum-about .section-heading {
          color: #183B2B;
          font-size: clamp(28px, 3.6vw, 38px);
          font-weight: 800;
          line-height: 1.2;
          margin-top: 14px;
          margin-bottom: 14px;
        }

        .artsum-about .section-heading span {
          color: #258348;
        }

        .artsum-about .heading-line {
          height: 5px;
          width: 68px;
          background: linear-gradient(90deg, #176B3A, #80B85B);
          border-radius: 20px;
          margin-bottom: 24px;
        }

        .artsum-about .center-line {
          margin: 0 auto 20px;
        }

        .artsum-about .about-text {
          color: #68756D;
          line-height: 1.9;
          font-size: 15px;
          margin-bottom: 16px;
        }

        .artsum-about .about-text strong {
          color: #183B2B;
        }

        /* CHECK GRID */

        .artsum-about .check-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          margin-top: 28px;
        }

        .artsum-about .about-check {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 12px 14px;
          background: #F7F9F5;
          border: 1px solid #E1ECE3;
          border-radius: 12px;
          color: #183B2B;
          font-size: 13px;
          font-weight: 700;
          transition: all 0.25s ease;
        }

        .artsum-about .about-check:hover {
          border-color: #258348;
          background: #FFFFFF;
          box-shadow: 0 6px 16px rgba(23,107,58,0.08);
        }

        .artsum-about .about-check svg {
          color: #258348;
          font-size: 17px;
          flex-shrink: 0;
        }

        /* OVERVIEW CARD */

        .artsum-about .overview-card {
          background: #FFFFFF;
          border-radius: 22px;
          border: 1px solid #E1ECE3;
          box-shadow: 0 20px 45px -15px rgba(23,107,58,0.12);
          overflow: hidden;
        }

        .artsum-about .overview-header {
          background: linear-gradient(120deg, #104D2B 0%, #176B3A 65%, #258348 100%);
          padding: 24px 28px;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          border-bottom: 4px solid #80B85B;
        }

        .artsum-about .overview-header h4 {
          font-size: 20px;
          font-weight: 800;
          margin: 0 0 4px;
        }

        .artsum-about .overview-header p {
          font-size: 12px;
          color: #E1ECE3;
          margin: 0;
        }

        .artsum-about .overview-header-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: rgba(255,255,255,0.15);
          color: #C5E6B0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          flex-shrink: 0;
        }

        .artsum-about .overview-body {
          padding: 12px 26px 22px;
        }

        .artsum-about .detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 13px 8px;
          border-bottom: 1px solid #E1ECE3;
          font-size: 13px;
          transition: background 0.2s ease;
        }

        .artsum-about .detail-row:last-child {
          border-bottom: none;
        }

        .artsum-about .detail-row:hover {
          background: #F7F9F5;
          border-radius: 8px;
        }

        .artsum-about .detail-row span {
          color: #718078;
          font-weight: 500;
        }

        .artsum-about .detail-row strong {
          color: #183B2B;
          font-weight: 700;
          text-align: right;
          overflow-wrap: anywhere;
        }

        .artsum-about .detail-row:first-child strong {
          background: #EAF4EB;
          color: #176B3A;
          padding: 4px 10px;
          border-radius: 6px;
          font-family: monospace;
          font-size: 12px;
        }

        /* ACTIVITIES SECTION */

        .artsum-about .activities-section {
          background: #F7F9F5;
          border-top: 1px solid #E1ECE3;
        }

        .artsum-about .section-subtitle {
          color: #68756D;
          font-size: 15px;
          max-width: 580px;
          margin: auto;
          line-height: 1.8;
        }

        .artsum-about .activity-card {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 28px 24px;
          height: 100%;
          border: 1px solid #E1ECE3;
          box-shadow: 0 4px 20px rgba(23,107,58,0.04);
          transition: all 0.35s ease;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        .artsum-about .activity-card::after {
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

        .artsum-about .activity-card:hover {
          transform: translateY(-8px);
          border-color: #258348;
          box-shadow: 0 15px 35px rgba(23,107,58,0.10);
        }

        .artsum-about .activity-card:hover::after {
          transform: scaleX(1);
        }

        .artsum-about .activity-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 22px;
        }

        .artsum-about .activity-icon {
          height: 56px;
          width: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #EAF4EB;
          color: #258348;
          border-radius: 16px;
          font-size: 24px;
          transition: all 0.3s ease;
        }

        .artsum-about .activity-card:hover .activity-icon {
          background: #176B3A;
          color: #FFFFFF;
          transform: scale(1.05);
        }

        .artsum-about .nic-badge {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 999px;
          background: #EAF4EB;
          color: #176B3A;
          border: 1px solid #D5E8D7;
          font-size: 11px;
          font-weight: 800;
        }

        .artsum-about .activity-card h5 {
          color: #183B2B;
          font-weight: 800;
          font-size: 18px;
          margin-bottom: 10px;
        }

        .artsum-about .activity-card p {
          color: #68756D;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        /* RESPONSIVE */

        @media(max-width: 768px) {

          .artsum-about .about-hero {
            padding: 70px 15px 65px;
          }

          .artsum-about .about-hero::before {
            background-position: center;
            filter: blur(5px);
          }

          .artsum-about .about-section {
            padding: 55px 0;
          }

          .artsum-about .check-grid {
            grid-template-columns: 1fr;
          }

          .artsum-about .overview-header {
            padding: 20px;
          }

          .artsum-about .overview-body {
            padding: 10px 18px 18px;
          }

          .artsum-about .detail-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
          }

          .artsum-about .detail-row strong {
            text-align: left;
          }

          .artsum-about .about-hero h1 {
            font-size: 34px;
          }

          .artsum-about .section-heading {
            font-size: 29px;
          }

          .artsum-about .activity-card {
            padding: 24px 20px;
          }
        }

      `}</style>

      {/* HERO SECTION */}

      <section className="about-hero text-center">
        <div className="container hero-content">

          <span className="hero-badge">
            <FaLeaf />
            ABOUT OUR COMPANY
          </span>

          <h1>
            ARTSUM <span>INFRATECH</span>
            <br />
            PRIVATE LIMITED
          </h1>

          <div className="hero-pillars">
            <span>Engineering Excellence</span>
            <span className="dot"></span>
            <span>Infrastructure</span>
            <span className="dot"></span>
            <span>Solar Energy</span>
          </div>

          <p className="hero-subtext">
            Building a better future through precision engineering,
            infrastructure development and sustainable renewable energy
            solutions.
          </p>

        </div>
      </section>

      {/* ABOUT COMPANY */}

      <section className="about-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span className="section-pill">
                <FaBuilding />
                WHO WE ARE
              </span>

              <h2 className="section-heading">
                About Our <span>Company</span>
              </h2>

              <div className="heading-line"></div>

              <p className="about-text">
                <strong>M/S ARTSUM INFRATECH PRIVATE LIMITED</strong> is a
                registered Micro Enterprise established on 17 June 2022 in
                Jalgaon, Maharashtra.
              </p>

              <p className="about-text">
                The company is engaged in manufacturing-related activities,
                engineering consultancy, civil engineering, solar power
                generation and modern infrastructure development.
              </p>

              <p className="about-text">
                Our focus is on delivering reliable, quality-driven and
                sustainable solutions through disciplined engineering and
                infrastructure execution.
              </p>

              <div className="check-grid">

                <div className="about-check">
                  <FaCheckCircle /> Udyam Registered MSME
                </div>

                <div className="about-check">
                  <FaCheckCircle /> Established in 2022
                </div>

                <div className="about-check">
                  <FaCheckCircle /> Jalgaon, Maharashtra
                </div>

                <div className="about-check">
                  <FaCheckCircle /> Registered Manufacturing
                </div>

              </div>
            </div>

            {/* COMPANY OVERVIEW */}

            <div className="col-lg-6">
              <div className="overview-card">

                <div className="overview-header">

                  <div>
                    <h4>Company Overview</h4>
                    <p>M/S ARTSUM INFRATECH PRIVATE LIMITED</p>
                  </div>

                  <div className="overview-header-icon">
                    <FaShieldAlt />
                  </div>

                </div>

                <div className="overview-body">

                  {details.map((item, index) => (
                    <div className="detail-row" key={index}>
                      <span>{item[0]}</span>
                      <strong>{item[1]}</strong>
                    </div>
                  ))}

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BUSINESS ACTIVITIES */}

      <section className="about-section activities-section">
        <div className="container">

          <div className="text-center mb-5">

            <span className="section-pill">
              OUR EXPERTISE
            </span>

            <h2 className="section-heading">
              Our Business <span>Activities</span>
            </h2>

            <div className="heading-line center-line"></div>

            <p className="section-subtitle">
              Our registered areas of business activities as certified in the
              Udyam Registration Certificate.
            </p>

          </div>

          <div className="row g-4">

            {activities.map((item, index) => (
              <div className="col-md-6 col-lg-3" key={index}>

                <div className="activity-card">

                  <div className="activity-top">

                    <div className="activity-icon">
                      {item.icon}
                    </div>

                    <span className="nic-badge">
                      {item.code}
                    </span>

                  </div>

                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}
