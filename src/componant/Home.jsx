// import React, { useEffect, useState } from 'react';
// import slider1 from '../image/solar transmission.png';
// import slider2 from '../image/water pump.png';
// import slider3 from '../image/winding wire.png';
// import slider4 from '../image/armoured cable.png';
// import copperImage from '../image/company.png';
// import solarTransmission from '../image/solar-transmission-card.png';
// import solarWaterPump from '../image/solar-water-pump-card.png';
// import windingWire from '../image/winding-wire-card.png';
// import armouredCable from '../image/armoured-cable-card.png';
// import hero3 from '../image/hero3.mp4';
// import {
//   FaIndustry,
//   FaAward,
//   FaShieldAlt,
//   FaCheckCircle,
//   FaArrowRight,
//   FaLightbulb,
//   FaCogs,
//   FaBoxes,
//   FaClipboardCheck,
//   FaTruck,
//   FaMicroscope,
//   FaCertificate,
//   FaTools,
//   FaChartLine
// } from 'react-icons/fa';

// import Product from './Product';
// import Industries from './Industries';

// export default function Home() {
//   const slides = [slider1, slider2, slider3, slider4];
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [imageRatios, setImageRatios] = useState({});
//   const [sliderRatio, setSliderRatio] = useState('16 / 5');

//   useEffect(() => {
//     if (imageRatios[activeSlide]) {
//       setSliderRatio(imageRatios[activeSlide]);
//     }
//   }, [activeSlide, imageRatios]);

//   const handleSlideImageLoad = (event, index) => {
//     const { naturalWidth, naturalHeight } = event.currentTarget;
//     if (naturalWidth && naturalHeight) {
//       setImageRatios((current) => ({
//         ...current,
//         [index]: `${naturalWidth} / ${naturalHeight}`
//       }));
//     }
//   };

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveSlide((current) => (current + 1) % slides.length);
//     }, 4000);

//     return () => clearInterval(timer);
//   }, [slides.length]);

//   const showPreviousSlide = () => {
//     setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
//   };

//   const showNextSlide = () => {
//     setActiveSlide((current) => (current + 1) % slides.length);
//   };

//   const features = [
//     {
//       icon: <FaIndustry />,
//       title: 'Advanced Manufacturing',
//       text: 'Modern manufacturing processes with precision and consistency.'
//     },
//     {
//       icon: <FaAward />,
//       title: 'Quality Excellence',
//       text: 'Focused on delivering reliable and quality electrical products.'
//     },
//     {
//       icon: <FaShieldAlt />,
//       title: 'Trusted Solutions',
//       text: 'Committed to building long-term relationships with customers.'
//     },
//     {
//       icon: <FaLightbulb />,
//       title: 'Innovation',
//       text: 'Continuous improvement through technology and innovation.'
//     }
//   ];

//   // COMPANY HIGHLIGHTS

//   const highlights = [
//     {
//       icon: <FaIndustry />,
//       title: 'Manufacturing',
//       text: 'Focused on industrial wire manufacturing solutions.'
//     },
//     {
//       icon: <FaAward />,
//       title: 'Quality Focus',
//       text: 'Commitment to product quality and consistency.'
//     },
//     {
//       icon: <FaShieldAlt />,
//       title: 'Reliability',
//       text: 'Dependable products for industrial applications.'
//     },
//     {
//       icon: <FaChartLine />,
//       title: 'Continuous Growth',
//       text: 'Improving processes through technology and innovation.'
//     }
//   ];

//   // MANUFACTURING PROCESS

//   const processes = [
//     {
//       number: '01',
//       icon: <FaBoxes />,
//       title: 'Material Selection',
//       text: 'Selection of suitable raw materials according to product requirements.'
//     },
//     {
//       number: '02',
//       icon: <FaCogs />,
//       title: 'Wire Processing',
//       text: 'Processing and manufacturing with attention to precision and consistency.'
//     },
//     {
//       number: '03',
//       icon: <FaClipboardCheck />,
//       title: 'Quality Inspection',
//       text: 'Inspection of product quality and specifications.'
//     },
//     {
//       number: '04',
//       icon: <FaTruck />,
//       title: 'Packaging & Dispatch',
//       text: 'Careful packaging and preparation for product delivery.'
//     }
//   ];

//   // QUALITY ASSURANCE

//   const qualityPoints = [
//     {
//       icon: <FaMicroscope />,
//       title: 'Product Inspection',
//       text: 'Attention to product specifications and quality requirements.'
//     },
//     {
//       icon: <FaCertificate />,
//       title: 'Quality Standards',
//       text: 'Focus on maintaining consistent product quality.'
//     },
//     {
//       icon: <FaTools />,
//       title: 'Process Monitoring',
//       text: 'Focus on manufacturing precision and process improvement.'
//     },
//     {
//       icon: <FaCheckCircle />,
//       title: 'Customer Satisfaction',
//       text: 'Committed to dependable products and customer support.'
//     }
//   ];

//   return (
//     <>
//       <div className="home">

//         {/* HERO IMAGE SLIDER */}

//         <section className="hero-section" style={{ aspectRatio: sliderRatio }}>
//           <div className="hero-slider">
//             {slides.map((image, index) => (
//               <div
//                 className={`hero-slide ${activeSlide === index ? 'active' : ''}`}
//                 key={index}
//                 aria-hidden={activeSlide !== index}
//               >
//                 <img
//                   src={image}
//                   alt={`Artsum Infratech banner ${index + 1}`}
//                   className="hero-slide-image"
//                   onLoad={(event) => handleSlideImageLoad(event, index)}
//                 />
//               </div>
//             ))}

//             <button
//               type="button"
//               className="hero-slider-arrow hero-slider-prev"
//               onClick={showPreviousSlide}
//               aria-label="Previous slide"
//             >
//               &#10094;
//             </button>

//             <button
//               type="button"
//               className="hero-slider-arrow hero-slider-next"
//               onClick={showNextSlide}
//               aria-label="Next slide"
//             >
//               &#10095;
//             </button>

//             <div className="hero-slider-dots">
//               {slides.map((_, index) => (
//                 <button
//                   type="button"
//                   key={index}
//                   className={`hero-slider-dot ${activeSlide === index ? 'active' : ''}`}
//                   onClick={() => setActiveSlide(index)}
//                   aria-label={`Go to slide ${index + 1}`}
//                   aria-current={activeSlide === index ? 'true' : undefined}
//                 />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ABOUT US SECTION */}

//         <section className="about-section">
//           <div className="container">

//             <div className="row align-items-center g-5">

//               {/* LEFT IMAGE */}

//               <div className="col-lg-6">
//                 <div className="about-image-wrapper">

//                   <div className="about-image-bg"></div>

//                   <img
//                     src={copperImage}
//                     alt="Copper Winding Wire"
//                     className="about-image"
//                   />

//                   <div className="experience-card">
//                     <FaIndustry />

//                     <div>
//                       <h5>Quality First</h5>
//                       <p>Precision & Excellence</p>
//                     </div>
//                   </div>

//                 </div>
//               </div>


//               {/* RIGHT CONTENT */}

//               <div className="col-lg-6">

//                 <div className="about-content">

//                   <span className="about-tag">
//                     <span></span> ABOUT OUR COMPANY
//                   </span>

//                   <h2>
//                     Powering Industries
//                     <span> With Excellence</span>
//                   </h2>

//                   <p className="about-description">
//                     Artsum Infratech Private Limited is committed to
//                     delivering quality-focused electrical winding wire
//                     solutions. We emphasize precision, product quality,
//                     innovation and customer satisfaction.
//                   </p>

//                   <p className="about-description">
//                     With a focus on modern manufacturing practices and
//                     dependable solutions, we aim to support industrial
//                     applications through consistent quality and service.
//                   </p>

//                   <div className="about-points">

//                     <div>
//                       <FaCheckCircle />
//                       Quality-Focused Products
//                     </div>

//                     <div>
//                       <FaCheckCircle />
//                       Precision Manufacturing
//                     </div>

//                     <div>
//                       <FaCheckCircle />
//                       Customer-Centric Approach
//                     </div>

//                     <div>
//                       <FaCheckCircle />
//                       Continuous Innovation
//                     </div>

//                   </div>

//                   <a href="/about" className="about-btn">
//                     Discover More <FaArrowRight />
//                   </a>

//                 </div>
//               </div>

//             </div>


//             {/* WHY CHOOSE US */}

//             <div className="features-section py-5 px-3 px-md-4 px-lg-5">

//               <div className="text-center mb-4 mb-lg-5">

//                 <span className="about-tag">
//                   WHY CHOOSE US
//                 </span>

//                 <h2 className="fw-bold mt-2 mb-2">
//                   What Makes Us Different
//                 </h2>

//               </div>

//               <div className="container-fluid px-0">

//                 <div className="row g-3 g-md-4">

//                   {features.map((item, index) => (

//                     <div
//                       className="col-12 col-sm-6 col-lg-3"
//                       key={index}
//                     >

//                       <div className="feature-card">

//                         <div className="feature-icon">
//                           {item.icon}
//                         </div>

//                         <h5>{item.title}</h5>

//                         <p>{item.text}</p>

//                       </div>

//                     </div>

//                   ))}

//                 </div>
//               </div>

//             </div>
// {/* .....*/}

// {/* OUR SOLUTIONS SECTION */}

// <section className="solutions-section">
//   <div className="container">

//     <div className="solutions-heading text-center">
//       <span className="solutions-subtitle">
//         <span></span> Our Solutions <span></span>
//       </span>

//       <h2>Complete Electrical &amp; Solar Solutions</h2>
//     </div>

//     <div className="row g-3">

//       {/* CARD 1 */}
//       <div className="col-6 col-lg-3">
//         <div className="solution-card">
//           <img src={solarTransmission} alt="Solar Transmission" />

//           <div className="solution-content">
//             <h5>⚡ Solar Transmission</h5>
//             <p>End-to-end solar power transmission and grid connectivity solutions.</p>
//             <a href="/products" className="solution-btn">
//               Learn More →
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* CARD 2 */}
//       <div className="col-6 col-lg-3">
//         <div className="solution-card">
//           <img src={solarWaterPump} alt="Solar Water Pump" />

//           <div className="solution-content">
//             <h5>💧 Solar Water Pump</h5>
//             <p>Solar-powered water pumping solutions for agricultural fields and irrigation.</p>
//             <a href="/products" className="solution-btn">
//               Learn More →
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* CARD 3 */}
//       <div className="col-6 col-lg-3">
//         <div className="solution-card">
//           <img src={windingWire} alt="White Winding Wire" />

//           <div className="solution-content">
//             <h5>〰 Winding Wire</h5>
//             <p>High-quality winding wires for motors, transformers and electrical applications.</p>
//             <a href="/products" className="solution-btn">
//               Learn More →
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* CARD 4 */}
//       <div className="col-6 col-lg-3">
//         <div className="solution-card">
//           <img src={armouredCable} alt="Armoured Cable" />

//           <div className="solution-content">
//             <h5>🔌 Armoured Cable</h5>
//             <p>Rugged and reliable armoured cables for industrial and infrastructure use.</p>
//             <a href="/products" className="solution-btn">
//               Learn More →
//             </a>
//           </div>
//         </div>
//       </div>

//     </div>
//   </div>
// </section>


// {/* FULL WIDTH VIDEO SECTION */}

// <section className="home-video-banner">

//  <video
//   className="home-banner-video"
//   autoPlay
//   muted
//   loop
//   playsInline
//   preload="metadata"
// >
//   <source src={hero3} type="video/mp4" />
// </video>

//   <div className="home-video-overlay"></div>

//   <div className="home-video-content">

//     <span className="video-subtitle">
//       ARTSUM INFRATECH
//     </span>

//     <h2>
//       POWERING A SMARTER
//       <span> TOMORROW</span>
//     </h2>

//     <p>
//       Innovation in Electrical & Solar Solutions.
//       Delivering Quality, Reliability and Excellence
//       for a Sustainable Future.
//     </p>

//     <a href="/products" className="video-explore-btn">
//       Explore Our Solutions →
//     </a>

//   </div>

// </section>


//           </div>
//         </section>

//         <section className="quality-section">

//           <div className="container">

//             <div className="row align-items-center g-5">

//               <div className="col-lg-5">

//                 <div className="quality-content">

//                   <span className="section-tag">
//                     OUR COMMITMENT
//                   </span>

//                   <h2>
//                     Quality Is at the
//                     <span> Heart of Everything</span>
//                   </h2>

//                   <div className="heading-line"></div>

//                   <p>
//                     We believe that product quality, manufacturing
//                     precision and customer satisfaction are essential
//                     for building long-term business relationships.
//                   </p>

//                   <a href="/about" className="quality-btn">
//                     Know More <FaArrowRight />
//                   </a>

//                 </div>

//               </div>

//               <div className="col-lg-7">

