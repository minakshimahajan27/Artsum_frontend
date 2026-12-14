
// import React from "react";
// import companyImage from "../image/company.png";

// import {
//   FaEye,
//   FaIndustry,
//   FaLeaf,
//   FaAward,
//   FaArrowRight,
//   FaChartLine,
//   FaHandshake,
//   FaLightbulb,
// } from "react-icons/fa";

// export default function Vision() {
//   const visionPoints = [
//     {
//       icon: <FaIndustry />,
//       title: "Manufacturing Excellence",
//       text: "To establish excellence in manufacturing through efficient processes and consistent product quality.",
//     },
//     {
//       icon: <FaLightbulb />,
//       title: "Innovation & Technology",
//       text: "To embrace modern technologies and innovative solutions for continuous improvement.",
//     },
//     {
//       icon: <FaAward />,
//       title: "Quality Commitment",
//       text: "To maintain high standards of quality, reliability and performance in every product.",
//     },
//     {
//       icon: <FaLeaf />,
//       title: "Sustainable Growth",
//       text: "To promote responsible manufacturing practices and contribute to a sustainable future.",
//     },
//   ];

//   return (
//     <div className="vision-page">

//       {/* HERO SECTION */}
//       <section className="vision-hero">
//         <div className="vision-hero-overlay"></div>

//         <div className="container vision-hero-content">
//           <span className="vision-tag">OUR VISION</span>

//           <h1>
//             Building a Better Future Through
//             <span> Innovation & Excellence</span>
//           </h1>

//           <p>
//             Our vision is to become a trusted name in the manufacturing
//             industry through quality, innovation and continuous growth.
//           </p>

//           <div className="vision-breadcrumb">
//             <span>Home</span>
//             <FaArrowRight />
//             <strong>Our Vision</strong>
//           </div>
//         </div>
//       </section>

//       {/* MAIN VISION SECTION */}
//       <section className="vision-main-section">
//         <div className="container">
//           <div className="row align-items-center g-5">

//             <div className="col-lg-6">
//               <div className="vision-image-wrap">
//                 <img
//                   src={companyImage}
//                   alt="Artsum Infratech Manufacturing"
//                   className="vision-main-image"
//                 />

//                 <div className="vision-image-label">
//                   <FaEye />

//                   <div>
//                     <h5>Our Vision</h5>
//                     <p>Progress with Purpose</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="col-lg-6">
//               <span className="vision-section-tag">
//                 WHERE WE WANT TO BE
//               </span>

//               <h2 className="vision-heading">
//                 A Vision Driven by
//                 <span> Progress & Possibilities</span>
//               </h2>

//               <p className="vision-description">
//                 At ARTSUM INFRATECH PRIVATE LIMITED, we aspire to build
//                 a strong and trusted presence in the manufacturing sector.
//                 We aim to achieve this through product quality, technological
//                 advancement and a commitment to customer satisfaction.
//               </p>

//               <p className="vision-description">
//                 We believe in continuous improvement, developing strong
//                 relationships and creating long-term value for our customers,
//                 partners and the industry.
//               </p>

//               <div className="vision-highlight">
//                 <FaChartLine />

//                 <div>
//                   <h5>Growing with Innovation</h5>
//                   <p>
//                     Moving forward with quality, technology and a commitment
//                     to excellence.
//                   </p>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* FUTURE FOCUS SECTION */}
//       <section className="vision-focus-section">
//         <div className="container">

//           <div className="text-center vision-section-header">
//             <span className="vision-section-tag">
//               OUR FUTURE FOCUS
//             </span>

//             <h2 className="vision-heading">
//               What Drives Our <span>Vision</span>
//             </h2>

//             <p>
//               Our vision is guided by the values and priorities that shape
//               our journey towards a better future.
//             </p>
//           </div>

//           <div className="row g-4">
//             {visionPoints.map((item, index) => (
//               <div className="col-lg-3 col-md-6" key={index}>
//                 <div className="vision-focus-card">

