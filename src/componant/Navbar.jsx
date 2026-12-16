// import React, { useEffect, useRef, useState } from "react";
// import { Collapse } from "bootstrap";
// import logo from "../image/logo.png";
// import GoogleTranslate from "../pages/GoogleTranslate.jsx";

// import {
//   FaMapMarkerAlt,
//   FaEnvelope,
//   FaLinkedinIn,
//   FaFacebookF,
//   FaInstagram,
//   FaYoutube,
//   FaPaperPlane,
//   FaSun,
//   FaTint,
//   FaIndustry,
//   FaPlug,
//   FaChevronDown,
//   FaCheck
// } from "react-icons/fa";

// export default function Navbar() {
//   const navbarRef = useRef(null);
//   const collapseRef = useRef(null);
//   const languageRef = useRef(null);

//   // LANGUAGE DROPDOWN STATE
//   const [languageOpen, setLanguageOpen] = useState(false);

//   const [selectedLanguage, setSelectedLanguage] = useState(() => {
//     return localStorage.getItem("selectedLanguage") || "en";
//   });

//   const languages = [
//     { code: "en", label: "IN ENGLISH" },
//     { code: "hi", label: "IN हिन्दी" },
//     { code: "mr", label: "IN मराठी" }
//   ];

//   // GOOGLE TRANSLATE LANGUAGE CHANGE
//   const handleLanguageChange = (language) => {
//     const translateCombo = document.querySelector(
//       "#google_translate_element select.goog-te-combo"
//     );

//     if (!translateCombo) {
//       alert(
//         "Google Translate abhi load ho raha hai. Thodi der baad try karein."
//       );
//       return;
//     }

//     setSelectedLanguage(language);
//     setLanguageOpen(false);

//     localStorage.setItem("selectedLanguage", language);

//     translateCombo.value = language;

//     translateCombo.dispatchEvent(
//       new Event("change", { bubbles: true })
//     );
//   };

//   // RESTORE SELECTED LANGUAGE
//   useEffect(() => {
//     const savedLanguage =
//       localStorage.getItem("selectedLanguage");

//     if (!savedLanguage || savedLanguage === "en") return;

//     let attempts = 0;

//     const timer = setInterval(() => {
//       const translateCombo = document.querySelector(
//         "#google_translate_element select.goog-te-combo"
//       );

//       if (translateCombo) {
//         translateCombo.value = savedLanguage;

//         translateCombo.dispatchEvent(
//           new Event("change", { bubbles: true })
//         );

//         clearInterval(timer);
//       }

//       attempts++;

//       if (attempts >= 20) {
//         clearInterval(timer);
//       }
//     }, 500);

//     return () => clearInterval(timer);
//   }, []);

//   // CLOSE LANGUAGE DROPDOWN OUTSIDE CLICK
//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (
//         languageRef.current &&
//         !languageRef.current.contains(event.target)
//       ) {
//         setLanguageOpen(false);
//       }
//     };

//     document.addEventListener("pointerdown", handleOutsideClick);

//     return () => {
//       document.removeEventListener(
//         "pointerdown",
//         handleOutsideClick
//       );
//     };
//   }, []);

//   // CLOSE MOBILE NAVBAR WHEN CLICKING OUTSIDE
//   useEffect(() => {
//     const handleOutsideTouch = (event) => {
//       if (
//         navbarRef.current &&
//         collapseRef.current &&
//         !navbarRef.current.contains(event.target) &&
//         collapseRef.current.classList.contains("show")
//       ) {
//         Collapse.getOrCreateInstance(
//           collapseRef.current
//         ).hide();
//       }
//     };

//     document.addEventListener(
//       "pointerdown",
//       handleOutsideTouch
//     );

//     return () => {
//       document.removeEventListener(
//         "pointerdown",
//         handleOutsideTouch
//       );
//     };
//   }, []);

//   // CLOSE MOBILE MENU AFTER NAVIGATION
//   const handleNavigationClick = (event) => {
//     const link = event.target.closest("a");

//     if (!link) return;

//     if (link.classList.contains("dropdown-toggle")) return;

//     if (
//       collapseRef.current &&
//       collapseRef.current.classList.contains("show")
//     ) {
//       Collapse.getOrCreateInstance(
//         collapseRef.current
//       ).hide();
//     }
//   };

//   return (
//     <>
//       {/* TOP CONTACT BAR */}

//       <div
//         className="text-white py-2"
//         style={{
//           background:
//             "linear-gradient(110deg, #003d20, #006b35, #00451f)"
//         }}
//       >
//         <div className="container-fluid px-3 px-lg-5">
//           <div className="row align-items-center">

//             <div className="col-12 col-lg-9">
//               <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2 gap-md-4">

//                 <div className="d-flex align-items-center gap-2">
//                   <FaMapMarkerAlt />