//                 <div className="row g-3">

//                   {qualityPoints.map((item, index) => (

//                     <div className="col-6" key={index}>

//                       <div className="quality-card">

//                         <div className="quality-icon">
//                           {item.icon}
//                         </div>

//                         <h4>{item.title}</h4>

//                         <p>{item.text}</p>

//                       </div>

//                     </div>

//                   ))}

//                 </div>

//               </div>

//             </div>

//           </div>

//         </section>

//       </div>
//       {/* ALL CSS */}

//       <style>{`

//         /* GLOBAL */

//         .home {
//           --green: #176b3a;
//           --dark: #183b2b;
//           --light: #258348;
//           --accent: #80b85b;
//           --soft: #eaf4eb;
//           --text: #68756d;
//           --border: #e1ece3;

//           font-family: 'Plus Jakarta Sans', sans-serif;
//           overflow: hidden;
//           background: #ffffff;
//         }

//         // .home * {
//         //   box-sizing: border-box;
//         // }


//         /* HERO IMAGE SLIDER */

//         .hero-section {
//           width: 100%;
//           height: auto;
//           min-height: 0;
//           position: relative;
//           background: #08233d;
//           overflow: hidden;
//         }

//         .hero-slider {
//           position: relative;
//           width: 100%;
//           height: 100%;
//           overflow: hidden;
//         }

//         .hero-slide {
//           position: absolute;
//           inset: 0;
//           opacity: 0;
//           visibility: hidden;
//           transition: opacity 0.8s ease, visibility 0.8s ease;
//         }

//         .hero-slide.active {
//           opacity: 1;
//           visibility: visible;
//           z-index: 1;
//         }

//         .hero-slide-image {
//           width: 100%;
//           height: 100%;
//           display: block;
//           object-fit: contain;
//           object-position: center;
//           background: #08233d;
//         }

// /* FULL WIDTH VIDEO BANNER */


// /* FULL WIDTH CINEMATIC VIDEO BANNER */

// .home-video-banner {
//   position: relative;
//   width: 100%;
//   height: 520px;
//   overflow: hidden;
//   background: #061d38;
//   display: flex;
//   align-items: center;
//   justify-content: flex-start;
// }

// /* VIDEO */

// .home-banner-video {
//   position: absolute;
//   inset: 0;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   object-position: center;
//   z-index: 0;
// }

// /* DARK BLUE OVERLAY */

// .home-video-overlay {
//   position: absolute;
//   inset: 0;
//   z-index: 1;
//  background: linear-gradient(
//   90deg,
//   rgba(0, 70, 55, 0.92) 0%,
//   rgba(0, 105, 85, 0.78) 50%,
//   rgba(10, 45, 75, 0.55) 100%
// );
// }

// /* VIDEO TEXT */

// .home-video-content {
//   position: relative;
//   z-index: 2;
//   width: 100%;
//   max-width: 1200px;
//   margin: auto;
//   padding: 40px;
//   color: #ffffff;
// }

// .video-subtitle {
//   color: #8bd65b;
//   font-size: 15px;
//   font-weight: 800;
//   letter-spacing: 3px;
//   text-transform: uppercase;
// }

// .home-video-content h2 {
//   font-size: clamp(32px, 4vw, 58px);
//   font-weight: 900;
//   line-height: 1.15;
//   margin: 18px 0;
//   color: #ffffff;
//   text-transform: uppercase;
// }

// .home-video-content h2 span {
//   color: #f6ca28;
// }

// .home-video-content p {
//   font-size: 17px;
//   line-height: 1.7;
//   max-width: 620px;
//   color: #e8f1ff;
//   margin-bottom: 28px;
// }

// /* BUTTON */

// .video-explore-btn {
//   display: inline-block;
//   padding: 13px 28px;
//   background: #16833d;
//   color: #ffffff;
//   border-radius: 30px;
//   font-weight: 700;
//   font-size: 14px;
//   text-decoration: none;
//   transition: all 0.3s ease;
// }

// .video-explore-btn:hover {
//   background: #f2c529;
//   color: #102b52;
//   transform: translateY(-3px);
// }

// /* TABLET */

// @media (max-width: 991px) {
//   .home-video-banner {
//     height: 420px;
//   }

//   .home-video-content {
//     padding: 30px;
//   }
// }

// /* MOBILE */

// @media (max-width: 767px) {
//   .home-video-banner {
//     height: 330px;
//     min-height: 330px;
//     justify-content: center;
//   }

//   .home-banner-video {
//     object-position: center;
//   }

//   .home-video-overlay {
//     background: rgba(3, 25, 52, 0.78);
//   }

//   .home-video-content {
//     padding: 20px;
//     text-align: center;
//   }

//   .video-subtitle {
//     font-size: 11px;
//     letter-spacing: 2px;
//   }

//   .home-video-content h2 {
//     font-size: 27px;
//     margin: 12px 0;
//   }

//   .home-video-content p {
//     font-size: 12px;
//     line-height: 1.6;
//     margin-bottom: 18px;
//   }

//   .video-explore-btn {
//     padding: 10px 20px;
//     font-size: 12px;
//   }
// }

// /* SMALL MOBILE */

// @media (max-width: 380px) {
//   .home-video-banner {
//     height: 300px;
//     min-height: 300px;
//   }

//   .home-video-content h2 {
//     font-size: 23px;
//   }
// }


//         .hero-slider-arrow {
//           position: absolute;
//           top: 50%;
//           z-index: 2;
//           transform: translateY(-50%);
//           width: 44px;
//           height: 44px;
//           border: 0;
//           border-radius: 50%;
//           background: rgba(0, 0, 0, 0.45);
//           color: #fff;
//           font-size: 20px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           cursor: pointer;
//           transition: background 0.25s ease;
//         }

//         .hero-slider-arrow:hover {
//           background: #176b3a;
//         }

//         .hero-slider-prev {
//           left: 20px;
//         }

//         .hero-slider-next {
//           right: 20px;
//         }

