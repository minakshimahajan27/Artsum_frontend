
// import React, { useEffect } from "react";
// import {
//   FaShieldAlt,
//   FaBolt,
//   FaIndustry,
//   FaCheckCircle,
//   FaTools,
//   FaBuilding,
//   FaTractor,
//   FaSolarPanel,
//   FaArrowRight,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaLayerGroup,
//   FaHardHat,
//   FaShieldVirus
// } from "react-icons/fa";

// export default function ArmouredCable() {

//   useEffect(() => {
//     const elements = document.querySelectorAll(".ac-reveal");

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("ac-visible");
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.12 }
//     );

//     elements.forEach((element) => observer.observe(element));

//     return () => observer.disconnect();
//   }, []);

//   const features = [
//     {
//       icon: <FaShieldAlt />,
//       title: "Mechanical Protection",
//       text: "Armoured construction designed to provide additional protection against mechanical impact."
//     },
//     {
//       icon: <FaBolt />,
//       title: "Reliable Power",
//       text: "Designed for dependable electrical power distribution across different applications."
//     },
//     {
//       icon: <FaLayerGroup />,
//       title: "Strong Construction",
//       text: "Multiple protective layers help support durability and dependable cable performance."
//     },
//     {
//       icon: <FaTools />,
//       title: "Installation Friendly",
//       text: "Suitable for different electrical installation environments and project requirements."
//     },
//     {
//       icon: <FaCheckCircle />,
//       title: "Quality Focused",
//       text: "Manufacturing quality and inspection focused on consistent product performance."
//     },
//     {
//       icon: <FaIndustry />,
//       title: "Industrial Applications",
//       text: "Suitable for industrial, commercial and infrastructure power requirements."
//     }
//   ];

//   const applications = [
//     {
//       icon: <FaIndustry />,
//       title: "Industrial Facilities",
//       text: "Power distribution for industrial plants and manufacturing facilities."
//     },
//     {
//       icon: <FaBuilding />,
//       title: "Commercial Buildings",
//       text: "Electrical infrastructure for offices, commercial spaces and buildings."
//     },
//     {
//       icon: <FaSolarPanel />,
//       title: "Solar Projects",
//       text: "Electrical connectivity requirements for suitable solar power installations."
//     },
//     {
//       icon: <FaTractor />,
//       title: "Infrastructure",
//       text: "Power distribution requirements for infrastructure and utility projects."
//     },
//     {
//       icon: <FaHardHat />,
//       title: "Construction Projects",
//       text: "Cable solutions for suitable building and construction applications."
//     },
//     {
//       icon: <FaShieldVirus />,
//       title: "Outdoor Installations",
//       text: "Armoured cable options for suitable outdoor and underground installations."
//     }
//   ];

//   const products = [
//     {
//       number: "01",
//       title: "Steel Wire Armoured Cable",
//       description:
//         "A cable construction featuring steel wire armouring for additional mechanical protection."
//     },
//     {
//       number: "02",
//       title: "Steel Tape Armoured Cable",
//       description:
//         "A cable option featuring steel tape armouring for suitable electrical installations."
//     },
//     {
//       number: "03",
//       title: "Power Armoured Cable",
//       description:
//         "Designed for electrical power distribution requirements across suitable applications."
//     }
//   ];

//   return (
//     <div className="armoured-page">

//       {/* HERO SECTION */}

//       <section className="ac-hero">

//         <div className="ac-hero-bg-circle ac-circle-one"></div>
//         <div className="ac-hero-bg-circle ac-circle-two"></div>

//         <div className="container">

//           <div className="row align-items-center">

//             <div className="col-lg-6">

//               <div className="ac-hero-content ac-reveal">

//                 <span className="ac-eyebrow">
//                   <FaShieldAlt /> PROTECTION. STRENGTH. PERFORMANCE.
//                 </span>

//                 <h1>
//                   Armoured
//                   <span> Cables</span>
//                 </h1>

//                 <p>
//                   Delivering reliable electrical connectivity through
//                   strong, durable and dependable armoured cable solutions
//                   for industrial and infrastructure applications.
//                 </p>

//                 <div className="ac-hero-buttons">

//                   <a href="/contact" className="ac-primary-btn">
//                     Get a Quote <FaArrowRight />
//                   </a>

//                   <a href="#ac-about" className="ac-outline-btn">
//                     Explore More
//                   </a>

//                 </div>

//                 <div className="ac-hero-points">

//                   <span>
//                     <FaCheckCircle /> Durable Construction
//                   </span>

//                   <span>
//                     <FaCheckCircle /> Reliable Connectivity
//                   </span>

//                 </div>

//               </div>

//             </div>

//             <div className="col-lg-6">

//               <div className="ac-hero-visual ac-reveal">

//                 <div className="ac-visual-glow"></div>

//                 <div className="ac-cable-card">

//                   <div className="ac-cable-top">
//                     <span>ARTSUM INFRATECH</span>
//                     <FaShieldAlt />
//                   </div>

//                   <div className="ac-cable-illustration">

//                     <div className="ac-cable-outer">
//                       <div className="ac-cable-armour">
//                         <div className="ac-cable-insulation">
//                           <div className="ac-cable-inner">
//                             <div className="ac-copper-core"></div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                   </div>

//                   <div className="ac-cable-label">
//                     <span>POWER CABLE SOLUTIONS</span>
//                     <h3>ARMOURED CABLE</h3>
//                     <p>Strength • Safety • Reliability</p>
//                   </div>

//                 </div>

//                 <div className="ac-floating-icon">
//                   <FaShieldAlt />
//                 </div>

//                 <div className="ac-floating-tag">
//                   <FaCheckCircle />
//                   Protective Construction
//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* ABOUT SECTION */}

//       <section className="ac-about-section" id="ac-about">

//         <div className="container">

//           <div className="row align-items-center g-5">

//             <div className="col-lg-6">

//               <div className="ac-about-visual ac-reveal">

//                 <div className="ac-about-main">
//                   <FaShieldAlt />
//                   <span>BUILT FOR PROTECTION</span>
//                   <h3>Strong Cable Construction</h3>
//                   <p>
//                     Reliable electrical connectivity for demanding
//                     installation environments.
//                   </p>
//                 </div>

//                 <div className="ac-about-small">
//                   <FaBolt />
//                   <div>
//                     <strong>Power</strong>
//                     <span>Connectivity</span>
//                   </div>
//                 </div>

//               </div>

//             </div>

//             <div className="col-lg-6">

//               <div className="ac-about-content ac-reveal">

//                 <span className="ac-section-tag">
//                   ABOUT OUR PRODUCT
//                 </span>

//                 <h2>
//                   Reliable Protection for
//                   <span> Power Distribution</span>
//                 </h2>

//                 <p>
//                   Armoured cables are designed with an additional
//                   protective layer to help safeguard cable construction
//                   against mechanical damage during suitable installations.
//                 </p>

//                 <p>
//                   At ARTSUM INFRATECH, our focus is on dependable
//                   electrical cable solutions, consistent quality and
//                   customer-oriented project requirements.
//                 </p>

//                 <div className="ac-about-checks">

//                   <div>
//                     <FaCheckCircle />
//                     Protective Cable Construction
//                   </div>

//                   <div>
//                     <FaCheckCircle />
//                     Industrial Connectivity Solutions
//                   </div>

//                   <div>
//                     <FaCheckCircle />
//                     Quality-Oriented Approach
//                   </div>

//                 </div>

//                 <a href="/contact" className="ac-text-link">
//                   Connect With Us <FaArrowRight />
//                 </a>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* FEATURES SECTION */}

//       <section className="ac-features-section">

//         <div className="container">

//           <div className="ac-section-heading ac-reveal">

//             <span className="ac-section-tag">
//               OUR STRENGTHS
//             </span>

//             <h2>
//               Features That Make a
//               <span> Difference</span>
//             </h2>

//             <p>
//               Designed around protection, reliability and dependable
//               electrical connectivity.
//             </p>

//           </div>

//           <div className="row g-4">

//             {features.map((feature, index) => (

//               <div className="col-md-6 col-lg-4" key={index}>

//                 <div className="ac-feature-card ac-reveal">

//                   <div className="ac-feature-number">
//                     0{index + 1}
//                   </div>

//                   <div className="ac-feature-icon">
//                     {feature.icon}
//                   </div>

//                   <h4>{feature.title}</h4>

//                   <p>{feature.text}</p>

//                   <div className="ac-feature-line"></div>

//                 </div>

//               </div>

//             ))}

//           </div>

//         </div>

//       </section>

//       {/* PRODUCT RANGE */}

//       <section className="ac-products-section">

//         <div className="container">

//           <div className="ac-section-heading ac-reveal">

//             <span className="ac-section-tag">
//               OUR PRODUCT RANGE
//             </span>

