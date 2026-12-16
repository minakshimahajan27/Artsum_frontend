
// import React from 'react'
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaYoutube,
//   FaMapMarkerAlt,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaArrowRight,
//   FaArrowUp,
//   FaBolt,
//   FaCheckCircle
// } from 'react-icons/fa'
// import logo from '../image/logo.png'

// export default function Footer() {

//   const quickLinks = [
//     'Home',
//     'About Us',
//     'Our Products',
//     'Industries',
//     'Our Quality',
//     'Contact Us'
//   ]

// const products = [
//   {
//     name: "Solar Transmission",
//     path: "/products/solar-transmission"
//   },
//   {
//     name: "Solar Water Pump",
//     path: "/products/solar-water-pump"
//   },
//   {
//     name: "Winding Wire",
//     path: "/products/winding-wire"
//   },
//   {
//     name: "Armoured Cable",
//     path: "/products/armoured-cable"
//   }
// ];
//   const socialLinks = [
//     { icon: <FaFacebookF />, link: '#', label: 'Facebook' },
//     { icon: <FaInstagram />, link: '#', label: 'Instagram' },
//     { icon: <FaLinkedinIn />, link: '#', label: 'LinkedIn' },
//     { icon: <FaYoutube />, link: '#', label: 'YouTube' }
//   ]

//   const linkStyle = {
//     color: '#c3d8ce',
//     textDecoration: 'none',
//     fontSize: '14px',
//     transition: '0.3s'
//   }

//   return (
//     <footer style={{
//       background: '#002f22',
//       color: '#fff',
//       fontFamily: 'Arial, sans-serif',
//       position: 'relative',
//       overflow: 'hidden'
//     }}>

//       {/* Decorative Top Line */}
//       <div style={{
//         height: '5px',
//         background: 'linear-gradient(90deg,#62ce29,#b8ed35,#62ce29)'
//       }} />

 

//       {/* Main Footer */}
//       <div className="container py-5">
//         <div className="row g-5">

//           {/* Company */}
//           <div className="col-lg-4 col-md-6">
//             <div className="mb-4">
//               <img
//                 src={logo}
//                 alt="Artsum Infratech"
//                 style={{
//                   width: '105px',
//                   maxWidth: '80%',
//                   background: '#fff',
//                   padding: '9px 13px',
//                   borderRadius: '10px'
//                 }}
//               />
//             </div>

//             <p style={{
//               color: '#b8cec2',
//               fontSize: '14px',
//               lineHeight: '1.9',
//               maxWidth: '350px'
//             }}>
//               Artsum Infratech is committed to delivering
//               dependable winding wire solutions with a focus
//               on quality, precision, innovation and customer
//               satisfaction.
//             </p>

//             <div className="d-flex flex-wrap gap-2 mt-4">
//               {socialLinks.map((item, index) => (
//                 <a
//                   key={index}
//                   href={item.link}
//                   aria-label={item.label}
//                   target="_blank"
//                   rel="noreferrer"
//                   style={{
//                     width: '42px',
//                     height: '42px',
//                     border: '1px solid #34745a',
//                     background: '#084b34',
//                     color: '#b8ed35',
//                     borderRadius: '50%',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     textDecoration: 'none',
//                     fontSize: '16px'
//                   }}
//                 >
//                   {item.icon}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div className="col-lg-2 col-md-6">
//             <h5 className="fw-bold mb-4"
//               style={{ color: '#b8ed35' }}>
//               Quick Links
//             </h5>

//             {quickLinks.map((item, index) => (
//               <a
//                 href={
//                   item === 'Home' ? '/' :
//                   item === 'About Us' ? '/about' :
//                   item === 'Our Products' ? '/products/all-product' :
//                   item === 'Our Quality' ? '/quality' : '/contact'
//                 }
//                 key={index}
//                 className="d-flex align-items-center gap-2 mb-3"
//                 style={linkStyle}
//               >
//                 <FaArrowRight size={10}
//                   style={{ color: '#8de52d' }} />
//                 {item}
//               </a>
//             ))}
//           </div>

//           {/* Products */}
//           <div className="col-lg-3 col-md-6">
//             <h5 className="fw-bold mb-4"
//               style={{ color: '#b8ed35' }}>
//               Our Products
//             </h5>

//             {products.map((item, index) => (
//               <a
//                 href="/products"
//                 key={index}
//                 className="d-flex align-items-center gap-2 mb-3"
//                 style={linkStyle}
//               >
//                 <FaCheckCircle size={12}
//                   style={{ color: '#8de52d' }} />
//                 {item}
//               </a>
//             ))}
//           </div>

//           {/* Contact */}
//           <div className="col-lg-3 col-md-6">
//             <h5 className="fw-bold mb-4"
//               style={{ color: '#b8ed35' }}>
//               Contact Us
//             </h5>

//             <div className="d-flex gap-3 mb-4">
//               <FaMapMarkerAlt
//                 style={{ color: '#b8ed35', marginTop: '5px' }} />
//               <span style={{
//                 color: '#c3d8ce',
//                 fontSize: '14px',
//                 lineHeight: '1.8'
//               }}>
//                Plot No. A 26/1, Nice Area, MIDC Satpur, Nashik – 422007.
//               </span>
//             </div>