//         .hero-slider-dots {
//           position: absolute;
//           left: 50%;
//           bottom: 22px;
//           z-index: 2;
//           transform: translateX(-50%);
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .hero-slider-dot {
//           width: 11px;
//           height: 11px;
//           padding: 0;
//           border: 1px solid #fff;
//           border-radius: 50%;
//           background: rgba(255, 255, 255, 0.55);
//           cursor: pointer;
//         }

//         .hero-slider-dot.active {
//           width: 28px;
//           border-radius: 20px;
//           background: #80b85b;
//           border-color: #80b85b;
//         }


//         /* ABOUT SECTION */

//         .about-section {
//           padding: 100px 0 10px;
//           background: #ffffff;
//           overflow: hidden;
//         }

//         .about-image-wrapper {
//           position: relative;
//           padding: 20px 25px 35px 0;
//         }

//         .about-image-bg {
//           position: absolute;
//           top: 0;
//           left: 35px;
//           width: 85%;
//           height: 90%;
//           background: #e9f3e8;
//           border-radius: 30px;
//         }

//         .about-image {
//           position: relative;
//           width: 100%;
//           height: 440px;
//           object-fit: contain;
//           background: #f7f9f5;
//           border-radius: 25px;
//           z-index: 1;
//           padding: 15px;
//         }

//         .experience-card {
//           position: absolute;
//           right: -5px;
//           bottom: 0;
//           z-index: 2;
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           background: #176b3a;
//           color: white;
//           padding: 18px 24px;
//           border-radius: 15px;
//           box-shadow: 0 10px 30px rgba(0,0,0,0.15);
//         }

//         .experience-card > svg {
//           font-size: 30px;
//         }

//         .experience-card h5 {
//           margin: 0 0 4px;
//           font-size: 16px;
//           font-weight: 700;
//         }

//         .experience-card p {
//           margin: 0;
//           font-size: 12px;
//           color: #e4f4e8;
//         }


//         /* ABOUT CONTENT */

//         .about-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 9px;
//           color: #176b3a;
//           font-size: 13px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           margin-bottom: 20px;
//         }

//         .about-tag span {
//           width: 28px;
//           height: 3px;
//           background: #80b85b;
//           border-radius: 10px;
//         }

//         .about-content h2 {
//           font-size: clamp(32px, 4vw, 48px);
//           font-weight: 800;
//           line-height: 1.2;
//           color: #183b2b;
//           margin-bottom: 22px;
//         }

//         .about-content h2 span {
//           display: block;
//           color: #258348;
//         }

//         .about-description {
//           color: #68756d;
//           font-size: 15px;
//           line-height: 1.9;
//           margin-bottom: 14px;
//         }

//         .about-points {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 17px;
//           margin: 28px 0;
//         }

//         .about-points div {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           color: #294c37;
//           font-size: 13px;
//           font-weight: 600;
//         }

//         .about-points svg {
//           color: #299653;
//           flex-shrink: 0;
//         }

//         .about-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 13px;
//           background: #176b3a;
//           color: white;
//           padding: 15px 27px;
//           border-radius: 7px;
//           text-decoration: none;
//           font-size: 14px;
//           font-weight: 700;
//           transition: 0.3s;
//         }

//         .about-btn:hover {
//           background: #104d2b;
//           color: white;
//           transform: translateY(-3px);
//         }


//         /* WHY CHOOSE US */

//         .features-section {
//           margin-top: 110px;
//           background: #ffffff;
//           width: 100%;
//           overflow: hidden;
//         }

//         .features-section h2 {
//           color: #183b2b;
//           font-size: clamp(23px, 3vw, 34px);
//         }

//         .feature-card {
//           height: 100%;
//           padding: 30px 24px;
//           border: 1px solid #e1ece3;
//           border-radius: 16px;
//           background: #fff;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 18px rgba(0,60,30,0.04);
//           min-height: 230px;
//         }

//         .feature-card:hover {
//           transform: translateY(-8px);
//           border-color: #258348;
//           box-shadow: 0 15px 35px rgba(23,107,58,0.10);
//         }

//         .feature-icon {
//           width: 65px;
//           height: 65px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 16px;
//           background: #eaf4eb;
//           color: #258348;
//           font-size: 29px;
//           margin-bottom: 22px;
//         }

//         .feature-card h5 {
//           font-size: 17px;
//           color: #183b2b;
//           font-weight: 700;
//           margin-bottom: 12px;
//         }

//         .feature-card p {
//           font-size: 14px;
//           color: #748078;
//           line-height: 1.8;
//           margin: 0;
//         }


//         /* COMMON SECTION HEADING */

//         .section-heading {
//           max-width: 720px;
//           margin: 0 auto 48px;
//         }

//         .section-tag {
//           display: inline-block;
//           color: #176b3a;
//           background: #eaf4eb;
//           border: 1px solid #d5e8d7;
//           border-radius: 30px;
//           padding: 8px 17px;
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 1.5px;
//           margin-bottom: 16px;
//         }

//         .section-heading h2 {
//           color: #183b2b;
//           font-size: clamp(27px, 3.5vw, 38px);
//           font-weight: 800;
//           line-height: 1.25;
//           margin-bottom: 15px;
//         }

//         .section-heading h2 span {
//           color: #258348;
//         }

//         .section-heading p {
//           color: #68756d;
//           font-size: 15px;
//           line-height: 1.8;
//           margin-bottom: 0;
//         }

//         .heading-line {
//           width: 65px;
//           height: 5px;
//           border-radius: 10px;
//           background: linear-gradient(90deg, #176b3a, #80b85b);
//           margin: 20px auto 0;
//         }


//         /* COMPANY HIGHLIGHTS */

//         .highlights-section {
//           padding: 85px 0;
//           background: #f7f9f5;
//           border-top: 1px solid #e1ece3;
//           border-bottom: 1px solid #e1ece3;
//         }

//         .highlight-card {
//           height: 100%;
//           background: #ffffff;
//           border: 1px solid #e1ece3;
//           border-radius: 18px;
//           padding: 30px 22px;
//           text-align: center;
//           transition: all 0.3s ease;
//           box-shadow: 0 5px 20px rgba(23,107,58,0.04);
//         }

//         .highlight-card:hover {
//           transform: translateY(-8px);
//           border-color: #258348;
//           box-shadow: 0 15px 35px rgba(23,107,58,0.10);
//         }

//         .highlight-icon {
//           width: 65px;
//           height: 65px;
//           margin: 0 auto 20px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 18px;
//           background: #eaf4eb;
//           color: #258348;
//           font-size: 27px;
//           transition: 0.3s;
//         }

//         .highlight-card:hover .highlight-icon {
//           background: #176b3a;
//           color: #ffffff;
//           transform: scale(1.06);
//         }

//         .highlight-card h4 {
//           color: #183b2b;
//           font-size: 17px;
//           font-weight: 800;
//           margin-bottom: 12px;
//         }

//         .highlight-card p {
//           color: #68756d;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }


//         /* MANUFACTURING PROCESS */

//         .process-section {
//           padding: 85px 0;
//           background: #ffffff;
//         }

//         .process-card {
//           position: relative;
//           height: 100%;
//           min-height: 255px;
//           padding: 28px 20px;
//           border: 1px solid #e1ece3;
//           background: #ffffff;
//           border-radius: 18px;
//           text-align: center;
//           box-shadow: 0 5px 20px rgba(23,107,58,0.04);
//           transition: all 0.3s ease;
//         }

//         .process-card:hover {
//           transform: translateY(-8px);
//           border-color: #258348;
//           box-shadow: 0 15px 35px rgba(23,107,58,0.10);
//         }

// /* OUR SOLUTIONS SECTION */

// .solutions-section {
//   padding: 45px 0 55px;
//   background: #f8fafc;
// }

// .solutions-heading {
//   margin-bottom: 25px;
// }

// .solutions-subtitle {
//   color: #176b3a;
//   font-size: 13px;
//   font-weight: 800;
//   text-transform: capitalize;
//   display: inline-flex;
//   align-items: center;
//   gap: 10px;
//   margin-bottom: 5px;
// }

// .solutions-subtitle span {
//   width: 35px;
//   height: 2px;
//   background: #80b85b;
// }

// .solutions-heading h2 {
//   font-size: clamp(22px, 3vw, 32px);
//   font-weight: 800;
//   color: #102b52;
//   margin: 0;
// }

// .solution-card {
//   height: 100%;
//   background: #fff;
//   border: 1px solid #e5e9ed;
//   border-radius: 12px;
//   overflow: hidden;
//   box-shadow: 0 4px 12px rgba(0,0,0,0.07);
//   transition: 0.3s ease;
// }

// .solution-card:hover {
//   transform: translateY(-5px);
//   box-shadow: 0 10px 22px rgba(0,0,0,0.12);
// }

// .solution-card img {
//   width: 100%;
//   height: 150px;
//   display: block;
//   object-fit: cover;
// }

// .solution-content {
//   padding: 13px 12px 16px;
// }

// .solution-content h5 {
//   color: #15365a;
//   font-size: 15px;
//   font-weight: 800;
//   margin-bottom: 8px;
// }

// .solution-content p {
//   color: #65717d;
//   font-size: 12px;
//   line-height: 1.5;
//   min-height: 54px;
//   margin-bottom: 12px;
// }

// .solution-btn {
//   display: inline-block;
//   padding: 6px 13px;
//   border: 1px solid #16833d;
//   border-radius: 20px;
//   color: #16833d;
//   background: white;
//   text-decoration: none;
//   font-size: 11px;
//   font-weight: 700;
//   transition: 0.3s;
// }

// .solution-btn:hover {
//   color: white;
//   background: #16833d;
// }

// /* MOBILE RESPONSIVE */

// @media(max-width: 767px) {
//   .solutions-section {
//     padding: 30px 0 40px;
//   }

//   .solutions-heading {
//     margin-bottom: 20px;
//   }

//   .solutions-heading h2 {
//     font-size: 21px;
//     padding: 0 8px;
//   }

//   .solution-card img {
//     height: 110px;
//   }

//   .solution-content {
//     padding: 10px 8px 12px;
//   }

//   .solution-content h5 {
//     font-size: 12px;
//   }

//   .solution-content p {
//     font-size: 10px;
//     min-height: 60px;
//   }

//   .solution-btn {
//     font-size: 10px;
//     padding: 5px 10px;
//   }
// }

//         .process-number {
//           position: absolute;
//           top: 14px;
//           right: 17px;
//           color: #dcece0;
//           font-size: 32px;
//           font-weight: 800;
//         }

//         .process-icon {
//           width: 65px;
//           height: 65px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: #eaf4eb;
//           color: #258348;
//           font-size: 27px;
//           border-radius: 18px;
//           margin: 10px auto 20px;
//           transition: 0.3s;
//         }

//         .process-card:hover .process-icon {
//           background: #176b3a;
//           color: #ffffff;
//         }

//         .process-card h4 {
//           color: #183b2b;
//           font-size: 16px;
//           font-weight: 800;
//           margin-bottom: 12px;
//         }

//         .process-card p {
//           color: #68756d;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .process-arrow {
//           position: absolute;
//           right: -16px;
//           top: 48%;
//           z-index: 2;
//           width: 32px;
//           height: 32px;
//           background: #176b3a;
//           color: #ffffff;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 50%;
//           font-size: 12px;
//         }


//         /* QUALITY ASSURANCE */

//         .quality-section {
//           padding: 90px 0;
//           background: #f7f9f5;
//           border-top: 1px solid #e1ece3;
//           border-bottom: 1px solid #e1ece3;
//         }

//         .quality-content h2 {
//           font-size: clamp(29px, 3.5vw, 42px);
//           line-height: 1.25;
//           color: #183b2b;
//           font-weight: 800;
//           margin-bottom: 18px;
//         }

//         .quality-content h2 span {
//           color: #258348;
//         }

//         .quality-content .heading-line {
//           margin: 20px 0;
//         }

//         .quality-content p {
//           color: #68756d;
//           font-size: 15px;
//           line-height: 1.9;
//           margin-bottom: 25px;
//         }

//         .quality-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 12px;
//           padding: 14px 25px;
//           border-radius: 8px;
//           background: #176b3a;
//           color: #ffffff;
//           text-decoration: none;
//           font-size: 14px;
//           font-weight: 700;
//           transition: 0.3s;
//         }

//         .quality-btn:hover {
//           background: #104d2b;
//           color: #ffffff;
//           transform: translateY(-3px);
//         }

//         .quality-card {
//           height: 100%;
//           min-height: 190px;
//           padding: 25px 18px;
//           background: #ffffff;
//           border: 1px solid #e1ece3;
//           border-radius: 16px;
//           transition: all 0.3s ease;
//         }

//         .quality-card:hover {
//           transform: translateY(-6px);
//           border-color: #258348;
//           box-shadow: 0 12px 28px rgba(23,107,58,0.09);
//         }

//         .quality-icon {
//           width: 48px;
//           height: 48px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 13px;
//           background: #eaf4eb;
//           color: #258348;
//           font-size: 21px;
//           margin-bottom: 16px;
//         }

//         .quality-card h4 {
//           font-size: 15px;
//           font-weight: 800;
//           color: #183b2b;
//           margin-bottom: 9px;
//         }

//         .quality-card p {
//           color: #68756d;
//           font-size: 12px;
//           line-height: 1.8;
//           margin: 0;
//         }


//         /* RESPONSIVE */

//         @media(max-width: 991px) {

//           .about-section {
//             padding: 70px 0;
//           }

//           .about-image {
//             height: 380px;
//           }

//           .features-section {
//             margin-top: 80px;
//           }

//           .process-arrow {
//             display: none;
//           }

//         }


//         @media(max-width: 767px) {

//           .hero-section {
//             width: 100%;
//             height: auto;
//             min-height: 0;
//           }

//           .hero-slider {
//             width: 100%;
//             height: 100%;
//           }

//           .hero-slide-image {
//             width: 100%;
//             height: 100%;
//             object-fit: contain;
//             object-position: center;
//           }

//           .hero-slider-arrow {
//             width: 34px;
//             height: 34px;
//             font-size: 16px;
//           }

//           .hero-slider-prev {
//             left: 10px;
//           }

//           .hero-slider-next {
//             right: 10px;
//           }

//           .hero-slider-dots {
//             bottom: 12px;
//           }

//           .about-section {
//             padding: 55px 0;
//           }

//           .about-image-wrapper {
//             padding: 10px 10px 30px 0;
//           }

//           .about-image {
//             height: 300px;
//           }

//           .experience-card {
//             right: 0;
//             padding: 13px 16px;
//           }

//           .about-content {
//             margin-top: 25px;
//           }

//           .about-content h2 {
//             font-size: 32px;
//           }

//           .about-description {
//             font-size: 14px;
//           }

//           .about-points {
//             grid-template-columns: 1fr;
//             gap: 14px;
//           }

//           .features-section {
//             margin-top: 65px;
//           }

//           .feature-card {
//             padding: 24px 20px;
//           }

//           .highlights-section,
//           .process-section,
//           .quality-section {
//             padding: 55px 12px;
//           }

//           .section-heading {
//             margin-bottom: 32px;
//           }

//           .section-heading p {
//             font-size: 13px;
//           }

//           .highlight-card {
//             padding: 23px 12px;
//           }

//           .highlight-icon {
//             width: 52px;
//             height: 52px;
//             font-size: 22px;
//           }

//           .highlight-card h4 {
//             font-size: 14px;
//           }

//           .highlight-card p {
//             font-size: 12px;
//           }

//           .process-card {
//             padding: 22px 12px;
//             min-height: 245px;
//           }

//           .process-icon {
//             width: 52px;
//             height: 52px;
//             font-size: 22px;
//           }

//           .process-card h4 {
//             font-size: 14px;
//           }

//           .process-card p {
//             font-size: 12px;
//           }

//           .process-number {
//             font-size: 25px;
//           }

//           .quality-content {
//             margin-bottom: 10px;
//           }

//           .quality-content h2 {
//             font-size: 30px;
//           }

//           .quality-content p {
//             font-size: 14px;
//           }

//           .quality-card {
//             min-height: 190px;
//             padding: 19px 12px;
//           }

//           .quality-card h4 {
//             font-size: 13px;
//           }

//           .quality-card p {
//             font-size: 11px;
//           }

//         }

//       `}</style>

//     </>
//   );
// }
// import React, { useEffect, useState } from 'react';
// import slider1 from '../image/solar transmission.png';
// import slider2 from '../image/water pump.png';
// import slider3 from '../image/winding wire.png';
// import slider4 from '../image/armoured cable.png';
// import copperImage from '../image/company.png';
// import solarTransmission from '../image/solar-transmission-card.png';
// import solarWaterPump from '../image/solar-water-pump-card.png';
// import windingWire from '../image/winding-wire-card.png';
// import armouredCable from '../image/armoured-cable-card.png';
// import hero3 from '../image/hero3.mp4';
// import {
//   FaIndustry,
//   FaAward,
//   FaShieldAlt,
//   FaCheckCircle,
//   FaArrowRight,
//   FaLightbulb,
//   FaCogs,
//   FaBoxes,
//   FaClipboardCheck,
//   FaTruck,
//   FaMicroscope,
//   FaCertificate,
//   FaTools,
//   FaChartLine
// } from 'react-icons/fa';

// import Product from './Product';
// import Industries from './Industries';

// export default function Home() {
//   const slides = [slider1, slider2, slider3, slider4];
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [imageRatios, setImageRatios] = useState({});
//   const [sliderRatio, setSliderRatio] = useState('16 / 5');

//   useEffect(() => {
//     if (imageRatios[activeSlide]) {
//       setSliderRatio(imageRatios[activeSlide]);
//     }
//   }, [activeSlide, imageRatios]);

//   const handleSlideImageLoad = (event, index) => {
//     const { naturalWidth, naturalHeight } = event.currentTarget;
//     if (naturalWidth && naturalHeight) {
//       setImageRatios((current) => ({
//         ...current,
//         [index]: `${naturalWidth} / ${naturalHeight}`
//       }));
//     }
//   };

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveSlide((current) => (current + 1) % slides.length);
//     }, 4000);

//     return () => clearInterval(timer);
//   }, [slides.length]);

//   const showPreviousSlide = () => {
//     setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
//   };

//   const showNextSlide = () => {
//     setActiveSlide((current) => (current + 1) % slides.length);
//   };

//   const features = [
//     {
//       icon: <FaIndustry />,
//       title: 'Advanced Manufacturing',
//       text: 'Modern manufacturing processes with precision and consistency.'
//     },
//     {
//       icon: <FaAward />,
//       title: 'Quality Excellence',
//       text: 'Focused on delivering reliable and quality electrical products.'
//     },
//     {
//       icon: <FaShieldAlt />,
//       title: 'Trusted Solutions',
//       text: 'Committed to building long-term relationships with customers.'
//     },
//     {
//       icon: <FaLightbulb />,
//       title: 'Innovation',
//       text: 'Continuous improvement through technology and innovation.'
//     }
//   ];

//   // COMPANY HIGHLIGHTS

//   const highlights = [
//     {
//       icon: <FaIndustry />,
//       title: 'Manufacturing',
//       text: 'Focused on industrial wire manufacturing solutions.'
//     },
//     {
//       icon: <FaAward />,
//       title: 'Quality Focus',
//       text: 'Commitment to product quality and consistency.'
//     },
//     {
//       icon: <FaShieldAlt />,
//       title: 'Reliability',
//       text: 'Dependable products for industrial applications.'
//     },
//     {
//       icon: <FaChartLine />,
//       title: 'Continuous Growth',
//       text: 'Improving processes through technology and innovation.'
//     }
//   ];

//   // MANUFACTURING PROCESS

//   const processes = [
//     {
//       number: '01',
//       icon: <FaBoxes />,
//       title: 'Material Selection',
//       text: 'Selection of suitable raw materials according to product requirements.'
//     },
//     {
//       number: '02',
//       icon: <FaCogs />,
//       title: 'Wire Processing',
//       text: 'Processing and manufacturing with attention to precision and consistency.'
//     },
//     {
//       number: '03',
//       icon: <FaClipboardCheck />,
//       title: 'Quality Inspection',
//       text: 'Inspection of product quality and specifications.'
//     },
//     {
//       number: '04',
//       icon: <FaTruck />,
//       title: 'Packaging & Dispatch',
//       text: 'Careful packaging and preparation for product delivery.'
//     }
//   ];

//   // QUALITY ASSURANCE

//   const qualityPoints = [
//     {
//       icon: <FaMicroscope />,
//       title: 'Product Inspection',
//       text: 'Attention to product specifications and quality requirements.'
//     },
//     {
//       icon: <FaCertificate />,
//       title: 'Quality Standards',
//       text: 'Focus on maintaining consistent product quality.'
//     },
//     {
//       icon: <FaTools />,
//       title: 'Process Monitoring',
//       text: 'Focus on manufacturing precision and process improvement.'
//     },
//     {
//       icon: <FaCheckCircle />,
//       title: 'Customer Satisfaction',
//       text: 'Committed to dependable products and customer support.'
//     }
//   ];

//   return (
//     <>
//       <div className="home">

//         {/* HERO IMAGE SLIDER */}

//         <section className="hero-section" style={{ aspectRatio: sliderRatio }}>
//           <div className="hero-slider">
//             {slides.map((image, index) => (
//               <div
//                 className={`hero-slide ${activeSlide === index ? 'active' : ''}`}
//                 key={index}
//                 aria-hidden={activeSlide !== index}
//               >
//                 <img
//                   src={image}
//                   alt={`Artsum Infratech banner ${index + 1}`}
//                   className="hero-slide-image"
//                   onLoad={(event) => handleSlideImageLoad(event, index)}
//                 />
//               </div>
//             ))}

//             <button
//               type="button"
//               className="hero-slider-arrow hero-slider-prev"
//               onClick={showPreviousSlide}
//               aria-label="Previous slide"
//             >
//               &#10094;
//             </button>

//             <button
//               type="button"
//               className="hero-slider-arrow hero-slider-next"
//               onClick={showNextSlide}
//               aria-label="Next slide"
//             >
//               &#10095;
//             </button>

//             <div className="hero-slider-dots">
//               {slides.map((_, index) => (
//                 <button
//                   type="button"
//                   key={index}
//                   className={`hero-slider-dot ${activeSlide === index ? 'active' : ''}`}
//                   onClick={() => setActiveSlide(index)}
//                   aria-label={`Go to slide ${index + 1}`}
//                   aria-current={activeSlide === index ? 'true' : undefined}
//                 />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ABOUT US SECTION */}

//         <section className="about-section">
//           <div className="container">

//             <div className="row align-items-center g-5">

//               {/* LEFT IMAGE */}

//               <div className="col-lg-6">
//                 <div className="about-image-wrapper">

//                   <div className="about-image-bg"></div>

//                   <img
//                     src={copperImage}
//                     alt="Copper Winding Wire"
//                     className="about-image"
//                   />

//                   <div className="experience-card">
//                     <FaIndustry />

//                     <div>
//                       <h5>Quality First</h5>
//                       <p>Precision & Excellence</p>
//                     </div>
//                   </div>

//                 </div>
//               </div>


//               {/* RIGHT CONTENT */}

//               <div className="col-lg-6">

//                 <div className="about-content">

//                   <span className="about-tag">
//                     <span></span> ABOUT OUR COMPANY
//                   </span>

//                   <h2>
//                     Powering Industries
//                     <span> With Excellence</span>
//                   </h2>

//                   <p className="about-description">
//                     Artsum Infratech Private Limited is committed to
//                     delivering quality-focused electrical winding wire
//                     solutions. We emphasize precision, product quality,
//                     innovation and customer satisfaction.
//                   </p>

//                   <p className="about-description">
//                     With a focus on modern manufacturing practices and
//                     dependable solutions, we aim to support industrial
//                     applications through consistent quality and service.
//                   </p>

//                   <div className="about-points">

//                     <div>
//                       <FaCheckCircle />
//                       Quality-Focused Products
//                     </div>

//                     <div>
//                       <FaCheckCircle />
//                       Precision Manufacturing
//                     </div>

//                     <div>
//                       <FaCheckCircle />
//                       Customer-Centric Approach
//                     </div>

//                     <div>
//                       <FaCheckCircle />
//                       Continuous Innovation
//                     </div>

//                   </div>

//                   <a href="/about" className="about-btn">
//                     Discover More <FaArrowRight />
//                   </a>

//                 </div>
//               </div>

//             </div>


//             {/* WHY CHOOSE US */}

//             <div className="features-section py-5 px-3 px-md-4 px-lg-5">

//               <div className="text-center mb-4 mb-lg-5">

//                 <span className="about-tag">
//                   WHY CHOOSE US
//                 </span>

//                 <h2 className="fw-bold mt-2 mb-2">
//                   What Makes Us Different
//                 </h2>

//               </div>

//               <div className="container-fluid px-0">

//                 <div className="row g-3 g-md-4">

//                   {features.map((item, index) => (

//                     <div
//                       className="col-12 col-sm-6 col-lg-3"
//                       key={index}
//                     >

//                       <div className="feature-card">

//                         <div className="feature-icon">
//                           {item.icon}
//                         </div>

//                         <h5>{item.title}</h5>

//                         <p>{item.text}</p>

//                       </div>

//                     </div>

//                   ))}

//                 </div>
//               </div>

//             </div>
// {/* .....*/}

// {/* OUR SOLUTIONS SECTION */}

// <section className="solutions-section">
//   <div className="container">

//     <div className="solutions-heading text-center">
//       <span className="solutions-subtitle">
//         <span></span> Our Solutions <span></span>
//       </span>

//       <h2>Complete Electrical &amp; Solar Solutions</h2>
//     </div>

//     <div className="row g-3">

//       {/* CARD 1 */}
//       <div className="col-12 col-lg-3">
//         <div className="solution-card">
//           <img src={solarTransmission} alt="Solar Transmission" />

//           <div className="solution-content">
//             <h5>⚡ Solar Transmission</h5>
//             <p>End-to-end solar power transmission and grid connectivity solutions.</p>
//             <a href="/products" className="solution-btn">
//               Learn More →
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* CARD 2 */}
//       <div className="col-12 col-lg-3">
//         <div className="solution-card">
//           <img src={solarWaterPump} alt="Solar Water Pump" />