//             <h2>
//               Armoured Cable
//               <span> Solutions</span>
//             </h2>

//             <p>
//               Different cable construction options for suitable
//               electrical and infrastructure requirements.
//             </p>

//           </div>

//           <div className="row g-4">

//             {products.map((product, index) => (

//               <div className="col-lg-4 col-md-6" key={index}>

//                 <div className="ac-product-card ac-reveal">

//                   <div className="ac-product-visual">

//                     <span>{product.number}</span>

//                     <div className="ac-product-cable">
//                       <div></div>
//                     </div>

//                     <FaShieldAlt className="ac-product-shield" />

//                   </div>

//                   <div className="ac-product-info">

//                     <h4>{product.title}</h4>

//                     <p>{product.description}</p>

//                     <a href="/contact">
//                       Enquire Now <FaArrowRight />
//                     </a>

//                   </div>

//                 </div>

//               </div>

//             ))}

//           </div>

//           <p className="ac-product-note">
//             Final cable specifications, conductor material, voltage
//             rating and construction can be selected according to
//             project requirements and applicable standards.
//           </p>

//         </div>

//       </section>

//       {/* APPLICATIONS SECTION */}

//       <section className="ac-applications-section">

//         <div className="container">

//           <div className="ac-section-heading ac-reveal">

//             <span className="ac-section-tag">
//               APPLICATION AREAS
//             </span>

//             <h2>
//               Powering Multiple
//               <span> Industries</span>
//             </h2>

//             <p>
//               Suitable armoured cable solutions for a wide range
//               of electrical infrastructure requirements.
//             </p>

//           </div>

//           <div className="row g-4">

//             {applications.map((application, index) => (

//               <div className="col-md-6 col-lg-4" key={index}>

//                 <div className="ac-application-card ac-reveal">

//                   <div className="ac-application-icon">
//                     {application.icon}
//                   </div>

//                   <div>
//                     <h4>{application.title}</h4>
//                     <p>{application.text}</p>
//                   </div>

//                   <span className="ac-app-number">
//                     0{index + 1}
//                   </span>

//                 </div>

//               </div>

//             ))}

//           </div>

//         </div>

//       </section>

//       {/* WHY CHOOSE US */}

//       <section className="ac-why-section">

//         <div className="container">

//           <div className="row align-items-center g-5">

//             <div className="col-lg-6">

//               <div className="ac-why-content ac-reveal">

//                 <span className="ac-section-tag">
//                   WHY ARTSUM INFRATECH
//                 </span>

//                 <h2>
//                   A Commitment to
//                   <span> Quality & Reliability</span>
//                 </h2>

//                 <p>
//                   We focus on delivering dependable electrical
//                   solutions through quality-oriented processes,
//                   product understanding and customer support.
//                 </p>

//                 <div className="ac-why-list">

//                   <div>
//                     <span><FaCheckCircle /></span>
//                     <div>
//                       <h5>Quality Focus</h5>
//                       <p>Attention to product quality and consistency.</p>
//                     </div>
//                   </div>

//                   <div>
//                     <span><FaCheckCircle /></span>
//                     <div>
//                       <h5>Customer Focus</h5>
//                       <p>Solutions aligned with project requirements.</p>
//                     </div>
//                   </div>

//                   <div>
//                     <span><FaCheckCircle /></span>
//                     <div>
//                       <h5>Industrial Understanding</h5>
//                       <p>Focused on electrical and infrastructure needs.</p>
//                     </div>
//                   </div>

//                 </div>

//               </div>

//             </div>

//             <div className="col-lg-6">

//               <div className="ac-why-visual ac-reveal">

//                 <div className="ac-why-circle">
//                   <FaShieldAlt />
//                 </div>

//                 <div className="ac-why-caption">
//                   <span>ARTSUM INFRATECH</span>
//                   <h3>Powering Connections</h3>
//                   <p>Reliable Electrical Solutions</p>
//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* CTA SECTION */}

//       <section className="ac-cta-section">

//         <div className="container">

//           <div className="ac-cta-box ac-reveal">

//             <div className="ac-cta-decoration"></div>

//             <div className="ac-cta-content">

//               <span>LET'S BUILD STRONGER CONNECTIONS</span>

//               <h2>
//                 Looking for Reliable
//                 Armoured Cable Solutions?
//               </h2>

//               <p>
//                 Connect with our team to discuss your electrical
//                 cable and project requirements.
//               </p>

//               <div className="ac-cta-buttons">

//                 <a href="/contact" className="ac-cta-primary">
//                   Get a Quote <FaArrowRight />
//                 </a>

//                 <a
//                   href="mailto:artsuminfra@gmail.com"
//                   className="ac-cta-secondary"
//                 >
//                   <FaEnvelope /> Email Us
//                 </a>

//               </div>

//             </div>

//             <div className="ac-cta-icon">
//               <FaShieldAlt />
//             </div>

//           </div>

//         </div>

//       </section>

//       {/* CSS */}

//       <style>{`

//         .armoured-page {
//           width: 100%;
//           overflow: hidden;
//           font-family: 'Poppins', sans-serif;
//           color: #173629;
//         }

//         .armoured-page * {
//           box-sizing: border-box;
//         }

//         .armoured-page a {
//           text-decoration: none;
//         }

//         /* HERO */

//         .ac-hero {
//           position: relative;
//           padding: 105px 0 110px;
//           background: linear-gradient(120deg, #001f13, #004b2a, #006536);
//           color: white;
//           overflow: hidden;
//         }

//         .ac-hero-bg-circle {
//           position: absolute;
//           border-radius: 50%;
//           border: 1px solid rgba(255,255,255,0.07);
//           pointer-events: none;
//         }

//         .ac-circle-one {
//           width: 600px;
//           height: 600px;
//           right: -150px;
//           top: -240px;
//         }

//         .ac-circle-two {
//           width: 450px;
//           height: 450px;
//           right: 50px;
//           bottom: -300px;
//         }

//         .ac-hero-content {
//           position: relative;
//           z-index: 2;
//         }

//         .ac-eyebrow {
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           color: #9be5a9;
//           font-size: 12px;
//           font-weight: 700;
//           letter-spacing: 2px;
//           margin-bottom: 25px;
//         }

//         .ac-hero h1 {
//           font-size: clamp(42px, 5.3vw, 72px);
//           font-weight: 800;
//           line-height: 1.12;
//           color: #fff;
//           margin-bottom: 25px;
//           letter-spacing: -2px;
//         }

//         .ac-hero h1 span {
//           display: block;
//           color: #7ddc8c;
//         }

//         .ac-hero-content > p {
//           max-width: 540px;
//           color: #d2e5d8;
//           font-size: 16px;
//           line-height: 1.9;
//           margin-bottom: 30px;
//         }

//         .ac-hero-buttons {
//           display: flex;
//           align-items: center;
//           flex-wrap: wrap;
//           gap: 15px;
//         }

//         .ac-primary-btn,
//         .ac-outline-btn {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 12px;
//           padding: 14px 24px;
//           border-radius: 50px;
//           font-size: 14px;
//           font-weight: 600;
//           transition: 0.3s ease;
//         }

//         .ac-primary-btn {
//           color: #fff;
//           background: linear-gradient(110deg, #48b52b, #00823d);
//           box-shadow: 0 8px 22px rgba(0,0,0,0.15);
//         }

//         .ac-primary-btn:hover {
//           color: #fff;
//           transform: translateY(-4px);
//           box-shadow: 0 12px 25px rgba(0,0,0,0.2);
//         }

//         .ac-outline-btn {
//           border: 1px solid rgba(255,255,255,0.5);
//           color: #fff;
//         }

//         .ac-outline-btn:hover {
//           background: #fff;
//           color: #006532;
//         }

//         .ac-hero-points {
//           display: flex;
//           gap: 25px;
//           flex-wrap: wrap;
//           margin-top: 35px;
//         }

//         .ac-hero-points span {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           color: #d7eadc;
//           font-size: 12px;
//         }

//         .ac-hero-points svg {
//           color: #8ce49c;
//         }

//         /* HERO CABLE VISUAL */

//         .ac-hero-visual {
//           position: relative;
//           min-height: 420px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .ac-visual-glow {
//           position: absolute;
//           width: 380px;
//           height: 380px;
//           background: rgba(73, 194, 107, 0.14);
//           border-radius: 50%;
//           filter: blur(50px);
//         }

//         .ac-cable-card {
//           position: relative;
//           z-index: 2;
//           width: 90%;
//           max-width: 460px;
//           min-height: 370px;
//           padding: 25px;
//           border-radius: 25px;
//           background: linear-gradient(145deg, #ffffff, #e9f5ec);
//           box-shadow: 0 30px 80px rgba(0,0,0,0.25);
//           transform: rotate(-2deg);
//         }