//                   <div className="vision-icon">
//                     {item.icon}
//                   </div>

//                   <h4>{item.title}</h4>

//                   <p>{item.text}</p>

//                   <span className="vision-card-number">
//                     0{index + 1}
//                   </span>

//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* COMMITMENT SECTION */}
//       <section className="vision-commitment-section">
//         <div className="container">

//           <div className="vision-commitment-box">
//             <div className="row align-items-center g-4">

//               <div className="col-lg-8">
//                 <span className="vision-commitment-tag">
//                   OUR COMMITMENT
//                 </span>

//                 <h2>
//                   Shaping Tomorrow with
//                   <span> Quality and Innovation</span>
//                 </h2>

//                 <p>
//                   We are committed to moving forward with a clear vision,
//                   responsible practices and a focus on creating lasting value.
//                 </p>
//               </div>

//               <div className="col-lg-4 text-lg-end">
//                 <div className="vision-commitment-icon">
//                   <FaHandshake />
//                 </div>
//               </div>

//             </div>
//           </div>

//         </div>
//       </section>

//       {/* INTERNAL CSS */}
//       <style>{`

//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

//         .vision-page {
//           font-family: 'Plus Jakarta Sans', sans-serif;
//           color: #183B2B;
//           overflow: hidden;
//           background: #ffffff;
//         }

//         /* HERO */

//         .vision-hero {
//           min-height: 430px;
//           position: relative;
//           display: flex;
//           align-items: center;
//           background:
//             linear-gradient(
//               90deg,
//               rgba(13,45,29,.94),
//               rgba(23,107,58,.78)
//             ),
//             url('/src/image/bgimage.png') center/cover no-repeat;
//         }

//         .vision-hero-overlay {
//           position: absolute;
//           inset: 0;
//           background:
//             radial-gradient(
//               circle at 85% 20%,
//               rgba(128,184,91,.25),
//               transparent 35%
//             );
//         }

//         .vision-hero-content {
//           position: relative;
//           z-index: 2;
//           padding-top: 75px;
//           padding-bottom: 75px;
//         }

//         .vision-tag,
//         .vision-section-tag {
//           display: inline-block;
//           color: #80B85B;
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           margin-bottom: 18px;
//         }

//         .vision-hero h1 {
//           max-width: 800px;
//           color: white;
//           font-size: clamp(34px, 5vw, 58px);
//           line-height: 1.2;
//           font-weight: 800;
//           margin-bottom: 20px;
//         }

//         .vision-hero h1 span {
//           color: #A6D47F;
//         }

//         .vision-hero-content > p {
//           color: rgba(255,255,255,.82);
//           max-width: 620px;
//           font-size: 15px;
//           line-height: 1.9;
//         }

//         .vision-breadcrumb {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           color: #dce9df;
//           font-size: 13px;
//           margin-top: 30px;
//         }

//         .vision-breadcrumb svg {
//           font-size: 10px;
//           color: #80B85B;
//         }

//         .vision-breadcrumb strong {
//           color: #A6D47F;
//         }

//         /* MAIN VISION */

//         .vision-main-section {
//           padding: 100px 0;
//         }

//         .vision-image-wrap {
//           position: relative;
//           padding: 0 25px 25px 0;
//         }

//         .vision-main-image {
//           width: 100%;
//           height: 440px;
//           object-fit: cover;
//           border-radius: 18px;
//           box-shadow: 0 18px 45px rgba(24,59,43,.13);
//         }

//         .vision-image-wrap::after {
//           content: "";
//           position: absolute;
//           width: 65%;
//           height: 65%;
//           bottom: 0;
//           right: 0;
//           border: 5px solid #80B85B;
//           border-radius: 18px;
//           z-index: -1;
//         }

