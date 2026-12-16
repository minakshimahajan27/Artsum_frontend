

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

// import bgImage from "../image/bgiamge.png";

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
//           position: relative;
//           isolation: isolate;
//           overflow: hidden;
//           padding: 95px 20px 85px;
//           color: #FFFFFF;
//           background: #176B3A;
//         }

//         /* BACKGROUND IMAGE */

//         .artsum-about .about-hero::before {
//           content: "";
//           position: absolute;
//           inset: -8px;
//           z-index: -2;

//           background-image: url(${bgImage});
//           background-size: cover;
//           background-position: center;
//           background-repeat: no-repeat;

//           filter: blur(4px);
//           transform: scale(1.03);
//         }

//         /* GREEN OVERLAY */

//         .artsum-about .about-hero::after {
//           content: "";
//           position: absolute;
//           inset: 0;
//           z-index: -1;

//           background: linear-gradient(
//             135deg,
//             rgba(16, 77, 43, 0.68),
//             rgba(23, 107, 58, 0.58),
//             rgba(37, 131, 72, 0.68)
//           );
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

//           .artsum-about .about-hero::before {
//             background-position: center;
//             filter: blur(5px);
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
  FaUserTie,
  FaBolt,
  FaTint,
} from "react-icons/fa";

// Images Import
import bgImage from "../image/bgiamge.png";
import ownerImage from "../image/ritesh mali.png"; // <-- Owner ki image ka sahi path yahan dalein
import solarTransmission from "../image/solar-transmission-card.png";
import solarWaterPump from "../image/solar-water-pump-card.png";
import windingWire from "../image/winding-wire-card.png";
import armouredCable from "../image/armoured-cable-card.png";

