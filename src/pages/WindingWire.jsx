
// import React from "react";

// import {
//   FaCheckCircle,
//   FaArrowRight,
//   FaIndustry,
//   FaShieldAlt,
//   FaAward,
//   FaCog,
//   FaBolt,
//   FaTools,
//   FaBuilding,
//   FaCar,
//   FaMicrochip,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaLayerGroup,
// } from "react-icons/fa";

// import about1 from "../image/about1.png";
// import about2 from "../image/about2.png";
// import about3 from "../image/about3.png";
// import bgImage from "../image/bgiamge.png";

// export default function WindingWire() {

//   const features = [
//     {
//       icon: <FaAward />,
//       title: "Consistent Quality",
//       text: "Focused on maintaining consistent product quality and dependable wire solutions.",
//     },
//     {
//       icon: <FaShieldAlt />,
//       title: "Reliable Performance",
//       text: "Designed to support reliable performance across suitable industrial applications.",
//     },
//     {
//       icon: <FaCog />,
//       title: "Precision Manufacturing",
//       text: "Manufacturing processes focused on precision, uniformity and efficiency.",
//     },
//     {
//       icon: <FaLayerGroup />,
//       title: "Application Flexibility",
//       text: "Wire solutions for different customer requirements and industrial applications.",
//     },
//   ];

//   const applications = [
//     {
//       icon: <FaIndustry />,
//       title: "Industrial Equipment",
//       text: "Electrical and industrial equipment manufacturing.",
//     },
//     {
//       icon: <FaBolt />,
//       title: "Electrical Systems",
//       text: "Suitable winding wire applications in electrical systems.",
//     },
//     {
//       icon: <FaCar />,
//       title: "Automotive",
//       text: "Electrical components and automotive-related applications.",
//     },
//     {
//       icon: <FaMicrochip />,
//       title: "Electrical Components",
//       text: "Applications involving electrical components and assemblies.",
//     },
//   ];

//   return (
//     <div className="artsum-winding">

//       <style>{`

//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

//         .artsum-winding {
//           --green: #176B3A;
//           --dark-green: #183B2B;
//           --light-green: #258348;
//           --accent-green: #80B85B;
//           --soft-green: #EAF4EB;
//           --surface: #F7F9F5;

//           font-family: 'Plus Jakarta Sans', sans-serif;
//           color: #294C37;
//           background: #FFFFFF;
//           overflow-x: hidden;
//         }

//         .artsum-winding * {
//           box-sizing: border-box;
//         }

//         /* HERO SECTION */

//         .artsum-winding .winding-hero {
//           position: relative;
//           padding: 75px 0 70px;
//           background:
//             radial-gradient(
//               circle at 90% 10%,
//               rgba(128,184,91,0.15),
//               transparent 45%
//             ),
//             linear-gradient(180deg, #F7F9F5 0%, #FFFFFF 100%);
//         }

//         .artsum-winding .winding-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           padding: 8px 18px;
//           background: #EAF4EB;
//           border: 1px solid #D5E8D7;
//           border-radius: 999px;
//           color: #176B3A;
//           font-size: 13px;
//           font-weight: 800;
//           letter-spacing: 1px;
//           text-transform: uppercase;
//         }

//         .artsum-winding .winding-tag svg {
//           font-size: 16px;
//         }

//         .artsum-winding .winding-title {
//           font-size: clamp(32px, 4vw, 48px);
//           font-weight: 800;
//           color: #183B2B;
//           line-height: 1.2;
//           letter-spacing: -0.02em;
//           margin: 22px 0 18px;
//         }

//         .artsum-winding .winding-title span {
//           color: #258348;
//         }

//         .artsum-winding .winding-line {
//           height: 5px;
//           width: 72px;
//           border-radius: 10px;
//           background: linear-gradient(90deg, #176B3A, #80B85B);
//           margin-bottom: 24px;
//         }

//         .artsum-winding .winding-description {
//           font-size: 15px;
//           line-height: 1.9;
//           color: #68756D;
//           max-width: 550px;
//           font-weight: 400;
//           margin: 0 0 25px;
//         }

//         .artsum-winding .winding-buttons {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 13px;
//           margin-top: 28px;
//         }

//         .artsum-winding .winding-btn {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//           padding: 14px 23px;
//           border-radius: 999px;
//           background: #176B3A;
//           color: #FFFFFF;
//           font-size: 13px;
//           font-weight: 700;
//           text-decoration: none;
//           border: 1px solid #176B3A;
//           transition: all .3s ease;
//         }

//         .artsum-winding .winding-btn:hover {
//           background: #258348;
//           color: #FFFFFF;
//           transform: translateY(-3px);
//         }

//         .artsum-winding .winding-btn-outline {
//           background: transparent;
//           color: #176B3A;
//         }

//         .artsum-winding .winding-btn-outline:hover {
//           background: #176B3A;
//           color: #FFFFFF;
//         }

//         /* HERO IMAGE */

//         .artsum-winding .winding-img-wrapper {
//           position: relative;
//           padding: 12px;
//         }

//         .artsum-winding .winding-img-wrapper::before {
//           content: "";
//           position: absolute;
//           top: 0;
//           right: 0;
//           width: 75%;
//           height: 85%;
//           background: linear-gradient(
//             135deg,
//             rgba(23,107,58,0.14),
//             rgba(128,184,91,0.08)
//           );
//           border-radius: 28px;
//           z-index: 0;
//         }

