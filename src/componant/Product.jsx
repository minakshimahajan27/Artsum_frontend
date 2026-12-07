
import React from 'react';

import {
  FaArrowRight,
  FaArrowLeft,
  FaIndustry,
  FaUsers,
  FaCog,
  FaAward
} from 'react-icons/fa';

import enamelledWire from '../image/enamelled-wire.png';
import copperWire from '../image/copper-wire1.png';
import aluminiumWire from '../image/aluminium-wire.png';
import bondingWire from '../image/bonding-wire.png';
import factoryImage from '../image/factory.png';

export default function Product() {

  const products = [
    { name: 'Enamelled Winding Wire', image: enamelledWire },
    { name: 'Copper Winding Wire', image: copperWire },
    { name: 'Aluminium Winding Wire', image: aluminiumWire },
    { name: 'Bonding Wire', image: bondingWire }
  ];

  const stats = [
    { icon: <FaIndustry />, number: '10+', label: 'Years of Experience' },
    { icon: <FaUsers />, number: '500+', label: 'Happy Customers' },
    { icon: <FaCog />, number: '50+', label: 'Product Variants' },
    { icon: <FaAward />, number: 'ISO', label: 'Certified Quality' }
  ];

  return (
    <div className="w-100">

      {/* OUR PRODUCTS SECTION */}

      <section
        className="position-relative py-4 overflow-hidden"
        style={{
          background: 'linear-gradient(120deg, #ffffff, #f7fcf8)'
        }}
      >

        <div className="container-fluid px-3 px-lg-5">

          {/* HEADING */}

          <div className="text-center mb-3">

            <span
              className="about-tag"
            >
              OUR PRODUCTS
            </span>

            <h2
            className="fw-bold mt-2 mb-2"
            style={{
              color: '#073c2b',
              fontSize: 'clamp(23px, 3vw, 34px)'
            }}
          >
              Explore Our Product Range
            </h2>

            <p className="text-secondary mb-0" style={{ fontSize: '12px' }}>
              High-quality, reliable and performance-driven electrical
              products for diverse industrial and commercial applications.
            </p>

          </div>


          {/* PRODUCT CARDS */}

          <div className="position-relative px-lg-4">

            <div className="row g-2 g-md-3">

              {products.map((product, index) => (

                <div className="col-6 col-lg-3" key={index}>

                  <div
                    className="h-100 rounded-4 overflow-hidden bg-white"
                    style={{
                      border: '1px solid #e8eee9',
                      boxShadow: '0 4px 12px rgba(0,60,30,0.08)'
                    }}
                  >

                    <div
                      className="d-flex align-items-center justify-content-center"
                      style={{ height: '105px', padding: '8px' }}
                    >

                      <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain'
                        }}
                      />

                    </div>

                    <div
                      className="d-flex align-items-center justify-content-between mx-2 mb-2 px-2 py-2 rounded-3"
                      style={{ background: '#f1f8f2' }}
                    >

                      <span
                        className="fw-bold"
                        style={{
                          color: '#073c2b',
                          fontSize: 'clamp(10px, 1vw, 13px)'
                        }}
                      >
                        {product.name}
                      </span>

                      <a
                        href="/products"
                        className="rounded-circle d-flex align-items-center justify-content-center text-white flex-shrink-0 ms-1"
                        style={{
                          width: '27px',
                          height: '27px',
                          background: '#087b42',
                          textDecoration: 'none'
                        }}
                        aria-label={`View ${product.name}`}
                      >
                        <FaArrowRight size={12} />
                      </a>

                    </div>

                  </div>

                </div>

              ))}

            </div>


            {/* SIDE ARROWS */}

            <button
              type="button"
              className="d-none d-lg-flex align-items-center justify-content-center position-absolute top-50 start-0 translate-middle-y rounded-circle border-0 text-white"
              aria-label="Previous products"
              style={{
                width: '30px',
                height: '30px',
                background: '#087b42'
              }}
            >
              <FaArrowLeft size={13} />
            </button>

            <button
              type="button"
              className="d-none d-lg-flex align-items-center justify-content-center position-absolute top-50 end-0 translate-middle-y rounded-circle border-0 text-white"
              aria-label="Next products"
              style={{
                width: '30px',
                height: '30px',
                background: '#087b42'
              }}
            >
              <FaArrowRight size={13} />
            </button>

          </div>


          {/* SLIDER DOTS */}

          <div className="d-flex justify-content-center gap-2 mt-3">

            {[0, 1, 2, 3].map((item) => (

              <span
                key={item}
                className="rounded-circle"
                style={{
                  width: '7px',
                  height: '7px',
                  background: item === 0 ? '#087b42' : '#cfd7d1'
                }}
              />

            ))}

          </div>

        </div>

      </section>


      {/* OUR CAPABILITIES SECTION */}



