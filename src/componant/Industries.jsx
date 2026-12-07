
import React from 'react';

import {FaCogs, FaBolt,FaWater,FaIndustry,FaTv,FaTools} from 'react-icons/fa';

export default function Industries() {

  const industries = [
    {
      name: 'Electric Motors',
      icon: <FaCogs />
    },
    {
      name: 'Transformers',
      icon: <FaBolt />
    },
    {
      name: 'Pumps',
      icon: <FaWater />
    },
    {
      name: 'Generators',
      icon: <FaIndustry />
    },
    {
      name: 'Home Appliances',
      icon: <FaTv />
    },
    {
      name: 'Industrial Equipment',
      icon: <FaTools />
    }
  ];

  return (

    <section
      className="py-4 py-lg-5"
      style={{
        background: 'linear-gradient(120deg, #ffffff, #f7fcf8)'
        ,marginTop:'80px'
      }}
    >

      <div className="container-fluid px-3 px-lg-5">

        {/* SECTION HEADING */}

        <div className="text-center mb-4">

          <span
            className="about-tag"
            
          >
            INDUSTRIES WE SERVE
          </span>

          <h2
            className="fw-bold mt-2 mb-2"
            style={{
              color: '#073c2b',
              fontSize: 'clamp(23px, 3vw, 34px)'
            }}
          >
            Powering Multiple Industries
          </h2>

          <p
            className="text-secondary mb-0"
            style={{ fontSize: '13px' }}
          >
            Our winding wire solutions are trusted by a wide range of industries.
          </p>

        </div>


        {/* INDUSTRY CARDS */}

        <div className="row g-2 g-md-3 justify-content-center">

          {industries.map((industry, index) => (

            <div
              className="col-6 col-md-4 col-lg-2"
              key={index}
            >

              <div
                className="h-100 rounded-4 d-flex flex-column align-items-center justify-content-center text-center p-3"
                style={{
                  background: 'linear-gradient(135deg, #f0f8f0, #eaf4eb)',
                  border: '1px solid #edf4ed',
                  minHeight: '110px',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
              >

                {/* ICON */}

                <div
                  className="mb-2"
                  style={{
                    color: '#087b42',
                    fontSize: '30px'
                  }}
                >
                  {industry.icon}
                </div>


                {/* INDUSTRY NAME */}

                <h6
                  className="fw-bold mb-0"
                  style={{
                    color: '#073c2b',
                    fontSize: 'clamp(11px, 1vw, 14px)'
                  }}
                >
                  {industry.name}
                </h6>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
}