//             <div className="d-flex gap-3 mb-4">
//               <FaPhoneAlt
//                 style={{ color: '#b8ed35', marginTop: '5px' }} />
//               <a href="tel:+910000000000"
//                 style={linkStyle}>
//                 +91 XXXXX XXXXX
//               </a>
//             </div>

//             <div className="d-flex gap-3 mb-4">
//               <FaEnvelope
//                 style={{ color: '#b8ed35', marginTop: '5px' }} />
//               <a href="mailto:artsuminfra@gmail.com"
//                 style={linkStyle}>
//                artsuminfra@gmail.com
//               </a>
//             </div>

//             <div className="d-flex align-items-center gap-2 mt-3"
//               style={{ color: '#b8ed35', fontSize: '13px' }}>
//               <FaBolt />
//               Quality. Precision. Reliability.
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div style={{
//         background: '#00251b',
//         borderTop: '1px solid rgba(255,255,255,0.12)'
//       }}>
//         <div className="container py-4">
//           <div className="row align-items-center text-center g-3">

//             <div className="col-lg-5 text-lg-start">
//               <p className="mb-0"
//                 style={{ color: '#b7c9bf', fontSize: '13px' }}>
//                 © {new Date().getFullYear()} Artsum Infratech.
//                 All Rights Reserved.
//               </p>
//             </div>

//             <div className="col-lg-4">
//               <p className="mb-0"
//                 style={{ color: '#b7c9bf', fontSize: '13px' }}>
//                 Designed for Quality. Built for Trust.
//               </p>
//             </div>

//             <div className="col-lg-3 text-lg-end">
//               <p className="mb-0"
//                 style={{ fontSize: '13px', color: '#c3d8ce' }}>
//                 Developed By{' '}
//                 <span style={{
//                   color: '#b8ed35',
//                   fontWeight: '700'
//                 }}>
//                   Minakshi Mahajan
//                 </span>
//               </p>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Back To Top */}
//       <button
//         onClick={() => window.scrollTo({
//           top: 0,
//           behavior: 'smooth'
//         })}
//         aria-label="Back to top"
//         style={{
//           position: 'fixed',
//           right: '20px',
//           bottom: '22px',
//           width: '45px',
//           height: '45px',
//           borderRadius: '50%',
//           border: 'none',
//           background: '#b8ed35',
//           color: '#003c2b',
//           fontSize: '17px',
//           zIndex: 999,
//           boxShadow: '0 5px 18px rgba(0,0,0,0.2)',
//           cursor: 'pointer'
//         }}
//       >
//         <FaArrowUp />
//       </button>

//     </footer>
//   )
// }

import React from 'react'
import { Link } from 'react-router-dom'

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
  FaArrowUp,
  FaBolt,
  FaCheckCircle
} from 'react-icons/fa'

import logo from '../image/logo.png'

export default function Footer() {

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Products', path: '/products/all-product' },
    { name: 'Industries', path: '/solutions' },
    { name: 'Our Quality', path: '/quality' },
    { name: 'Career', path: '/career' },
    { name: 'Contact Us', path: '/contact' }
  ]

  const products = [
    {
      name: 'Solar Transmission',
      path: '/products/solar-transmission'
    },
    {
      name: 'Solar Water Pump',
      path: '/products/solar-water-pump'
    },
    {
      name: 'Winding Wire',
      path: '/products/winding-wire'
    },
    {
      name: 'Armoured Cable',
      path: '/products/armoured-cable'
    }
  ]

  
const socialLinks = [
  {
    icon: <FaFacebookF />,
    link: 'https://www.facebook.com/profile.php?id=61578202796716',
    label: 'Facebook'
  },
  {
    icon: <FaInstagram />,
    link: 'https://www.instagram.com/artsum_infratech_pvt_ltd/',
    label: 'Instagram'
  },
  {
    icon: <FaLinkedinIn />,
    link: '#', // Add LinkedIn page URL
    label: 'LinkedIn'
  },
  {
    icon: <FaYoutube />,
    link: 'https://www.youtube.com/@ArtsumInfratech',
    label: 'YouTube'
  }
];


  const linkStyle = {
    color: '#c3d8ce',
    textDecoration: 'none',
    fontSize: '14px',
    transition: '0.3s'
  }

  return (
    <footer style={{
      background: '#002f22',
      color: '#fff',
      fontFamily: 'Arial, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>

      {/* Decorative Top Line */}
      <div style={{
        height: '5px',
        background: 'linear-gradient(90deg,#62ce29,#b8ed35,#62ce29)'
      }} />

      {/* Main Footer */}
      <div className="container py-5">
        <div className="row g-5">

          {/* COMPANY */}
          <div className="col-lg-4 col-md-6">

            <div className="mb-4">
              <Link to="/">
                <img
                  src={logo}
                  alt="Artsum Infratech"
                  style={{
                    width: '105px',
                    maxWidth: '80%',
                    background: '#fff',
                    padding: '9px 13px',
                    borderRadius: '10px'
                  }}
                />
              </Link>
            </div>

            <p style={{
              color: '#b8cec2',
              fontSize: '14px',
              lineHeight: '1.9',
              maxWidth: '350px'
            }}>
              Artsum Infratech is committed to delivering
              dependable solar, winding wire, armoured cable
              and electrical solutions with a focus on
              quality, precision, innovation and customer
              satisfaction.
            </p>

            {/* SOCIAL LINKS */}
            <div className="d-flex flex-wrap gap-2 mt-4">
              {socialLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  aria-label={item.label}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: '42px',
                    height: '42px',
                    border: '1px solid #34745a',
                    background: '#084b34',
                    color: '#b8ed35',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '16px'
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>

          </div>

          {/* QUICK LINKS */}
          <div className="col-lg-2 col-md-6">

            <h5 className="fw-bold mb-4"
              style={{ color: '#b8ed35' }}>
              Quick Links
            </h5>

            {quickLinks.map((item, index) => (
              <Link
                to={item.path}
                key={index}
                className="d-flex align-items-center gap-2 mb-3 footer-link"
                style={linkStyle}
              >
                <FaArrowRight
                  size={10}
                  style={{ color: '#8de52d' }}
                />
                {item.name}
              </Link>
            ))}

          </div>

          {/* PRODUCTS */}
          <div className="col-lg-3 col-md-6">

            <h5 className="fw-bold mb-4"
              style={{ color: '#b8ed35' }}>
              Our Products
            </h5>

            {products.map((item, index) => (
              <Link
                to={item.path}
                key={index}
                className="d-flex align-items-center gap-2 mb-3 footer-link"
                style={linkStyle}
              >
                <FaCheckCircle
                  size={12}
                  style={{ color: '#8de52d' }}
                />
                {item.name}
              </Link>
            ))}

          </div>

          {/* CONTACT */}
          <div className="col-lg-3 col-md-6">

            <h5 className="fw-bold mb-4"
              style={{ color: '#b8ed35' }}>
              Contact Us
            </h5>

            <div className="d-flex gap-3 mb-4">
              <FaMapMarkerAlt
                style={{ color: '#b8ed35', marginTop: '5px' }}
              />

              <span style={{
                color: '#c3d8ce',
                fontSize: '14px',
                lineHeight: '1.8'
              }}>
                Plot No. A 26/1, NICE Area, MIDC Satpur,
                Nashik – 422007.
              </span>
            </div>

            <div className="d-flex gap-3 mb-4">
              <FaPhoneAlt
                style={{ color: '#b8ed35', marginTop: '5px' }}
              />

              <a href="tel:+910000000000" style={linkStyle}>
                +91 XXXXX XXXXX
              </a>
            </div>

            <div className="d-flex gap-3 mb-4">
              <FaEnvelope
                style={{ color: '#b8ed35', marginTop: '5px' }}
              />

              <a
                href="mailto:artsuminfra@gmail.com"
                style={linkStyle}
              >
                artsuminfra@gmail.com
              </a>
            </div>

            <div
              className="d-flex align-items-center gap-2 mt-3"
              style={{
                color: '#b8ed35',
                fontSize: '13px'
              }}
            >
              <FaBolt />
              Quality. Precision. Reliability.
            </div>

          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div style={{
        background: '#00251b',
        borderTop: '1px solid rgba(255,255,255,0.12)'
      }}>

        <div className="container py-4">
          <div className="row align-items-center text-center g-3">

            <div className="col-lg-5 text-lg-start">
              <p className="mb-0"
                style={{
                  color: '#b7c9bf',
                  fontSize: '13px'
                }}>
                © {new Date().getFullYear()} Artsum Infratech.
                All Rights Reserved.
              </p>
            </div>

            <div className="col-lg-4">
              <p className="mb-0"
                style={{
                  color: '#b7c9bf',
                  fontSize: '13px'
                }}>
                Designed for Quality. Built for Trust.
              </p>
            </div>

            <div className="col-lg-3 text-lg-end">
              <p className="mb-0"
                style={{
                  fontSize: '13px',
                  color: '#c3d8ce'
                }}>
                Developed By{' '}
                <span style={{
                  color: '#b8ed35',
                  fontWeight: '700'
                }}>
                  Minakshi Mahajan
                </span>
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* BACK TO TOP */}
      <button
        onClick={() => window.scrollTo({
          top: 0,
          behavior: 'smooth'
        })}
        aria-label="Back to top"
        style={{
          position: 'fixed',
          right: '20px',
          bottom: '22px',
          width: '45px',
          height: '45px',
          borderRadius: '50%',
          border: 'none',
          background: '#b8ed35',
          color: '#003c2b',
          fontSize: '17px',
          zIndex: 999,
          boxShadow: '0 5px 18px rgba(0,0,0,0.2)',
          cursor: 'pointer'
        }}
      >
        <FaArrowUp />
      </button>

      {/* HOVER CSS */}
      <style>{`
        .footer-link:hover {
          color: #b8ed35 !important;
          transform: translateX(5px);
        }
      `}</style>

    </footer>
  )
}