//                   <span style={{ fontSize: "13px" }}>
//                     Plot no. A 26/1 Nice area MIDC Satpur Nashik 422007
//                   </span>
//                 </div>

//                 <span className="d-none d-md-block opacity-50">
//                   |
//                 </span>

//                 <a
//                   href="mailto:artsuminfra@gmail.com"
//                   className="text-white text-decoration-none d-flex align-items-center gap-2"
//                   style={{ fontSize: "13px" }}
//                 >
//                   <FaEnvelope />
//                   artsuminfra@gmail.com
//                 </a>

//               </div>
//             </div>

//             {/* SOCIAL ICONS */}

//             <div className="col-lg-3 d-none d-lg-flex justify-content-end">
//               {/* <div className="d-flex align-items-center gap-4">

//                 <a href="#" className="text-white">
//                   <FaLinkedinIn />
//                 </a>

//                 <a href="#" className="text-white">
//                   <FaFacebookF />
//                 </a>

//                 <a href="#" className="text-white">
//                   <FaInstagram />
//                 </a>

//                 <a href="#" className="text-white">
//                   <FaYoutube />
//                 </a>

//               </div> */}


// <div className="d-flex align-items-center gap-4">

//   {/* LinkedIn */}
//   <a
//     href="YOUR_LINKEDIN_PAGE_URL"
//     target="_blank"
//     rel="noopener noreferrer"
//     className="text-white"
//   >
//     <FaLinkedinIn />
//   </a>

//   {/* Facebook */}
  
// <a
//   href="https://www.facebook.com/profile.php?id=61578202796716"
//   target="_blank"
//   rel="noopener noreferrer"
//   className="text-white"
//   aria-label="Facebook"
// >
//   <FaFacebookF />
// </a>


//   {/* Instagram */}
//   <a
//     href="https://www.instagram.com/artsum_infratech_pvt_ltd/"
//     target="_blank"
//     rel="noopener noreferrer"
//     className="text-white"
//   >
//     <FaInstagram />
//   </a>

//   {/* YouTube */}
//   <a
//     href="https://www.youtube.com/@ArtsumInfratech"
//     target="_blank"
//     rel="noopener noreferrer"
//     className="text-white"
//   >
//     <FaYoutube />
//   </a>

// </div>

//             </div>

//           </div>
//         </div>
//       </div>

//       {/* MAIN NAVBAR */}

//       <nav
//         ref={navbarRef}
//         className="navbar navbar-expand-lg py-2 py-lg-3"
//         style={{
//           position: "sticky",
//           top: "0",
//           left: "0",
//           width: "100%",
//           zIndex: 9999,
//           background: "rgba(255, 255, 255, 0.95)",
//           backdropFilter: "blur(12px)",
//           WebkitBackdropFilter: "blur(12px)",
//           boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
//           borderBottom: "1px solid rgba(255,255,255,0.4)"
//         }}
//       >

//         <div className="container-fluid px-3 px-lg-5">

//           {/* LOGO */}

//           <a className="navbar-brand p-0 m-0" href="/">
//             <img
//               src={logo}
//               alt="Artsum Infratech"
//               className="img-fluid"
//               style={{
//                 width: "clamp(125px, 16vw, 195px)",
//                 height: "75px",
//                 objectFit: "contain"
//               }}
//             />
//           </a>

//           {/* MOBILE TOGGLE */}

//           <button
//             className="navbar-toggler shadow-none"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#artsumNavbar"
//             aria-controls="artsumNavbar"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//             style={{
//               border: "none",
//               padding: "7px 10px"
//             }}
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           {/* NAVIGATION LINKS */}

//           <div
//             ref={collapseRef}
//             className="collapse navbar-collapse"
//             id="artsumNavbar"
//             onClick={handleNavigationClick}
//           >

//             <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2 gap-xl-3 pt-3 pt-lg-0">

//               {/* HOME */}

//               <li className="nav-item">
//                 <a
//                   href="/"
//                   className="nav-link fw-bold px-lg-2"
//                   style={{ color: "#087a3b" }}
//                 >
//                   Home
//                 </a>
//               </li>

//               {/* ABOUT US DROPDOWN */}

//               <li className="nav-item dropdown">

//                 <button
//                   className="nav-link dropdown-toggle fw-semibold px-lg-2"
//                   id="aboutDropdown"
//                   type="button"
//                   data-bs-toggle="dropdown"
//                   aria-expanded="false"
//                   style={{
//                     color: "#142b43",
//                     border: "none",
//                     background: "transparent"
//                   }}
//                 >
//                   About Us
//                 </button>

//                 <ul
//                   className="dropdown-menu border-0 shadow rounded-3"
//                   aria-labelledby="aboutDropdown"
//                 >
//                   <li>
//                     <a
//                       className="dropdown-item py-2"
//                       href="/about"
//                     >
//                       About Company
//                     </a>
//                   </li>

