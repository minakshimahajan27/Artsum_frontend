
// import React from "react";
// import {
//   FaAward,
//   FaCheckCircle,
//   FaShieldAlt,
//   FaClipboardCheck,
//   FaMicroscope,
//   FaCogs,
//   FaChartLine,
//   FaArrowRight
// } from "react-icons/fa";

// export default function Quality() {
//   const qualityPoints = [
//     {
//       icon: <FaShieldAlt />,
//       title: "Quality Commitment",
//       description:
//         "We are committed to maintaining quality standards across our business activities and product-related processes."
//     },
//     {
//       icon: <FaClipboardCheck />,
//       title: "Quality Assurance",
//       description:
//         "We focus on systematic checking and process monitoring to support consistent quality in our operations."
//     },
//     {
//       icon: <FaMicroscope />,
//       title: "Inspection & Verification",
//       description:
//         "We emphasize appropriate inspection and verification at relevant stages of our work."
//     },
//     {
//       icon: <FaChartLine />,
//       title: "Continuous Improvement",
//       description:
//         "We aim to improve our processes through regular review, feedback and a focus on better performance."
//     }
//   ];

//   const qualityProcess = [
//     {
//       number: "01",
//       title: "Understanding Requirements",
//       description:
//         "Understanding project requirements, specifications and customer expectations."
//     },
//     {
//       number: "02",
//       title: "Planning & Coordination",
//       description:
//         "Planning activities and coordinating resources according to project requirements."
//     },
//     {
//       number: "03",
//       title: "Quality Checking",
//       description:
//         "Reviewing relevant work stages and checking quality requirements."
//     },
//     {
//       number: "04",
//       title: "Final Review",
//       description:
//         "Reviewing the completed work and focusing on customer satisfaction."
//     }
//   ];

//   return (
//     <div className="quality-page">

//       {/* HERO SECTION */}
//       <section className="quality-hero">
//         <div className="quality-hero-overlay"></div>

//         <div className="container quality-hero-content">
//           <span className="quality-tag">
//             ARTSUM INFRATECH PRIVATE LIMITED
//           </span>

//           <h1>
//             Our <span>Quality</span>
//           </h1>

//           <p>
//             Quality is an important part of everything we do.
//             We focus on reliable processes, careful execution
//             and continuous improvement.
//           </p>

//           <a href="#quality-commitment" className="quality-btn">
//             Explore Our Quality <FaArrowRight />
//           </a>
//         </div>
//       </section>

//       {/* INTRODUCTION */}
//       <section className="quality-intro" id="quality-commitment">
//         <div className="container">
//           <div className="row align-items-center g-5">

//             <div className="col-lg-6">
//               <div className="quality-intro-image">
//                 <div className="quality-image-icon">
//                   <FaAward />
//                 </div>
//                 <div className="quality-image-text">
//                   <span>OUR COMMITMENT</span>
//                   <h3>Quality in Every Step</h3>
//                 </div>
//               </div>
//             </div>

//             <div className="col-lg-6">
//               <span className="quality-small-title">
//                 OUR QUALITY COMMITMENT
//               </span>

//               <h2>
//                 Building Trust Through
//                 <span> Quality & Reliability</span>
//               </h2>

//               <p>
//                 At Artsum Infratech Private Limited, we believe that
//                 quality is essential for building long-term business
//                 relationships. We focus on understanding customer
//                 requirements and following appropriate processes
//                 throughout our business activities.
//               </p>

//               <p>
//                 Our approach emphasizes responsible execution,
//                 quality awareness, coordination and continuous
//                 improvement to support customer expectations.
//               </p>

//               <div className="quality-highlight">
//                 <FaCheckCircle />
//                 <span>Committed to quality-focused business practices.</span>
//               </div>

//               <div className="quality-highlight">
//                 <FaCheckCircle />
//                 <span>Focused on customer requirements and satisfaction.</span>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* QUALITY VALUES */}
//       <section className="quality-values">
//         <div className="container">

//           <div className="quality-heading">
//             <span className="quality-small-title">OUR APPROACH</span>
//             <h2>Our Quality Focus Areas</h2>
//             <p>
//               Our approach is guided by important quality-focused
//               practices across our business operations.
//             </p>
//           </div>