//         .ac-cable-top {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           color: #006b35;
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 1px;
//         }

//         .ac-cable-top svg {
//           font-size: 26px;
//         }

//         .ac-cable-illustration {
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           height: 230px;
//         }

//         .ac-cable-outer {
//           width: 210px;
//           height: 210px;
//           border-radius: 50%;
//           background: repeating-conic-gradient(
//             #183b2b 0deg 5deg,
//             #3d6b50 5deg 9deg,
//             #152c21 9deg 13deg
//           );
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           box-shadow: 0 15px 30px rgba(0,0,0,0.2);
//           border: 8px solid #1d3b2a;
//         }

//         .ac-cable-armour {
//           width: 165px;
//           height: 165px;
//           border-radius: 50%;
//           background: repeating-conic-gradient(
//             #b8bfc0 0deg 4deg,
//             #65706e 4deg 8deg,
//             #d8dddd 8deg 12deg
//           );
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           box-shadow: inset 0 0 15px rgba(0,0,0,0.35);
//         }

//         .ac-cable-insulation {
//           width: 125px;
//           height: 125px;
//           border-radius: 50%;
//           background: #202d26;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//         }

//         .ac-cable-inner {
//           width: 85px;
//           height: 85px;
//           border-radius: 50%;
//           background: #bd5e28;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           box-shadow: inset 0 0 12px rgba(0,0,0,0.4);
//         }

//         .ac-copper-core {
//           width: 43px;
//           height: 43px;
//           border-radius: 50%;
//           background: repeating-conic-gradient(
//             #f7bb6c 0deg 10deg,
//             #b86a2b 10deg 20deg
//           );
//           border: 4px solid #e8a45d;
//         }

//         .ac-cable-label {
//           text-align: center;
//           color: #234634;
//         }

//         .ac-cable-label span {
//           font-size: 10px;
//           letter-spacing: 2px;
//           font-weight: 700;
//           color: #568269;
//         }

//         .ac-cable-label h3 {
//           font-size: 20px;
//           font-weight: 800;
//           margin: 5px 0;
//         }

//         .ac-cable-label p {
//           margin: 0;
//           font-size: 11px;
//           color: #718c7c;
//         }

//         .ac-floating-icon {
//           position: absolute;
//           top: 15px;
//           right: 0;
//           width: 72px;
//           height: 72px;
//           display: grid;
//           place-items: center;
//           background: rgba(255,255,255,0.1);
//           color: #9be5a9;
//           border: 1px solid rgba(255,255,255,0.2);
//           border-radius: 50%;
//           font-size: 30px;
//           animation: acFloat 4s ease-in-out infinite;
//         }

//         .ac-floating-tag {
//           position: absolute;
//           bottom: 12px;
//           left: 0;
//           display: flex;
//           align-items: center;
//           gap: 9px;
//           background: #fff;
//           color: #087a3b;
//           padding: 13px 18px;
//           border-radius: 30px;
//           box-shadow: 0 10px 25px rgba(0,0,0,0.15);
//           font-size: 12px;
//           font-weight: 700;
//         }

//         /* COMMON SECTION */

//         .ac-section-tag {
//           display: inline-block;
//           color: #138344;
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           margin-bottom: 15px;
//         }

//         .ac-section-heading {
//           text-align: center;
//           max-width: 700px;
//           margin: 0 auto 55px;
//         }

//         .ac-section-heading h2 {
//           color: #163c2b;
//           font-size: clamp(29px, 4vw, 43px);
//           font-weight: 800;
//           line-height: 1.2;
//           margin-bottom: 15px;
//         }

//         .ac-section-heading h2 span {
//           color: #16934a;
//         }

//         .ac-section-heading p {
//           color: #72847a;
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* ABOUT */

//         .ac-about-section {
//           padding: 100px 0;
//           background: #fff;
//         }

//         .ac-about-visual {
//           min-height: 390px;
//           position: relative;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: linear-gradient(140deg, #eaf6ed, #d8eddf);
//           border-radius: 25px;
//           padding: 30px;
//           overflow: hidden;
//         }

//         .ac-about-visual::before,
//         .ac-about-visual::after {
//           content: "";
//           position: absolute;
//           border: 1px solid rgba(0,110,52,0.1);
//           border-radius: 50%;
//         }

//         .ac-about-visual::before {
//           width: 350px;
//           height: 350px;
//         }

//         .ac-about-visual::after {
//           width: 270px;
//           height: 270px;
//         }

//         .ac-about-main {
//           position: relative;
//           z-index: 1;
//           width: 80%;
//           padding: 40px 25px;
//           text-align: center;
//           border-radius: 20px;
//           background: linear-gradient(145deg, #004323, #087e3c);
//           color: #fff;
//           box-shadow: 0 20px 45px rgba(0,70,35,0.22);
//         }

//         .ac-about-main > svg {
//           font-size: 60px;
//           color: #9de8a8;
//           margin-bottom: 20px;
//         }

//         .ac-about-main span {
//           display: block;
//           font-size: 10px;
//           letter-spacing: 2px;
//           color: #a8e7b4;
//           font-weight: 700;
//         }

//         .ac-about-main h3 {
//           font-size: 23px;
//           font-weight: 800;
//           margin: 12px 0;
//         }

//         .ac-about-main p {
//           font-size: 12px;
//           color: #d3ead9;
//           line-height: 1.7;
//           margin: 0;
//         }

//         .ac-about-small {
//           position: absolute;
//           z-index: 2;
//           right: 15px;
//           bottom: 20px;
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           padding: 15px 20px;
//           background: white;
//           border-radius: 15px;
//           box-shadow: 0 8px 25px rgba(0,0,0,0.1);
//         }

//         .ac-about-small > svg {
//           color: #15944a;
//           font-size: 25px;
//         }

//         .ac-about-small strong,
//         .ac-about-small span {
//           display: block;
//         }

//         .ac-about-small strong {
//           color: #173e2c;
//           font-size: 13px;
//         }

//         .ac-about-small span {
//           color: #83948a;
//           font-size: 11px;
//         }

//         .ac-about-content h2 {
//           color: #173d2b;
//           font-size: clamp(29px, 4vw, 42px);
//           font-weight: 800;
//           line-height: 1.25;
//           margin-bottom: 22px;
//         }

//         .ac-about-content h2 span {
//           color: #16934a;
//         }

//         .ac-about-content > p {
//           color: #718278;
//           font-size: 14px;
//           line-height: 1.9;
//           margin-bottom: 15px;
//         }

//         .ac-about-checks {
//           display: grid;
//           gap: 14px;
//           margin: 25px 0;
//         }

//         .ac-about-checks div {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           color: #355c43;
//           font-size: 13px;
//           font-weight: 600;
//         }

//         .ac-about-checks svg {
//           color: #1a9a4c;
//           font-size: 17px;
//         }

//         .ac-text-link {
//           display: inline-flex;
//           align-items: center;
//           gap: 12px;
//           color: #09813e;
//           font-size: 14px;
//           font-weight: 700;
//           margin-top: 10px;
//         }

//         .ac-text-link:hover {
//           color: #004c26;
//           gap: 17px;
//         }

//         /* FEATURES */

//         .ac-features-section {
//           padding: 100px 0;
//           background: #f5faf6;
//         }

//         .ac-feature-card {
//           position: relative;
//           height: 100%;
//           min-height: 240px;
//           padding: 32px 28px;
//           background: #fff;
//           border: 1px solid #e7f0e9;
//           border-radius: 18px;
//           transition: 0.35s ease;
//           overflow: hidden;
//         }

//         .ac-feature-card:hover {
//           transform: translateY(-8px);
//           border-color: #b9dfc3;
//           box-shadow: 0 18px 40px rgba(0,75,35,0.09);
//         }

//         .ac-feature-number {
//           position: absolute;
//           top: 15px;
//           right: 20px;
//           color: #e8f3eb;
//           font-size: 38px;
//           font-weight: 800;
//         }

//         .ac-feature-icon {
//           width: 58px;
//           height: 58px;
//           display: grid;
//           place-items: center;
//           background: #e9f7ed;
//           border-radius: 15px;
//           color: #108441;
//           font-size: 24px;
//           margin-bottom: 23px;
//           transition: 0.3s ease;
//         }

//         .ac-feature-card:hover .ac-feature-icon {
//           background: #08783a;
//           color: #fff;
//           transform: rotate(-6deg);
//         }

//         .ac-feature-card h4 {
//           color: #193e2b;
//           font-size: 18px;
//           font-weight: 700;
//           margin-bottom: 12px;
//         }

//         .ac-feature-card p {
//           color: #77877d;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .ac-feature-line {
//           width: 40px;
//           height: 3px;
//           background: #2b9b53;
//           border-radius: 10px;
//           margin-top: 20px;
//           transition: 0.3s ease;
//         }