//         .artsum-winding .winding-hero-img {
//           position: relative;
//           z-index: 1;
//           width: 100%;
//           height: 390px;
//           object-fit: cover;
//           object-position: center;
//           border-radius: 24px;
//           box-shadow: 0 24px 48px -12px rgba(23,107,58,0.15);
//           border: 4px solid #FFFFFF;
//         }

//         .artsum-winding .winding-floating-badge {
//           position: absolute;
//           bottom: -10px;
//           left: 0;
//           z-index: 2;
//           background: #176B3A;
//           color: #FFFFFF;
//           padding: 14px 22px;
//           border-radius: 15px;
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           box-shadow: 0 10px 30px rgba(23,107,58,0.20);
//         }

//         .artsum-winding .winding-floating-badge svg {
//           color: #C5E6B0;
//           font-size: 24px;
//         }

//         .artsum-winding .winding-floating-badge span {
//           font-size: 13px;
//           font-weight: 600;
//           line-height: 1.5;
//         }

//         /* INTRO SECTION */

//         .artsum-winding .winding-intro {
//           padding: 85px 0;
//           background: #FFFFFF;
//         }

//         .artsum-winding .winding-intro-img {
//           width: 100%;
//           height: 390px;
//           object-fit: cover;
//           border-radius: 20px;
//           box-shadow: 0 18px 40px rgba(23,107,58,0.10);
//         }

//         .artsum-winding .winding-subtitle {
//           color: #258348;
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 1.5px;
//           margin-bottom: 15px;
//           display: inline-block;
//         }

//         .artsum-winding .winding-section-title {
//           font-size: clamp(28px, 3.5vw, 38px);
//           font-weight: 800;
//           color: #183B2B;
//           letter-spacing: -0.02em;
//           line-height: 1.3;
//           margin-bottom: 20px;
//         }

//         .artsum-winding .winding-section-title span {
//           color: #258348;
//         }

//         .artsum-winding .winding-text {
//           color: #68756D;
//           font-size: 14px;
//           line-height: 1.9;
//           margin-bottom: 15px;
//         }

//         .artsum-winding .winding-check-list {
//           list-style: none;
//           padding: 0;
//           margin: 24px 0 0;
//         }

//         .artsum-winding .winding-check-list li {
//           display: flex;
//           align-items: flex-start;
//           gap: 12px;
//           color: #294C37;
//           font-size: 13px;
//           font-weight: 600;
//           margin-bottom: 15px;
//         }

//         .artsum-winding .winding-check-list svg {
//           color: #258348;
//           font-size: 17px;
//           flex-shrink: 0;
//           margin-top: 2px;
//         }

//         /* FEATURES */

//         .artsum-winding .winding-features {
//           padding: 80px 0;
//           background: #F7F9F5;
//           border-top: 1px solid #E1ECE3;
//           border-bottom: 1px solid #E1ECE3;
//         }

//         .artsum-winding .winding-heading {
//           text-align: center;
//           max-width: 680px;
//           margin: 0 auto 48px;
//         }

//         .artsum-winding .winding-heading p {
//           color: #68756D;
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 18px auto 0;
//         }

//         .artsum-winding .winding-feature-card {
//           height: 100%;
//           padding: 30px 24px;
//           background: #FFFFFF;
//           border: 1px solid #E1ECE3;
//           border-radius: 18px;
//           box-shadow: 0 4px 20px rgba(23,107,58,0.04);
//           transition: all .35s ease;
//           position: relative;
//           overflow: hidden;
//         }

//         .artsum-winding .winding-feature-card::after {
//           content: "";
//           position: absolute;
//           bottom: 0;
//           left: 0;
//           width: 100%;
//           height: 4px;
//           background: linear-gradient(90deg, #176B3A, #80B85B);
//           transform: scaleX(0);
//           transform-origin: left;
//           transition: transform .35s ease;
//         }

//         .artsum-winding .winding-feature-card:hover {
//           transform: translateY(-8px);
//           border-color: #258348;
//           box-shadow: 0 15px 35px rgba(23,107,58,0.10);
//         }

//         .artsum-winding .winding-feature-card:hover::after {
//           transform: scaleX(1);
//         }

//         .artsum-winding .winding-feature-icon {
//           width: 58px;
//           height: 58px;
//           border-radius: 15px;
//           background: #EAF4EB;
//           color: #258348;
//           font-size: 25px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 22px;
//           transition: all .3s ease;
//         }

//         .artsum-winding .winding-feature-card:hover .winding-feature-icon {
//           background: #176B3A;
//           color: #FFFFFF;
//           transform: scale(1.05);
//         }

//         .artsum-winding .winding-feature-card h3 {
//           color: #183B2B;
//           font-size: 17px;
//           font-weight: 800;
//           margin-bottom: 10px;
//         }

//         .artsum-winding .winding-feature-card p {
//           color: #68756D;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* APPLICATIONS */

//         .artsum-winding .winding-applications {
//           padding: 85px 0;
//           background: #FFFFFF;
//         }

//         .artsum-winding .winding-application-card {
//           display: flex;
//           align-items: flex-start;
//           gap: 17px;
//           height: 100%;
//           padding: 24px 20px;
//           border: 1px solid #E1ECE3;
//           border-radius: 15px;
//           background: #FFFFFF;
//           transition: all .3s ease;
//         }