//           <div className="row g-4">
//             {qualityPoints.map((item, index) => (
//               <div className="col-lg-3 col-md-6 col-12" key={index}>
//                 <div className="quality-card">
//                   <div className="quality-card-icon">
//                     {item.icon}
//                   </div>

//                   <h3>{item.title}</h3>

//                   <p>{item.description}</p>

//                   <div className="quality-card-line"></div>
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* QUALITY POLICY */}
//       <section className="quality-policy">
//         <div className="container">
//           <div className="quality-policy-box">

//             <div className="quality-policy-icon">
//               <FaAward />
//             </div>

//             <span className="quality-small-title">
//               OUR QUALITY POLICY
//             </span>

//             <h2>
//               Our Commitment to
//               <span> Continuous Improvement</span>
//             </h2>

//             <p>
//               We aim to understand and meet customer requirements,
//               maintain appropriate quality-focused processes,
//               encourage teamwork and continuously improve our
//               business practices.
//             </p>

//           </div>
//         </div>
//       </section>

//       {/* PROCESS */}
//       <section className="quality-process">
//         <div className="container">

//           <div className="quality-heading">
//             <span className="quality-small-title">
//               OUR WORKING APPROACH
//             </span>
//             <h2>Our Quality Process</h2>
//             <p>
//               A structured approach helps us focus on requirements,
//               coordination and quality at different stages of work.
//             </p>
//           </div>

//           <div className="row g-4">
//             {qualityProcess.map((item, index) => (
//               <div className="col-lg-3 col-md-6 col-12" key={index}>
//                 <div className="quality-process-card">

//                   <span className="quality-process-number">
//                     {item.number}
//                   </span>

//                   <h3>{item.title}</h3>

//                   <p>{item.description}</p>

//                   <div className="quality-process-icon">
//                     <FaCheckCircle />
//                   </div>

//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* CTA */}
//       <section className="quality-cta">
//         <div className="container">
//           <div className="quality-cta-content">
//             <span>ARTSUM INFRATECH PRIVATE LIMITED</span>

//             <h2>
//               Quality & Reliability
//               in Every Business Relationship
//             </h2>

//             <p>
//               Connect with our team to discuss your project
//               and business requirements.
//             </p>

//             <a href="/contact" className="quality-btn">
//               Contact Us <FaArrowRight />
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* CSS */}
//       <style>{`
//         .quality-page {
//           font-family: Arial, sans-serif;
//           color: #183d2e;
//           overflow: hidden;
//         }

//         .quality-hero {
//           min-height: 430px;
//           display: flex;
//           align-items: center;
//           position: relative;
//           background:
//             linear-gradient(90deg, rgba(5, 38, 27, .94), rgba(10, 75, 49, .75)),
//             linear-gradient(135deg, #174c35, #092c20);
//         }

//         .quality-hero-content {
//           position: relative;
//           z-index: 2;
//           padding-top: 75px;
//           padding-bottom: 75px;
//           color: #fff;
//         }

//         .quality-tag,
//         .quality-small-title {
//           color: #78c943;
//           font-size: 13px;
//           font-weight: 700;
//           letter-spacing: 2px;
//         }

//         .quality-hero h1 {
//           font-size: clamp(42px, 6vw, 68px);
//           font-weight: 800;
//           margin: 18px 0;
//         }

//         .quality-hero h1 span {
//           color: #8bd64d;
//         }

//         .quality-hero p {
//           max-width: 650px;
//           font-size: 17px;
//           line-height: 1.8;
//           color: #e3eee7;
//         }

//         .quality-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 12px;
//           margin-top: 20px;
//           padding: 14px 25px;
//           background: #82c943;
//           color: #123c2b;
//           text-decoration: none;
//           font-weight: 700;
//           border-radius: 5px;
//           transition: .3s;
//         }

//         .quality-btn:hover {
//           background: #fff;
//           color: #174c35;
//           transform: translateY(-3px);
//         }

//         .quality-intro {
//           padding: 85px 0;
//         }