//                   <li>
//                     <a
//                       className="dropdown-item py-2"
//                       href="/mission"
//                     >
//                       Mission & Vision
//                     </a>
//                   </li>
//                 </ul>

//               </li>

//               {/* PRODUCTS DROPDOWN */}

//               <li className="nav-item dropdown">

//                 <button
//                   className="nav-link dropdown-toggle fw-semibold px-lg-2"
//                   id="productsDropdown"
//                   type="button"
//                   data-bs-toggle="dropdown"
//                   aria-expanded="false"
//                   style={{
//                     color: "#142b43",
//                     border: "none",
//                     background: "transparent"
//                   }}
//                 >
//                   Products
//                 </button>

//                 <ul
//                   className="dropdown-menu border-0 shadow rounded-3"
//                   aria-labelledby="productsDropdown"
//                 >

//                   <li>
//                     <a
//                       className="dropdown-item py-2 d-flex align-items-center gap-2"
//                       href="/products/solar-transmission"
//                     >
//                       <FaSun style={{ color: "#16833d" }} />
//                       Solar Transmission
//                     </a>
//                   </li>

//                   <li>
//                     <a
//                       className="dropdown-item py-2 d-flex align-items-center gap-2"
//                       href="/products/solar-water-pump"
//                     >
//                       <FaTint style={{ color: "#16833d" }} />
//                       Solar Water Pump
//                     </a>
//                   </li>

//                   <li>
//                     <a
//                       className="dropdown-item py-2 d-flex align-items-center gap-2"
//                       href="/products/winding-wire"
//                     >
//                       <FaIndustry style={{ color: "#16833d" }} />
//                       Winding Wire
//                     </a>
//                   </li>

//                   <li>
//                     <a
//                       className="dropdown-item py-2 d-flex align-items-center gap-2"
//                       href="/products/armoured-cable"
//                     >
//                       <FaPlug style={{ color: "#16833d" }} />
//                       Armoured Cable
//                     </a>
//                   </li>

//                   <li>
//                     <hr className="dropdown-divider" />
//                   </li>

//                   <li>
//                     <a
//                       className="dropdown-item py-2 fw-bold"
//                       href="/products/all-product"
//                       style={{ color: "#087a3b" }}
//                     >
//                       View All Products →
//                     </a>
//                   </li>

//                 </ul>

//               </li>

//               {/* SOLUTIONS */}

//               <li className="nav-item">
//                 <a
//                   href="/solutions"
//                   className="nav-link fw-semibold px-lg-2"
//                   style={{ color: "#142b43" }}
//                 >
//                   Solutions
//                 </a>
//               </li>

//               {/* QUALITY */}

//               <li className="nav-item">
//                 <a
//                   href="/quality"
//                   className="nav-link fw-semibold px-lg-2"
//                   style={{ color: "#142b43" }}
//                 >
//                   Quality
//                 </a>
//               </li>

//               {/* CAREERS */}

//               <li className="nav-item">
//                 <a
//                   href="/careers"
//                   className="nav-link fw-semibold px-lg-2"
//                   style={{ color: "#142b43" }}
//                 >
//                   Careers
//                 </a>
//               </li>

//               {/* CONTACT */}

//               <li className="nav-item">
//                 <a
//                   href="/contact"
//                   className="nav-link fw-semibold px-lg-2"
//                   style={{ color: "#142b43" }}
//                 >
//                   Contact Us
//                 </a>
//               </li>

//               {/* CUSTOM LANGUAGE DROPDOWN */}

//               <li
//                 className="nav-item language-box mt-2 mt-lg-0"
//                 ref={languageRef}
//               >

//                 <div className="custom-language-dropdown">

//                   <button
//                     type="button"
//                     className="language-trigger"
//                     onClick={() =>
//                       setLanguageOpen(!languageOpen)
//                     }
//                     aria-expanded={languageOpen}
//                     aria-label="Select website language"
//                   >

//                     <span>
//                       {
//                         languages.find(
//                           (lang) =>
//                             lang.code === selectedLanguage
//                         )?.label || "IN ENGLISH"
//                       }
//                     </span>

//                     <FaChevronDown
//                       className={`language-arrow ${
//                         languageOpen ? "rotate" : ""
//                       }`}
//                     />

//                   </button>

//                   {languageOpen && (
//                     <div className="language-options">

//                       {languages.map((language) => (
//                         <button
//                           type="button"
//                           key={language.code}
//                           className={`language-option ${
//                             selectedLanguage === language.code
//                               ? "active"
//                               : ""
//                           }`}
//                           onClick={() =>
//                             handleLanguageChange(language.code)
//                           }
//                         >

//                           <span>{language.label}</span>

//                           {selectedLanguage === language.code && (
//                             <FaCheck className="language-check" />
//                           )}

//                         </button>
//                       ))}

//                     </div>
//                   )}

//                 </div>

//               </li>

//               {/* GET A QUOTE */}