//         .artsum-winding .winding-application-card:hover {
//           border-color: #80B85B;
//           background: #F7F9F5;
//           transform: translateY(-5px);
//           box-shadow: 0 12px 25px rgba(23,107,58,0.07);
//         }

//         .artsum-winding .winding-application-icon {
//           width: 50px;
//           height: 50px;
//           flex-shrink: 0;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 13px;
//           background: #EAF4EB;
//           color: #176B3A;
//           font-size: 22px;
//         }

//         .artsum-winding .winding-application-card h4 {
//           font-size: 15px;
//           font-weight: 800;
//           color: #183B2B;
//           margin-bottom: 7px;
//         }

//         .artsum-winding .winding-application-card p {
//           font-size: 12px;
//           color: #68756D;
//           line-height: 1.7;
//           margin: 0;
//         }

//         /* QUALITY SECTION */

//         .artsum-winding .winding-quality {
//           position: relative;
//           isolation: isolate;
//           overflow: hidden;
//           padding: 80px 0;
//           color: #FFFFFF;
//           background: #176B3A;
//         }

//         .artsum-winding .winding-quality::before {
//           content: "";
//           position: absolute;
//           inset: -8px;
//           z-index: -2;
//           background-image: url(${bgImage});
//           background-size: cover;
//           background-position: center;
//           filter: blur(4px);
//         }

//         .artsum-winding .winding-quality::after {
//           content: "";
//           position: absolute;
//           inset: 0;
//           z-index: -1;
//           background: linear-gradient(
//             135deg,
//             rgba(16,77,43,0.88),
//             rgba(23,107,58,0.82),
//             rgba(37,131,72,0.88)
//           );
//         }

//         .artsum-winding .winding-quality .container {
//           position: relative;
//           z-index: 2;
//         }

//         .artsum-winding .winding-quality h2 {
//           font-size: clamp(28px, 3.5vw, 38px);
//           font-weight: 800;
//           color: #FFFFFF;
//           letter-spacing: -0.02em;
//           margin-bottom: 20px;
//         }

//         .artsum-winding .winding-quality h2 span {
//           color: #C5E6B0;
//         }

//         .artsum-winding .winding-quality p {
//           color: #E1ECE3;
//           font-size: 14px;
//           line-height: 1.9;
//           max-width: 650px;
//         }

//         .artsum-winding .winding-quality-img {
//           width: 100%;
//           height: 300px;
//           object-fit: cover;
//           border-radius: 20px;
//           border: 4px solid rgba(255,255,255,0.35);
//           box-shadow: 0 20px 40px rgba(0,0,0,0.18);
//         }

//         /* CTA */

//         .artsum-winding .winding-cta-wrapper {
//           padding: 60px 15px;
//           background: #FFFFFF;
//         }

//         .artsum-winding .winding-cta {
//           max-width: 1140px;
//           margin: 0 auto;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 30px;
//           background: #F7F9F5;
//           border: 1px solid #E1ECE3;
//           border-radius: 22px;
//           overflow: hidden;
//           box-shadow: 0 12px 30px rgba(23,107,58,0.07);
//         }

//         .artsum-winding .winding-cta-content {
//           display: flex;
//           align-items: center;
//           gap: 22px;
//           padding: 32px 20px 32px 42px;
//           flex: 1;
//         }

//         .artsum-winding .winding-cta-icon {
//           width: 64px;
//           height: 64px;
//           border-radius: 16px;
//           background: #176B3A;
//           color: #FFFFFF;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 27px;
//           flex-shrink: 0;
//         }

//         .artsum-winding .winding-cta h3 {
//           color: #183B2B;
//           font-size: clamp(20px, 2.4vw, 26px);
//           font-weight: 800;
//           line-height: 1.4;
//           margin: 0 0 8px;
//         }

//         .artsum-winding .winding-cta h3 span {
//           color: #258348;
//         }

//         .artsum-winding .winding-cta p {
//           color: #68756D;
//           font-size: 13px;
//           line-height: 1.7;
//           margin: 0;
//         }

//         .artsum-winding .winding-cta-img {
//           width: 35%;
//           height: 190px;
//           object-fit: cover;
//           clip-path: polygon(12% 0, 100% 0, 100% 100%, 0% 100%);
//         }

//         /* RESPONSIVE */

//         @media(max-width: 991px) {

//           .artsum-winding .winding-hero {
//             padding: 55px 0;
//           }

//           .artsum-winding .winding-hero-img {
//             height: 320px;
//             margin-top: 20px;
//           }

//           .artsum-winding .winding-intro-img {
//             height: 320px;
//           }

//           .artsum-winding .winding-cta-content {
//             padding: 25px;
//           }

//         }

//         @media(max-width: 767px) {

//           .artsum-winding .winding-hero {
//             padding: 40px 10px 50px;
//           }

//           .artsum-winding .winding-title {
//             font-size: 32px;
//           }

//           .artsum-winding .winding-description {
//             font-size: 14px;
//           }

//           .artsum-winding .winding-hero-img {
//             height: 240px;
//             border-radius: 18px;
//           }

//           .artsum-winding .winding-floating-badge {
//             padding: 10px 16px;
//             bottom: -5px;
//             left: 8px;
//           }

//           .artsum-winding .winding-floating-badge span {
//             font-size: 12px;
//           }

//           .artsum-winding .winding-buttons {
//             gap: 10px;
//           }