//         .ac-feature-card:hover .ac-feature-line {
//           width: 80px;
//         }

//         /* PRODUCTS */

//         .ac-products-section {
//           padding: 100px 0;
//           background: #fff;
//         }

//         .ac-product-card {
//           height: 100%;
//           background: #fff;
//           border: 1px solid #e5eee7;
//           border-radius: 20px;
//           overflow: hidden;
//           transition: 0.35s ease;
//         }

//         .ac-product-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 20px 45px rgba(0,70,30,0.1);
//         }

//         .ac-product-visual {
//           height: 220px;
//           background: linear-gradient(135deg, #e9f5ec, #d6ecdd);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           position: relative;
//           overflow: hidden;
//         }

//         .ac-product-visual > span {
//           position: absolute;
//           top: 17px;
//           left: 20px;
//           font-size: 25px;
//           font-weight: 800;
//           color: rgba(0,80,40,0.17);
//         }

//         .ac-product-cable {
//           width: 150px;
//           height: 150px;
//           border-radius: 50%;
//           background: repeating-conic-gradient(
//             #1a3526 0deg 6deg,
//             #82958a 6deg 10deg,
//             #253f30 10deg 14deg
//           );
//           display: grid;
//           place-items: center;
//           box-shadow: 0 12px 30px rgba(0,0,0,0.17);
//           transition: 0.4s ease;
//         }

//         .ac-product-card:hover .ac-product-cable {
//           transform: rotate(12deg) scale(1.06);
//         }

//         .ac-product-cable div {
//           width: 92px;
//           height: 92px;
//           border-radius: 50%;
//           background: radial-gradient(circle, #dca06a, #71452b 75%);
//           border: 10px solid #b7c0ba;
//           box-shadow: inset 0 0 12px rgba(0,0,0,0.3);
//         }

//         .ac-product-shield {
//           position: absolute;
//           right: 22px;
//           bottom: 18px;
//           color: rgba(0,90,40,0.15);
//           font-size: 45px;
//         }

//         .ac-product-info {
//           padding: 25px;
//         }

//         .ac-product-info h4 {
//           color: #183c2b;
//           font-size: 19px;
//           font-weight: 700;
//           margin-bottom: 12px;
//         }

//         .ac-product-info p {
//           color: #77877d;
//           font-size: 13px;
//           line-height: 1.8;
//           min-height: 70px;
//         }

//         .ac-product-info a {
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           color: #0b8641;
//           font-size: 13px;
//           font-weight: 700;
//           margin-top: 10px;
//         }

//         .ac-product-info a:hover {
//           gap: 16px;
//           color: #004b26;
//         }

//         .ac-product-note {
//           text-align: center;
//           max-width: 850px;
//           margin: 35px auto 0;
//           font-size: 12px;
//           line-height: 1.8;
//           color: #819087;
//         }

//         /* APPLICATIONS */

//         .ac-applications-section {
//           padding: 100px 0;
//           background: #f4f9f5;
//         }

//         .ac-application-card {
//           height: 100%;
//           min-height: 145px;
//           display: flex;
//           align-items: flex-start;
//           gap: 17px;
//           padding: 25px 20px;
//           background: #fff;
//           border-radius: 16px;
//           border: 1px solid #e5eee7;
//           position: relative;
//           overflow: hidden;
//           transition: 0.3s ease;
//         }

//         .ac-application-card:hover {
//           transform: translateY(-6px);
//           box-shadow: 0 14px 30px rgba(0,80,40,0.08);
//         }

//         .ac-application-icon {
//           flex-shrink: 0;
//           width: 48px;
//           height: 48px;
//           border-radius: 13px;
//           background: #e8f5eb;
//           display: grid;
//           place-items: center;
//           color: #108441;
//           font-size: 20px;
//         }

//         .ac-application-card h4 {
//           color: #183d2b;
//           font-size: 16px;
//           font-weight: 700;
//           margin: 3px 0 9px;
//         }

//         .ac-application-card p {
//           color: #7a8980;
//           font-size: 12px;
//           line-height: 1.7;
//           margin: 0;
//         }

//         .ac-app-number {
//           position: absolute;
//           right: 15px;
//           bottom: 7px;
//           color: #eaf3ec;
//           font-size: 25px;
//           font-weight: 800;
//         }

//         /* WHY CHOOSE US */

//         .ac-why-section {
//           padding: 100px 0;
//           background: #fff;
//         }

//         .ac-why-content h2 {
//           color: #173d2b;
//           font-size: clamp(30px, 4vw, 43px);
//           font-weight: 800;
//           line-height: 1.25;
//           margin-bottom: 20px;
//         }

//         .ac-why-content h2 span {
//           color: #16934a;
//         }

//         .ac-why-content > p {
//           color: #75867b;
//           font-size: 14px;
//           line-height: 1.9;
//         }

//         .ac-why-list {
//           display: grid;
//           gap: 22px;
//           margin-top: 30px;
//         }

//         .ac-why-list > div {
//           display: flex;
//           align-items: flex-start;
//           gap: 15px;
//         }

//         .ac-why-list > div > span {
//           width: 42px;
//           height: 42px;
//           flex-shrink: 0;
//           display: grid;
//           place-items: center;
//           background: #e8f5eb;
//           color: #118341;
//           border-radius: 12px;
//           font-size: 19px;
//         }

//         .ac-why-list h5 {
//           color: #193d2c;
//           font-size: 15px;
//           font-weight: 700;
//           margin-bottom: 5px;
//         }

//         .ac-why-list p {
//           color: #819087;
//           font-size: 12px;
//           margin: 0;
//         }

//         .ac-why-visual {
//           min-height: 410px;
//           border-radius: 25px;
//           background: linear-gradient(140deg, #003c21, #087b3d);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex-direction: column;
//           position: relative;
//           overflow: hidden;
//         }

//         .ac-why-visual::before,
//         .ac-why-visual::after {
//           content: "";
//           position: absolute;
//           border: 1px solid rgba(255,255,255,0.12);
//           border-radius: 50%;
//         }

//         .ac-why-visual::before {
//           width: 370px;
//           height: 370px;
//         }

//         .ac-why-visual::after {
//           width: 280px;
//           height: 280px;
//         }

//         .ac-why-circle {
//           width: 155px;
//           height: 155px;
//           border-radius: 50%;
//           background: rgba(255,255,255,0.1);
//           border: 1px solid rgba(255,255,255,0.25);
//           display: grid;
//           place-items: center;
//           color: #a5ecb0;
//           font-size: 80px;
//           z-index: 1;
//           animation: acFloat 4s ease-in-out infinite;
//         }

//         .ac-why-caption {
//           position: relative;
//           z-index: 1;
//           text-align: center;
//           margin-top: 28px;
//         }

//         .ac-why-caption span {
//           color: #a7e7b3;
//           font-size: 11px;
//           font-weight: 700;
//           letter-spacing: 2px;
//         }

//         .ac-why-caption h3 {
//           color: white;
//           font-size: 24px;
//           font-weight: 800;
//           margin: 10px 0;
//         }

//         .ac-why-caption p {
//           color: #d1ead7;
//           font-size: 13px;
//           margin: 0;
//         }

//         /* CTA */

//         .ac-cta-section {
//           padding: 30px 0 100px;
//           background: #fff;
//         }

//         .ac-cta-box {
//           position: relative;
//           overflow: hidden;
//           padding: 65px;
//           border-radius: 25px;
//           background: linear-gradient(115deg, #003d21, #087a3c);
//           color: white;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 30px;
//         }

//         .ac-cta-decoration {
//           position: absolute;
//           right: -120px;
//           top: -210px;
//           width: 500px;
//           height: 500px;
//           border: 1px solid rgba(255,255,255,0.1);
//           border-radius: 50%;
//         }

//         .ac-cta-content {
//           position: relative;
//           z-index: 2;
//           max-width: 650px;
//         }

//         .ac-cta-content > span {
//           color: #a5eab1;
//           font-size: 11px;
//           letter-spacing: 2px;
//           font-weight: 700;
//         }

//         .ac-cta-content h2 {
//           font-size: clamp(28px, 4vw, 42px);
//           font-weight: 800;
//           line-height: 1.25;
//           margin: 15px 0;
//         }

//         .ac-cta-content p {
//           color: #d2e8d8;
//           font-size: 14px;
//           line-height: 1.8;
//         }

//         .ac-cta-buttons {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 13px;
//           margin-top: 25px;
//         }

//         .ac-cta-primary,
//         .ac-cta-secondary {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//           padding: 14px 22px;
//           border-radius: 50px;
//           font-size: 13px;
//           font-weight: 700;
//           transition: 0.3s ease;
//         }

//         .ac-cta-primary {
//           background: #fff;
//           color: #08763a;
//         }