//               <li className="nav-item ms-lg-2 mt-2 mt-lg-0 pb-2 pb-lg-0">

//                 <a
//                   href="/contact"
//                   className="btn text-white rounded-pill fw-semibold d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2"
//                   style={{
//                     background:
//                       "linear-gradient(110deg, #48b52b, #00652e)",
//                     border: "none",
//                     fontSize: "14px",
//                     boxShadow: "0 4px 12px rgba(0,100,45,0.20)",
//                     whiteSpace: "nowrap"
//                   }}
//                 >
//                   <FaPaperPlane />
//                   Get a Quote
//                 </a>

//               </li>

//             </ul>

//           </div>
//         </div>
//       </nav>

//       {/* GOOGLE TRANSLATE COMPONENT */}

//       <GoogleTranslate />

//       {/* NAVBAR CSS */}

//       <style>{`

//         /* NAVBAR DROPDOWN */

//         .navbar .dropdown {
//           position: relative;
//         }

//         .navbar .dropdown-toggle {
//           cursor: pointer;
//           white-space: nowrap;
//         }

//         .navbar .dropdown-menu {
//           display: none;
//           position: absolute;
//           top: 100%;
//           left: 0;
//           margin-top: 0 !important;
//           border-radius: 10px;
//           min-width: 220px;
//           padding: 8px;
//           z-index: 10000;
//         }

//         /* DESKTOP HOVER DROPDOWN */

//         @media (min-width: 992px) {

//           .navbar .dropdown:hover > .dropdown-menu {
//             display: block;
//           }

//           .navbar .dropdown-menu.show {
//             display: block;
//           }

//           .navbar .dropdown:hover > .dropdown-toggle {
//             color: #087a3b !important;
//           }

//         }

//         /* DROPDOWN ITEMS */

//         .navbar .dropdown-item {
//           color: #142b43;
//           font-size: 14px;
//           font-weight: 500;
//           border-radius: 6px;
//           transition: all 0.25s ease;
//         }

//         .navbar .dropdown-item:hover {
//           color: #087a3b;
//           background: #edf7ef;
//           padding-left: 16px;
//         }

//         /* CUSTOM LANGUAGE DROPDOWN */

//         .custom-language-dropdown {
//           position: relative;
//           width: 145px;
//           font-family: "Poppins", sans-serif;
//         }

//         .language-trigger {
//           width: 100%;
//           min-height: 46px;
//           padding: 10px 14px;
//           border: 1px solid #b8d9c2;
//           border-radius: 30px;
//           background: #f8fcf8;
//           color: #087a3b;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 8px;
//           font-size: 13px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           white-space: nowrap;
//         }

//         .language-trigger:hover {
//           background: #edf8ef;
//           border-color: #16833d;
//           color: #00652e;
//         }

//         .language-trigger:focus-visible {
//           outline: 2px solid #16833d;
//           outline-offset: 3px;
//         }

//         .language-arrow {
//           font-size: 11px;
//           flex-shrink: 0;
//           transition: transform 0.3s ease;
//         }

//         .language-arrow.rotate {
//           transform: rotate(180deg);
//         }

//         /* LANGUAGE OPTIONS BOX */

//         .language-options {
//           position: absolute;
//           top: calc(100% + 8px);
//           left: 0;
//           width: 100%;
//           padding: 6px;
//           background: #ffffff;
//           border: 1px solid #e0eee3;
//           border-radius: 13px;
//           box-shadow: 0 10px 30px rgba(0, 70, 30, 0.14);
//           z-index: 10001;
//           animation: languageFade 0.2s ease;
//         }

//         /* LANGUAGE OPTION BUTTON */

//         .language-option {
//           width: 100%;
//           padding: 11px 10px;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 8px;
//           border: none;
//           border-radius: 8px;
//           background: transparent;
//           color: #285b3c;
//           font-size: 13px;
//           font-weight: 500;
//           text-align: left;
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }

//         /* GREEN HOVER - NO BLUE */

//         .language-option:hover {
//           background: #e8f5eb;
//           color: #087a3b;
//           padding-left: 15px;
//         }

//         .language-option:focus,
//         .language-option:active {
//           background: #e8f5eb;
//           color: #087a3b;
//           outline: none;
//           box-shadow: none;
//         }

//         /* SELECTED LANGUAGE */

//         .language-option.active {
//           background: #e8f5eb;
//           color: #087a3b;
//           font-weight: 700;
//         }

//         .language-check {
//           color: #087a3b;
//           font-size: 12px;
//           flex-shrink: 0;
//         }

//         /* DROPDOWN ANIMATION */

//         @keyframes languageFade {
//           from {
//             opacity: 0;
//             transform: translateY(-5px);
//           }

//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         /* GOOGLE TRANSLATE TOP BAR */

//         body {
//           top: 0 !important;
//         }

//         .goog-te-banner-frame {
//           display: none !important;
//         }