//           .artsum-winding .winding-btn {
//             padding: 12px 17px;
//             font-size: 12px;
//           }

//           .artsum-winding .winding-intro {
//             padding: 55px 10px;
//           }

//           .artsum-winding .winding-intro-img {
//             height: 240px;
//           }

//           .artsum-winding .winding-features {
//             padding: 55px 10px;
//           }

//           .artsum-winding .winding-feature-card {
//             padding: 22px 12px;
//             text-align: center;
//           }

//           .artsum-winding .winding-feature-icon {
//             margin: 0 auto 16px;
//             width: 48px;
//             height: 48px;
//             font-size: 21px;
//           }

//           .artsum-winding .winding-feature-card h3 {
//             font-size: 14px;
//           }

//           .artsum-winding .winding-feature-card p {
//             font-size: 12px;
//           }

//           .artsum-winding .winding-applications {
//             padding: 55px 10px;
//           }

//           .artsum-winding .winding-application-card {
//             padding: 17px 12px;
//             gap: 10px;
//           }

//           .artsum-winding .winding-application-icon {
//             width: 40px;
//             height: 40px;
//             font-size: 18px;
//           }

//           .artsum-winding .winding-application-card h4 {
//             font-size: 13px;
//           }

//           .artsum-winding .winding-application-card p {
//             font-size: 11px;
//           }

//           .artsum-winding .winding-quality {
//             padding: 55px 10px;
//           }

//           .artsum-winding .winding-quality-img {
//             height: 230px;
//             margin-top: 15px;
//           }

//           .artsum-winding .winding-cta-wrapper {
//             padding: 40px 15px;
//           }

//           .artsum-winding .winding-cta {
//             flex-direction: column;
//             text-align: center;
//           }

//           .artsum-winding .winding-cta-content {
//             flex-direction: column;
//             padding: 28px 20px 15px;
//           }

//           .artsum-winding .winding-cta-img {
//             width: 100%;
//             height: 150px;
//             clip-path: none;
//           }

//         }

//       `}</style>

//       {/* HERO SECTION */}

//       <section className="winding-hero">
//         <div className="container">

//           <div className="row align-items-center g-5">

//             <div className="col-lg-6">

//               <div className="winding-tag">
//                 <FaLayerGroup />
//                 OUR PRODUCTS
//               </div>

//               <h1 className="winding-title">
//                 4 Winding Wire
//                 <span> Solutions</span>
//               </h1>

//               <div className="winding-line"></div>

//               <p className="winding-description">
//                 ARTSUM INFRATECH is committed to delivering dependable
//                 winding wire solutions with a focus on quality, precision,
//                 innovation and customer satisfaction.
//               </p>

//               <div className="winding-buttons">

//                 <a href="/contact" className="winding-btn">
//                   Get a Quote
//                   <FaArrowRight />
//                 </a>

//                 <a href="#winding-features" className="winding-btn winding-btn-outline">
//                   Explore Features
//                 </a>

//               </div>

//             </div>

//             <div className="col-lg-6">

//               <div className="winding-img-wrapper">

//                 <img
//                   src={about1}
//                   alt="White winding wire manufacturing"
//                   className="winding-hero-img"
//                 />

//                 <div className="winding-floating-badge">
//                   <FaCheckCircle />
//                   <span>
//                     Quality. Precision.<br />
//                     Reliability.
//                   </span>
//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* ABOUT PRODUCT */}

//       <section className="winding-intro">
//         <div className="container">

//           <div className="row align-items-center g-5">

//             <div className="col-lg-6">

//               <img
//                 src={about2}
//                 alt="White winding wire product"
//                 className="winding-intro-img"
//               />

//             </div>

//             <div className="col-lg-6">

//               <span className="winding-subtitle">
//                 ABOUT OUR PRODUCT
//               </span>

//               <h2 className="winding-section-title">
//                 Reliable Winding Wire for
//                 <span> Industrial Requirements</span>
//               </h2>

//               <p className="winding-text">
//                 At ARTSUM INFRATECH PRIVATE LIMITED, we focus on
//                 providing winding wire solutions that support different
//                 electrical and industrial requirements.
//               </p>

//               <p className="winding-text">
//                 Our approach emphasizes manufacturing precision,
//                 consistent quality and customer-focused solutions.
//                 We continuously work towards improving our processes
//                 and delivering dependable products.
//               </p>

//               <ul className="winding-check-list">

//                 <li>
//                   <FaCheckCircle />
//                   Focus on consistent product quality
//                 </li>

//                 <li>
//                   <FaCheckCircle />
//                   Precision-focused manufacturing
//                 </li>

//                 <li>
//                   <FaCheckCircle />
//                   Customer-oriented product solutions
//                 </li>

//                 <li>
//                   <FaCheckCircle />
//                   Commitment to continuous improvement
//                 </li>

//               </ul>

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* KEY FEATURES */}

//       <section className="winding-features" id="winding-features">
//         <div className="container">

//           <div className="winding-heading">

//             <span className="winding-subtitle">
//               PRODUCT FEATURES
//             </span>

//             <h2 className="winding-section-title">
//               Why Choose Our <span>Winding Wire?</span>
//             </h2>

//             <div className="winding-line mx-auto"></div>

//             <p>
//               We focus on quality, precision and dependable manufacturing
//               practices to support our customers' requirements.
//             </p>

//           </div>