//         .ac-cta-primary:hover {
//           background: #baf0c5;
//           color: #004b27;
//           transform: translateY(-3px);
//         }

//         .ac-cta-secondary {
//           border: 1px solid rgba(255,255,255,0.4);
//           color: #fff;
//         }

//         .ac-cta-secondary:hover {
//           background: rgba(255,255,255,0.12);
//           color: white;
//         }

//         .ac-cta-icon {
//           position: relative;
//           z-index: 1;
//           color: rgba(255,255,255,0.13);
//           font-size: 130px;
//           flex-shrink: 0;
//         }

//         /* SCROLL REVEAL */

//         .ac-reveal {
//           opacity: 0;
//           transform: translateY(30px);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .ac-reveal.ac-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         @keyframes acFloat {
//           0%, 100% {
//             transform: translateY(0);
//           }
//           50% {
//             transform: translateY(-12px);
//           }
//         }

//         /* RESPONSIVE */

//         @media (max-width: 991px) {

//           .ac-hero {
//             padding: 75px 0;
//           }

//           .ac-hero-visual {
//             margin-top: 50px;
//           }

//           .ac-about-section,
//           .ac-features-section,
//           .ac-products-section,
//           .ac-applications-section,
//           .ac-why-section {
//             padding: 75px 0;
//           }

//           .ac-about-visual {
//             min-height: 350px;
//           }

//           .ac-cta-box {
//             padding: 45px;
//           }

//         }

//         @media (max-width: 767px) {

//           .ac-hero {
//             padding: 65px 0;
//           }

//           .ac-hero h1 {
//             font-size: 43px;
//             letter-spacing: -1px;
//           }

//           .ac-hero-content > p {
//             font-size: 14px;
//           }

//           .ac-hero-visual {
//             min-height: 350px;
//           }

//           .ac-cable-card {
//             min-height: 325px;
//             padding: 20px;
//           }

//           .ac-cable-illustration {
//             height: 200px;
//           }

//           .ac-cable-outer {
//             width: 175px;
//             height: 175px;
//           }

//           .ac-cable-armour {
//             width: 138px;
//             height: 138px;
//           }

//           .ac-cable-insulation {
//             width: 105px;
//             height: 105px;
//           }

//           .ac-cable-inner {
//             width: 72px;
//             height: 72px;
//           }

//           .ac-about-section,
//           .ac-features-section,
//           .ac-products-section,
//           .ac-applications-section,
//           .ac-why-section {
//             padding: 65px 0;
//           }

//           .ac-about-visual {
//             min-height: 330px;
//           }

//           .ac-about-main {
//             width: 90%;
//           }

//           .ac-section-heading {
//             margin-bottom: 35px;
//           }

//           .ac-cta-section {
//             padding: 15px 0 65px;
//           }

//           .ac-cta-box {
//             padding: 35px 25px;
//           }

//           .ac-cta-icon {
//             display: none;
//           }

//           .ac-cta-content h2 {
//             font-size: 29px;
//           }

//         }

//         @media (max-width: 480px) {

//           .ac-hero-buttons {
//             flex-direction: column;
//             align-items: stretch;
//           }

//           .ac-hero-buttons a {
//             width: 100%;
//           }

//           .ac-hero-points {
//             gap: 12px;
//             flex-direction: column;
//           }

//           .ac-floating-tag {
//             font-size: 10px;
//             padding: 10px 12px;
//           }

//           .ac-about-small {
//             right: 5px;
//             bottom: 10px;
//             padding: 11px;
//           }

//           .ac-application-card {
//             min-height: 130px;
//           }

//           .ac-cta-buttons {
//             flex-direction: column;
//           }

//           .ac-cta-buttons a {
//             width: 100%;
//           }

//         }

//         @media (prefers-reduced-motion: reduce) {
//           .armoured-page *,
//           .armoured-page *::before,
//           .armoured-page *::after {
//             animation: none !important;
//             transition: none !important;
//           }

//           .ac-reveal {
//             opacity: 1;
//             transform: none;
//           }
//         }

//       `}</style>

//     </div>
//   );
// }

import React, { useEffect } from "react";
import cable1 from "../image/cable1.png";
import cable2 from "../image/cable2.jpeg";
import cable3 from "../image/cable3.png";
import {
  FaShieldAlt,
  FaBolt,
  FaIndustry,
  FaCheckCircle,
  FaTools,
  FaBuilding,
  FaTractor,
  FaSolarPanel,
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaLayerGroup,
  FaHardHat,
  FaShieldVirus
} from "react-icons/fa";