//           <div className="solution-content">
//             <h5>💧 Solar Water Pump</h5>
//             <p>Solar-powered water pumping solutions for agricultural fields and irrigation.</p>
//             <a href="/products" className="solution-btn">
//               Learn More →
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* CARD 3 */}
//       <div className="col-12 col-lg-3">
//         <div className="solution-card">
//           <img src={windingWire} alt="White Winding Wire" />

//           <div className="solution-content">
//             <h5>〰 Winding Wire</h5>
//             <p>High-quality winding wires for motors, transformers and electrical applications.</p>
//             <a href="/products" className="solution-btn">
//               Learn More →
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* CARD 4 */}
//       <div className="col-12 col-lg-3">
//         <div className="solution-card">
//           <img src={armouredCable} alt="Armoured Cable" />

//           <div className="solution-content">
//             <h5>🔌 Armoured Cable</h5>
//             <p>Rugged and reliable armoured cables for industrial and infrastructure use.</p>
//             <a href="/products" className="solution-btn">
//               Learn More →
//             </a>
//           </div>
//         </div>
//       </div>

//     </div>
//   </div>
// </section>


// {/* FULL WIDTH VIDEO SECTION */}

// <section className="home-video-banner">

//  <video
//   className="home-banner-video"
//   autoPlay
//   muted
//   loop
//   playsInline
//   preload="metadata"
// >
//   <source src={hero3} type="video/mp4" />
// </video>

//   <div className="home-video-overlay"></div>

//   <div className="home-video-content">

//     <span className="video-subtitle">
//       ARTSUM INFRATECH
//     </span>

//     <h2>
//       POWERING A SMARTER
//       <span> TOMORROW</span>
//     </h2>

//     <p>
//       Innovation in Electrical & Solar Solutions.
//       Delivering Quality, Reliability and Excellence
//       for a Sustainable Future.
//     </p>

//     <a href="/products" className="video-explore-btn">
//       Explore Our Solutions →
//     </a>

//   </div>

// </section>


//           </div>
//         </section>

//         <section className="quality-section">

//           <div className="container">

//             <div className="row align-items-center g-5">

//               <div className="col-lg-5">

//                 <div className="quality-content">

//                   <span className="section-tag">
//                     OUR COMMITMENT
//                   </span>

//                   <h2>
//                     Quality Is at the
//                     <span> Heart of Everything</span>
//                   </h2>

//                   <div className="heading-line"></div>

//                   <p>
//                     We believe that product quality, manufacturing
//                     precision and customer satisfaction are essential
//                     for building long-term business relationships.
//                   </p>

//                   <a href="/about" className="quality-btn">
//                     Know More <FaArrowRight />
//                   </a>

//                 </div>

//               </div>

//               <div className="col-lg-7">

//                 <div className="row g-3">

//                   {qualityPoints.map((item, index) => (

//                     <div className="col-6" key={index}>

//                       <div className="quality-card">

//                         <div className="quality-icon">
//                           {item.icon}
//                         </div>

//                         <h4>{item.title}</h4>

//                         <p>{item.text}</p>

//                       </div>

//                     </div>

//                   ))}

//                 </div>

//               </div>

//             </div>

//           </div>

//         </section>

//       </div>
//       {/* ALL CSS */}

//       <style>{`

//         /* GLOBAL */

//         .home {
//           --green: #176b3a;
//           --dark: #183b2b;
//           --light: #258348;
//           --accent: #80b85b;
//           --soft: #eaf4eb;
//           --text: #68756d;
//           --border: #e1ece3;

//           font-family: 'Plus Jakarta Sans', sans-serif;
//           overflow: hidden;
//           background: #ffffff;
//         }

//         // .home * {
//         //   box-sizing: border-box;
//         // }


//         /* HERO IMAGE SLIDER */

//         .hero-section {
//           width: 100%;
//           height: auto;
//           min-height: 0;
//           position: relative;
//           background: #08233d;
//           overflow: hidden;
//         }

//         .hero-slider {
//           position: relative;
//           width: 100%;
//           height: 100%;
//           overflow: hidden;
//         }

//         .hero-slide {
//           position: absolute;
//           inset: 0;
//           opacity: 0;
//           visibility: hidden;
//           transition: opacity 0.8s ease, visibility 0.8s ease;
//         }

//         .hero-slide.active {
//           opacity: 1;
//           visibility: visible;
//           z-index: 1;
//         }

//         .hero-slide-image {
//           width: 100%;
//           height: 100%;
//           display: block;
//           object-fit: contain;
//           object-position: center;
//           background: #08233d;
//         }

// /* FULL WIDTH VIDEO BANNER */


// /* FULL WIDTH CINEMATIC VIDEO BANNER */

// .home-video-banner {
//   position: relative;
//   width: 100%;
//   height: 520px;
//   overflow: hidden;
//   background: #061d38;
//   display: flex;
//   align-items: center;
//   justify-content: flex-start;
// }

// /* VIDEO */

// .home-banner-video {
//   position: absolute;
//   inset: 0;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   object-position: center;
//   z-index: 0;
// }

// /* DARK BLUE OVERLAY */

// .home-video-overlay {
//   position: absolute;
//   inset: 0;
//   z-index: 1;
//  background: linear-gradient(
//   90deg,
//   rgba(0, 70, 55, 0.92) 0%,
//   rgba(0, 105, 85, 0.78) 50%,
//   rgba(10, 45, 75, 0.55) 100%
// );
// }

// /* VIDEO TEXT */

// .home-video-content {
//   position: relative;
//   z-index: 2;
//   width: 100%;
//   max-width: 1200px;
//   margin: auto;
//   padding: 40px;
//   color: #ffffff;
// }

// .video-subtitle {
//   color: #8bd65b;
//   font-size: 15px;
//   font-weight: 800;
//   letter-spacing: 3px;
//   text-transform: uppercase;
// }

// .home-video-content h2 {
//   font-size: clamp(32px, 4vw, 58px);
//   font-weight: 900;
//   line-height: 1.15;
//   margin: 18px 0;
//   color: #ffffff;
//   text-transform: uppercase;
// }

// .home-video-content h2 span {
//   color: #f6ca28;
// }