//           <div className="row g-4">

//             {features.map((item, index) => (
//               <div className="col-6 col-lg-3" key={index}>

//                 <div className="winding-feature-card">

//                   <div className="winding-feature-icon">
//                     {item.icon}
//                   </div>

//                   <h3>{item.title}</h3>

//                   <p>{item.text}</p>

//                 </div>

//               </div>
//             ))}

//           </div>

//         </div>
//       </section>

//       {/* APPLICATIONS */}

//       <section className="winding-applications">
//         <div className="container">

//           <div className="winding-heading">

//             <span className="winding-subtitle">
//               INDUSTRIAL APPLICATIONS
//             </span>

//             <h2 className="winding-section-title">
//               Applications of <span>Winding Wire</span>
//             </h2>

//             <div className="winding-line mx-auto"></div>

//             <p>
//               Winding wire solutions can support a range of electrical
//               and industrial applications depending on product specifications.
//             </p>

//           </div>

//           <div className="row g-4">

//             {applications.map((item, index) => (
//               <div className="col-6 col-lg-3" key={index}>

//                 <div className="winding-application-card">

//                   <div className="winding-application-icon">
//                     {item.icon}
//                   </div>

//                   <div>
//                     <h4>{item.title}</h4>
//                     <p>{item.text}</p>
//                   </div>

//                 </div>

//               </div>
//             ))}

//           </div>

//         </div>
//       </section>

//       {/* QUALITY SECTION */}

//       <section className="winding-quality">
//         <div className="container">

//           <div className="row align-items-center g-5">

//             <div className="col-lg-7">

//               <span className="winding-subtitle" style={{ color: "#C5E6B0" }}>
//                 OUR COMMITMENT
//               </span>

//               <h2>
//                 Quality and Precision at
//                 <span> Every Step</span>
//               </h2>

//               <p>
//                 At ARTSUM INFRATECH, our focus is on maintaining
//                 dependable manufacturing practices and consistent
//                 product quality. We believe that attention to detail,
//                 continuous improvement and customer satisfaction
//                 are essential to long-term growth.
//               </p>

//             </div>

//             <div className="col-lg-5">

//               <img
//                 src={about3}
//                 alt="Winding wire product quality"
//                 className="winding-quality-img"
//               />

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* GET A QUOTE BANNER */}

//       <div className="winding-cta-wrapper">

//         <section className="winding-cta">

//           <div className="winding-cta-content">

//             <div className="winding-cta-icon">
//               <FaPhoneAlt />
//             </div>

//             <div>

//               <h3>
//                 Looking for Reliable
//                 <span> Winding Wire Solutions?</span>
//               </h3>

//               <p>
//                 Connect with our team to discuss your product requirements.
//               </p>

//               <div className="mt-3">
//                 <a href="/contact" className="winding-btn">
//                   Contact Us
//                   <FaArrowRight />
//                 </a>
//               </div>

//             </div>

//           </div>

//           <img
//             src={about1}
//             alt="White winding wire"
//             className="winding-cta-img"
//           />

//         </section>

//       </div>

//     </div>
//   );
// }

import React from "react";

import {
  FaShieldAlt,
  FaLayerGroup,
  FaLeaf,
  FaCheckCircle,
  FaBullseye,
  FaIndustry,
  FaBolt,
  FaCogs,
  FaArrowRight,
  FaEnvelope,
} from "react-icons/fa";