//         .quality-intro-image {
//           min-height: 410px;
//           position: relative;
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-end;
//           padding: 35px;
//           border-radius: 14px;
//           overflow: hidden;
//           background:
//             linear-gradient(0deg, rgba(5, 39, 26, .95), rgba(5, 39, 26, .05)),
//             linear-gradient(135deg, #8acb65, #174c35);
//         }

//         .quality-image-icon {
//           position: absolute;
//           top: 35px;
//           right: 35px;
//           width: 85px;
//           height: 85px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 50%;
//           background: rgba(255,255,255,.15);
//           border: 1px solid rgba(255,255,255,.4);
//           color: #fff;
//           font-size: 38px;
//         }

//         .quality-image-text {
//           color: #fff;
//         }

//         .quality-image-text span {
//           color: #a7e576;
//           font-size: 12px;
//           font-weight: 700;
//           letter-spacing: 2px;
//         }

//         .quality-image-text h3 {
//           font-size: 32px;
//           font-weight: 800;
//           margin-top: 10px;
//         }

//         .quality-intro h2 {
//           font-size: clamp(28px, 4vw, 42px);
//           font-weight: 800;
//           margin: 15px 0;
//           line-height: 1.25;
//         }

//         .quality-intro h2 span {
//           color: #69b33e;
//         }

//         .quality-intro p {
//           color: #68776f;
//           font-size: 15px;
//           line-height: 1.9;
//         }

//         .quality-highlight {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           margin-top: 16px;
//           color: #315640;
//           font-weight: 600;
//           font-size: 14px;
//         }

//         .quality-highlight svg {
//           color: #70b83e;
//           font-size: 19px;
//           flex-shrink: 0;
//         }

//         .quality-values {
//           padding: 80px 0;
//           background: #f4f8f4;
//         }

//         .quality-heading {
//           max-width: 700px;
//           margin: 0 auto 45px;
//           text-align: center;
//         }

//         .quality-heading h2 {
//           font-size: clamp(28px, 4vw, 42px);
//           font-weight: 800;
//           color: #173d2e;
//           margin: 15px 0;
//         }

//         .quality-heading p {
//           color: #68776f;
//           line-height: 1.8;
//         }

//         .quality-card {
//           height: 100%;
//           position: relative;
//           padding: 35px 25px;
//           background: #fff;
//           border-radius: 10px;
//           border: 1px solid #e5eee5;
//           transition: .3s;
//           overflow: hidden;
//         }

//         .quality-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 12px 30px rgba(20, 65, 42, .12);
//         }

//         .quality-card-icon {
//           width: 65px;
//           height: 65px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 12px;
//           background: #eaf5e5;
//           color: #58a43b;
//           font-size: 27px;
//           margin-bottom: 25px;
//         }

//         .quality-card h3 {
//           font-size: 19px;
//           font-weight: 800;
//           margin-bottom: 14px;
//         }

//         .quality-card p {
//           color: #718077;
//           font-size: 14px;
//           line-height: 1.8;
//           margin-bottom: 20px;
//         }

//         .quality-card-line {
//           height: 3px;
//           width: 45px;
//           background: #7bc344;
//           border-radius: 5px;
//         }

//         .quality-policy {
//           padding: 80px 0;
//         }

//         .quality-policy-box {
//           max-width: 900px;
//           margin: auto;
//           padding: 55px 40px;
//           text-align: center;
//           border-radius: 14px;
//           background: #f3f8f1;
//           border: 1px solid #e1edda;
//         }

//         .quality-policy-icon {
//           width: 75px;
//           height: 75px;
//           margin: 0 auto 25px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: #78c442;
//           color: #fff;
//           border-radius: 50%;
//           font-size: 32px;
//         }

//         .quality-policy h2 {
//           font-size: clamp(27px, 4vw, 39px);
//           font-weight: 800;
//           margin: 15px 0;
//         }

//         .quality-policy h2 span {
//           color: #65ad3d;
//         }

//         .quality-policy p {
//           max-width: 720px;
//           margin: auto;
//           color: #68776f;
//           line-height: 1.9;
//         }