//         .vision-image-label {
//           position: absolute;
//           bottom: 45px;
//           left: -10px;
//           background: #176B3A;
//           color: white;
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           padding: 18px 24px;
//           border-radius: 12px;
//           box-shadow: 0 10px 25px rgba(0,0,0,.15);
//         }

//         .vision-image-label > svg {
//           font-size: 28px;
//           color: #A6D47F;
//         }

//         .vision-image-label h5 {
//           font-size: 15px;
//           font-weight: 800;
//           margin: 0 0 4px;
//         }

//         .vision-image-label p {
//           font-size: 11px;
//           margin: 0;
//           color: #e0f0e2;
//         }

//         .vision-heading {
//           font-size: clamp(28px, 3.5vw, 39px);
//           font-weight: 800;
//           line-height: 1.3;
//           margin-bottom: 22px;
//           color: #183B2B;
//         }

//         .vision-heading span {
//           color: #258348;
//         }

//         .vision-description {
//           font-size: 14px;
//           color: #68756D;
//           line-height: 1.9;
//           margin-bottom: 15px;
//         }

//         .vision-highlight {
//           display: flex;
//           align-items: center;
//           gap: 18px;
//           padding: 20px;
//           margin-top: 25px;
//           background: #EAF4EB;
//           border-left: 4px solid #258348;
//           border-radius: 10px;
//         }

//         .vision-highlight > svg {
//           font-size: 30px;
//           color: #258348;
//           flex-shrink: 0;
//         }

//         .vision-highlight h5 {
//           font-size: 15px;
//           font-weight: 800;
//           margin-bottom: 5px;
//         }

//         .vision-highlight p {
//           font-size: 12px;
//           color: #68756D;
//           margin: 0;
//           line-height: 1.7;
//         }

//         /* FOCUS CARDS */

//         .vision-focus-section {
//           padding: 90px 0;
//           background: #F7F9F5;
//         }

//         .vision-section-header {
//           max-width: 650px;
//           margin: 0 auto 50px;
//         }

//         .vision-section-header > p {
//           font-size: 14px;
//           color: #68756D;
//           line-height: 1.8;
//         }

//         .vision-focus-card {
//           height: 100%;
//           min-height: 275px;
//           position: relative;
//           overflow: hidden;
//           background: #ffffff;
//           border: 1px solid #E1ECE3;
//           border-radius: 15px;
//           padding: 30px 24px;
//           transition: all .35s ease;
//         }

//         .vision-focus-card:hover {
//           transform: translateY(-9px);
//           border-color: #80B85B;
//           box-shadow: 0 18px 35px rgba(24,59,43,.09);
//         }

//         .vision-icon {
//           width: 58px;
//           height: 58px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: #EAF4EB;
//           color: #176B3A;
//           font-size: 24px;
//           border-radius: 13px;
//           margin-bottom: 24px;
//           transition: .3s ease;
//         }

//         .vision-focus-card:hover .vision-icon {
//           background: #176B3A;
//           color: white;
//         }

//         .vision-focus-card h4 {
//           font-size: 17px;
//           font-weight: 800;
//           margin-bottom: 13px;
//           color: #183B2B;
//         }

//         .vision-focus-card p {
//           color: #68756D;
//           font-size: 12px;
//           line-height: 1.9;
//           margin: 0;
//           position: relative;
//           z-index: 1;
//         }

//         .vision-card-number {
//           position: absolute;
//           right: 15px;
//           bottom: -15px;
//           font-size: 65px;
//           font-weight: 800;
//           color: rgba(23,107,58,.055);
//         }

//         /* COMMITMENT */

//         .vision-commitment-section {
//           padding: 85px 0;
//           background: white;
//         }

//         .vision-commitment-box {
//           background: linear-gradient(120deg, #183B2B, #176B3A);
//           border-radius: 20px;
//           padding: 55px 50px;
//           color: white;
//           position: relative;
//           overflow: hidden;
//         }