// .home-video-content p {
//   font-size: 17px;
//   line-height: 1.7;
//   max-width: 620px;
//   color: #e8f1ff;
//   margin-bottom: 28px;
// }

// /* BUTTON */

// .video-explore-btn {
//   display: inline-block;
//   padding: 13px 28px;
//   background: #16833d;
//   color: #ffffff;
//   border-radius: 30px;
//   font-weight: 700;
//   font-size: 14px;
//   text-decoration: none;
//   transition: all 0.3s ease;
// }

// .video-explore-btn:hover {
//   background: #f2c529;
//   color: #102b52;
//   transform: translateY(-3px);
// }

// /* TABLET */

// @media (max-width: 991px) {
//   .home-video-banner {
//     height: 420px;
//   }

//   .home-video-content {
//     padding: 30px;
//   }
// }

// /* MOBILE */

// @media (max-width: 767px) {
//   .home-video-banner {
//     height: 280px;
//     min-height: 280px;
//     justify-content: center;
//   }

//   .home-banner-video {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//     object-position: center;
//   }

//   .home-video-content {
//     padding: 12px;
//     text-align: center;
//   }

//   .video-subtitle {
//     font-size: 9px;
//     letter-spacing: 1.5px;
//   }

//   .home-video-content h2 {
//     font-size: 19px;
//     line-height: 1.2;
//     margin: 8px 0;
//   }

//   .home-video-content p {
//     font-size: 10px;
//     line-height: 1.4;
//     margin-bottom: 12px;
//   }

//   .video-explore-btn {
//     padding: 8px 15px;
//     font-size: 10px;
//   }
// }

// /* SMALL MOBILE */

// @media (max-width: 380px) {
//   .home-video-banner {
//     height: 250px;
//     min-height: 250px;
//   }

//   .home-video-content h2 {
//     font-size: 17px;
//   }
// }


//         .hero-slider-arrow {
//           position: absolute;
//           top: 50%;
//           z-index: 2;
//           transform: translateY(-50%);
//           width: 44px;
//           height: 44px;
//           border: 0;
//           border-radius: 50%;
//           background: rgba(0, 0, 0, 0.45);
//           color: #fff;
//           font-size: 20px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           cursor: pointer;
//           transition: background 0.25s ease;
//         }

//         .hero-slider-arrow:hover {
//           background: #176b3a;
//         }

//         .hero-slider-prev {
//           left: 20px;
//         }

//         .hero-slider-next {
//           right: 20px;
//         }