//         .quality-process {
//           padding: 80px 0;
//           background: #f5f8f5;
//         }

//         .quality-process-card {
//           height: 100%;
//           position: relative;
//           padding: 30px 25px;
//           background: #fff;
//           border-radius: 10px;
//           border: 1px solid #e4ece4;
//           transition: .3s;
//         }

//         .quality-process-card:hover {
//           transform: translateY(-6px);
//           box-shadow: 0 10px 25px rgba(20, 65, 42, .1);
//         }

//         .quality-process-number {
//           display: block;
//           color: #77bf43;
//           font-size: 35px;
//           font-weight: 800;
//           margin-bottom: 20px;
//         }

//         .quality-process-card h3 {
//           font-size: 19px;
//           font-weight: 800;
//           margin-bottom: 12px;
//         }

//         .quality-process-card p {
//           color: #718077;
//           font-size: 14px;
//           line-height: 1.8;
//         }

//         .quality-process-icon {
//           color: #75bd43;
//           font-size: 22px;
//           margin-top: 18px;
//         }

//         .quality-cta {
//           padding: 80px 15px;
//           text-align: center;
//           color: #fff;
//           background: linear-gradient(120deg, #103e2c, #17613e);
//         }

//         .quality-cta-content {
//           max-width: 750px;
//           margin: auto;
//         }

//         .quality-cta-content > span {
//           color: #a4df70;
//           font-size: 13px;
//           font-weight: 700;
//           letter-spacing: 2px;
//         }

//         .quality-cta h2 {
//           font-size: clamp(28px, 4vw, 42px);
//           font-weight: 800;
//           margin: 18px 0;
//         }

//         .quality-cta p {
//           color: #d5e6dc;
//           line-height: 1.8;
//         }

//         @media (max-width: 767px) {
//           .quality-hero {
//             min-height: 370px;
//           }

//           .quality-hero-content {
//             padding-top: 60px;
//             padding-bottom: 60px;
//           }

//           .quality-hero p {
//             font-size: 15px;
//           }

//           .quality-intro {
//             padding: 55px 0;
//           }

//           .quality-intro-image {
//             min-height: 300px;
//           }

//           .quality-values,
//           .quality-process,
//           .quality-policy {
//             padding: 55px 0;
//           }

//           .quality-card {
//             padding: 28px 22px;
//           }

//           .quality-policy-box {
//             padding: 40px 22px;
//           }

//           .quality-cta {
//             padding: 55px 15px;
//           }
//         }
//       `}</style>

//     </div>
//   );
// }