//         .vision-commitment-box::after {
//           content: "";
//           position: absolute;
//           width: 280px;
//           height: 280px;
//           border: 45px solid rgba(255,255,255,.05);
//           border-radius: 50%;
//           right: 8%;
//           top: -130px;
//         }

//         .vision-commitment-tag {
//           color: #A6D47F;
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .vision-commitment-box h2 {
//           font-size: clamp(25px, 3vw, 36px);
//           font-weight: 800;
//           line-height: 1.35;
//           margin: 15px 0;
//           max-width: 650px;
//         }

//         .vision-commitment-box h2 span {
//           color: #A6D47F;
//         }

//         .vision-commitment-box p {
//           font-size: 13px;
//           line-height: 1.9;
//           color: rgba(255,255,255,.8);
//           max-width: 650px;
//           margin: 0;
//         }

//         .vision-commitment-icon {
//           width: 115px;
//           height: 115px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin: auto;
//           border: 1px solid rgba(255,255,255,.35);
//           border-radius: 50%;
//           color: #A6D47F;
//           font-size: 48px;
//           position: relative;
//           z-index: 1;
//         }

//         /* TABLET */

//         @media (max-width: 991px) {
//           .vision-main-section {
//             padding: 75px 0;
//           }

//           .vision-image-wrap {
//             max-width: 650px;
//             margin: auto;
//           }

//           .vision-commitment-icon {
//             margin: 15px 0 0;
//           }
//         }

//         /* MOBILE */

//         @media (max-width: 767px) {
//           .vision-hero {
//             min-height: 390px;
//           }

//           .vision-hero-content {
//             padding-top: 65px;
//             padding-bottom: 65px;
//           }

//           .vision-main-section,
//           .vision-focus-section {
//             padding: 65px 0;
//           }

//           .vision-main-image {
//             height: 300px;
//           }

//           .vision-image-label {
//             left: 0;
//             bottom: 35px;
//             padding: 13px 17px;
//           }

//           .vision-commitment-section {
//             padding: 60px 0;
//           }

//           .vision-commitment-box {
//             padding: 35px 25px;
//           }

//           .vision-commitment-icon {
//             width: 85px;
//             height: 85px;
//             font-size: 35px;
//           }
//         }

//       `}</style>
//     </div>
//   );
// }

import React from "react";

import {
  FaEye,
  FaIndustry,
  FaLightbulb,
  FaAward,
  FaLeaf,
  FaArrowRight,
  FaChartLine,
  FaHandshake,
  FaCheckCircle,
  FaLayerGroup,
  FaCog,
} from "react-icons/fa";

import about1 from "../image/vision.png";
import about2 from "../image/about2.png";
import about3 from "../image/about3.png";
import bgImage from "../image/bgiamge.png";

export default function Vision() {

  const focus = [
    {
      icon: <FaIndustry />,
      title: "Manufacturing Excellence",
      text: "Building a strong manufacturing foundation through efficient processes and consistent product quality.",
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation & Technology",
      text: "Adopting modern technology and innovative solutions to improve manufacturing capabilities.",
    },
    {
      icon: <FaAward />,
      title: "Quality Commitment",
      text: "Maintaining high standards of quality, precision and reliability in every product.",
    },
    {
      icon: <FaLeaf />,
      title: "Sustainable Growth",
      text: "Encouraging responsible manufacturing practices and creating long-term value.",
    },
  ];

  const strengths = [
    {
      icon: <FaLayerGroup />,
      title: "Quality",
      text: "Products",
    },
    {
      icon: <FaCog />,
      title: "Modern",
      text: "Technology",
    },
    {
      icon: <FaAward />,
      title: "Reliable",
      text: "Solutions",
    },
    {
      icon: <FaHandshake />,
      title: "Customer",
      text: "Relationships",
    },
  ];

  return (
    <div className="artsum-vision">

      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .artsum-vision {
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

        .artsum-vision * {
          box-sizing: border-box;
        }

        /* HERO SECTION */

        .artsum-vision .vision-hero {
          position: relative;
          padding: 80px 0 70px;
          background:
            radial-gradient(
              circle at 90% 10%,
              rgba(128,184,91,0.15),
              transparent 45%
            ),
            linear-gradient(
              180deg,
              #F7F9F5 0%,
              #FFFFFF 100%
            );
        }

        .artsum-vision .vision-tag {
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

        .artsum-vision .vision-tag svg {
          font-size: 16px;
          animation: visionSpin 10s linear infinite;
        }

        @keyframes visionSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .artsum-vision .vision-title {
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 800;
          color: #183B2B;
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin: 22px 0 18px;
        }

        .artsum-vision .vision-title span {
          color: #258348;
        }

        .artsum-vision .vision-line {
          height: 5px;
          width: 72px;
          border-radius: 10px;
          background: linear-gradient(90deg, #176B3A, #80B85B);
          margin-bottom: 24px;
        }

        .artsum-vision .vision-description {
          font-size: 15px;
          line-height: 1.9;
          color: #68756D;
          max-width: 530px;
          font-weight: 400;
          margin: 0;
        }

        /* HERO IMAGE */

        .artsum-vision .vision-img-wrapper {
          position: relative;
          padding: 12px;
        }

        .artsum-vision .vision-img-wrapper::before {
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

        .artsum-vision .vision-hero-img {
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

        .artsum-vision .vision-floating-badge {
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

        .artsum-vision .vision-floating-badge svg {
          color: #C5E6B0;
          font-size: 24px;
        }

        .artsum-vision .vision-floating-badge span {
          font-size: 13px;
          font-weight: 600;
          line-height: 1.5;
        }

        /* VISION FOCUS */

        .artsum-vision .vision-focus {
          padding: 75px 0 85px;
          background: #F7F9F5;
          border-top: 1px solid #E1ECE3;
          border-bottom: 1px solid #E1ECE3;
        }

        .artsum-vision .vision-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        .artsum-vision .vision-heading h2 {
          font-size: clamp(28px, 3.5vw, 38px);
          font-weight: 800;
          color: #183B2B;
          letter-spacing: -0.02em;
        }

        .artsum-vision .vision-heading h2 span {
          color: #258348;
        }

        .artsum-vision .vision-heading .vision-line {
          width: 64px;
          margin: 14px auto 0;
        }

        .artsum-vision .vision-heading p {
          color: #68756D;
          font-size: 14px;
          line-height: 1.8;
          max-width: 650px;
          margin: 18px auto 0;
        }

        /* FOCUS CARDS */

        .artsum-vision .vision-focus-card {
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

        .artsum-vision .vision-focus-card::after {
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

        .artsum-vision .vision-focus-card:hover {
          transform: translateY(-8px);
          border-color: #258348;
          box-shadow: 0 15px 35px rgba(23,107,58,0.10);
        }

        .artsum-vision .vision-focus-card:hover::after {
          transform: scaleX(1);
        }

        .artsum-vision .vision-focus-icon {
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

        .artsum-vision .vision-focus-card:hover .vision-focus-icon {
          background: #176B3A;
          color: #FFFFFF;
          transform: scale(1.05);
        }

        .artsum-vision .vision-focus-card h3 {
          color: #183B2B;
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .artsum-vision .vision-focus-card p {
          color: #68756D;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        /* CORE VISION STRENGTHS */

        .artsum-vision .vision-strength {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 80px 0;
          color: #FFFFFF;
          background: #176B3A;
        }

        .artsum-vision .vision-strength::before {
          content: "";
          position: absolute;
          inset: -8px;
          z-index: -2;
          background-image: url(${bgImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          filter: blur(3px);
        }

        .artsum-vision .vision-strength::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            135deg,
            rgba(16,77,43,0.82),
            rgba(23,107,58,0.76),
            rgba(37,131,72,0.84)
          );
        }

        .artsum-vision .vision-strength .container {
          position: relative;
          z-index: 2;
        }

        .artsum-vision .strength-title {
          text-align: center;
          font-size: clamp(28px, 3.5vw, 38px);
          font-weight: 800;
          color: #FFFFFF;
          letter-spacing: -0.02em;
          margin-bottom: 48px;
        }

        .artsum-vision .strength-title span {
          color: #C5E6B0;
        }

        .artsum-vision .strength-layout {
          display: flex;
          align-items: center;
          gap: 36px;
        }

        .artsum-vision .strength-image-box {
          position: relative;
          flex-shrink: 0;
        }

        .artsum-vision .strength-image {
          width: 220px;
          height: 220px;
          object-fit: cover;
          border-radius: 50%;
          border: 4px solid rgba(197,230,176,0.8);
          box-shadow:
            0 0 0 10px rgba(255,255,255,0.07),
            0 20px 40px rgba(0,0,0,0.20);
        }

        .artsum-vision .strength-item {
          text-align: center;
          height: 100%;
          padding: 26px 16px;
          background: rgba(255,255,255,0.09);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 18px;
          transition: all 0.3s ease;
        }

        .artsum-vision .strength-item:hover {
          background: rgba(255,255,255,0.16);
          border-color: #C5E6B0;
          transform: translateY(-5px);
        }

        .artsum-vision .strength-icon {
          font-size: 32px;
          color: #C5E6B0;
          margin-bottom: 14px;
        }

        .artsum-vision .strength-item h4 {
          font-size: 17px;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 4px;
        }

        .artsum-vision .strength-item p {
          font-size: 13px;
          color: #E1ECE3;
          margin: 0;
        }

        /* BOTTOM BANNER */

        .artsum-vision .vision-bottom-wrapper {
          padding: 60px 15px;
          background: #FFFFFF;
        }

        .artsum-vision .vision-bottom {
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

        .artsum-vision .vision-bottom-content {
          display: flex;
          align-items: center;
          gap: 22px;
          padding: 32px 20px 32px 42px;
          flex: 1;
        }

        .artsum-vision .vision-bottom-icon-box {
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

        .artsum-vision .vision-bottom h3 {
          color: #183B2B;
          font-size: clamp(20px, 2.4vw, 26px);
          font-weight: 800;
          line-height: 1.4;
          margin: 0;
        }

        .artsum-vision .vision-bottom h3 span {
          color: #258348;
        }

        .artsum-vision .vision-bottom-img {
          width: 40%;
          height: 185px;
          object-fit: cover;
          object-position: center;
          clip-path: polygon(12% 0, 100% 0, 100% 100%, 0% 100%);
        }

        /* TABLET */

        @media(max-width: 991px) {

          .artsum-vision .vision-hero {
            padding: 55px 0;
          }

          .artsum-vision .vision-hero-img {
            height: 320px;
            margin-top: 20px;
          }

          .artsum-vision .strength-layout {
            flex-direction: column;
          }

          .artsum-vision .strength-image {
            width: 185px;
            height: 185px;
          }

          .artsum-vision .vision-bottom-content {
            padding: 25px;
          }

        }

        /* MOBILE */

        @media(max-width: 767px) {

          .artsum-vision .vision-hero {
            padding: 40px 10px 50px;
          }

          .artsum-vision .vision-title {
            font-size: 32px;
          }

          .artsum-vision .vision-description {
            font-size: 14px;
          }

          .artsum-vision .vision-hero-img {
            height: 240px;
            border-radius: 18px;
          }

          .artsum-vision .vision-floating-badge {
            padding: 10px 16px;
            bottom: -5px;
            left: 8px;
          }

          .artsum-vision .vision-floating-badge span {
            font-size: 12px;
          }

          .artsum-vision .vision-focus {
            padding: 50px 10px;
          }

          .artsum-vision .vision-heading {
            margin-bottom: 30px;
          }

          .artsum-vision .vision-focus-card {
            padding: 22px 12px;
            text-align: center;
          }

          .artsum-vision .vision-focus-icon {
            margin: 0 auto 16px;
            width: 48px;
            height: 48px;
            font-size: 21px;
          }

          .artsum-vision .vision-focus-card h3 {
            font-size: 15px;
          }

          .artsum-vision .vision-focus-card p {
            font-size: 12px;
          }

          .artsum-vision .vision-strength {
            padding: 55px 10px;
          }

          .artsum-vision .strength-item {
            padding: 20px 10px;
          }

          .artsum-vision .strength-item h4 {
            font-size: 15px;
          }

          .artsum-vision .strength-item p {
            font-size: 12px;
          }

          .artsum-vision .vision-bottom-wrapper {
            padding: 40px 15px;
          }

          .artsum-vision .vision-bottom {
            flex-direction: column;
            text-align: center;
          }

          .artsum-vision .vision-bottom-content {
            flex-direction: column;
            padding: 28px 20px 15px;
          }

          .artsum-vision .vision-bottom-img {
            width: 100%;
            height: 150px;
            clip-path: none;
          }

        }

      `}</style>

      {/* HERO SECTION */}

      <section className="vision-hero">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <div className="vision-tag">
                <FaEye />
                OUR VISION
              </div>

              <h1 className="vision-title">
                Building a Future Through{" "}
                <span>Innovation & Excellence</span>
              </h1>

              <div className="vision-line"></div>

              <p className="vision-description">
                To become a trusted name in the manufacturing industry
                through quality, innovation and continuous growth.
                We aspire to create lasting value through reliable
                products and responsible manufacturing practices.
              </p>

            </div>

            <div className="col-lg-6">

              <div className="vision-img-wrapper">

                <img
                  src={about1}
                  alt="Artsum Infratech manufacturing"
                  className="vision-hero-img"
                />

                <div className="vision-floating-badge">
                  <FaCheckCircle />
                  <span>
                    Innovation & Quality<br />
                    Driven Vision
                  </span>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* VISION FOCUS SECTION */}

      <section className="vision-focus">
        <div className="container">

          <div className="vision-heading">

            <h2>
              Our Future <span>Vision</span>
            </h2>

            <div className="vision-line"></div>

            <p>
              Our vision is guided by the values and priorities that
              shape our journey towards a better and more reliable future.
            </p>

          </div>

          <div className="row g-4">

            {focus.map((item, index) => (
              <div className="col-6 col-lg-3" key={index}>

                <div className="vision-focus-card">

                  <div className="vision-focus-icon">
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

      {/* CORE STRENGTHS */}

      <section className="vision-strength">
        <div className="container">

          <h2 className="strength-title">
            Our Core <span>Strengths</span>
          </h2>

          <div className="strength-layout">

            <div className="strength-image-box">

              <img
                src={about2}
                alt="Artsum Infratech wire product"
                className="strength-image"
              />

            </div>

            <div className="row flex-grow-1 g-3 w-100">

              {strengths.map((item, index) => (
                <div className="col-6 col-lg-3" key={index}>

                  <div className="strength-item">

                    <div className="strength-icon">
                      {item.icon}
                    </div>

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

      <div className="vision-bottom-wrapper">

        <section className="vision-bottom">

          <div className="vision-bottom-content">

            <div className="vision-bottom-icon-box">
              <FaChartLine />
            </div>

            <h3>
              Creating a Better Future with{" "}
              <span>Innovation, Quality and Excellence.</span>
            </h3>

          </div>

          <img
            src={about3}
            alt="Artsum Infratech wire solutions"
            className="vision-bottom-img"
          />

        </section>

      </div>

    </div>
  );
}