//         .skiptranslate iframe {
//           visibility: hidden !important;
//         }

//         .goog-tooltip,
//         .goog-tooltip:hover {
//           display: none !important;
//         }

//         .goog-text-highlight {
//           background-color: transparent !important;
//           box-shadow: none !important;
//         }

//         .goog-te-gadget {
//           font-size: 0 !important;
//         }

//         .goog-logo-link,
//         .goog-te-gadget span {
//           display: none !important;
//         }

//         /* MOBILE RESPONSIVE */

//         @media (max-width: 991px) {

//           .navbar .dropdown-menu {
//             display: none;
//             position: static !important;
//             transform: none !important;
//             width: 100%;
//             margin-top: 5px !important;
//             box-shadow: none !important;
//             border: 1px solid #e5eee7 !important;
//           }

//           .navbar .dropdown-menu.show {
//             display: block;
//           }

//           .navbar .dropdown-item {
//             padding: 10px 14px !important;
//           }

//           .navbar .dropdown-toggle {
//             width: 100%;
//             text-align: left;
//           }

//           .navbar .language-box {
//             width: 100%;
//           }

//           .custom-language-dropdown {
//             width: 180px;
//           }

//           .language-options {
//             position: relative;
//             top: 5px;
//             margin-bottom: 10px;
//           }

//           .navbar-nav {
//             padding-bottom: 12px;
//           }

//         }

//       `}</style>

//     </>
//   );
// }

import React, { useEffect, useRef, useState } from "react";
import { Collapse } from "bootstrap";
import logo from "../image/logo.png";
import GoogleTranslate from "../pages/GoogleTranslate.jsx";

import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPaperPlane,
  FaSun,
  FaTint,
  FaIndustry,
  FaPlug,
  FaChevronDown,
  FaCheck
} from "react-icons/fa";