export default function About() {
 const activities = [
  {
    icon: <FaDraftingCompass />,
    title: "Winding Wire",
    category: "INDUSTRIAL SOLUTIONS",
    desc: "High-quality winding wire solutions designed for electrical motors, transformers and industrial applications, delivering reliable performance and durability."
  },
  {
    icon: <FaTint />,
    title: "Solar Water Pump",
    category: "SOLAR ENERGY",
    desc: "Energy-efficient solar water pumping solutions designed for agricultural irrigation and water supply, powered by clean and sustainable solar energy."
  },
  {
    icon: <FaShieldAlt />,
    title: "Armoured Cable",
    category: "ELECTRICAL SOLUTIONS",
    desc: "Durable and reliable armoured cable solutions designed to provide electrical protection, safety and dependable power distribution."
  },
  {
    icon: <FaBolt />,
    title: "Solar Transmission",
    category: "POWER INFRASTRUCTURE",
    desc: "Reliable power transmission and solar infrastructure solutions supporting efficient electricity distribution and sustainable energy development."
  }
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

  // 4 Products Data
  const products = [
    {
      title: "Solar Transmission",
      category: "Solar Infrastructure",
      img: solarTransmission,
      desc: "High-efficiency solar power transmission systems and grid connectivity solutions designed for maximum energy transfer with minimal transmission loss.",
      specs: ["High Conductivity", "Weather Resistant", "Grid-Ready Design"],
    },
    {
      title: "Solar Water Pump",
      category: "Renewable Agriculture",
      img: solarWaterPump,
      desc: "Eco-friendly, high-discharge solar water pumping systems built for agricultural irrigation, rural water supply, and off-grid industrial applications.",
      specs: ["Zero Electricity Bill", "High Discharge Rate", "Durable Motor"],
    },
    {
      title: "Winding Wire",
      category: "Electrical Components",
      img: windingWire,
      desc: "Precision-engineered insulated copper and aluminum winding wires delivering superior thermal stability for motors, transformers, and submersible pumps.",
      specs: ["High Thermal Class", "Pure Conductor", "Superior Insulation"],
    },
    {
      title: "Armoured Cable",
      category: "Power Distribution",
      img: armouredCable,
      desc: "Heavy-duty steel-armoured underground and industrial power cables offering maximum mechanical protection against moisture, impact, and harsh conditions.",
      specs: ["Heavy Mechanical Protection", "Flame Retardant", "Long Service Life"],
    },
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

        /* COMMON SECTION STYLES */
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

        .artsum-about .section-subtitle {
          color: #68756D;
          font-size: 15px;
          max-width: 620px;
          margin: auto;
          line-height: 1.8;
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

        /* OWNER / LEADERSHIP SECTION */
        .artsum-about .owner-section {
          background: #F7F9F5;
          border-top: 1px solid #E1ECE3;
          border-bottom: 1px solid #E1ECE3;
        }

        .artsum-about .owner-card {
          background: #FFFFFF;
          border-radius: 24px;
          border: 1px solid #E1ECE3;
          padding: 36px;
          box-shadow: 0 18px 40px -15px rgba(23,107,58,0.10);
        }

        .artsum-about .owner-img-wrap {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          border: 4px solid #EAF4EB;
          box-shadow: 0 12px 28px rgba(23,107,58,0.12);
          background: #EAF4EB;
        }

        .artsum-about .owner-img-wrap img {
          width: 100%;
          height: 360px;
          object-fit: cover;
          display: block;
        }

        .artsum-about .owner-role-badge {
          position: absolute;
          bottom: 14px;
          left: 14px;
          right: 14px;
          background: rgba(16, 77, 43, 0.92);
          backdrop-filter: blur(6px);
          color: #FFFFFF;
          padding: 10px 16px;
          border-radius: 12px;
          border-left: 4px solid #80B85B;
        }

        .artsum-about .owner-role-badge h5 {
          margin: 0;
          font-size: 16px;
          font-weight: 800;
        }

        .artsum-about .owner-role-badge span {
          font-size: 12px;
          color: #C5E6B0;
          font-weight: 600;
        }

        .artsum-about .owner-quote {
          background: #F7F9F5;
          border-left: 4px solid #176B3A;
          padding: 16px 20px;
          border-radius: 0 14px 14px 0;
          font-style: italic;
          color: #183B2B;
          font-size: 14.5px;
          line-height: 1.75;
          margin: 20px 0;
        }

        /* PRODUCTS SECTION */
        .artsum-about .products-section {
          background: #FFFFFF;
           border-color: #258348;
        }

        .artsum-about .product-card {
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid #E1ECE3;
          overflow: hidden;
          height: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: 0 6px 24px rgba(23,107,58,0.05);
          transition: all 0.35s ease;
        }

        .artsum-about .product-card:hover {
          transform: translateY(-8px);
          border-color: #258348;
          box-shadow: 0 18px 38px rgba(23,107,58,0.12);
        }

        .artsum-about .product-img-box {
          position: relative;
          height: 210px;
          background: #F7F9F5;
          overflow: hidden;
          border-bottom: 1px solid #E1ECE3;
        }

        .artsum-about .product-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .artsum-about .product-card:hover .product-img-box img {
          transform: scale(1.06);
        }

        .artsum-about .product-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(23, 107, 58, 0.92);
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 999px;
          letter-spacing: 0.4px;
        }

        .artsum-about .product-body {
          padding: 22px 20px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .artsum-about .product-body h5 {
          color: #183B2B;
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .artsum-about .product-body p {
          color: #68756D;
          font-size: 13.5px;
          line-height: 1.75;
          margin-bottom: 16px;
          flex-grow: 1;
        }

        .artsum-about .product-specs {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding-top: 12px;
          border-top: 1px solid #EAF4EB;
        }

        .artsum-about .spec-pill {
          background: #EAF4EB;
          color: #176B3A;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
        }

        /* OUR PRODUCTS & SOLUTIONS */
        .artsum-about .activities-section {
          background: linear-gradient(180deg, #F7F9F5 0%, #FFFFFF 100%);
          border-top: 1px solid #E1ECE3;
          position: relative;
          overflow: hidden;
        }

        .artsum-about .activities-section .section-subtitle {
          max-width: 650px;
        }

        .artsum-about .activity-card {
          position: relative;
          height: 100%;
          min-height: 285px;
          display: flex;
          flex-direction: column;
          padding: 28px 24px 22px;
          background: #FFFFFF;
          border: 1px solid #E1ECE3;
          border-radius: 20px;
          box-shadow: 0 8px 25px rgba(23, 107, 58, 0.055);
          overflow: hidden;
          transition: transform 0.35s ease, box-shadow 0.35s ease,
            border-color 0.35s ease;
          animation: productCardEnter 0.7s ease both;
        }

        .artsum-about .activity-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, #176B3A, #80B85B);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
        }

        .artsum-about .activity-card:hover {
          transform: translateY(-9px);
          border-color: #A9CDAE;
          box-shadow: 0 20px 42px rgba(23, 107, 58, 0.13);
        }

        .artsum-about .activity-card:hover::before {
          transform: scaleX(1);
        }

        .artsum-about .activity-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 25px;
        }

        .artsum-about .activity-icon {
          width: 62px;
          height: 62px;
          flex: 0 0 62px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: linear-gradient(145deg, #EAF4EB, #DCEEDD);
          color: #176B3A;
          font-size: 27px;
          transition: transform 0.35s ease, background 0.35s ease,
            color 0.35s ease;
        }

        .artsum-about .activity-card:hover .activity-icon {
          transform: translateY(-3px) rotate(-4deg);
          background: #176B3A;
          color: #FFFFFF;
        }

        .artsum-about .nic-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          max-width: 150px;
          padding: 7px 11px;
          border-radius: 999px;
          background: #F1F7F0;
          border: 1px solid #DCEBDD;
          color: #176B3A;
          font-size: 9px;
          line-height: 1.4;
          font-weight: 800;
          letter-spacing: 0.55px;
          text-align: center;
        }

        .artsum-about .activity-card h5 {
          color: #183B2B;
          font-size: 20px;
          line-height: 1.35;
          font-weight: 800;
          margin: 0 0 12px;
        }

        .artsum-about .activity-card p {
          color: #68756D;
          font-size: 13.5px;
          line-height: 1.85;
          margin: 0;
          flex-grow: 1;
        }

        .artsum-about .product-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 22px;
          padding-top: 14px;
          border-top: 1px solid #EAF1E9;
          color: #176B3A;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .artsum-about .product-card-footer svg {
          font-size: 16px;
          color: #80B85B;
          transition: transform 0.3s ease;
        }

        .artsum-about .activity-card:hover .product-card-footer svg {
          transform: translateX(4px);
        }

        @keyframes productCardEnter {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* RESPONSIVE */
        @media(max-width: 768px) {
          .artsum-about .about-hero {
            padding: 70px 15px 65px;
          }

          .artsum-about .about-section {
            padding: 55px 0;
          }

          .artsum-about .check-grid {
            grid-template-columns: 1fr;
          }

          .artsum-about .owner-card {
            padding: 22px;
          }

          .artsum-about .owner-img-wrap img {
            height: 300px;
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
            min-height: auto;
            padding: 24px 20px 20px;
          }

          .artsum-about .activity-card h5 {
            font-size: 18px;
          }

          .artsum-about .nic-badge {
            max-width: 135px;
            font-size: 8px;
          }
        }
      `}</style>

      {/* 1. HERO SECTION */}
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


      {/* 3. COMPANY OWNER / LEADERSHIP SECTION */}
      <section className="about-section owner-section">
        <div className="container">
          <div className="owner-card">
            <div className="row g-4 align-items-center">
              <div className="col-lg-4 col-md-5">
                <div className="owner-img-wrap">
                  <img src={ownerImage} alt="Founder & Managing Director" />
                  <div className="owner-role-badge">
                    <h5>Mr. Ritesh Mali</h5>
                    <span>Founder & Managing Director</span>
                  </div>
                </div>
              </div>

              <div className="col-lg-8 col-md-7">
                <span className="section-pill">
                  <FaUserTie /> LEADERSHIP & VISION
                </span>
                <h2 className="section-heading">
                  Message From Our <span>Director</span>
                </h2>
                <div className="heading-line"></div>

                <p className="about-text">
                  Under the visionary leadership of{" "}
                  <strong>Mr. Ritesh Mali</strong>,{" "}
                  <strong>ARTSUM INFRATECH PRIVATE LIMITED</strong> was
                  established in 2022 with a clear mission: to bridge quality
                  infrastructure development with sustainable solar and
                  electrical manufacturing.
                </p>

                <div className="owner-quote">
                  “Our focus is simple — build infrastructure that lasts for
                  generations and deliver reliable solar and electrical
                  solutions that empower industries, farmers, and communities.”
                </div>

                <div className="check-grid">
                  <div className="about-check">
                    <FaCheckCircle />
                    <span>Customer-First Engineering</span>
                  </div>
                  <div className="about-check">
                    <FaCheckCircle />
                    <span>Commitment to Timely Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR CORE PRODUCTS SECTION */}
      <section className="about-section products-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-pill">
              <FaBolt /> OUR PRODUCT RANGE
            </span>
            <h2 className="section-heading">
              High-Performance <span>Solar & Electrical</span> Products
            </h2>
            <div className="heading-line center-line"></div>
            <p className="section-subtitle">
              Engineered for durability, safety, and maximum efficiency across
              agricultural, commercial, and industrial applications.
            </p>
          </div>

          <div className="row g-4">
            {products.map((item, idx) => (
              <div className="col-lg-3 col-md-6" key={idx}>
                <div className="product-card">
                  <div className="product-img-box">
                    <img src={item.img} alt={item.title} />
                    <span className="product-tag">{item.category}</span>
                  </div>
                  <div className="product-body">
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                    <div className="product-specs">
                      {item.specs.map((spec, sIdx) => (
                        <span className="spec-pill" key={sIdx}>
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


{/* OUR PRODUCTS & SOLUTIONS */}
<section className="about-section activities-section">
  <div className="container">

    <div className="text-center mb-5">
      <span className="section-pill">
        <FaLeaf /> OUR EXPERTISE
      </span>

      <h2 className="section-heading">
        Our Products <span>& Solutions</span>
      </h2>

      <div className="heading-line center-line"></div>

      <p className="section-subtitle">
        Delivering dependable electrical, industrial and renewable
        energy solutions through quality products and innovative
        technology.
      </p>
    </div>

    <div className="row g-4">
      {activities.map((item, idx) => (
        <div className="col-lg-3 col-md-6" key={idx}>
          <div className="activity-card product-activity-card">

            <div className="activity-top">
              <div className="activity-icon">
                {item.icon}
              </div>

              <span className="nic-badge">
                {item.category}
              </span>
            </div>

            <h5>{item.title}</h5>

            <p>{item.desc}</p>

            <div className="product-card-footer">
              <span>ARTSUM INFRATECH</span>
              <FaBolt />
            </div>

          </div>
        </div>
      ))}
    </div>

  </div>
</section>

    </div>
  );
}