import React from "react";
import {
  FaAward,
  FaCheckCircle,
  FaShieldAlt,
  FaClipboardCheck,
  FaMicroscope,
  FaCogs,
  FaChartLine,
  FaArrowRight,
  FaCertificate
} from "react-icons/fa";
import Quality1 from "../image/Quality1.jpeg";
import Quality2 from "../image/Quality2.jpeg";
import Quality3 from "../image/Quality3.jpeg";
import Quality4 from "../image/Quality4.jpeg";
import Quality5 from "../image/Quality5.jpeg";
import Quality6 from "../image/Quality6.jpeg";
export default function Quality() {

  const qualityPoints = [
    {
      icon: <FaShieldAlt />,
      title: "Quality Commitment",
      description:
        "We are committed to maintaining quality-focused practices throughout our business operations."
    },
    {
      icon: <FaClipboardCheck />,
      title: "Quality Assurance",
      description:
        "We focus on appropriate quality checks and process monitoring to support consistent results."
    },
    {
      icon: <FaMicroscope />,
      title: "Inspection & Testing",
      description:
        "We emphasize inspection and verification at relevant stages of our work."
    },
    {
      icon: <FaChartLine />,
      title: "Continuous Improvement",
      description:
        "We continuously aim to improve our processes through regular reviews and feedback."
    }
  ];

  const qualityProcess = [
    {
      number: "01",
      title: "Requirement Analysis",
      description:
        "Understanding customer expectations, project requirements and specifications.",
      image:Quality3
        
    },
    {
      number: "02",
      title: "Planning & Coordination",
      description:
        "Planning activities and coordinating resources according to project requirements.",
      image:
        Quality4
    },
    {
      number: "03",
      title: "Quality Inspection",
      description:
        "Checking relevant work stages and reviewing applicable quality requirements.",
      image:
        Quality5
    },
    {
      number: "04",
      title: "Final Review",
      description:
        "Reviewing completed work and focusing on customer satisfaction.",
      image:
        Quality6
    }
  ];

  return (
    <div className="quality-page">

      {/* HERO SECTION */}
      <section className="quality-hero">
        <div className="quality-hero-overlay"></div>

        <div className="container quality-hero-content">
          <span className="quality-tag">
            ARTSUM INFRATECH PRIVATE LIMITED
          </span>

          <h1>
            Our <span>Quality</span>
          </h1>

          <p>
            Quality is at the heart of our business. We focus on
            reliable processes, responsible execution and
            continuous improvement.
          </p>

          <a href="#quality-details" className="quality-btn">
            Explore Quality <FaArrowRight />
          </a>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="quality-intro" id="quality-details">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="quality-intro-image">

                <img
                  src={Quality3}
                  alt="Industrial Quality Inspection"
                />

                <div className="quality-intro-overlay">
                  <div className="quality-intro-icon">
                    <FaAward />
                  </div>

                  <div>
                    <span>OUR COMMITMENT</span>
                    <h3>Quality in Every Step</h3>
                  </div>
                </div>

              </div>
            </div>

            <div className="col-lg-6">
              <span className="quality-small-title">
                OUR QUALITY COMMITMENT
              </span>

              <h2>
                Building Trust Through
                <span> Quality & Reliability</span>
              </h2>

              <p>
                At Artsum Infratech Private Limited, we believe
                quality plays an important role in building
                long-term business relationships.
              </p>

              <p>
                We focus on understanding customer requirements,
                maintaining appropriate processes and following
                quality-focused practices across our business
                activities.
              </p>

              <div className="quality-highlight">
                <FaCheckCircle />
                <span>Focus on customer requirements.</span>
              </div>

              <div className="quality-highlight">
                <FaCheckCircle />
                <span>Responsible execution and coordination.</span>
              </div>

              <div className="quality-highlight">
                <FaCheckCircle />
                <span>Continuous process improvement.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* QUALITY VALUES */}
      <section className="quality-values">
        <div className="container">

          <div className="quality-heading">
            <span className="quality-small-title">
              OUR APPROACH
            </span>

            <h2>Our Quality Focus Areas</h2>

            <p>
              We follow a quality-focused approach to support
              dependable business operations and customer satisfaction.
            </p>
          </div>

          <div className="row g-4">
            {qualityPoints.map((item, index) => (
              <div className="col-lg-3 col-md-6 col-12" key={index}>
                <div className="quality-card">

                  <div className="quality-card-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="quality-card-line"></div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* QUALITY POLICY */}
      <section className="quality-policy">
        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-5">
              <div className="quality-policy-image">
                <img
                  src={Quality1}
                  alt="Engineering quality and inspection"
                />

                <div className="quality-policy-badge">
                  <FaCertificate />
                  <span>Quality Focus</span>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <span className="quality-small-title">
                OUR QUALITY POLICY
              </span>

              <h2>
                Our Commitment to
                <span> Continuous Improvement</span>
              </h2>

              <p>
                We aim to understand and meet customer requirements,
                maintain appropriate quality-focused processes,
                encourage teamwork and continuously improve our
                business practices.
              </p>

              <div className="quality-policy-points">
                <div>
                  <FaCheckCircle />
                  <span>Customer-focused approach</span>
                </div>

                <div>
                  <FaCheckCircle />
                  <span>Process monitoring and review</span>
                </div>

                <div>
                  <FaCheckCircle />
                  <span>Continuous improvement</span>
                </div>

                <div>
                  <FaCheckCircle />
                  <span>Commitment to reliability</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* QUALITY PROCESS */}
      <section className="quality-process">
        <div className="container">

          <div className="quality-heading">
            <span className="quality-small-title">
              OUR WORKING APPROACH
            </span>

            <h2>Our Quality Process</h2>

            <p>
              A structured approach helps us focus on requirements,
              coordination and quality at different stages of work.
            </p>
          </div>

          <div className="row g-4">
            {qualityProcess.map((item, index) => (
              <div className="col-lg-3 col-md-6 col-12" key={index}>
                <div className="quality-process-card">

                  <div className="quality-process-image">
                    <img src={item.image} alt={item.title} />

                    <span>{item.number}</span>
                  </div>

                  <div className="quality-process-content">
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <div className="quality-process-icon">
                      <FaCheckCircle />
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="quality-cta">
        <div className="container">

          <div className="quality-cta-content">
            <span>ARTSUM INFRATECH PRIVATE LIMITED</span>

            <h2>
              Quality & Reliability
              in Every Business Relationship
            </h2>

            <p>
              Connect with our team to discuss your project
              and business requirements.
            </p>

            <a href="/contact" className="quality-btn">
              Contact Us <FaArrowRight />
            </a>
          </div>

        </div>
      </section>

      {/* CSS */}
      <style>{`

        .quality-page {
          font-family: Arial, sans-serif;
          color: #183d2e;
          overflow: hidden;
        }

        /* HERO */

        .quality-hero {
          min-height: 430px;
          display: flex;
          align-items: center;
          position: relative;
          background:
            linear-gradient(
              90deg,
              rgba(5, 38, 27, .94),
              rgba(10, 75, 49, .75)
            ),
            url("https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1800&q=85")
            center/cover no-repeat;
        }

        .quality-hero-content {
          position: relative;
          z-index: 2;
          padding-top: 75px;
          padding-bottom: 75px;
          color: #fff;
        }

        .quality-tag,
        .quality-small-title {
          color: #78c943;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .quality-hero h1 {
          font-size: clamp(42px, 6vw, 68px);
          font-weight: 800;
          margin: 18px 0;
        }

        .quality-hero h1 span {
          color: #8bd64d;
        }

        .quality-hero p {
          max-width: 650px;
          font-size: 17px;
          line-height: 1.8;
          color: #e3eee7;
        }

        .quality-btn {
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

        .quality-btn:hover {
          background: #fff;
          color: #174c35;
          transform: translateY(-3px);
        }

        /* INTRO */

        .quality-intro {
          padding: 85px 0;
        }

        .quality-intro-image {
          height: 420px;
          position: relative;
          overflow: hidden;
          border-radius: 14px;
        }

        .quality-intro-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .quality-intro-overlay {
          position: absolute;
          inset: 0;
          padding: 35px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: linear-gradient(
            0deg,
            rgba(5, 39, 26, .95),
            rgba(5, 39, 26, .03)
          );
          color: #fff;
        }

        .quality-intro-icon {
          align-self: flex-end;
          width: 70px;
          height: 70px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #78c442;
          border-radius: 12px;
          font-size: 30px;
        }

        .quality-intro-overlay span {
          color: #a7e576;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .quality-intro-overlay h3 {
          font-size: 30px;
          font-weight: 800;
          margin-top: 10px;
        }

        .quality-intro h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          margin: 15px 0;
          line-height: 1.25;
        }

        .quality-intro h2 span,
        .quality-policy h2 span {
          color: #69b33e;
        }

        .quality-intro p {
          color: #68776f;
          font-size: 15px;
          line-height: 1.9;
        }

        .quality-highlight {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 16px;
          color: #315640;
          font-weight: 600;
          font-size: 14px;
        }

        .quality-highlight svg {
          color: #70b83e;
          font-size: 19px;
          flex-shrink: 0;
        }

        /* QUALITY VALUES */

        .quality-values {
          padding: 80px 0;
          background: #f4f8f4;
        }

        .quality-heading {
          max-width: 700px;
          margin: 0 auto 45px;
          text-align: center;
        }

        .quality-heading h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          color: #173d2e;
          margin: 15px 0;
        }

        .quality-heading p {
          color: #68776f;
          line-height: 1.8;
        }

        .quality-card {
          height: 100%;
          position: relative;
          padding: 35px 25px;
          background: #fff;
          border-radius: 10px;
          border: 1px solid #e5eee5;
          transition: .3s;
        }

        .quality-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(20, 65, 42, .12);
        }

        .quality-card-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #eaf5e5;
          color: #58a43b;
          font-size: 27px;
          margin-bottom: 25px;
        }

        .quality-card h3 {
          font-size: 19px;
          font-weight: 800;
          margin-bottom: 14px;
        }

        .quality-card p {
          color: #718077;
          font-size: 14px;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .quality-card-line {
          height: 3px;
          width: 45px;
          background: #7bc344;
          border-radius: 5px;
        }

        /* QUALITY POLICY */

        .quality-policy {
          padding: 85px 0;
        }

        .quality-policy-image {
          height: 390px;
          position: relative;
          border-radius: 14px;
          overflow: hidden;
        }

        .quality-policy-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .quality-policy-badge {
          position: absolute;
          bottom: 20px;
          left: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 20px;
          background: #78c442;
          color: #fff;
          border-radius: 7px;
          font-weight: 700;
        }

        .quality-policy-badge svg {
          font-size: 23px;
        }

        .quality-policy h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          margin: 15px 0;
        }

        .quality-policy p {
          color: #68776f;
          line-height: 1.9;
          font-size: 15px;
        }

        .quality-policy-points {
          margin-top: 25px;
        }

        .quality-policy-points div {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
          font-size: 15px;
          font-weight: 600;
          color: #315640;
        }

        .quality-policy-points svg {
          color: #70b83e;
        }

        /* PROCESS */

        .quality-process {
          padding: 80px 0;
          background: #f5f8f5;
        }

        .quality-process-card {
          height: 100%;
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e4ece4;
          transition: .3s;
        }

        .quality-process-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 30px rgba(20, 65, 42, .13);
        }

        .quality-process-image {
          height: 190px;
          position: relative;
          overflow: hidden;
        }

        .quality-process-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: .4s;
        }

        .quality-process-card:hover .quality-process-image img {
          transform: scale(1.08);
        }

        .quality-process-image span {
          position: absolute;
          top: 15px;
          left: 15px;
          background: #78c442;
          color: #fff;
          padding: 8px 13px;
          border-radius: 5px;
          font-weight: 800;
        }

        .quality-process-content {
          padding: 25px;
        }

        .quality-process-content h3 {
          font-size: 19px;
          font-weight: 800;
          color: #173d2e;
          margin-bottom: 12px;
        }

        .quality-process-content p {
          color: #718077;
          font-size: 14px;
          line-height: 1.8;
        }

        .quality-process-icon {
          color: #75bd43;
          font-size: 22px;
          margin-top: 15px;
        }

        /* CTA */

        .quality-cta {
          padding: 80px 15px;
          text-align: center;
          color: #fff;
          background: linear-gradient(
            120deg,
            #103e2c,
            #17613e
          );
        }

        .quality-cta-content {
          max-width: 750px;
          margin: auto;
        }

        .quality-cta-content > span {
          color: #a4df70;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .quality-cta h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          margin: 18px 0;
        }

        .quality-cta p {
          color: #d5e6dc;
          line-height: 1.8;
        }

        /* RESPONSIVE */

        @media (max-width: 767px) {

          .quality-hero {
            min-height: 370px;
          }

          .quality-hero-content {
            padding-top: 60px;
            padding-bottom: 60px;
          }

          .quality-hero p {
            font-size: 15px;
          }

          .quality-intro {
            padding: 55px 0;
          }

          .quality-intro-image {
            height: 300px;
          }

          .quality-intro-overlay {
            padding: 22px;
          }

          .quality-intro-overlay h3 {
            font-size: 24px;
          }

          .quality-values,
          .quality-policy,
          .quality-process {
            padding: 55px 0;
          }

          .quality-card {
            padding: 28px 22px;
          }

          .quality-policy-image {
            height: 300px;
          }

          .quality-process-image {
            height: 210px;
          }

          .quality-cta {
            padding: 55px 15px;
          }
        }

      `}</style>

    </div>
  );
}