export default function Navbar() {
  const navbarRef = useRef(null);
  const collapseRef = useRef(null);
  const languageRef = useRef(null);

  const [aboutOpen, setAboutOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    return localStorage.getItem("selectedLanguage") || "en";
  });

  const languages = [
    { code: "en", label: "IN ENGLISH" },
    { code: "hi", label: "IN हिन्दी" },
    { code: "mr", label: "IN मराठी" }
  ];

  // LANGUAGE CHANGE
  const handleLanguageChange = (language) => {
    const translateCombo = document.querySelector(
      "#google_translate_element select.goog-te-combo"
    );

    if (!translateCombo) {
      alert("Google Translate is loading. Please try again.");
      return;
    }

    setSelectedLanguage(language);
    setLanguageOpen(false);

    localStorage.setItem("selectedLanguage", language);

    translateCombo.value = language;

    translateCombo.dispatchEvent(
      new Event("change", { bubbles: true })
    );
  };

  // RESTORE LANGUAGE
  useEffect(() => {
    const savedLanguage =
      localStorage.getItem("selectedLanguage");

    if (!savedLanguage || savedLanguage === "en") return;

    let attempts = 0;

    const timer = setInterval(() => {
      const translateCombo = document.querySelector(
        "#google_translate_element select.goog-te-combo"
      );

      if (translateCombo) {
        translateCombo.value = savedLanguage;

        translateCombo.dispatchEvent(
          new Event("change", { bubbles: true })
        );

        clearInterval(timer);
      }

      attempts++;

      if (attempts >= 20) {
        clearInterval(timer);
      }
    }, 500);

    return () => clearInterval(timer);
  }, []);

  // OUTSIDE CLICK
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setAboutOpen(false);
        setProductsOpen(false);
        setLanguageOpen(false);

        if (
          collapseRef.current?.classList.contains("show")
        ) {
          Collapse.getOrCreateInstance(
            collapseRef.current
          ).hide();
        }
      }

      if (
        languageRef.current &&
        !languageRef.current.contains(event.target)
      ) {
        setLanguageOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  // NAVIGATION CLICK
  const handleNavigationClick = (event) => {
    const link = event.target.closest("a");

    if (!link) return;

    setAboutOpen(false);
    setProductsOpen(false);
    setLanguageOpen(false);

    if (
      collapseRef.current?.classList.contains("show")
    ) {
      Collapse.getOrCreateInstance(
        collapseRef.current
      ).hide();
    }
  };

  // ABOUT DROPDOWN
  const toggleAbout = () => {
    setAboutOpen((prev) => !prev);
    setProductsOpen(false);
  };

  // PRODUCTS DROPDOWN
  const toggleProducts = () => {
    setProductsOpen((prev) => !prev);
    setAboutOpen(false);
  };

  return (
    <>
      {/* TOP CONTACT BAR */}

      <div
        className="top-contact-bar text-white py-2"
        style={{
          background:
            "linear-gradient(110deg, #003d20, #006b35, #00451f)"
        }}
      >
        <div className="container-fluid px-3 px-lg-5">
          <div className="row align-items-center">

            <div className="col-12 col-lg-9">
              <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2 gap-md-4">

                <div className="d-flex align-items-center gap-2">
                  <FaMapMarkerAlt />
                  <span>
                    Plot no. A 26/1 Nice area MIDC Satpur Nashik 422007
                  </span>
                </div>

                <span className="d-none d-md-block opacity-50">
                  |
                </span>

                <a
                  href="mailto:artsuminfra@gmail.com"
                  className="text-white text-decoration-none d-flex align-items-center gap-2"
                >
                  <FaEnvelope />
                  artsuminfra@gmail.com
                </a>

              </div>
            </div>

            {/* SOCIAL LINKS */}

            <div className="col-lg-3 d-none d-lg-flex justify-content-end">

              <div className="d-flex align-items-center gap-4">

                <a
                  href="YOUR_LINKEDIN_PAGE_URL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61578202796716"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://www.instagram.com/artsum_infratech_pvt_ltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://www.youtube.com/@ArtsumInfratech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                  aria-label="YouTube"
                >
                  <FaYoutube />
                </a>

              </div>

            </div>

          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}

      <nav
        ref={navbarRef}
        className="navbar navbar-expand-lg py-2 py-lg-3 artsum-navbar"
      >

        <div className="container-fluid px-3 px-lg-5">

          {/* LOGO */}

          <a
            className="navbar-brand p-0 m-0"
            href="/"
            aria-label="Artsum Home"
          >
            <img
              src={logo}
              alt="Artsum Infratech"
              className="img-fluid navbar-logo"
            />
          </a>

          {/* HAMBURGER */}

          <button
            className="navbar-toggler shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#artsumNavbar"
            aria-controls="artsumNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* NAVIGATION */}

          <div
            ref={collapseRef}
            className="collapse navbar-collapse"
            id="artsumNavbar"
            onClick={handleNavigationClick}
          >

            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2 gap-xl-3">

              {/* HOME */}

              <li className="nav-item">
                <a
                  href="/"
                  className="nav-link fw-bold"
                >
                  Home
                </a>
              </li>

              {/* ABOUT US */}

              <li
                className={`nav-item dropdown ${
                  aboutOpen ? "mobile-open" : ""
                }`}
              >

                <button
                  type="button"
                  className="nav-link dropdown-toggle fw-semibold"
                  id="aboutDropdown"
                  onClick={toggleAbout}
                  aria-expanded={aboutOpen}
                  aria-controls="aboutMenu"
                >
                  About Us
                </button>

                <ul
                  id="aboutMenu"
                  className={`dropdown-menu ${
                    aboutOpen ? "show" : ""
                  }`}
                  aria-labelledby="aboutDropdown"
                >

                  <li>
                    <a
                      className="dropdown-item"
                      href="/about"
                    >
                      About Company
                    </a>
                  </li>

                  <li>
                    <a
                      className="dropdown-item"
                      href="/mission"
                    >
                      Mission & Vision
                    </a>
                  </li>

                </ul>

              </li>

              {/* PRODUCTS */}

              <li
                className={`nav-item dropdown ${
                  productsOpen ? "mobile-open" : ""
                }`}
              >

                <button
                  type="button"
                  className="nav-link dropdown-toggle fw-semibold"
                  id="productsDropdown"
                  onClick={toggleProducts}
                  aria-expanded={productsOpen}
                  aria-controls="productsMenu"
                >
                  Products
                </button>

                <ul
                  id="productsMenu"
                  className={`dropdown-menu ${
                    productsOpen ? "show" : ""
                  }`}
                  aria-labelledby="productsDropdown"
                >

                  <li>
                    <a
                      className="dropdown-item d-flex align-items-center gap-2"
                      href="/products/solar-transmission"
                    >
                      <FaSun />
                      Solar Transmission
                    </a>
                  </li>

                  <li>
                    <a
                      className="dropdown-item d-flex align-items-center gap-2"
                      href="/products/solar-water-pump"
                    >
                      <FaTint />
                      Solar Water Pump
                    </a>
                  </li>

                  <li>
                    <a
                      className="dropdown-item d-flex align-items-center gap-2"
                      href="/products/winding-wire"
                    >
                      <FaIndustry />
                      Winding Wire
                    </a>
                  </li>

                  <li>
                    <a
                      className="dropdown-item d-flex align-items-center gap-2"
                      href="/products/armoured-cable"
                    >
                      <FaPlug />
                      Armoured Cable
                    </a>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>
                    <a
                      className="dropdown-item fw-bold view-products"
                      href="/products/all-product"
                    >
                      View All Products →
                    </a>
                  </li>

                </ul>

              </li>

              {/* SOLUTIONS */}

              <li className="nav-item">
                <a
                  href="/solutions"
                  className="nav-link fw-semibold"
                >
                  Solutions
                </a>
              </li>

              {/* QUALITY */}

              <li className="nav-item">
                <a
                  href="/quality"
                  className="nav-link fw-semibold"
                >
                  Quality
                </a>
              </li>

              {/* CAREERS */}

              <li className="nav-item">
                <a
                  href="/careers"
                  className="nav-link fw-semibold"
                >
                  Careers
                </a>
              </li>

              {/* CONTACT */}

              <li className="nav-item">
                <a
                  href="/contact"
                  className="nav-link fw-semibold"
                >
                  Contact Us
                </a>
              </li>

              {/* LANGUAGE */}

              <li
                className="nav-item language-box"
                ref={languageRef}
              >

                <div className="custom-language-dropdown">

                  <button
                    type="button"
                    className="language-trigger"
                    onClick={() =>
                      setLanguageOpen((prev) => !prev)
                    }
                    aria-expanded={languageOpen}
                  >

                    <span>
                      {
                        languages.find(
                          (lang) =>
                            lang.code === selectedLanguage
                        )?.label || "IN ENGLISH"
                      }
                    </span>

                    <FaChevronDown
                      className={`language-arrow ${
                        languageOpen ? "rotate" : ""
                      }`}
                    />

                  </button>

                  {languageOpen && (
                    <div className="language-options">

                      {languages.map((language) => (
                        <button
                          type="button"
                          key={language.code}
                          className={`language-option ${
                            selectedLanguage === language.code
                              ? "active"
                              : ""
                          }`}
                          onClick={() =>
                            handleLanguageChange(language.code)
                          }
                        >

                          <span>{language.label}</span>

                          {selectedLanguage === language.code && (
                            <FaCheck />
                          )}

                        </button>
                      ))}

                    </div>
                  )}

                </div>

              </li>

              {/* GET A QUOTE */}

              <li className="nav-item quote-item">

                <a
                  href="/contact"
                  className="btn quote-btn rounded-pill fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <FaPaperPlane />
                  Get a Quote
                </a>

              </li>

            </ul>

          </div>

        </div>

      </nav>

      {/* GOOGLE TRANSLATE */}

      <GoogleTranslate />

      {/* RESPONSIVE CSS */}

      <style>{`

        /* MAIN NAVBAR */

        .artsum-navbar {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 9999;
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          border-bottom: 1px solid #eeeeee;
        }

        .navbar-logo {
          width: clamp(125px, 16vw, 195px);
          height: 75px;
          object-fit: contain;
        }

        .artsum-navbar .nav-link {
          color: #142b43;
          font-size: 14px;
          padding: 10px 12px;
          white-space: nowrap;
          cursor: pointer;
        }

        .artsum-navbar .nav-link:hover,
        .artsum-navbar .nav-link:focus {
          color: #087a3b !important;
        }

        /* HAMBURGER */

        .navbar-toggler {
          border: 1px solid #16833d !important;
          border-radius: 8px;
          padding: 7px 10px;
        }

        .navbar-toggler:focus {
          box-shadow: 0 0 0 3px rgba(22,131,61,0.15);
        }

        /* DROPDOWN */

        .artsum-navbar .dropdown {
          position: relative;
        }

        .artsum-navbar .dropdown-toggle {
          border: none;
          background: transparent;
        }

        .artsum-navbar .dropdown-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          min-width: 225px;
          padding: 8px;
          margin: 0;
          background: #ffffff;
          border: none;
          border-radius: 10px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.12);
          z-index: 10000;
        }

        .artsum-navbar .dropdown-menu.show {
          display: block;
        }

        .artsum-navbar .dropdown-item {
          padding: 11px 13px;
          color: #142b43;
          font-size: 14px;
          font-weight: 500;
          border-radius: 6px;
          white-space: normal;
        }

        .artsum-navbar .dropdown-item:hover {
          color: #087a3b;
          background: #edf7ef;
        }

        .artsum-navbar .view-products {
          color: #087a3b;
        }

        /* DESKTOP HOVER */

        @media (min-width: 992px) {

          .artsum-navbar .dropdown:hover > .dropdown-menu {
            display: block;
          }

          .artsum-navbar .dropdown-toggle:focus {
            color: #087a3b;
          }

        }

        /* QUOTE BUTTON */

        .quote-btn {
          color: #ffffff;
          background: linear-gradient(110deg,#48b52b,#00652e);
          border: none;
          padding: 11px 20px;
          font-size: 14px;
          white-space: nowrap;
          box-shadow: 0 4px 12px rgba(0,100,45,0.20);
        }

        .quote-btn:hover {
          color: #ffffff;
          background: linear-gradient(110deg,#00652e,#48b52b);
        }

        /* LANGUAGE */

        .custom-language-dropdown {
          position: relative;
          width: 145px;
          font-family: "Poppins", sans-serif;
        }

        .language-trigger {
          width: 100%;
          min-height: 44px;
          padding: 9px 13px;
          border: 1px solid #b8d9c2;
          border-radius: 30px;
          background: #f8fcf8;
          color: #087a3b;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .language-trigger:hover {
          background: #edf8ef;
        }

        .language-arrow {
          font-size: 11px;
          transition: transform 0.3s ease;
        }

        .language-arrow.rotate {
          transform: rotate(180deg);
        }

        .language-options {
          position: absolute;
          top: calc(100% + 7px);
          left: 0;
          width: 100%;
          padding: 6px;
          background: #ffffff;
          border: 1px solid #e0eee3;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,70,30,0.14);
          z-index: 10001;
        }

        .language-option {
          width: 100%;
          padding: 11px 9px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: none;
          border-radius: 7px;
          background: transparent;
          color: #285b3c;
          font-size: 13px;
          cursor: pointer;
        }

        .language-option:hover,
        .language-option.active {
          background: #e8f5eb;
          color: #087a3b;
        }

        /* GOOGLE TRANSLATE */

        body {
          top: 0 !important;
        }

        .goog-te-banner-frame {
          display: none !important;
        }

        .skiptranslate iframe {
          visibility: hidden !important;
        }

        .goog-tooltip,
        .goog-tooltip:hover {
          display: none !important;
        }

        .goog-text-highlight {
          background: transparent !important;
          box-shadow: none !important;
        }

        .goog-te-gadget {
          font-size: 0 !important;
        }

        .goog-logo-link,
        .goog-te-gadget span {
          display: none !important;
        }

        /* TABLET AND MOBILE */

        @media (max-width: 991px) {

          .artsum-navbar {
            padding: 8px 0 !important;
          }

          .navbar-logo {
            width: 140px;
            height: 60px;
          }

          .artsum-navbar .container-fluid {
            padding-left: 15px !important;
            padding-right: 15px !important;
          }

          .artsum-navbar .navbar-collapse {
            flex-basis: 100%;
            width: 100%;
            margin-top: 10px;
            padding: 8px 10px 15px;
            background: #ffffff;
            border-top: 1px solid #e8eee9;
            max-height: 75vh;
            overflow-y: auto;
            overflow-x: hidden;
          }

          .artsum-navbar .navbar-nav {
            width: 100%;
            align-items: stretch !important;
            gap: 0 !important;
          }

          .artsum-navbar .nav-item {
            width: 100%;
            margin: 0 !important;
          }

          .artsum-navbar .nav-link {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            text-align: left;
            padding: 13px 10px !important;
            font-size: 15px;
            border-bottom: 1px solid #f0f0f0;
          }

          /* MOBILE DROPDOWN */

          .artsum-navbar .dropdown {
            position: relative;
            width: 100%;
          }

          .artsum-navbar .dropdown-toggle {
            width: 100%;
            justify-content: space-between;
            text-align: left;
          }

          .artsum-navbar .dropdown-menu {
            display: none;
            position: static !important;
            width: 100%;
            min-width: 100%;
            transform: none !important;
            margin: 0 0 8px !important;
            padding: 7px !important;
            background: #f7faf8;
            border: 1px solid #e5eee7 !important;
            border-radius: 8px;
            box-shadow: none !important;
          }

          .artsum-navbar .dropdown-menu.show {
            display: block !important;
          }

          .artsum-navbar .dropdown-item {
            display: flex;
            align-items: center;
            width: 100%;
            padding: 12px !important;
            font-size: 14px;
          }

          /* LANGUAGE */

          .artsum-navbar .language-box {
            padding: 12px 0;
          }

          .custom-language-dropdown {
            width: 180px;
          }

          .language-options {
            position: relative;
            top: 5px;
            margin-bottom: 10px;
          }

          /* QUOTE */

          .artsum-navbar .quote-item {
            padding: 10px 0;
          }

          .artsum-navbar .quote-btn {
            width: fit-content;
            min-width: 155px;
          }

        }

        /* SMALL MOBILE */

        @media (max-width: 576px) {

          .navbar-logo {
            width: 125px;
            height: 55px;
          }

          .artsum-navbar .container-fluid {
            padding-left: 12px !important;
            padding-right: 12px !important;
          }

          .navbar-toggler {
            padding: 6px 9px;
          }

          .navbar-toggler-icon {
            width: 22px;
            height: 22px;
          }

          .artsum-navbar .navbar-collapse {
            max-height: 70vh;
          }

          .artsum-navbar .nav-link {
            font-size: 14px;
            padding: 12px 8px !important;
          }

          .artsum-navbar .dropdown-item {
            font-size: 13px;
          }

          .top-contact-bar span {
            font-size: 11px !important;
          }

        }

        /* EXTRA SMALL MOBILE */

        @media (max-width: 360px) {

          .navbar-logo {
            width: 110px;
          }

          .artsum-navbar .container-fluid {
            padding-left: 9px !important;
            padding-right: 9px !important;
          }

        }

      `}</style>

    </>
  );
}