import about1 from "../image/about1.png";
import about2 from "../image/about2.png";
import about3 from "../image/about3.png";
import product from "../image/product1.png";
export default function WindingWire() {

  const applications = [
    {
      icon: <FaIndustry />,
      title: "Transformers",
      text: "Used in suitable transformer winding applications.",
    },
    {
      icon: <FaCogs />,
      title: "Electric Motors",
      text: "Suitable for different types of electric motor applications.",
    },
    {
      icon: <FaLayerGroup />,
      title: "Coils & Inductors",
      text: "For suitable coil, choke and inductor applications.",
    },
    {
      icon: <FaBolt />,
      title: "Electrical Equipment",
      text: "Applications in various electrical devices and equipment.",
    },
  ];

  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Reliable Performance",
    },
    {
      icon: <FaLayerGroup />,
      title: "Consistent Quality",
    },
    {
      icon: <FaLeaf />,
      title: "Durable Solutions",
    },
  ];

  const highlights = [
    "Focus on uniform product quality",
    "Designed for electrical winding applications",
    "Precision-focused manufacturing processes",
    "Suitable for different industrial requirements",
  ];

  return (
    <div className="artsum-four-wire">

      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .artsum-four-wire {
          --green: #176B3A;
          --dark-green: #003D2B;
          --light-green: #258348;
          --accent-green: #80B85B;
          --soft-green: #EAF4EB;
          --surface: #F7F9F5;

          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #183B2B;
          background: #FFFFFF;
          overflow: hidden;
        }

        .artsum-four-wire * {
          box-sizing: border-box;
        }

        /* HERO SECTION */

        .artsum-four-wire .fw-hero {
          position: relative;
          min-height: 440px;
          background: #003D2B;
          overflow: hidden;
        }

        .artsum-four-wire .fw-hero-image {
          position: absolute;
          top: 0;
          right: 0;
          width: 54%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          clip-path: polygon(24% 0, 100% 0, 100% 100%, 0 100%);
        }

        .artsum-four-wire .fw-hero::after {
          content: "";
          position: absolute;
          top: -5%;
          right: 51%;
          width: 9px;
          height: 115%;
          background: #80B85B;
          transform: rotate(28deg);
          transform-origin: center;
          border-radius: 20px;
          z-index: 2;
        }

        .artsum-four-wire .fw-hero-content {
          position: relative;
          z-index: 3;
          width: 53%;
          padding: 65px 25px 55px 0;
        }

        .artsum-four-wire .fw-label {
          display: inline-flex;
          align-items: center;
          padding: 8px 19px;
          background: #A6DF58;
          color: #003D2B;
          border-radius: 50px;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: .5px;
          margin-bottom: 20px;
        }

        .artsum-four-wire .fw-hero h1 {
          font-size: clamp(38px, 4.5vw, 58px);
          line-height: 1.12;
          font-weight: 800;
          letter-spacing: -1.5px;
          color: #FFFFFF;
          margin-bottom: 20px;
        }

        .artsum-four-wire .fw-hero h1 span {
          color: #A6DF58;
        }

        .artsum-four-wire .fw-hero-description {
          font-size: 14px;
          line-height: 1.9;
          color: #E0EEE7;
          max-width: 480px;
          margin-bottom: 28px;
        }

        .artsum-four-wire .fw-benefits {
          display: flex;
          align-items: center;
          gap: 0;
          max-width: 480px;
        }

        .artsum-four-wire .fw-benefit {
          flex: 1;
          text-align: center;
          padding: 5px 12px;
          border-right: 1px solid rgba(255,255,255,.35);
        }

        .artsum-four-wire .fw-benefit:last-child {
          border-right: 0;
        }

        .artsum-four-wire .fw-benefit svg {
          display: block;
          font-size: 26px;
          color: #A6DF58;
          margin: 0 auto 9px;
        }

        .artsum-four-wire .fw-benefit span {
          display: block;
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 700;
          line-height: 1.5;
        }

        /* PRODUCT OVERVIEW */

        .artsum-four-wire .fw-overview {
          padding: 75px 0 45px;
          background: #FFFFFF;
        }

        .artsum-four-wire .fw-overview-visual {
          position: relative;
          min-height: 335px;
          padding: 15px 35px 20px 0;
        }

        .artsum-four-wire .fw-overview-main {
          width: 100%;
          height: 300px;
          object-fit: cover;
          border-radius: 16px;
          box-shadow: 0 12px 35px rgba(0,0,0,.09);
        }

        .artsum-four-wire .fw-overview-small {
          position: absolute;
          width: 64%;
          height: 200px;
          object-fit: cover;
          right: 0;
          bottom: 0;
          border: 6px solid #FFFFFF;
          border-radius: 17px;
          box-shadow: 0 12px 30px rgba(0,0,0,.15);
        }

        .artsum-four-wire .fw-overview-visual::before {
          content: "";
          position: absolute;
          width: 120px;
          height: 90px;
          top: 0;
          left: 0;
          border-top: 9px solid #80B85B;
          border-left: 9px solid #176B3A;
          border-radius: 20px 0 0 0;
          z-index: 0;
        }

        .artsum-four-wire .fw-overview-main,
        .artsum-four-wire .fw-overview-small {
          position: relative;
          z-index: 1;
        }

        .artsum-four-wire .fw-overview-small {
          position: absolute;
          z-index: 2;
        }

        .artsum-four-wire .fw-overview-content {
          padding: 5px 0 10px 30px;
        }

        .artsum-four-wire .fw-section-tag {
          color: #176B3A;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          display: inline-block;
          margin-bottom: 13px;
        }

        .artsum-four-wire .fw-overview h2 {
          font-size: clamp(28px, 3vw, 38px);
          color: #183B2B;
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -1px;
          margin-bottom: 15px;
        }

        .artsum-four-wire .fw-overview h2 span {
          color: #258348;
        }

        .artsum-four-wire .fw-overview-content > p {
          color: #68756D;
          font-size: 14px;
          line-height: 1.85;
          margin-bottom: 18px;
        }

        .artsum-four-wire .fw-check-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .artsum-four-wire .fw-check-list li {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          color: #34463B;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 13px;
          line-height: 1.6;
        }

        .artsum-four-wire .fw-check-list svg {
          flex-shrink: 0;
          color: #FFFFFF;
          background: #65BB39;
          border-radius: 50%;
          padding: 4px;
          font-size: 19px;
          margin-top: 1px;
        }

        /* FOCUS BANNER */

        .artsum-four-wire .fw-focus-wrapper {
          padding: 20px 0 40px;
        }

        .artsum-four-wire .fw-focus {
          position: relative;
          display: flex;
          align-items: center;
          gap: 30px;
          padding: 25px 40px;
          min-height: 125px;
          background: linear-gradient(100deg, #F2F8EF, #E8F3E1);
          border: 1px solid #DFECDD;
          border-radius: 22px;
          overflow: hidden;
        }

        .artsum-four-wire .fw-focus-icon {
          width: 95px;
          min-width: 95px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #176B3A;
          font-size: 48px;
          border-right: 1px solid #A9CBA7;
          padding-right: 25px;
        }

        .artsum-four-wire .fw-focus-content {
          position: relative;
          z-index: 2;
        }

        .artsum-four-wire .fw-focus h3 {
          font-size: 23px;
          font-weight: 800;
          color: #176B3A;
          margin-bottom: 6px;
        }

        .artsum-four-wire .fw-focus p {
          font-size: 14px;
          line-height: 1.7;
          color: #334A3A;
          margin: 0;
          max-width: 650px;
        }

        .artsum-four-wire .fw-focus-decoration {
          position: absolute;
          right: 40px;
          font-size: 90px;
          color: rgba(128,184,91,.23);
        }

        /* APPLICATIONS */

        .artsum-four-wire .fw-applications {
          padding: 0 0 75px;
          background: #FFFFFF;
        }

        .artsum-four-wire .fw-app-heading {
          text-align: center;
          margin-bottom: 35px;
        }

        .artsum-four-wire .fw-app-heading h2 {
          color: #183B2B;
          font-size: clamp(27px, 3vw, 36px);
          font-weight: 800;
          letter-spacing: -1px;
          margin: 5px 0 0;
        }

        .artsum-four-wire .fw-app-heading h2 span {
          color: #258348;
        }

        .artsum-four-wire .fw-app-card {
          height: 100%;
          min-height: 175px;
          padding: 25px 17px;
          text-align: center;
          background: #FFFFFF;
          border: 1px solid #E5EAE5;
          border-radius: 16px;
          box-shadow: 0 3px 7px rgba(0,0,0,.04);
          transition: all .3s ease;
        }

        .artsum-four-wire .fw-app-card:hover {
          transform: translateY(-7px);
          border-color: #80B85B;
          box-shadow: 0 12px 28px rgba(23,107,58,.09);
        }

        .artsum-four-wire .fw-app-icon {
          font-size: 34px;
          color: #176B3A;
          margin-bottom: 15px;
        }

        .artsum-four-wire .fw-app-card h3 {
          font-size: 16px;
          color: #183B2B;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .artsum-four-wire .fw-app-card p {
          font-size: 12px;
          color: #68756D;
          line-height: 1.7;
          margin: 0;
        }

        /* CTA */

        .artsum-four-wire .fw-cta {
          position: relative;
          display: flex;
          align-items: center;
          min-height: 250px;
          margin-bottom: 60px;
          overflow: hidden;
          border-radius: 22px;
          background: linear-gradient(110deg, #00452D, #176B3A);
        }

        .artsum-four-wire .fw-cta-content {
          position: relative;
          z-index: 2;
          width: 57%;
          padding: 35px 45px;
        }

        .artsum-four-wire .fw-cta h2 {
          color: #FFFFFF;
          font-size: clamp(25px, 3vw, 36px);
          font-weight: 800;
          line-height: 1.3;
          margin-bottom: 12px;
        }

        .artsum-four-wire .fw-cta h2 span {
          display: block;
          color: #A6DF58;
        }

        .artsum-four-wire .fw-cta p {
          color: #E1ECE3;
          font-size: 13px;
          line-height: 1.8;
          max-width: 420px;
          margin-bottom: 20px;
        }

        .artsum-four-wire .fw-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #FFFFFF;
          color: #183B2B;
          border-radius: 50px;
          padding: 12px 23px;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          transition: .3s ease;
        }

        .artsum-four-wire .fw-cta-btn:hover {
          background: #A6DF58;
          color: #003D2B;
          transform: translateY(-3px);
        }

        .artsum-four-wire .fw-cta-img {
          position: absolute;
          top: 0;
          right: 0;
          width: 46%;
          height: 100%;
          object-fit: cover;
          clip-path: polygon(25% 0, 100% 0, 100% 100%, 0 100%);
        }

        /* RESPONSIVE */

        @media(max-width: 991px) {

          .artsum-four-wire .fw-hero {
            padding: 0;
            min-height: 0;
          }

          .artsum-four-wire .fw-hero-content {
            width: 58%;
            padding: 50px 15px 45px 0;
          }

          .artsum-four-wire .fw-hero-image {
            width: 48%;
          }

          .artsum-four-wire .fw-overview-content {
            padding: 15px 0 0;
          }

          .artsum-four-wire .fw-focus-decoration {
            display: none;
          }

          .artsum-four-wire .fw-cta-content {
            width: 60%;
          }

        }

        @media(max-width: 767px) {

          .artsum-four-wire .fw-hero {
            display: flex;
            flex-direction: column;
            background: #003D2B;
          }

          .artsum-four-wire .fw-hero-content {
            width: 100%;
            padding: 45px 20px 30px;
          }

          .artsum-four-wire .fw-hero h1 {
            font-size: 38px;
          }

          .artsum-four-wire .fw-hero-description {
            font-size: 13px;
          }

          .artsum-four-wire .fw-hero-image {
            position: relative;
            width: 100%;
            height: 245px;
            clip-path: none;
            display: block;
          }

          .artsum-four-wire .fw-hero::after {
            display: none;
          }

          .artsum-four-wire .fw-benefit {
            padding: 5px 7px;
          }

          .artsum-four-wire .fw-benefit span {
            font-size: 10px;
          }

          .artsum-four-wire .fw-benefit svg {
            font-size: 22px;
          }

          .artsum-four-wire .fw-overview {
            padding: 55px 10px 30px;
          }

          .artsum-four-wire .fw-overview-visual {
            min-height: 285px;
            padding-right: 20px;
            margin-bottom: 20px;
          }

          .artsum-four-wire .fw-overview-main {
            height: 250px;
          }

          .artsum-four-wire .fw-overview-small {
            height: 120px;
            width: 65%;
          }

          .artsum-four-wire .fw-overview-content {
            padding: 10px 5px;
          }

          .artsum-four-wire .fw-overview h2 {
            font-size: 29px;
          }

          .artsum-four-wire .fw-overview-content > p {
            font-size: 13px;
          }

          .artsum-four-wire .fw-check-list li {
            font-size: 12px;
          }

          .artsum-four-wire .fw-focus-wrapper {
            padding: 20px 12px 40px;
          }

          .artsum-four-wire .fw-focus {
            padding: 22px 18px;
            gap: 15px;
            border-radius: 15px;
          }

          .artsum-four-wire .fw-focus-icon {
            width: 58px;
            min-width: 58px;
            height: 65px;
            font-size: 34px;
            padding-right: 12px;
          }

          .artsum-four-wire .fw-focus h3 {
            font-size: 18px;
          }

          .artsum-four-wire .fw-focus p {
            font-size: 11px;
          }

          .artsum-four-wire .fw-applications {
            padding: 0 12px 50px;
          }

          .artsum-four-wire .fw-app-heading {
            margin-bottom: 25px;
          }

          .artsum-four-wire .fw-app-card {
            min-height: 155px;
            padding: 20px 10px;
          }

          .artsum-four-wire .fw-app-icon {
            font-size: 28px;
          }

          .artsum-four-wire .fw-app-card h3 {
            font-size: 13px;
          }

          .artsum-four-wire .fw-app-card p {
            font-size: 11px;
          }

          .artsum-four-wire .fw-cta {
            margin: 0 12px 45px;
            display: flex;
            flex-direction: column;
            border-radius: 17px;
          }

          .artsum-four-wire .fw-cta-content {
            width: 100%;
            padding: 30px 22px;
          }

          .artsum-four-wire .fw-cta-img {
            position: relative;
            width: 100%;
            height: 180px;
            clip-path: none;
          }

          .artsum-four-wire .fw-cta h2 {
            font-size: 27px;
          }

        }

      `}</style>

      {/* HERO */}

      <section className="fw-hero">

        <div className="container">

          <div className="fw-hero-content">

            <span className="fw-label">
              OUR PRODUCT
            </span>

            <h1>
              4 Winding <span>Wire</span>
            </h1>

            <p className="fw-hero-description">
              High-quality winding wire solutions designed for
              electrical and industrial applications, with a focus
              on reliability, precision and long-lasting performance.
            </p>

            <div className="fw-benefits">

              {features.map((item, index) => (
                <div className="fw-benefit" key={index}>
                  {item.icon}
                  <span>{item.title}</span>
                </div>
              ))}

            </div>

          </div>

        </div>

        <img
          src={about1}
          alt="White winding wire coils"
          className="fw-hero-image"
        />

      </section>

      {/* PRODUCT OVERVIEW */}

      <section className="fw-overview">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <div className="fw-overview-visual">

                <img
                  src={about2}
                  alt="White winding wire close up"
                  className="fw-overview-main"
                />

                <img
                  src={product}
                  alt="Winding wire manufacturing"
                  className="fw-overview-small"
                />

              </div>

            </div>

            <div className="col-lg-6">

              <div className="fw-overview-content">

                <span className="fw-section-tag">
                  PRODUCT OVERVIEW
                </span>

                <h2>
                  About 4 Winding <span>Wire</span>
                </h2>

                <p>
                  Our 4 Winding Wire solutions are intended for
                  electrical and industrial winding applications.
                  At ARTSUM INFRATECH, we focus on quality materials,
                  manufacturing precision and dependable product
                  performance to support customer requirements.
                </p>

                <ul className="fw-check-list">

                  {highlights.map((item, index) => (
                    <li key={index}>
                      <FaCheckCircle />
                      {item}
                    </li>
                  ))}

                </ul>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* OUR FOCUS */}

      <section className="fw-focus-wrapper">

        <div className="container">

          <div className="fw-focus">

            <div className="fw-focus-icon">
              <FaBullseye />
            </div>

            <div className="fw-focus-content">

              <h3>Our Focus</h3>

              <p>
                Delivering dependable winding wire solutions with a
                commitment to quality, precision and customer satisfaction.
              </p>

            </div>

            <FaLayerGroup className="fw-focus-decoration" />

          </div>

        </div>

      </section>

      {/* APPLICATIONS */}

      <section className="fw-applications">

        <div className="container">

          <div className="fw-app-heading">

            <span className="fw-section-tag">
              APPLICATIONS
            </span>

            <h2>
              Where It Can Be <span>Used</span>
            </h2>

          </div>

          <div className="row g-3">

            {applications.map((item, index) => (
              <div className="col-6 col-lg-3" key={index}>

                <div className="fw-app-card">

                  <div className="fw-app-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* GET A QUOTE */}

      <section className="container">

        <div className="fw-cta">

          <div className="fw-cta-content">

            <h2>
              Get a Quote for
              <span>4 Winding Wire</span>
            </h2>

            <p>
              Share your requirements with our team and get the
              right winding wire solution for your application.
            </p>

            <a href="/contact" className="fw-cta-btn">
              Get a Quote
              <FaArrowRight />
            </a>

          </div>

          <img
            src={about3}
            alt="Winding wire spool"
            className="fw-cta-img"
          />

        </div>

      </section>

    </div>
  );
}