<section
  className="position-relative overflow-hidden w-100"
  style={{
    background: '#00432d',
    color: '#fff',
    marginTop: '80px'
  }}
>

  <div className="container-fluid p-0">

    <div className="row g-0 align-items-stretch">

      {/* LEFT GREEN CONTENT */}

      <div
        className="col-12 col-lg-7 position-relative d-flex"
        style={{
          background: 'linear-gradient(110deg, #003c2b, #00643e)',
          zIndex: 2
        }}
      >

        <div
          className="w-100 d-flex flex-column justify-content-center px-3 px-sm-4 px-md-5 py-5"
          style={{
            minHeight: 'clamp(350px, 42vw, 600px)'
          }}
        >

          {/* HEADING */}

          <span
            className="fw-bold text-uppercase mb-3"
            style={{
              color: '#b8ed35',
              letterSpacing: '3px',
              fontSize: 'clamp(11px, 1.2vw, 15px)'
            }}
          >
            OUR CAPABILITIES
          </span>

          <h2
            className="fw-bold mb-3"
            style={{
              fontSize: 'clamp(23px, 3vw, 40px)',
              color: '#fff',
              lineHeight: 1.3
            }}
          >
            From Material to Reliable Solutions
          </h2>

          <p
            className="mb-4"
            style={{
              color: '#e1eee6',
              fontSize: 'clamp(12px, 1.2vw, 16px)',
              lineHeight: 1.8,
              maxWidth: '750px'
            }}
          >
            Equipped with advanced machinery, skilled expertise and
            a quality-driven process, we deliver precise and consistent
            winding solutions.
          </p>


          {/* STATISTICS */}

          <div className="row g-3 g-md-4">

            {stats.map((item, index) => (

              <div
                className="col-6 col-md-3"
                key={index}
              >

                <div className="d-flex align-items-center gap-2 h-100">

                  {/* ICON */}

                  <span
                    className="flex-shrink-0"
                    style={{
                      color: '#65d51d',
                      fontSize: 'clamp(23px, 2.5vw, 38px)',
                      display: 'flex'
                    }}
                  >
                    {item.icon}
                  </span>

                  {/* TEXT */}

                  <div>

                    <h3
                      className="fw-bold mb-1"
                      style={{
                        fontSize: 'clamp(19px, 2.5vw, 32px)',
                        color: '#fff'
                      }}
                    >
                      {item.number}
                    </h3>

                    <small
                      style={{
                        fontSize: 'clamp(9px, 0.9vw, 12px)',
                        color: '#e0eee6',
                        lineHeight: 1.4,
                        display: 'block'
                      }}
                    >
                      {item.label}
                    </small>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>


        {/* DIAGONAL GREEN DIVIDER - DESKTOP ONLY */}

        <div
          className="d-none d-lg-block position-absolute top-0"
          style={{
            right: '-28px',
            width: '55px',
            height: '100%',
            background: '#62ce29',
            clipPath: 'polygon(48% 0, 100% 0, 52% 100%, 0 100%)',
            zIndex: 3,
            pointerEvents: 'none'
          }}
        />

      </div>


      {/* RIGHT FACTORY IMAGE */}

      <div
        className="col-12 col-lg-5 p-0"
        style={{
          minHeight: 'clamp(220px, 35vw, 600px)'
        }}
      >

        <img
          src={factoryImage}
          alt="Artsum Infratech Manufacturing Factory"
          className="w-100 h-100"
          style={{
            minHeight: 'clamp(220px, 35vw, 600px)',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block'
          }}
        />

      </div>

    </div>

  </div>

</section>


    </div>
  );
}