export default function ArmouredCable() {

  useEffect(() => {
    const elements = document.querySelectorAll(".ac-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ac-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Mechanical Protection",
      text: "Armoured construction designed to provide additional protection against mechanical impact."
    },
    {
      icon: <FaBolt />,
      title: "Reliable Power",
      text: "Designed for dependable electrical power distribution across different applications."
    },
    {
      icon: <FaLayerGroup />,
      title: "Strong Construction",
      text: "Multiple protective layers help support durability and dependable cable performance."
    },
    {
      icon: <FaTools />,
      title: "Installation Friendly",
      text: "Suitable for different electrical installation environments and project requirements."
    },
    {
      icon: <FaCheckCircle />,
      title: "Quality Focused",
      text: "Manufacturing quality and inspection focused on consistent product performance."
    },
    {
      icon: <FaIndustry />,
      title: "Industrial Applications",
      text: "Suitable for industrial, commercial and infrastructure power requirements."
    }
  ];

  const applications = [
    {
      icon: <FaIndustry />,
      title: "Industrial Facilities",
      text: "Power distribution for industrial plants and manufacturing facilities."
    },
    {
      icon: <FaBuilding />,
      title: "Commercial Buildings",
      text: "Electrical infrastructure for offices, commercial spaces and buildings."
    },
    {
      icon: <FaSolarPanel />,
      title: "Solar Projects",
      text: "Electrical connectivity requirements for suitable solar power installations."
    },
    {
      icon: <FaTractor />,
      title: "Infrastructure",
      text: "Power distribution requirements for infrastructure and utility projects."
    },
    {
      icon: <FaHardHat />,
      title: "Construction Projects",
      text: "Cable solutions for suitable building and construction applications."
    },
    {
      icon: <FaShieldVirus />,
      title: "Outdoor Installations",
      text: "Armoured cable options for suitable outdoor and underground installations."
    }
  ];

  const products = [
    {
      number: "01",
      title: "Steel Wire Armoured Cable",
      description:
        "A cable construction featuring steel wire armouring for additional mechanical protection.",
      image: cable1,
    },
    {
      number: "02",
      title: "Steel Tape Armoured Cable",
      description:
        "A cable option featuring steel tape armouring for suitable electrical installations.",
      image: cable2,
    },
    {
      number: "03",
      title: "Power Armoured Cable",
      description:
        "Designed for electrical power distribution requirements across suitable applications.",
      image: cable3,
    }
  ];

  return (
    <div className="armoured-page">

      {/* HERO SECTION */}

      <section className="ac-hero">

        <div className="ac-hero-bg-circle ac-circle-one"></div>
        <div className="ac-hero-bg-circle ac-circle-two"></div>

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <div className="ac-hero-content ac-reveal">

                <span className="ac-eyebrow">
                  <FaShieldAlt /> PROTECTION. STRENGTH. PERFORMANCE.
                </span>

                <h1>
                  Armoured
                  <span> Cables</span>
                </h1>

                <p>
                  Delivering reliable electrical connectivity through
                  strong, durable and dependable armoured cable solutions
                  for industrial and infrastructure applications.
                </p>

                <div className="ac-hero-buttons">

                  <a href="/contact" className="ac-primary-btn">
                    Get a Quote <FaArrowRight />
                  </a>

                  <a href="#ac-about" className="ac-outline-btn">
                    Explore More
                  </a>

                </div>

                <div className="ac-hero-points">

                  <span>
                    <FaCheckCircle /> Durable Construction
                  </span>

                  <span>
                    <FaCheckCircle /> Reliable Connectivity
                  </span>

                </div>

              </div>

            </div>

            <div className="col-lg-6">

              <div className="ac-hero-visual ac-reveal">

                <div className="ac-visual-glow"></div>

                <div className="ac-cable-card">

                  <div className="ac-cable-top">
                    <span>ARTSUM INFRATECH</span>
                    <FaShieldAlt />
                  </div>

                  <div className="ac-cable-illustration">

                    <div className="ac-cable-outer">
                      <div className="ac-cable-armour">
                        <div className="ac-cable-insulation">
                          <div className="ac-cable-inner">
                            <div className="ac-copper-core"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  <div className="ac-cable-label">
                    <span>POWER CABLE SOLUTIONS</span>
                    <h3>ARMOURED CABLE</h3>
                    <p>Strength • Safety • Reliability</p>
                  </div>

                </div>

                <div className="ac-floating-icon">
                  <FaShieldAlt />
                </div>

                <div className="ac-floating-tag">
                  <FaCheckCircle />
                  Protective Construction
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}

      <section className="ac-about-section" id="ac-about">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <div className="ac-about-visual ac-reveal">

                <div className="ac-about-main">
                  <FaShieldAlt />
                  <span>BUILT FOR PROTECTION</span>
                  <h3>Strong Cable Construction</h3>
                  <p>
                    Reliable electrical connectivity for demanding
                    installation environments.
                  </p>
                </div>

                <div className="ac-about-small">
                  <FaBolt />
                  <div>
                    <strong>Power</strong>
                    <span>Connectivity</span>
                  </div>
                </div>

              </div>

            </div>

            <div className="col-lg-6">

              <div className="ac-about-content ac-reveal">

                <span className="ac-section-tag">
                  ABOUT OUR PRODUCT
                </span>

                <h2>
                  Reliable Protection for
                  <span> Power Distribution</span>
                </h2>

                <p>
                  Armoured cables are designed with an additional
                  protective layer to help safeguard cable construction
                  against mechanical damage during suitable installations.
                </p>

                <p>
                  At ARTSUM INFRATECH, our focus is on dependable
                  electrical cable solutions, consistent quality and
                  customer-oriented project requirements.
                </p>

                <div className="ac-about-checks">

                  <div>
                    <FaCheckCircle />
                    Protective Cable Construction
                  </div>

                  <div>
                    <FaCheckCircle />
                    Industrial Connectivity Solutions
                  </div>

                  <div>
                    <FaCheckCircle />
                    Quality-Oriented Approach
                  </div>

                </div>

                <a href="/contact" className="ac-text-link">
                  Connect With Us <FaArrowRight />
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}

      <section className="ac-features-section">

        <div className="container">

          <div className="ac-section-heading ac-reveal">

            <span className="ac-section-tag">
              OUR STRENGTHS
            </span>

            <h2>
              Features That Make a
              <span> Difference</span>
            </h2>

            <p>
              Designed around protection, reliability and dependable
              electrical connectivity.
            </p>

          </div>

          <div className="row g-4">

            {features.map((feature, index) => (

              <div className="col-md-6 col-lg-4" key={index}>

                <div className="ac-feature-card ac-reveal">

                  <div className="ac-feature-number">
                    0{index + 1}
                  </div>

                  <div className="ac-feature-icon">
                    {feature.icon}
                  </div>

                  <h4>{feature.title}</h4>

                  <p>{feature.text}</p>

                  <div className="ac-feature-line"></div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* PRODUCT RANGE */}

      <section className="ac-products-section">

        <div className="container">

          <div className="ac-section-heading ac-reveal">

            <span className="ac-section-tag">
              OUR PRODUCT RANGE
            </span>

            <h2>
              Armoured Cable
              <span> Solutions</span>
            </h2>

            <p>
              Different cable construction options for suitable
              electrical and infrastructure requirements.
            </p>

          </div>

          <div className="row g-4">

            {products.map((product, index) => (

              <div className="col-lg-4 col-md-6" key={index}>

                <div className="ac-product-card ac-reveal">

                  <div className="ac-product-visual">
                    <span>{product.number}</span>

                    <img
                      src={product.image}
                      alt={product.title}
                      className="ac-product-image"
                      loading="lazy"
                    />

                    <FaShieldAlt className="ac-product-shield" />
                  </div>

                  <div className="ac-product-info">

                    <h4>{product.title}</h4>

                    <p>{product.description}</p>

                    <a href="/contact">
                      Enquire Now <FaArrowRight />
                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>

          <p className="ac-product-note">
            Final cable specifications, conductor material, voltage
            rating and construction can be selected according to
            project requirements and applicable standards.
          </p>

        </div>

      </section>

      {/* APPLICATIONS SECTION */}

      <section className="ac-applications-section">

        <div className="container">

          <div className="ac-section-heading ac-reveal">

            <span className="ac-section-tag">
              APPLICATION AREAS
            </span>

            <h2>
              Powering Multiple
              <span> Industries</span>
            </h2>

            <p>
              Suitable armoured cable solutions for a wide range
              of electrical infrastructure requirements.
            </p>

          </div>

          <div className="row g-4">

            {applications.map((application, index) => (

              <div className="col-md-6 col-lg-4" key={index}>

                <div className="ac-application-card ac-reveal">

                  <div className="ac-application-icon">
                    {application.icon}
                  </div>

                  <div>
                    <h4>{application.title}</h4>
                    <p>{application.text}</p>
                  </div>

                  <span className="ac-app-number">
                    0{index + 1}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="ac-why-section">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <div className="ac-why-content ac-reveal">

                <span className="ac-section-tag">
                  WHY ARTSUM INFRATECH
                </span>

                <h2>
                  A Commitment to
                  <span> Quality & Reliability</span>
                </h2>

                <p>
                  We focus on delivering dependable electrical
                  solutions through quality-oriented processes,
                  product understanding and customer support.
                </p>

                <div className="ac-why-list">

                  <div>
                    <span><FaCheckCircle /></span>
                    <div>
                      <h5>Quality Focus</h5>
                      <p>Attention to product quality and consistency.</p>
                    </div>
                  </div>

                  <div>
                    <span><FaCheckCircle /></span>
                    <div>
                      <h5>Customer Focus</h5>
                      <p>Solutions aligned with project requirements.</p>
                    </div>
                  </div>

                  <div>
                    <span><FaCheckCircle /></span>
                    <div>
                      <h5>Industrial Understanding</h5>
                      <p>Focused on electrical and infrastructure needs.</p>
                    </div>
                  </div>

                </div>

              </div>

            </div>

            <div className="col-lg-6">

              <div className="ac-why-visual ac-reveal">

                <div className="ac-why-circle">
                  <FaShieldAlt />
                </div>

                <div className="ac-why-caption">
                  <span>ARTSUM INFRATECH</span>
                  <h3>Powering Connections</h3>
                  <p>Reliable Electrical Solutions</p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA SECTION */}

      <section className="ac-cta-section">

        <div className="container">

          <div className="ac-cta-box ac-reveal">

            <div className="ac-cta-decoration"></div>

            <div className="ac-cta-content">

              <span>LET'S BUILD STRONGER CONNECTIONS</span>

              <h2>
                Looking for Reliable
                Armoured Cable Solutions?
              </h2>

              <p>
                Connect with our team to discuss your electrical
                cable and project requirements.
              </p>

              <div className="ac-cta-buttons">

                <a href="/contact" className="ac-cta-primary">
                  Get a Quote <FaArrowRight />
                </a>

                <a
                  href="mailto:artsuminfra@gmail.com"
                  className="ac-cta-secondary"
                >
                  <FaEnvelope /> Email Us
                </a>

              </div>

            </div>

            <div className="ac-cta-icon">
              <FaShieldAlt />
            </div>

          </div>

        </div>

      </section>

      {/* CSS */}

      <style>{`

        .armoured-page {
          width: 100%;
          overflow: hidden;
          font-family: 'Poppins', sans-serif;
          color: #173629;
        }

        .armoured-page * {
          box-sizing: border-box;
        }

        .armoured-page a {
          text-decoration: none;
        }

        /* HERO */

        .ac-hero {
          position: relative;
          padding: 105px 0 110px;
          background: linear-gradient(120deg, #001f13, #004b2a, #006536);
          color: white;
          overflow: hidden;
        }

        .ac-hero-bg-circle {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.07);
          pointer-events: none;
        }

        .ac-circle-one {
          width: 600px;
          height: 600px;
          right: -150px;
          top: -240px;
        }

        .ac-circle-two {
          width: 450px;
          height: 450px;
          right: 50px;
          bottom: -300px;
        }

        .ac-hero-content {
          position: relative;
          z-index: 2;
        }

        .ac-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #9be5a9;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .ac-hero h1 {
          font-size: clamp(42px, 5.3vw, 72px);
          font-weight: 800;
          line-height: 1.12;
          color: #fff;
          margin-bottom: 25px;
          letter-spacing: -2px;
        }

        .ac-hero h1 span {
          display: block;
          color: #7ddc8c;
        }

        .ac-hero-content > p {
          max-width: 540px;
          color: #d2e5d8;
          font-size: 16px;
          line-height: 1.9;
          margin-bottom: 30px;
        }

        .ac-hero-buttons {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .ac-primary-btn,
        .ac-outline-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 14px 24px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .ac-primary-btn {
          color: #fff;
          background: linear-gradient(110deg, #48b52b, #00823d);
          box-shadow: 0 8px 22px rgba(0,0,0,0.15);
        }

        .ac-primary-btn:hover {
          color: #fff;
          transform: translateY(-4px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.2);
        }

        .ac-outline-btn {
          border: 1px solid rgba(255,255,255,0.5);
          color: #fff;
        }

        .ac-outline-btn:hover {
          background: #fff;
          color: #006532;
        }

        .ac-hero-points {
          display: flex;
          gap: 25px;
          flex-wrap: wrap;
          margin-top: 35px;
        }

        .ac-hero-points span {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #d7eadc;
          font-size: 12px;
        }

        .ac-hero-points svg {
          color: #8ce49c;
        }

        /* HERO CABLE VISUAL */

        .ac-hero-visual {
          position: relative;
          min-height: 420px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ac-visual-glow {
          position: absolute;
          width: 380px;
          height: 380px;
          background: rgba(73, 194, 107, 0.14);
          border-radius: 50%;
          filter: blur(50px);
        }

        .ac-cable-card {
          position: relative;
          z-index: 2;
          width: 90%;
          max-width: 460px;
          min-height: 370px;
          padding: 25px;
          border-radius: 25px;
          background: linear-gradient(145deg, #ffffff, #e9f5ec);
          box-shadow: 0 30px 80px rgba(0,0,0,0.25);
          transform: rotate(-2deg);
        }

        .ac-cable-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #006b35;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .ac-cable-top svg {
          font-size: 26px;
        }

        .ac-cable-illustration {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 230px;
        }

        .ac-cable-outer {
          width: 210px;
          height: 210px;
          border-radius: 50%;
          background: repeating-conic-gradient(
            #183b2b 0deg 5deg,
            #3d6b50 5deg 9deg,
            #152c21 9deg 13deg
          );
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 15px 30px rgba(0,0,0,0.2);
          border: 8px solid #1d3b2a;
        }

        .ac-cable-armour {
          width: 165px;
          height: 165px;
          border-radius: 50%;
          background: repeating-conic-gradient(
            #b8bfc0 0deg 4deg,
            #65706e 4deg 8deg,
            #d8dddd 8deg 12deg
          );
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 0 15px rgba(0,0,0,0.35);
        }

        .ac-cable-insulation {
          width: 125px;
          height: 125px;
          border-radius: 50%;
          background: #202d26;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .ac-cable-inner {
          width: 85px;
          height: 85px;
          border-radius: 50%;
          background: #bd5e28;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 0 12px rgba(0,0,0,0.4);
        }

        .ac-copper-core {
          width: 43px;
          height: 43px;
          border-radius: 50%;
          background: repeating-conic-gradient(
            #f7bb6c 0deg 10deg,
            #b86a2b 10deg 20deg
          );
          border: 4px solid #e8a45d;
        }

        .ac-cable-label {
          text-align: center;
          color: #234634;
        }

        .ac-cable-label span {
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 700;
          color: #568269;
        }

        .ac-cable-label h3 {
          font-size: 20px;
          font-weight: 800;
          margin: 5px 0;
        }

        .ac-cable-label p {
          margin: 0;
          font-size: 11px;
          color: #718c7c;
        }

        .ac-floating-icon {
          position: absolute;
          top: 15px;
          right: 0;
          width: 72px;
          height: 72px;
          display: grid;
          place-items: center;
          background: rgba(255,255,255,0.1);
          color: #9be5a9;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          font-size: 30px;
          animation: acFloat 4s ease-in-out infinite;
        }

        .ac-floating-tag {
          position: absolute;
          bottom: 12px;
          left: 0;
          display: flex;
          align-items: center;
          gap: 9px;
          background: #fff;
          color: #087a3b;
          padding: 13px 18px;
          border-radius: 30px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          font-size: 12px;
          font-weight: 700;
        }

        /* COMMON SECTION */

        .ac-section-tag {
          display: inline-block;
          color: #138344;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 15px;
        }

        .ac-section-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 55px;
        }

        .ac-section-heading h2 {
          color: #163c2b;
          font-size: clamp(29px, 4vw, 43px);
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 15px;
        }

        .ac-section-heading h2 span {
          color: #16934a;
        }

        .ac-section-heading p {
          color: #72847a;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        /* ABOUT */

        .ac-about-section {
          padding: 100px 0;
          background: #fff;
        }

        .ac-about-visual {
          min-height: 390px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(140deg, #eaf6ed, #d8eddf);
          border-radius: 25px;
          padding: 30px;
          overflow: hidden;
        }

        .ac-about-visual::before,
        .ac-about-visual::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(0,110,52,0.1);
          border-radius: 50%;
        }

        .ac-about-visual::before {
          width: 350px;
          height: 350px;
        }

        .ac-about-visual::after {
          width: 270px;
          height: 270px;
        }

        .ac-about-main {
          position: relative;
          z-index: 1;
          width: 80%;
          padding: 40px 25px;
          text-align: center;
          border-radius: 20px;
          background: linear-gradient(145deg, #004323, #087e3c);
          color: #fff;
          box-shadow: 0 20px 45px rgba(0,70,35,0.22);
        }

        .ac-about-main > svg {
          font-size: 60px;
          color: #9de8a8;
          margin-bottom: 20px;
        }

        .ac-about-main span {
          display: block;
          font-size: 10px;
          letter-spacing: 2px;
          color: #a8e7b4;
          font-weight: 700;
        }

        .ac-about-main h3 {
          font-size: 23px;
          font-weight: 800;
          margin: 12px 0;
        }

        .ac-about-main p {
          font-size: 12px;
          color: #d3ead9;
          line-height: 1.7;
          margin: 0;
        }

        .ac-about-small {
          position: absolute;
          z-index: 2;
          right: 15px;
          bottom: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 20px;
          background: white;
          border-radius: 15px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }

        .ac-about-small > svg {
          color: #15944a;
          font-size: 25px;
        }

        .ac-about-small strong,
        .ac-about-small span {
          display: block;
        }

        .ac-about-small strong {
          color: #173e2c;
          font-size: 13px;
        }

        .ac-about-small span {
          color: #83948a;
          font-size: 11px;
        }

        .ac-about-content h2 {
          color: #173d2b;
          font-size: clamp(29px, 4vw, 42px);
          font-weight: 800;
          line-height: 1.25;
          margin-bottom: 22px;
        }

        .ac-about-content h2 span {
          color: #16934a;
        }

        .ac-about-content > p {
          color: #718278;
          font-size: 14px;
          line-height: 1.9;
          margin-bottom: 15px;
        }

        .ac-about-checks {
          display: grid;
          gap: 14px;
          margin: 25px 0;
        }

        .ac-about-checks div {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #355c43;
          font-size: 13px;
          font-weight: 600;
        }

        .ac-about-checks svg {
          color: #1a9a4c;
          font-size: 17px;
        }

        .ac-text-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #09813e;
          font-size: 14px;
          font-weight: 700;
          margin-top: 10px;
        }

        .ac-text-link:hover {
          color: #004c26;
          gap: 17px;
        }

        /* FEATURES */

        .ac-features-section {
          padding: 100px 0;
          background: #f5faf6;
        }

        .ac-feature-card {
          position: relative;
          height: 100%;
          min-height: 240px;
          padding: 32px 28px;
          background: #fff;
          border: 1px solid #e7f0e9;
          border-radius: 18px;
          transition: 0.35s ease;
          overflow: hidden;
        }

        .ac-feature-card:hover {
          transform: translateY(-8px);
          border-color: #b9dfc3;
          box-shadow: 0 18px 40px rgba(0,75,35,0.09);
        }

        .ac-feature-number {
          position: absolute;
          top: 15px;
          right: 20px;
          color: #e8f3eb;
          font-size: 38px;
          font-weight: 800;
        }

        .ac-feature-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          background: #e9f7ed;
          border-radius: 15px;
          color: #108441;
          font-size: 24px;
          margin-bottom: 23px;
          transition: 0.3s ease;
        }

        .ac-feature-card:hover .ac-feature-icon {
          background: #08783a;
          color: #fff;
          transform: rotate(-6deg);
        }

        .ac-feature-card h4 {
          color: #193e2b;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .ac-feature-card p {
          color: #77877d;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .ac-feature-line {
          width: 40px;
          height: 3px;
          background: #2b9b53;
          border-radius: 10px;
          margin-top: 20px;
          transition: 0.3s ease;
        }

        .ac-feature-card:hover .ac-feature-line {
          width: 80px;
        }

        /* PRODUCTS */

        .ac-products-section {
          padding: 100px 0;
          background: #fff;
        }

        .ac-product-card {
          height: 100%;
          background: #fff;
          border: 1px solid #e5eee7;
          border-radius: 20px;
          overflow: hidden;
          transition: 0.35s ease;
        }

        .ac-product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 45px rgba(0,70,30,0.1);
        }

        .ac-product-visual {
          height: 250px;
          background: linear-gradient(135deg, #e9f5ec, #d6ecdd);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 20px;
        }

        .ac-product-visual > span {
          position: absolute;
          top: 17px;
          left: 20px;
          z-index: 2;
          font-size: 25px;
          font-weight: 800;
          color: rgba(0,80,40,0.17);
        }

        .ac-product-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          position: relative;
          z-index: 1;
          transition: transform 0.4s ease;
        }

        .ac-product-card:hover .ac-product-image {
          transform: scale(1.06);
        }

        .ac-product-shield {
          position: absolute;
          right: 22px;
          bottom: 18px;
          color: rgba(0,90,40,0.15);
          font-size: 45px;
        }

        .ac-product-info {
          padding: 25px;
        }

        .ac-product-info h4 {
          color: #183c2b;
          font-size: 19px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .ac-product-info p {
          color: #77877d;
          font-size: 13px;
          line-height: 1.8;
          min-height: 70px;
        }

        .ac-product-info a {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #0b8641;
          font-size: 13px;
          font-weight: 700;
          margin-top: 10px;
        }

        .ac-product-info a:hover {
          gap: 16px;
          color: #004b26;
        }

        .ac-product-note {
          text-align: center;
          max-width: 850px;
          margin: 35px auto 0;
          font-size: 12px;
          line-height: 1.8;
          color: #819087;
        }

        /* APPLICATIONS */

        .ac-applications-section {
          padding: 100px 0;
          background: #f4f9f5;
        }

        .ac-application-card {
          height: 100%;
          min-height: 145px;
          display: flex;
          align-items: flex-start;
          gap: 17px;
          padding: 25px 20px;
          background: #fff;
          border-radius: 16px;
          border: 1px solid #e5eee7;
          position: relative;
          overflow: hidden;
          transition: 0.3s ease;
        }

        .ac-application-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 30px rgba(0,80,40,0.08);
        }

        .ac-application-icon {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: 13px;
          background: #e8f5eb;
          display: grid;
          place-items: center;
          color: #108441;
          font-size: 20px;
        }

        .ac-application-card h4 {
          color: #183d2b;
          font-size: 16px;
          font-weight: 700;
          margin: 3px 0 9px;
        }

        .ac-application-card p {
          color: #7a8980;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        .ac-app-number {
          position: absolute;
          right: 15px;
          bottom: 7px;
          color: #eaf3ec;
          font-size: 25px;
          font-weight: 800;
        }

        /* WHY CHOOSE US */

        .ac-why-section {
          padding: 100px 0;
          background: #fff;
        }

        .ac-why-content h2 {
          color: #173d2b;
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 800;
          line-height: 1.25;
          margin-bottom: 20px;
        }

        .ac-why-content h2 span {
          color: #16934a;
        }

        .ac-why-content > p {
          color: #75867b;
          font-size: 14px;
          line-height: 1.9;
        }

        .ac-why-list {
          display: grid;
          gap: 22px;
          margin-top: 30px;
        }

        .ac-why-list > div {
          display: flex;
          align-items: flex-start;
          gap: 15px;
        }

        .ac-why-list > div > span {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: #e8f5eb;
          color: #118341;
          border-radius: 12px;
          font-size: 19px;
        }

        .ac-why-list h5 {
          color: #193d2c;
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .ac-why-list p {
          color: #819087;
          font-size: 12px;
          margin: 0;
        }

        .ac-why-visual {
          min-height: 410px;
          border-radius: 25px;
          background: linear-gradient(140deg, #003c21, #087b3d);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        .ac-why-visual::before,
        .ac-why-visual::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 50%;
        }

        .ac-why-visual::before {
          width: 370px;
          height: 370px;
        }

        .ac-why-visual::after {
          width: 280px;
          height: 280px;
        }

        .ac-why-circle {
          width: 155px;
          height: 155px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.25);
          display: grid;
          place-items: center;
          color: #a5ecb0;
          font-size: 80px;
          z-index: 1;
          animation: acFloat 4s ease-in-out infinite;
        }

        .ac-why-caption {
          position: relative;
          z-index: 1;
          text-align: center;
          margin-top: 28px;
        }

        .ac-why-caption span {
          color: #a7e7b3;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .ac-why-caption h3 {
          color: white;
          font-size: 24px;
          font-weight: 800;
          margin: 10px 0;
        }

        .ac-why-caption p {
          color: #d1ead7;
          font-size: 13px;
          margin: 0;
        }

        /* CTA */

        .ac-cta-section {
          padding: 30px 0 100px;
          background: #fff;
        }

        .ac-cta-box {
          position: relative;
          overflow: hidden;
          padding: 65px;
          border-radius: 25px;
          background: linear-gradient(115deg, #003d21, #087a3c);
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .ac-cta-decoration {
          position: absolute;
          right: -120px;
          top: -210px;
          width: 500px;
          height: 500px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 50%;
        }

        .ac-cta-content {
          position: relative;
          z-index: 2;
          max-width: 650px;
        }

        .ac-cta-content > span {
          color: #a5eab1;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .ac-cta-content h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          line-height: 1.25;
          margin: 15px 0;
        }

        .ac-cta-content p {
          color: #d2e8d8;
          font-size: 14px;
          line-height: 1.8;
        }

        .ac-cta-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 25px;
        }

        .ac-cta-primary,
        .ac-cta-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 22px;
          border-radius: 50px;
          font-size: 13px;
          font-weight: 700;
          transition: 0.3s ease;
        }

        .ac-cta-primary {
          background: #fff;
          color: #08763a;
        }

        .ac-cta-primary:hover {
          background: #baf0c5;
          color: #004b27;
          transform: translateY(-3px);
        }

        .ac-cta-secondary {
          border: 1px solid rgba(255,255,255,0.4);
          color: #fff;
        }

        .ac-cta-secondary:hover {
          background: rgba(255,255,255,0.12);
          color: white;
        }

        .ac-cta-icon {
          position: relative;
          z-index: 1;
          color: rgba(255,255,255,0.13);
          font-size: 130px;
          flex-shrink: 0;
        }

        /* SCROLL REVEAL */

        .ac-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .ac-reveal.ac-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes acFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        /* RESPONSIVE */

        @media (max-width: 991px) {

          .ac-hero {
            padding: 75px 0;
          }

          .ac-hero-visual {
            margin-top: 50px;
          }

          .ac-about-section,
          .ac-features-section,
          .ac-products-section,
          .ac-applications-section,
          .ac-why-section {
            padding: 75px 0;
          }

          .ac-about-visual {
            min-height: 350px;
          }

          .ac-cta-box {
            padding: 45px;
          }

        }

        @media (max-width: 767px) {

          .ac-hero {
            padding: 65px 0;
          }

          .ac-hero h1 {
            font-size: 43px;
            letter-spacing: -1px;
          }

          .ac-hero-content > p {
            font-size: 14px;
          }

          .ac-hero-visual {
            min-height: 350px;
          }

          .ac-cable-card {
            min-height: 325px;
            padding: 20px;
          }

          .ac-cable-illustration {
            height: 200px;
          }

          .ac-cable-outer {
            width: 175px;
            height: 175px;
          }

          .ac-cable-armour {
            width: 138px;
            height: 138px;
          }

          .ac-cable-insulation {
            width: 105px;
            height: 105px;
          }

          .ac-cable-inner {
            width: 72px;
            height: 72px;
          }

          .ac-about-section,
          .ac-features-section,
          .ac-products-section,
          .ac-applications-section,
          .ac-why-section {
            padding: 65px 0;
          }

          .ac-about-visual {
            min-height: 330px;
          }

          .ac-about-main {
            width: 90%;
          }

          .ac-section-heading {
            margin-bottom: 35px;
          }

          .ac-cta-section {
            padding: 15px 0 65px;
          }

          .ac-cta-box {
            padding: 35px 25px;
          }

          .ac-cta-icon {
            display: none;
          }

          .ac-cta-content h2 {
            font-size: 29px;
          }

        }

        @media (max-width: 480px) {

          .ac-hero-buttons {
            flex-direction: column;
            align-items: stretch;
          }

          .ac-hero-buttons a {
            width: 100%;
          }

          .ac-hero-points {
            gap: 12px;
            flex-direction: column;
          }

          .ac-floating-tag {
            font-size: 10px;
            padding: 10px 12px;
          }

          .ac-about-small {
            right: 5px;
            bottom: 10px;
            padding: 11px;
          }

          .ac-application-card {
            min-height: 130px;
          }

          .ac-cta-buttons {
            flex-direction: column;
          }

          .ac-cta-buttons a {
            width: 100%;
          }

        }

        @media (prefers-reduced-motion: reduce) {
          .armoured-page *,
          .armoured-page *::before,
          .armoured-page *::after {
            animation: none !important;
            transition: none !important;
          }

          .ac-reveal {
            opacity: 1;
            transform: none;
          }
        }

      `}</style>

    </div>
  );
}