//         .hero-slider-dots {
//           position: absolute;
//           left: 50%;
//           bottom: 22px;
//           z-index: 2;
//           transform: translateX(-50%);
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .hero-slider-dot {
//           width: 11px;
//           height: 11px;
//           padding: 0;
//           border: 1px solid #fff;
//           border-radius: 50%;
//           background: rgba(255, 255, 255, 0.55);
//           cursor: pointer;
//         }

//         .hero-slider-dot.active {
//           width: 28px;
//           border-radius: 20px;
//           background: #80b85b;
//           border-color: #80b85b;
//         }


//         /* ABOUT SECTION */

//         .about-section {
//           padding: 100px 0 10px;
//           background: #ffffff;
//           overflow: hidden;
//         }

//         .about-image-wrapper {
//           position: relative;
//           padding: 20px 25px 35px 0;
//         }

//         .about-image-bg {
//           position: absolute;
//           top: 0;
//           left: 35px;
//           width: 85%;
//           height: 90%;
//           background: #e9f3e8;
//           border-radius: 30px;
//         }

//         .about-image {
//           position: relative;
//           width: 100%;
//           height: 440px;
//           object-fit: contain;
//           background: #f7f9f5;
//           border-radius: 25px;
//           z-index: 1;
//           padding: 15px;
//         }

//         .experience-card {
//           position: absolute;
//           right: -5px;
//           bottom: 0;
//           z-index: 2;
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           background: #176b3a;
//           color: white;
//           padding: 18px 24px;
//           border-radius: 15px;
//           box-shadow: 0 10px 30px rgba(0,0,0,0.15);
//         }

//         .experience-card > svg {
//           font-size: 30px;
//         }

//         .experience-card h5 {
//           margin: 0 0 4px;
//           font-size: 16px;
//           font-weight: 700;
//         }

//         .experience-card p {
//           margin: 0;
//           font-size: 12px;
//           color: #e4f4e8;
//         }


//         /* ABOUT CONTENT */

//         .about-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 9px;
//           color: #176b3a;
//           font-size: 13px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           margin-bottom: 20px;
//         }

//         .about-tag span {
//           width: 28px;
//           height: 3px;
//           background: #80b85b;
//           border-radius: 10px;
//         }

//         .about-content h2 {
//           font-size: clamp(32px, 4vw, 48px);
//           font-weight: 800;
//           line-height: 1.2;
//           color: #183b2b;
//           margin-bottom: 22px;
//         }

//         .about-content h2 span {
//           display: block;
//           color: #258348;
//         }

//         .about-description {
//           color: #68756d;
//           font-size: 15px;
//           line-height: 1.9;
//           margin-bottom: 14px;
//         }

//         .about-points {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 17px;
//           margin: 28px 0;
//         }

//         .about-points div {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           color: #294c37;
//           font-size: 13px;
//           font-weight: 600;
//         }

//         .about-points svg {
//           color: #299653;
//           flex-shrink: 0;
//         }

//         .about-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 13px;
//           background: #176b3a;
//           color: white;
//           padding: 15px 27px;
//           border-radius: 7px;
//           text-decoration: none;
//           font-size: 14px;
//           font-weight: 700;
//           transition: 0.3s;
//         }

//         .about-btn:hover {
//           background: #104d2b;
//           color: white;
//           transform: translateY(-3px);
//         }


//         /* WHY CHOOSE US */

//         .features-section {
//           margin-top: 110px;
//           background: #ffffff;
//           width: 100%;
//           overflow: hidden;
//         }

//         .features-section h2 {
//           color: #183b2b;
//           font-size: clamp(23px, 3vw, 34px);
//         }

//         .feature-card {
//           height: 100%;
//           padding: 30px 24px;
//           border: 1px solid #e1ece3;
//           border-radius: 16px;
//           background: #fff;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 18px rgba(0,60,30,0.04);
//           min-height: 230px;
//         }

//         .feature-card:hover {
//           transform: translateY(-8px);
//           border-color: #258348;
//           box-shadow: 0 15px 35px rgba(23,107,58,0.10);
//         }

//         .feature-icon {
//           width: 65px;
//           height: 65px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 16px;
//           background: #eaf4eb;
//           color: #258348;
//           font-size: 29px;
//           margin-bottom: 22px;
//         }

//         .feature-card h5 {
//           font-size: 17px;
//           color: #183b2b;
//           font-weight: 700;
//           margin-bottom: 12px;
//         }

//         .feature-card p {
//           font-size: 14px;
//           color: #748078;
//           line-height: 1.8;
//           margin: 0;
//         }


//         /* COMMON SECTION HEADING */

//         .section-heading {
//           max-width: 720px;
//           margin: 0 auto 48px;
//         }

//         .section-tag {
//           display: inline-block;
//           color: #176b3a;
//           background: #eaf4eb;
//           border: 1px solid #d5e8d7;
//           border-radius: 30px;
//           padding: 8px 17px;
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 1.5px;
//           margin-bottom: 16px;
//         }

//         .section-heading h2 {
//           color: #183b2b;
//           font-size: clamp(27px, 3.5vw, 38px);
//           font-weight: 800;
//           line-height: 1.25;
//           margin-bottom: 15px;
//         }

//         .section-heading h2 span {
//           color: #258348;
//         }

//         .section-heading p {
//           color: #68756d;
//           font-size: 15px;
//           line-height: 1.8;
//           margin-bottom: 0;
//         }

//         .heading-line {
//           width: 65px;
//           height: 5px;
//           border-radius: 10px;
//           background: linear-gradient(90deg, #176b3a, #80b85b);
//           margin: 20px auto 0;
//         }


//         /* COMPANY HIGHLIGHTS */

//         .highlights-section {
//           padding: 85px 0;
//           background: #f7f9f5;
//           border-top: 1px solid #e1ece3;
//           border-bottom: 1px solid #e1ece3;
//         }

//         .highlight-card {
//           height: 100%;
//           background: #ffffff;
//           border: 1px solid #e1ece3;
//           border-radius: 18px;
//           padding: 30px 22px;
//           text-align: center;
//           transition: all 0.3s ease;
//           box-shadow: 0 5px 20px rgba(23,107,58,0.04);
//         }

//         .highlight-card:hover {
//           transform: translateY(-8px);
//           border-color: #258348;
//           box-shadow: 0 15px 35px rgba(23,107,58,0.10);
//         }

//         .highlight-icon {
//           width: 65px;
//           height: 65px;
//           margin: 0 auto 20px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 18px;
//           background: #eaf4eb;
//           color: #258348;
//           font-size: 27px;
//           transition: 0.3s;
//         }

//         .highlight-card:hover .highlight-icon {
//           background: #176b3a;
//           color: #ffffff;
//           transform: scale(1.06);
//         }

//         .highlight-card h4 {
//           color: #183b2b;
//           font-size: 17px;
//           font-weight: 800;
//           margin-bottom: 12px;
//         }

//         .highlight-card p {
//           color: #68756d;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }


//         /* MANUFACTURING PROCESS */

//         .process-section {
//           padding: 85px 0;
//           background: #ffffff;
//         }

//         .process-card {
//           position: relative;
//           height: 100%;
//           min-height: 255px;
//           padding: 28px 20px;
//           border: 1px solid #e1ece3;
//           background: #ffffff;
//           border-radius: 18px;
//           text-align: center;
//           box-shadow: 0 5px 20px rgba(23,107,58,0.04);
//           transition: all 0.3s ease;
//         }

//         .process-card:hover {
//           transform: translateY(-8px);
//           border-color: #258348;
//           box-shadow: 0 15px 35px rgba(23,107,58,0.10);
//         }

// /* OUR SOLUTIONS SECTION */

// .solutions-section {
//   padding: 45px 0 55px;
//   background: #f8fafc;
// }

// .solutions-heading {
//   margin-bottom: 25px;
// }

// .solutions-subtitle {
//   color: #176b3a;
//   font-size: 13px;
//   font-weight: 800;
//   text-transform: capitalize;
//   display: inline-flex;
//   align-items: center;
//   gap: 10px;
//   margin-bottom: 5px;
// }

// .solutions-subtitle span {
//   width: 35px;
//   height: 2px;
//   background: #80b85b;
// }

// .solutions-heading h2 {
//   font-size: clamp(22px, 3vw, 32px);
//   font-weight: 800;
//   color: #102b52;
//   margin: 0;
// }

// .solution-card {
//   height: 100%;
//   background: #fff;
//   border: 1px solid #e5e9ed;
//   border-radius: 12px;
//   overflow: hidden;
//   box-shadow: 0 4px 12px rgba(0,0,0,0.07);
//   transition: 0.3s ease;
// }

// .solution-card:hover {
//   transform: translateY(-5px);
//   box-shadow: 0 10px 22px rgba(0,0,0,0.12);
// }

// .solution-card img {
//   width: 100%;
//   height: 210px;
//   display: block;
//   object-fit: cover;
// }

// .solution-content {
//   padding: 13px 12px 16px;
// }

// .solution-content h5 {
//   color: #15365a;
//   font-size: 15px;
//   font-weight: 800;
//   margin-bottom: 8px;
// }

// .solution-content p {
//   color: #65717d;
//   font-size: 12px;
//   line-height: 1.5;
//   min-height: 54px;
//   margin-bottom: 12px;
// }

// .solution-btn {
//   display: inline-block;
//   padding: 6px 13px;
//   border: 1px solid #16833d;
//   border-radius: 20px;
//   color: #16833d;
//   background: white;
//   text-decoration: none;
//   font-size: 11px;
//   font-weight: 700;
//   transition: 0.3s;
// }

// .solution-btn:hover {
//   color: white;
//   background: #16833d;
// }

// /* MOBILE RESPONSIVE */

// @media(max-width: 767px) {
//   .solutions-section {
//     padding: 30px 0 40px;
//   }

//   .solutions-heading {
//     margin-bottom: 20px;
//   }

//   .solutions-heading h2 {
//     font-size: 21px;
//     padding: 0 8px;
//   }

//   .solution-card img {
//     height: 230px;
//     object-fit: contain;
//     background: #ffffff;
//   }

//   .solution-content {
//     padding: 10px 8px 12px;
//   }

//   .solution-content h5 {
//     font-size: 12px;
//   }

//   .solution-content p {
//     font-size: 10px;
//     min-height: 60px;
//   }

//   .solution-btn {
//     font-size: 10px;
//     padding: 5px 10px;
//   }
// }

//         .process-number {
//           position: absolute;
//           top: 14px;
//           right: 17px;
//           color: #dcece0;
//           font-size: 32px;
//           font-weight: 800;
//         }

//         .process-icon {
//           width: 65px;
//           height: 65px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: #eaf4eb;
//           color: #258348;
//           font-size: 27px;
//           border-radius: 18px;
//           margin: 10px auto 20px;
//           transition: 0.3s;
//         }

//         .process-card:hover .process-icon {
//           background: #176b3a;
//           color: #ffffff;
//         }

//         .process-card h4 {
//           color: #183b2b;
//           font-size: 16px;
//           font-weight: 800;
//           margin-bottom: 12px;
//         }

//         .process-card p {
//           color: #68756d;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .process-arrow {
//           position: absolute;
//           right: -16px;
//           top: 48%;
//           z-index: 2;
//           width: 32px;
//           height: 32px;
//           background: #176b3a;
//           color: #ffffff;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 50%;
//           font-size: 12px;
//         }


//         /* QUALITY ASSURANCE */

//         .quality-section {
//           padding: 90px 0;
//           background: #f7f9f5;
//           border-top: 1px solid #e1ece3;
//           border-bottom: 1px solid #e1ece3;
//         }

//         .quality-content h2 {
//           font-size: clamp(29px, 3.5vw, 42px);
//           line-height: 1.25;
//           color: #183b2b;
//           font-weight: 800;
//           margin-bottom: 18px;
//         }

//         .quality-content h2 span {
//           color: #258348;
//         }

//         .quality-content .heading-line {
//           margin: 20px 0;
//         }

//         .quality-content p {
//           color: #68756d;
//           font-size: 15px;
//           line-height: 1.9;
//           margin-bottom: 25px;
//         }

//         .quality-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 12px;
//           padding: 14px 25px;
//           border-radius: 8px;
//           background: #176b3a;
//           color: #ffffff;
//           text-decoration: none;
//           font-size: 14px;
//           font-weight: 700;
//           transition: 0.3s;
//         }

//         .quality-btn:hover {
//           background: #104d2b;
//           color: #ffffff;
//           transform: translateY(-3px);
//         }

//         .quality-card {
//           height: 100%;
//           min-height: 190px;
//           padding: 25px 18px;
//           background: #ffffff;
//           border: 1px solid #e1ece3;
//           border-radius: 16px;
//           transition: all 0.3s ease;
//         }

//         .quality-card:hover {
//           transform: translateY(-6px);
//           border-color: #258348;
//           box-shadow: 0 12px 28px rgba(23,107,58,0.09);
//         }

//         .quality-icon {
//           width: 48px;
//           height: 48px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           border-radius: 13px;
//           background: #eaf4eb;
//           color: #258348;
//           font-size: 21px;
//           margin-bottom: 16px;
//         }

//         .quality-card h4 {
//           font-size: 15px;
//           font-weight: 800;
//           color: #183b2b;
//           margin-bottom: 9px;
//         }

//         .quality-card p {
//           color: #68756d;
//           font-size: 12px;
//           line-height: 1.8;
//           margin: 0;
//         }


//         /* RESPONSIVE */

//         @media(max-width: 991px) {

//           .about-section {
//             padding: 70px 0;
//           }

//           .about-image {
//             height: 380px;
//           }

//           .features-section {
//             margin-top: 80px;
//           }

//           .process-arrow {
//             display: none;
//           }

//         }


//         @media(max-width: 767px) {

//           .hero-section {
//             width: 100%;
//             height: 320px !important;
//             min-height: 320px;
//             aspect-ratio: auto !important;
//             position: relative;
//           }

//           .hero-slider {
//             width: 100%;
//             height: 100%;
//           }

//           .hero-slide-image {
//             width: 100%;
//             height: 100%;
//             object-fit: contain;
//             object-position: center;
//           }

//           .hero-slider-arrow {
//             width: 34px;
//             height: 34px;
//             font-size: 16px;
//           }

//           .hero-slider-prev {
//             left: 10px;
//           }

//           .hero-slider-next {
//             right: 10px;
//           }

//           .hero-slider-dots {
//             bottom: 12px;
//           }

//           .about-section {
//             padding: 55px 0;
//           }

//           .about-image-wrapper {
//             padding: 10px 10px 30px 0;
//           }

//           .about-image {
//             height: 300px;
//           }

//           .experience-card {
//             right: 0;
//             padding: 13px 16px;
//           }

//           .about-content {
//             margin-top: 25px;
//           }

//           .about-content h2 {
//             font-size: 32px;
//           }

//           .about-description {
//             font-size: 14px;
//           }

//           .about-points {
//             grid-template-columns: 1fr;
//             gap: 14px;
//           }

//           .features-section {
//             margin-top: 65px;
//           }

//           .feature-card {
//             padding: 24px 20px;
//           }

//           .highlights-section,
//           .process-section,
//           .quality-section {
//             padding: 55px 12px;
//           }

//           .section-heading {
//             margin-bottom: 32px;
//           }

//           .section-heading p {
//             font-size: 13px;
//           }

//           .highlight-card {
//             padding: 23px 12px;
//           }

//           .highlight-icon {
//             width: 52px;
//             height: 52px;
//             font-size: 22px;
//           }

//           .highlight-card h4 {
//             font-size: 14px;
//           }

//           .highlight-card p {
//             font-size: 12px;
//           }

//           .process-card {
//             padding: 22px 12px;
//             min-height: 245px;
//           }

//           .process-icon {
//             width: 52px;
//             height: 52px;
//             font-size: 22px;
//           }

//           .process-card h4 {
//             font-size: 14px;
//           }

//           .process-card p {
//             font-size: 12px;
//           }

//           .process-number {
//             font-size: 25px;
//           }

//           .quality-content {
//             margin-bottom: 10px;
//           }

//           .quality-content h2 {
//             font-size: 30px;
//           }

//           .quality-content p {
//             font-size: 14px;
//           }

//           .quality-card {
//             min-height: 190px;
//             padding: 19px 12px;
//           }

//           .quality-card h4 {
//             font-size: 13px;
//           }

//           .quality-card p {
//             font-size: 11px;
//           }

//         }

//       `}</style>

//     </>
//   );
// }
import React, { useEffect, useState } from 'react';
import slider1 from '../image/solar transmission.png';
import slider2 from '../image/water pump.png';
import slider3 from '../image/winding wire.png';
import slider4 from '../image/armoured cable.png';
import copperImage from '../image/company.png';
import solarTransmission from '../image/solar-transmission-card.png';
import solarWaterPump from '../image/solar-water-pump-card.png';
import windingWire from '../image/winding-wire-card.png';
import armouredCable from '../image/armoured-cable-card.png';
import hero3 from '../image/hero3.mp4';
import {
  FaIndustry,
  FaAward,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaLightbulb,
  FaCogs,
  FaBoxes,
  FaClipboardCheck,
  FaTruck,
  FaMicroscope,
  FaCertificate,
  FaTools,
  FaChartLine
} from 'react-icons/fa';

import Product from './Product';
import Industries from './Industries';
import EnquirySection from '../pages/EnquirySection';
import FAQSection from '../pages/FAQSection';

export default function Home() {
  const slides = [slider1, slider2, slider3, slider4];
  const [activeSlide, setActiveSlide] = useState(0);
  const [imageRatios, setImageRatios] = useState({});
  const [sliderRatio, setSliderRatio] = useState('16 / 5');

  useEffect(() => {
    if (imageRatios[activeSlide]) {
      setSliderRatio(imageRatios[activeSlide]);
    }
  }, [activeSlide, imageRatios]);

  const handleSlideImageLoad = (event, index) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    if (naturalWidth && naturalHeight) {
      setImageRatios((current) => ({
        ...current,
        [index]: `${naturalWidth} / ${naturalHeight}`
      }));
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const features = [
    {
      icon: <FaIndustry />,
      title: 'Advanced Manufacturing',
      text: 'Modern manufacturing processes with precision and consistency.'
    },
    {
      icon: <FaAward />,
      title: 'Quality Excellence',
      text: 'Focused on delivering reliable and quality electrical products.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Trusted Solutions',
      text: 'Committed to building long-term relationships with customers.'
    },
    {
      icon: <FaLightbulb />,
      title: 'Innovation',
      text: 'Continuous improvement through technology and innovation.'
    }
  ];

  // COMPANY HIGHLIGHTS

  const highlights = [
    {
      icon: <FaIndustry />,
      title: 'Manufacturing',
      text: 'Focused on industrial wire manufacturing solutions.'
    },
    {
      icon: <FaAward />,
      title: 'Quality Focus',
      text: 'Commitment to product quality and consistency.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Reliability',
      text: 'Dependable products for industrial applications.'
    },
    {
      icon: <FaChartLine />,
      title: 'Continuous Growth',
      text: 'Improving processes through technology and innovation.'
    }
  ];

  // MANUFACTURING PROCESS

  const processes = [
    {
      number: '01',
      icon: <FaBoxes />,
      title: 'Material Selection',
      text: 'Selection of suitable raw materials according to product requirements.'
    },
    {
      number: '02',
      icon: <FaCogs />,
      title: 'Wire Processing',
      text: 'Processing and manufacturing with attention to precision and consistency.'
    },
    {
      number: '03',
      icon: <FaClipboardCheck />,
      title: 'Quality Inspection',
      text: 'Inspection of product quality and specifications.'
    },
    {
      number: '04',
      icon: <FaTruck />,
      title: 'Packaging & Dispatch',
      text: 'Careful packaging and preparation for product delivery.'
    }
  ];

  // QUALITY ASSURANCE

  const qualityPoints = [
    {
      icon: <FaMicroscope />,
      title: 'Product Inspection',
      text: 'Attention to product specifications and quality requirements.'
    },
    {
      icon: <FaCertificate />,
      title: 'Quality Standards',
      text: 'Focus on maintaining consistent product quality.'
    },
    {
      icon: <FaTools />,
      title: 'Process Monitoring',
      text: 'Focus on manufacturing precision and process improvement.'
    },
    {
      icon: <FaCheckCircle />,
      title: 'Customer Satisfaction',
      text: 'Committed to dependable products and customer support.'
    }
  ];

  return (
    <>
      <div className="home">

        {/* HERO IMAGE SLIDER */}

        <section className="hero-section" style={{ aspectRatio: sliderRatio }}>
          <div className="hero-slider">
            {slides.map((image, index) => (
              <div
                className={`hero-slide ${activeSlide === index ? 'active' : ''}`}
                key={index}
                aria-hidden={activeSlide !== index}
              >
                <img
                  src={image}
                  alt={`Artsum Infratech banner ${index + 1}`}
                  className="hero-slide-image"
                  onLoad={(event) => handleSlideImageLoad(event, index)}
                />
              </div>
            ))}

            <button
              type="button"
              className="hero-slider-arrow hero-slider-prev"
              onClick={showPreviousSlide}
              aria-label="Previous slide"
            >
              &#10094;
            </button>

            <button
              type="button"
              className="hero-slider-arrow hero-slider-next"
              onClick={showNextSlide}
              aria-label="Next slide"
            >
              &#10095;
            </button>

            <div className="hero-slider-dots">
              {slides.map((_, index) => (
                <button
                  type="button"
                  key={index}
                  className={`hero-slider-dot ${activeSlide === index ? 'active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeSlide === index ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT US SECTION */}

        <section className="about-section">
          <div className="container">

            <div className="row align-items-center g-5">

              {/* LEFT IMAGE */}

              <div className="col-lg-6">
                <div className="about-image-wrapper">

                  <div className="about-image-bg"></div>

                  <img
                    src={copperImage}
                    alt="Copper Winding Wire"
                    className="about-image"
                  />

                  {/* <div className="experience-card">
                    <FaIndustry />

                    <div>
                      <h5>Quality First</h5>
                      <p>Precision & Excellence</p>
                    </div>
                  </div> */}

                </div>
              </div>


              {/* RIGHT CONTENT */}

              <div className="col-lg-6">

                <div className="about-content">

                  <span className="about-tag">
                    <span></span> ABOUT OUR COMPANY
                  </span>

                  <h2>
                    Powering Industries
                    <span> With Excellence</span>
                  </h2>

                  <p className="about-description">
                    Artsum Infratech Private Limited is committed to
                    delivering quality-focused electrical winding wire
                    solutions. We emphasize precision, product quality,
                    innovation and customer satisfaction.
                  </p>

                  <p className="about-description">
                    With a focus on modern manufacturing practices and
                    dependable solutions, we aim to support industrial
                    applications through consistent quality and service.
                  </p>

                  <div className="about-points">

                    <div>
                      <FaCheckCircle />
                      Quality-Focused Products
                    </div>

                    <div>
                      <FaCheckCircle />
                      Precision Manufacturing
                    </div>

                    <div>
                      <FaCheckCircle />
                      Customer-Centric Approach
                    </div>

                    <div>
                      <FaCheckCircle />
                      Continuous Innovation
                    </div>

                  </div>

                  <a href="/about" className="about-btn">
                    Discover More <FaArrowRight />
                  </a>

                </div>
              </div>

            </div>


            {/* WHY CHOOSE US */}

            <div className="features-section py-5 px-3 px-md-4 px-lg-5">

              <div className="text-center mb-4 mb-lg-5">

                <span className="about-tag">
                  WHY CHOOSE US
                </span>

                <h2 className="fw-bold mt-2 mb-2">
                  What Makes Us Different
                </h2>

              </div>

              <div className="container-fluid px-0">

                <div className="row g-3 g-md-4">

                  {features.map((item, index) => (

                    <div
                      className="col-12 col-sm-6 col-lg-3"
                      key={index}
                    >

                      <div className="feature-card">

                        <div className="feature-icon">
                          {item.icon}
                        </div>

                        <h5>{item.title}</h5>

                        <p>{item.text}</p>

                      </div>

                    </div>

                  ))}

                </div>
              </div>

            </div>
{/* .....*/}

{/* OUR SOLUTIONS SECTION */}

<section className="solutions-section">
  <div className="container">
    <div className="solutions-heading text-center">
      <div className="solutions-kicker"><span></span> OUR PRODUCT RANGE <span></span></div>
      <h2>Our <span>Solutions</span></h2>
      <p>High-quality and reliable electrical solutions for diverse industrial applications.</p>
    </div>

    <div className="row g-4">
      <div className="col-12 col-lg-3">
        <div className="solution-card">
          <div className="solution-image-wrap">
            <img src={solarTransmission} alt="Solar Transmission" />
            <div className="solution-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" role="img"><circle cx="45" cy="13" r="7"/><path d="M45 1v5M45 20v5M33 13h5M52 13h6M36.5 4.5l3.5 3.5M50 18l3.5 3.5"/><path d="M8 27h39l6 25H3z"/><path d="M15 27l-3 25M27 27l-1 25M39 27l2 25M5 39h45M4 47h48"/><path d="M28 52v6M18 58h21"/></svg>
            </div>
          </div>
          <div className="solution-content">
            <h5>Solar Transmission</h5>
            <span className="solution-title-line"></span>
            <p>Reliable and efficient transmission solutions for solar power systems.</p>
            <a href="/products" className="solution-btn">Learn More <span>→</span></a>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-3">
        <div className="solution-card">
          <div className="solution-image-wrap">
            <img src={solarWaterPump} alt="Solar Water Pump" />
            <div className="solution-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" role="img"><path d="M11 24h42v22H11z"/><path d="M17 18h30v6H17zM17 46v5h30v-5M23 18v-5h18v5"/><circle cx="32" cy="35" r="9"/><path d="M32 26v18M23 35h18M7 29h4M53 29h4M7 41h4M53 41h4"/><path d="M27 51v5M37 51v5M22 56h20"/></svg>
            </div>
          </div>
          <div className="solution-content">
            <h5>Solar Water Pump</h5>
            <span className="solution-title-line"></span>
            <p>Energy-efficient solar pumping solutions for agriculture and water supply.</p>
            <a href="/products" className="solution-btn">Learn More <span>→</span></a>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-3">
        <div className="solution-card">
          <div className="solution-image-wrap">
            <img src={windingWire} alt="White Winding Wire" />
            <div className="solution-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" role="img"><ellipse cx="32" cy="13" rx="17" ry="6"/><path d="M15 13v37c0 4 8 7 17 7s17-3 17-7V13"/><ellipse cx="32" cy="50" rx="17" ry="7"/><path d="M15 22c0 4 8 7 17 7s17-3 17-7M15 40c0 4 8 7 17 7s17-3 17-7"/><ellipse cx="32" cy="13" rx="9" ry="3"/></svg>
            </div>
          </div>
          <div className="solution-content">
            <h5>Winding Wire</h5>
            <span className="solution-title-line"></span>
            <p>High-quality insulated winding wires for motors, transformers and electrical equipment.</p>
            <a href="/products" className="solution-btn">Learn More <span>→</span></a>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-3">
        <div className="solution-card">
          <div className="solution-image-wrap">
            <img src={armouredCable} alt="Armoured Cable" />
            <div className="solution-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" role="img"><circle cx="22" cy="22" r="10"/><circle cx="42" cy="22" r="10"/><circle cx="22" cy="42" r="10"/><circle cx="42" cy="42" r="10"/><circle cx="22" cy="22" r="4"/><circle cx="42" cy="22" r="4"/><circle cx="22" cy="42" r="4"/><circle cx="42" cy="42" r="4"/></svg>
            </div>
          </div>
          <div className="solution-content">
            <h5>Armoured Cable</h5>
            <span className="solution-title-line"></span>
            <p>Durable and safe armoured cables for industrial and heavy-duty applications.</p>
            <a href="/products" className="solution-btn">Learn More <span>→</span></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


{/* FULL WIDTH VIDEO SECTION */}

<section className="home-video-banner">

 <video
  className="home-banner-video"
  autoPlay
  muted
  loop
  playsInline
  preload="metadata"
>
  <source src={hero3} type="video/mp4" />
</video>

  <div className="home-video-overlay"></div>

  <div className="home-video-content">

    <span className="video-subtitle">
      ARTSUM INFRATECH
    </span>

    <h2>
      POWERING A SMARTER
      <span> TOMORROW</span>
    </h2>

    <p>
      Innovation in Electrical & Solar Solutions.
      Delivering Quality, Reliability and Excellence
      for a Sustainable Future.
    </p>

    <a href="/products" className="video-explore-btn">
      Explore Our Solutions →
    </a>

  </div>

</section>


          </div>
        </section>

        <section className="quality-section">

          <div className="container">

            <div className="row align-items-center g-5">

              <div className="col-lg-5">

                <div className="quality-content">

                  <span className="section-tag">
                    OUR COMMITMENT
                  </span>

                  <h2>
                    Quality Is at the
                    <span> Heart of Everything</span>
                  </h2>

                  <div className="heading-line"></div>

                  <p>
                    We believe that product quality, manufacturing
                    precision and customer satisfaction are essential
                    for building long-term business relationships.
                  </p>

                  <a href="/about" className="quality-btn">
                    Know More <FaArrowRight />
                  </a>

                </div>

              </div>

              <div className="col-lg-7">

                <div className="row g-3">

                  {qualityPoints.map((item, index) => (

                    <div className="col-6" key={index}>

                      <div className="quality-card">

                        <div className="quality-icon">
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

          </div>

        </section>
        <FAQSection />
  <EnquirySection/>

      </div>
      {/* ALL CSS */}

      <style>{`

        /* GLOBAL */

        .home {
          --green: #176b3a;
          --dark: #183b2b;
          --light: #258348;
          --accent: #80b85b;
          --soft: #eaf4eb;
          --text: #68756d;
          --border: #e1ece3;

          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
          background: #ffffff;
        }

        // .home * {
        //   box-sizing: border-box;
        // }


        /* HERO IMAGE SLIDER */

        .hero-section {
          width: 100%;
          height: auto;
          min-height: 0;
          position: relative;
          background: #08233d;
          overflow: hidden;
        }

        .hero-slider {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .hero-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.8s ease, visibility 0.8s ease;
        }

        .hero-slide.active {
          opacity: 1;
          visibility: visible;
          z-index: 1;
        }

        .hero-slide-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          object-position: center;
          background: #08233d;
        }

/* FULL WIDTH VIDEO BANNER */


/* FULL WIDTH CINEMATIC VIDEO BANNER */

.home-video-banner {
  position: relative;
  width: 100%;
  height: 520px;
  overflow: hidden;
  background: #061d38;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

/* VIDEO */

.home-banner-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: 0;
}

/* DARK BLUE OVERLAY */

.home-video-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
 background: linear-gradient(
  90deg,
  rgba(0, 70, 55, 0.92) 0%,
  rgba(0, 105, 85, 0.78) 50%,
  rgba(10, 45, 75, 0.55) 100%
);
}

/* VIDEO TEXT */

.home-video-content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1200px;
  margin: auto;
  padding: 40px;
  color: #ffffff;
}

.video-subtitle {
  color: #8bd65b;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.home-video-content h2 {
  font-size: clamp(32px, 4vw, 58px);
  font-weight: 900;
  line-height: 1.15;
  margin: 18px 0;
  color: #ffffff;
  text-transform: uppercase;
}

.home-video-content h2 span {
  color: #f6ca28;
}

.home-video-content p {
  font-size: 17px;
  line-height: 1.7;
  max-width: 620px;
  color: #e8f1ff;
  margin-bottom: 28px;
}

/* BUTTON */

.video-explore-btn {
  display: inline-block;
  padding: 13px 28px;
  background: #16833d;
  color: #ffffff;
  border-radius: 30px;
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.video-explore-btn:hover {
  background: #f2c529;
  color: #102b52;
  transform: translateY(-3px);
}

/* TABLET */

@media (max-width: 991px) {
  .home-video-banner {
    height: 420px;
  }

  .home-video-content {
    padding: 30px;
  }
}

/* MOBILE */

@media (max-width: 767px) {
  .home-video-banner {
    height: 280px;
    min-height: 280px;
    justify-content: center;
  }

  .home-banner-video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .home-video-content {
    padding: 12px;
    text-align: center;
  }

  .video-subtitle {
    font-size: 9px;
    letter-spacing: 1.5px;
  }

  .home-video-content h2 {
    font-size: 19px;
    line-height: 1.2;
    margin: 8px 0;
  }

  .home-video-content p {
    font-size: 10px;
    line-height: 1.4;
    margin-bottom: 12px;
  }

  .video-explore-btn {
    padding: 8px 15px;
    font-size: 10px;
  }
}

/* SMALL MOBILE */

@media (max-width: 380px) {
  .home-video-banner {
    height: 250px;
    min-height: 250px;
  }

  .home-video-content h2 {
    font-size: 17px;
  }
}


        .hero-slider-arrow {
          position: absolute;
          top: 50%;
          z-index: 2;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          border: 0;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.45);
          color: #fff;
          font-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.25s ease;
        }

        .hero-slider-arrow:hover {
          background: #176b3a;
        }

        .hero-slider-prev {
          left: 20px;
        }

        .hero-slider-next {
          right: 20px;
        }

        .hero-slider-dots {
          position: absolute;
          left: 50%;
          bottom: 22px;
          z-index: 2;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .hero-slider-dot {
          width: 11px;
          height: 11px;
          padding: 0;
          border: 1px solid #fff;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.55);
          cursor: pointer;
        }

        .hero-slider-dot.active {
          width: 28px;
          border-radius: 20px;
          background: #80b85b;
          border-color: #80b85b;
        }


        /* ABOUT SECTION */

        .about-section {
          padding: 100px 0 10px;
          background: #ffffff;
          overflow: hidden;
        }

        .about-image-wrapper {
          position: relative;
          padding: 20px 25px 35px 0;
        }

        .about-image-bg {
          position: absolute;
          top: 0;
          left: 35px;
          width: 85%;
          height: 90%;
          background: #e9f3e8;
          border-radius: 30px;
        }

        .about-image {
          position: relative;
          width: 100%;
          height: 440px;
          object-fit: contain;
          background: #f7f9f5;
          border-radius: 25px;
          z-index: 1;
          padding: 15px;
        }

        .experience-card {
          position: absolute;
          right: -5px;
          bottom: 0;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 15px;
          background: #176b3a;
          color: white;
          padding: 18px 24px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        }

        .experience-card > svg {
          font-size: 30px;
        }

        .experience-card h5 {
          margin: 0 0 4px;
          font-size: 16px;
          font-weight: 700;
        }

        .experience-card p {
          margin: 0;
          font-size: 12px;
          color: #e4f4e8;
        }


        /* ABOUT CONTENT */

        .about-tag {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #176b3a;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }

        .about-tag span {
          width: 28px;
          height: 3px;
          background: #80b85b;
          border-radius: 10px;
        }

        .about-content h2 {
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 800;
          line-height: 1.2;
          color: #183b2b;
          margin-bottom: 22px;
        }

        .about-content h2 span {
          display: block;
          color: #258348;
        }

        .about-description {
          color: #68756d;
          font-size: 15px;
          line-height: 1.9;
          margin-bottom: 14px;
        }

        .about-points {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 17px;
          margin: 28px 0;
        }

        .about-points div {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #294c37;
          font-size: 13px;
          font-weight: 600;
        }

        .about-points svg {
          color: #299653;
          flex-shrink: 0;
        }

        .about-btn {
          display: inline-flex;
          align-items: center;
          gap: 13px;
          background: #176b3a;
          color: white;
          padding: 15px 27px;
          border-radius: 7px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: 0.3s;
        }

        .about-btn:hover {
          background: #104d2b;
          color: white;
          transform: translateY(-3px);
        }


        /* WHY CHOOSE US */

        .features-section {
          margin-top: 110px;
          background: #ffffff;
          width: 100%;
          overflow: hidden;
        }

        .features-section h2 {
          color: #183b2b;
          font-size: clamp(23px, 3vw, 34px);
        }

        .feature-card {
          height: 100%;
          padding: 30px 24px;
          border: 1px solid #e1ece3;
          border-radius: 16px;
          background: #fff;
          transition: all 0.3s ease;
          box-shadow: 0 4px 18px rgba(0,60,30,0.04);
          min-height: 230px;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          border-color: #258348;
          box-shadow: 0 15px 35px rgba(23,107,58,0.10);
        }

        .feature-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #eaf4eb;
          color: #258348;
          font-size: 29px;
          margin-bottom: 22px;
        }

        .feature-card h5 {
          font-size: 17px;
          color: #183b2b;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .feature-card p {
          font-size: 14px;
          color: #748078;
          line-height: 1.8;
          margin: 0;
        }


        /* COMMON SECTION HEADING */

        .section-heading {
          max-width: 720px;
          margin: 0 auto 48px;
        }

        .section-tag {
          display: inline-block;
          color: #176b3a;
          background: #eaf4eb;
          border: 1px solid #d5e8d7;
          border-radius: 30px;
          padding: 8px 17px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 16px;
        }

        .section-heading h2 {
          color: #183b2b;
          font-size: clamp(27px, 3.5vw, 38px);
          font-weight: 800;
          line-height: 1.25;
          margin-bottom: 15px;
        }

        .section-heading h2 span {
          color: #258348;
        }

        .section-heading p {
          color: #68756d;
          font-size: 15px;
          line-height: 1.8;
          margin-bottom: 0;
        }

        .heading-line {
          width: 65px;
          height: 5px;
          border-radius: 10px;
          background: linear-gradient(90deg, #176b3a, #80b85b);
          margin: 20px auto 0;
        }


        /* COMPANY HIGHLIGHTS */

        .highlights-section {
          padding: 85px 0;
          background: #f7f9f5;
          border-top: 1px solid #e1ece3;
          border-bottom: 1px solid #e1ece3;
        }

        .highlight-card {
          height: 100%;
          background: #ffffff;
          border: 1px solid #e1ece3;
          border-radius: 18px;
          padding: 30px 22px;
          text-align: center;
          transition: all 0.3s ease;
          box-shadow: 0 5px 20px rgba(23,107,58,0.04);
        }

        .highlight-card:hover {
          transform: translateY(-8px);
          border-color: #258348;
          box-shadow: 0 15px 35px rgba(23,107,58,0.10);
        }

        .highlight-icon {
          width: 65px;
          height: 65px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: #eaf4eb;
          color: #258348;
          font-size: 27px;
          transition: 0.3s;
        }

        .highlight-card:hover .highlight-icon {
          background: #176b3a;
          color: #ffffff;
          transform: scale(1.06);
        }

        .highlight-card h4 {
          color: #183b2b;
          font-size: 17px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .highlight-card p {
          color: #68756d;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }


        /* MANUFACTURING PROCESS */

        .process-section {
          padding: 85px 0;
          background: #ffffff;
        }

        .process-card {
          position: relative;
          height: 100%;
          min-height: 255px;
          padding: 28px 20px;
          border: 1px solid #e1ece3;
          background: #ffffff;
          border-radius: 18px;
          text-align: center;
          box-shadow: 0 5px 20px rgba(23,107,58,0.04);
          transition: all 0.3s ease;
        }

        .process-card:hover {
          transform: translateY(-8px);
          border-color: #258348;
          box-shadow: 0 15px 35px rgba(23,107,58,0.10);
        }

/* OUR SOLUTIONS - PRODUCT RANGE CARDS */

.solutions-section {
  padding: 58px 0 65px;
  background: linear-gradient(180deg, #ffffff 0%, #f5fbf6 100%);
  position: relative;
  overflow: hidden;
}

.solutions-heading {
  margin-bottom: 38px;
}

.solutions-kicker {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 13px;
  color: #102b52;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 4px;
  margin-bottom: 8px;
}

.solutions-kicker span {
  width: 55px;
  height: 3px;
  border-radius: 5px;
  background: #38a923;
}

.solutions-heading h2 {
  color: #102b52;
  font-size: clamp(32px, 4vw, 52px);
  font-weight: 900;
  line-height: 1.1;
  margin: 0 0 12px;
}

.solutions-heading h2 span {
  color: #168b2b;
  position: relative;
}

.solutions-heading h2 span::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -5px;
  height: 5px;
  border-radius: 50%;
  background: #48b52b;
}

.solutions-heading p {
  color: #24364d;
  font-size: 16px;
  line-height: 1.6;
  margin: 17px 0 0;
}

.solution-card {
  height: 100%;
  background: #fff;
  border: 1px solid #e5efe7;
  border-radius: 23px;
  overflow: hidden;
  text-align: center;
  box-shadow: 0 9px 24px rgba(17, 88, 45, 0.10);
  transition: transform .3s ease, box-shadow .3s ease;
}

.solution-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 32px rgba(17, 88, 45, 0.17);
}

.solution-image-wrap {
  height: 245px;
  position: relative;
  overflow: visible;
  background: #f4f8f5;
}

.solution-image-wrap::after {
  content: "";
  position: absolute;
  left: -5%;
  bottom: -2px;
  width: 110%;
  height: 45px;
  background: #fff;
  border-top: 5px solid #49b526;
  border-radius: 50% 50% 0 0 / 75% 75% 0 0;
  transform: rotate(-1deg);
}

.solution-image-wrap img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.solution-icon {
  position: absolute;
  z-index: 2;
  left: 50%;
  bottom: -27px;
  transform: translateX(-50%);
  width: 76px;
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 6px solid #fff;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 4px #55b72d;
  color: #102b52;
  font-size: 34px;
  font-weight: 800;
}

.solution-icon svg {
  width: 43px;
  height: 43px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.solution-content {
  padding: 48px 18px 24px;
}

.solution-content h5 {
  color: #102b52;
  font-size: 21px;
  font-weight: 900;
  margin: 0 0 9px;
}

.solution-title-line {
  display: block;
  width: 65px;
  height: 4px;
  border-radius: 5px;
  background: #42ad27;
  margin: 0 auto 13px;
}

.solution-content p {
  color: #263343;
  font-size: 14px;
  line-height: 1.55;
  min-height: 66px;
  margin: 0 0 18px;
}

.solution-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-width: 165px;
  padding: 11px 20px;
  border: 0;
  border-radius: 30px;
  color: #fff;
  background: linear-gradient(90deg, #48bd12, #087c20);
  text-decoration: none;
  font-size: 14px;
  font-weight: 800;
  transition: .25s ease;
}

.solution-btn span {
  font-size: 19px;
  line-height: 1;
}

.solution-btn:hover {
  color: #fff;
  background: linear-gradient(90deg, #087c20, #48bd12);
  transform: translateY(-2px);
}

@media (max-width: 991px) {
  .solution-image-wrap { height: 230px; }
  .solution-content h5 { font-size: 19px; }
}

@media (max-width: 767px) {
  .solutions-section { padding: 38px 0 45px; }
  .solutions-heading { margin-bottom: 28px; }
  .solutions-kicker { font-size: 10px; letter-spacing: 2.5px; gap: 8px; }
  .solutions-kicker span { width: 30px; }
  .solutions-heading h2 { font-size: 34px; }
  .solutions-heading p { font-size: 13px; padding: 0 8px; }
  .solution-card { border-radius: 20px; }
  .solution-image-wrap { height: 250px; }
  .solution-icon { width: 68px; height: 68px; font-size: 30px; bottom: -24px; }
  .solution-content { padding: 43px 20px 22px; }
  .solution-content h5 { font-size: 20px; }
  .solution-content p { font-size: 13px; min-height: auto; }
  .solution-btn { min-width: 155px; font-size: 13px; }
}

.process-number {
          position: absolute;
          top: 14px;
          right: 17px;
          color: #dcece0;
          font-size: 32px;
          font-weight: 800;
        }

        .process-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eaf4eb;
          color: #258348;
          font-size: 27px;
          border-radius: 18px;
          margin: 10px auto 20px;
          transition: 0.3s;
        }

        .process-card:hover .process-icon {
          background: #176b3a;
          color: #ffffff;
        }

        .process-card h4 {
          color: #183b2b;
          font-size: 16px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .process-card p {
          color: #68756d;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .process-arrow {
          position: absolute;
          right: -16px;
          top: 48%;
          z-index: 2;
          width: 32px;
          height: 32px;
          background: #176b3a;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 12px;
        }


        /* QUALITY ASSURANCE */

        .quality-section {
          padding: 90px 0;
          background: #f7f9f5;
          border-top: 1px solid #e1ece3;
          border-bottom: 1px solid #e1ece3;
        }

        .quality-content h2 {
          font-size: clamp(29px, 3.5vw, 42px);
          line-height: 1.25;
          color: #183b2b;
          font-weight: 800;
          margin-bottom: 18px;
        }

        .quality-content h2 span {
          color: #258348;
        }

        .quality-content .heading-line {
          margin: 20px 0;
        }

        .quality-content p {
          color: #68756d;
          font-size: 15px;
          line-height: 1.9;
          margin-bottom: 25px;
        }

        .quality-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 25px;
          border-radius: 8px;
          background: #176b3a;
          color: #ffffff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: 0.3s;
        }

        .quality-btn:hover {
          background: #104d2b;
          color: #ffffff;
          transform: translateY(-3px);
        }

        .quality-card {
          height: 100%;
          min-height: 190px;
          padding: 25px 18px;
          background: #ffffff;
          border: 1px solid #e1ece3;
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .quality-card:hover {
          transform: translateY(-6px);
          border-color: #258348;
          box-shadow: 0 12px 28px rgba(23,107,58,0.09);
        }

        .quality-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: #eaf4eb;
          color: #258348;
          font-size: 21px;
          margin-bottom: 16px;
        }

        .quality-card h4 {
          font-size: 15px;
          font-weight: 800;
          color: #183b2b;
          margin-bottom: 9px;
        }

        .quality-card p {
          color: #68756d;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }


        /* RESPONSIVE */

        @media(max-width: 991px) {

          .about-section {
            padding: 70px 0;
          }

          .about-image {
            height: 380px;
          }

          .features-section {
            margin-top: 80px;
          }

          .process-arrow {
            display: none;
          }

        }


        @media(max-width: 767px) {

          .hero-section {
            width: 100%;
            height: 320px !important;
            min-height: 320px;
            aspect-ratio: auto !important;
            position: relative;
          }

          .hero-slider {
            width: 100%;
            height: 100%;
          }

          .hero-slide-image {
            width: 100%;
            height: 100%;
            object-fit: contain;
            object-position: center;
          }

          .hero-slider-arrow {
            width: 34px;
            height: 34px;
            font-size: 16px;
          }

          .hero-slider-prev {
            left: 10px;
          }

          .hero-slider-next {
            right: 10px;
          }

          .hero-slider-dots {
            bottom: 12px;
          }

          .about-section {
            padding: 55px 0;
          }

          .about-image-wrapper {
            padding: 10px 10px 30px 0;
          }

          .about-image {
            height: 300px;
          }

          .experience-card {
            right: 0;
            padding: 13px 16px;
          }

          .about-content {
            margin-top: 25px;
          }

          .about-content h2 {
            font-size: 32px;
          }

          .about-description {
            font-size: 14px;
          }

          .about-points {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .features-section {
            margin-top: 65px;
          }

          .feature-card {
            padding: 24px 20px;
          }

          .highlights-section,
          .process-section,
          .quality-section {
            padding: 55px 12px;
          }

          .section-heading {
            margin-bottom: 32px;
          }

          .section-heading p {
            font-size: 13px;
          }

          .highlight-card {
            padding: 23px 12px;
          }

          .highlight-icon {
            width: 52px;
            height: 52px;
            font-size: 22px;
          }

          .highlight-card h4 {
            font-size: 14px;
          }

          .highlight-card p {
            font-size: 12px;
          }

          .process-card {
            padding: 22px 12px;
            min-height: 245px;
          }

          .process-icon {
            width: 52px;
            height: 52px;
            font-size: 22px;
          }

          .process-card h4 {
            font-size: 14px;
          }

          .process-card p {
            font-size: 12px;
          }

          .process-number {
            font-size: 25px;
          }

          .quality-content {
            margin-bottom: 10px;
          }

          .quality-content h2 {
            font-size: 30px;
          }

          .quality-content p {
            font-size: 14px;
          }

          .quality-card {
            min-height: 190px;
            padding: 19px 12px;
          }

          .quality-card h4 {
            font-size: 13px;
          }

          .quality-card p {
            font-size: 11px;
          }

        }

      `}</style>

    </>
  );
}
