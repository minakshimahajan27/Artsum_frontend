


import React from 'react';
import heroVideo from '../image/hero1.mp4';
import copperImage from '../image/company.png';

import {
  FaIndustry,
  FaAward,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaLightbulb
} from 'react-icons/fa';
import Product from './Product';
import Industries from './Industries';


export default function Home() {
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

  return (
    <>
    <div className="home">

      {/* HERO VIDEO */}
      <section className="hero-section">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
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

                <div className="experience-card">
                  <FaIndustry />
                  <div>
                    <h5>Quality First</h5>
                    <p>Precision & Excellence</p>
                  </div>
                </div>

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


          {/* FEATURES */}

         <div
              className="features-section py-5 px-3 px-md-4 px-lg-5"
             style={{
               background: '#ffffff',
             width: '100%',
              overflow: 'hidden'
           }}
         >

  {/* SECTION HEADING */}

  <div className="text-center mb-4 mb-lg-5">

    <span
      className="about-tag"
     
    >
      WHY CHOOSE US
    </span>

   <h2
            className="fw-bold mt-2 mb-2"
            style={{
              color: '#073c2b',
              fontSize: 'clamp(23px, 3vw, 34px)'
            }}
          >
      What Makes Us Different
    </h2>

  </div>


  {/* FEATURE CARDS */}

  <div className="container-fluid px-0">

    <div className="row g-3 g-md-4">

      {features.map((item, index) => (

        <div
          className="col-12 col-sm-6 col-lg-3"
          key={index}
        >

          <div
            className="h-100 p-4 rounded-4"
            style={{
              background: '#ffffff',
              border: '1px solid #e1ece3',
              boxShadow: '0 4px 18px rgba(0,60,30,0.04)',
              minHeight: '230px',
              transition: 'all 0.3s ease'
            }}
          >

            {/* FEATURE ICON */}

            <div
              className="d-flex align-items-center justify-content-center rounded-4 mb-4"
              style={{
                width: '65px',
                height: '65px',
                background: '#eaf5ec',
                color: '#21864b',
                fontSize: '29px'
              }}
            >
              {item.icon}
            </div>


            {/* FEATURE TITLE */}

            <h5
              className="fw-bold mb-3"
              style={{
                color: '#073c2b',
                fontSize: 'clamp(16px, 1.3vw, 20px)'
              }}
            >
              {item.title}
            </h5>


            {/* FEATURE DESCRIPTION */}

            <p
              className="mb-0"
              style={{
                color: '#718096',
                fontSize: '14px',
                lineHeight: 1.9
              }}
            >
              {item.text}
            </p>

          </div>

        </div>

      ))}

    </div>

  </div>

</div>


        </div>
      </section>


      {/* CSS */}
      <style>{`

        .hero-section {
          width: 100%;
          height: 100vh;
          min-height: 500px;
          overflow: hidden;
          position: relative;
          background: #f5f5f5;
        }

        .hero-video {
          width: 100%;
          height: 80%;
          object-fit: cover;
          object-position: center;
          display: block;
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

        /* FEATURES */

        .features-section {
          margin-top: 110px;
        }

        .features-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .features-heading span {
          color: #258348;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .features-heading h3 {
          color: #183b2b;
          font-size: 34px;
          font-weight: 800;
          margin-top: 12px;
        }

        .feature-card {
          height: 100%;
          padding: 30px 24px;
          border: 1px solid #e7eee8;
          border-radius: 16px;
          background: #fff;
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          border-color: #258348;
          box-shadow: 0 15px 35px rgba(23,107,58,0.10);
        }

        .feature-icon {
          width: 58px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: #eaf4eb;
          color: #258348;
          font-size: 24px;
          margin-bottom: 22px;
        }

        .feature-card h5 {
          font-size: 17px;
          color: #183b2b;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .feature-card p {
          font-size: 13px;
          color: #748078;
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
        }

        @media(max-width: 767px) {
          .hero-section {
            height: 55vh;
            min-height: 300px;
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

          .features-heading h3 {
            font-size: 27px;
          }

          .feature-card {
            padding: 24px 20px;
          }
        }

      `}</style>

    </div>
    <Product/>
    <Industries/>
   </>
  );
}
