
import React from 'react';
import logo from '../image/logo.png';

import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPaperPlane
} from 'react-icons/fa';

export default function Navbar() {

  return (
    <>

      {/* TOP CONTACT BAR */}
      <div
        className="text-white py-2"
        style={{
          background: 'linear-gradient(110deg, #003d20, #006b35, #00451f'
        }}
      >
        <div className="container-fluid px-3 px-lg-5">

          <div className="row align-items-center">

            {/* CONTACT DETAILS */}
            <div className="col-12 col-lg-9">

              <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2 gap-md-4">

                <div className="d-flex align-items-center gap-2">
                  <FaMapMarkerAlt />
                  <span style={{ fontSize: '13px' }}>
                    Plot no. A 26/1 Nice area MIDC Satpur Nashik 422007
                  </span>
                </div>

                <span className="d-none d-md-block opacity-50">|</span>

                <a
                  href="mailto:artsuminfra@gmail.com"
                  className="text-white text-decoration-none d-flex align-items-center gap-2"
                  style={{ fontSize: '13px' }}
                >
                  <FaEnvelope />
                  artsuminfra@gmail.com
                </a>

              </div>

            </div>

            {/* SOCIAL ICONS */}
            <div className="col-lg-3 d-none d-lg-flex justify-content-end">

              <div className="d-flex align-items-center gap-4">

                <a href="#" className="text-white">
                  <FaLinkedinIn />
                </a>

                <a href="#" className="text-white">
                  <FaFacebookF />
                </a>

                <a href="#" className="text-white">
                  <FaInstagram />
                </a>

                <a href="#" className="text-white">
                  <FaYoutube />
                </a>

              </div>

            </div>

          </div>

        </div>
      </div>


      {/* MAIN NAVBAR */}
<nav
  className="navbar navbar-expand-lg py-2 py-lg-3"
  style={{
    position: 'sticky',
    top: '0',
    left: '0',
    width: '100%',
    zIndex: 9999,
    background: 'rgba(255, 255, 255, 0.72)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
    borderBottom: '1px solid rgba(255,255,255,0.4)',
    transition: 'all 0.3s ease'
  }}
>

        <div className="container-fluid px-3 px-lg-5">

          {/* LOGO */}
          <a className="navbar-brand p-0 m-0" href="/">

            <img
              src={logo}
              alt="Artsum Infratech"
              className="img-fluid"
              style={{
                width: 'clamp(125px, 16vw, 195px)',
                height: '75px',
                objectFit: 'contain'
              }}
            />

          </a>


          {/* MOBILE TOGGLE */}
          <button
            className="navbar-toggler shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#artsumNavbar"
            aria-controls="artsumNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
            style={{
              border: 'None',
              padding: '7px 10px'
            }}
          >

            <span className="navbar-toggler-icon"></span>

          </button>


          {/* NAVIGATION LINKS */}
          <div
            className="collapse navbar-collapse"
            id="artsumNavbar"
          >

            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2 gap-xl-3 pt-3 pt-lg-0">

              {/* HOME */}
              <li className="nav-item">

                <a
                  href="/"
                  className="nav-link fw-bold px-lg-2"
                  style={{ color: '#087a3b' }}
                >
                  Home
                </a>

              </li>


              {/* ABOUT US */}
              <li className="nav-item dropdown">

                <a
                  href="#"
                  className="nav-link dropdown-toggle fw-semibold px-lg-2"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ color: '#142b43' }}
                >
                  About Us
                </a>

                <ul className="dropdown-menu border-0 shadow rounded-3 mt-lg-3">

                  <li>
                    <a className="dropdown-item py-2" href="/about">
                      About Company
                    </a>
                  </li>

                  <li>
                    <a className="dropdown-item py-2" href="/mission">
                      Our Mission
                    </a>
                  </li>

                  <li>
                    <a className="dropdown-item py-2" href="/vision">
                      Our Vision
                    </a>
                  </li>

                </ul>

              </li>


              {/* PRODUCTS */}
              <li className="nav-item dropdown">

                <a
                  href="#"
                  className="nav-link dropdown-toggle fw-semibold px-lg-2"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ color: '#142b43' }}
                >
                  Products
                </a>

                <ul className="dropdown-menu border-0 shadow rounded-3 mt-lg-3">

                  <li>
                    <a
                      className="dropdown-item py-2"
                      href="/products/winding-wire"
                    >
                      4 Winding Wire
                    </a>
                  </li>

                  <li>
                    <a
                      className="dropdown-item py-2"
                      href="/products/all-product"
                    >
                      All Products
                    </a>
                  </li>

                </ul>

              </li>


              {/* SOLUTIONS */}
              <li className="nav-item">
                <a
                  href="/solutions"
                  className="nav-link fw-semibold px-lg-2"
                  style={{ color: '#142b43' }}
                >
                  Solutions
                </a>
              </li>


              {/* QUALITY */}
              <li className="nav-item">
                <a
                  href="/quality"
                  className="nav-link fw-semibold px-lg-2"
                  style={{ color: '#142b43' }}
                >
                  Quality
                </a>
              </li>


              {/* CAREERS */}
              <li className="nav-item">
                <a
                  href="/careers"
                  className="nav-link fw-semibold px-lg-2"
                  style={{ color: '#142b43' }}
                >
                  Careers
                </a>
              </li>


              {/* CONTACT */}
              <li className="nav-item">
                <a
                  href="/contact"
                  className="nav-link fw-semibold px-lg-2"
                  style={{ color: '#142b43' }}
                >
                  Contact Us
                </a>
              </li>


              {/* GET A QUOTE */}
              <li className="nav-item ms-lg-2 mt-2 mt-lg-0 pb-2 pb-lg-0">

                <a
                  href="/contact"
                  className="btn text-white rounded-pill fw-semibold d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2"
                  style={{
                    background: 'linear-gradient(110deg, #48b52b, #00652e)',
                    border: 'none',
                    fontSize: '14px',
                    boxShadow: '0 4px 12px rgba(0,100,45,0.20)',
                    whiteSpace: 'nowrap'
                  }}
                >

                  <FaPaperPlane />
                  Get a Quote

                </a>

              </li>

            </ul>

          </div>

        </div>

      </nav>

    </>
  );
}
