
// import React, { useState } from "react";

// const EnquirySection = () => {
//   const [form, setForm] = useState({
//     name: "",
//     company: "",
//     email: "",
//     phone: "",
//     product: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const whatsappNumber = "91XXXXXXXXXX";

//     const message = `
// ARTSUM INFRATECH - BUSINESS ENQUIRY

// Name: ${form.name}
// Company: ${form.company}
// Email: ${form.email}
// Phone: ${form.phone}
// Product: ${form.product}
// Message: ${form.message}
//     `;

//     window.open(
//       `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
//       "_blank"
//     );
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

//         .artsum-enquiry {
//           font-family: 'Poppins', sans-serif;
//           background: #f7faf7;
//           padding: 75px 0;
//           color: #183b2c;
//         }

//         .artsum-enquiry .section-tag {
//           color: #218746;
//           font-size: 11px;
//           font-weight: 700;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//         }

//         .artsum-enquiry .main-heading {
//           font-size: 34px;
//           font-weight: 800;
//           line-height: 1.25;
//           color: #103e2d;
//         }

//         .artsum-enquiry .main-heading span {
//           color: #26964b;
//         }

//         .artsum-enquiry .description {
//           color: #68776e;
//           font-size: 13px;
//           line-height: 1.9;
//         }

//         .artsum-enquiry .contact-card {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           margin-top: 24px;
//         }

//         .artsum-enquiry .contact-icon {
//           width: 43px;
//           height: 43px;
//           border-radius: 10px;
//           background: #e7f3e9;
//           color: #218746;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 19px;
//           flex-shrink: 0;
//         }

//         .artsum-enquiry .contact-card h6 {
//           font-size: 13px;
//           font-weight: 700;
//           margin-bottom: 4px;
//           color: #173e2d;
//         }

//         .artsum-enquiry .contact-card p {
//           font-size: 12px;
//           color: #77837b;
//           margin: 0;
//         }

//         .artsum-enquiry .form-box {
//           background: #fff;
//           border: 1px solid #e3ebe4;
//           border-radius: 13px;
//           padding: 35px;
//           box-shadow: 0 8px 30px rgba(20, 65, 40, 0.06);
//         }

//         .artsum-enquiry .form-title {
//           font-size: 21px;
//           font-weight: 700;
//           color: #153e2d;
//         }

//         .artsum-enquiry .form-subtitle {
//           font-size: 12px;
//           color: #849087;
//           margin-bottom: 25px;
//         }

//         .artsum-enquiry .form-label {
//           font-size: 11px;
//           font-weight: 600;
//           color: #355443;
//           margin-bottom: 8px;
//         }

//         .artsum-enquiry .form-control,
//         .artsum-enquiry .form-select {
//           border: 1px solid #e0e9e1;
//           background: #fbfdfb;
//           border-radius: 7px;
//           padding: 12px 13px;
//           font-family: 'Poppins', sans-serif;
//           font-size: 11px;
//           color: #244333;
//           box-shadow: none;
//         }

//         .artsum-enquiry .form-control:focus,
//         .artsum-enquiry .form-select:focus {
//           border-color: #29934c;
//           background: #fff;
//           box-shadow: 0 0 0 3px rgba(41,147,76,0.08);
//         }

//         .artsum-enquiry .form-control::placeholder {
//           color: #a7b0a9;
//         }

//         .artsum-enquiry textarea {
//           resize: vertical;
//         }

//         .artsum-enquiry .submit-btn {
//           background: #16813c;
//           color: white;
//           border: none;
//           border-radius: 6px;
//           padding: 12px 25px;
//           font-family: 'Poppins', sans-serif;
//           font-size: 12px;
//           font-weight: 600;
//           transition: 0.3s ease;
//         }

//         .artsum-enquiry .submit-btn:hover {
//           background: #0b5830;
//           transform: translateY(-2px);
//         }

//         .artsum-enquiry .bottom-banner {
//           background: linear-gradient(110deg,#07563a,#003e2c);
//           border-radius: 10px;
//           padding: 25px 35px;
//           margin-top: 55px;
//           color: white;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 20px;
//         }

//         .artsum-enquiry .bottom-banner h4 {
//           font-size: 20px;
//           font-weight: 700;
//           margin-bottom: 5px;
//         }

//         .artsum-enquiry .bottom-banner p {
//           font-size: 11px;
//           color: #d1e5d8;
//           margin: 0;
//         }

//         @media(max-width: 767px) {
//           .artsum-enquiry {
//             padding: 45px 0;
//           }

//           .artsum-enquiry .main-heading {
//             font-size: 27px;
//           }

//           .artsum-enquiry .form-box {
//             padding: 23px 18px;
//           }

//           .artsum-enquiry .bottom-banner {
//             padding: 22px;
//             flex-direction: column;
//             align-items: flex-start;
//           }
//         }
//       `}</style>

//       <section className="artsum-enquiry">
//         <div className="container">

//           <div className="row align-items-center g-5">

//             {/* LEFT CONTENT */}
//             <div className="col-lg-5">

//               <span className="section-tag">
//                 Our Commitment
//               </span>

//               <h2 className="main-heading mt-3 mb-3">
//                 Let's Discuss Your
//                 <span> Requirements</span>
//               </h2>

//               <p className="description">
//                 Looking for reliable winding wire, solar transmission
//                 or armoured cable solutions for your business?
//                 Connect with ARTSUM INFRATECH for quality products,
//                 dependable service and professional support.
//               </p>

//               <div className="contact-card">
//                 <div className="contact-icon">✉</div>
//                 <div>
//                   <h6>Email Us</h6>
//                   <p>info@artsum.com</p>
//                 </div>
//               </div>

//               <div className="contact-card">
//                 <div className="contact-icon">⌖</div>
//                 <div>
//                   <h6>Our Location</h6>
//                   <p>Jalgaon, Maharashtra, India</p>
//                 </div>
//               </div>

//               <div className="contact-card">
//                 <div className="contact-icon">✓</div>
//                 <div>
//                   <h6>Quality Assurance</h6>
//                   <p>Reliable Products & Industrial Solutions</p>
//                 </div>
//               </div>

//             </div>

//             {/* RIGHT FORM */}
//             <div className="col-lg-7">

//               <div className="form-box">

//                 <span className="section-tag">
//                   Get In Touch
//                 </span>

//                 <h3 className="form-title mt-2">
//                   Send Your Enquiry
//                 </h3>

//                 <p className="form-subtitle">
//                   Share your requirements and our team will connect with you.
//                 </p>

//                 <form onSubmit={handleSubmit}>

//                   <div className="row g-3">

//                     <div className="col-md-6">
//                       <label className="form-label">Full Name *</label>
//                       <input
//                         className="form-control"
//                         type="text"
//                         name="name"
//                         placeholder="Enter your name"
//                         value={form.name}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>

//                     <div className="col-md-6">
//                       <label className="form-label">Company Name</label>
//                       <input
//                         className="form-control"
//                         type="text"
//                         name="company"
//                         placeholder="Enter company name"
//                         value={form.company}
//                         onChange={handleChange}
//                       />
//                     </div>

//                     <div className="col-md-6">
//                       <label className="form-label">Email Address *</label>
//                       <input
//                         className="form-control"
//                         type="email"
//                         name="email"
//                         placeholder="Enter email address"
//                         value={form.email}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>

//                     <div className="col-md-6">
//                       <label className="form-label">Phone Number *</label>
//                       <input
//                         className="form-control"
//                         type="tel"
//                         name="phone"
//                         placeholder="Enter phone number"
//                         pattern="[0-9]{10}"
//                         maxLength="10"
//                         value={form.phone}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>

//                     <div className="col-12">
//                       <label className="form-label">Interested Product *</label>
//                       <select
//                         className="form-select"
//                         name="product"
//                         value={form.product}
//                         onChange={handleChange}
//                         required
//                       >
//                         <option value="">Select Product</option>
//                         <option>Solar Transmission</option>
//                         <option>Solar Water Pump</option>
//                         <option>Winding Wire</option>
//                         <option>Armoured Cable</option>
//                         <option>Other Enquiry</option>
//                       </select>
//                     </div>

//                     <div className="col-12">
//                       <label className="form-label">Your Message *</label>
//                       <textarea
//                         className="form-control"
//                         name="message"
//                         rows="4"
//                         placeholder="Write your requirements here..."
//                         value={form.message}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>

//                     <div className="col-12 mt-4">
//                       <button type="submit" className="submit-btn">
//                         Submit Enquiry →
//                       </button>
//                     </div>

//                   </div>

//                 </form>
//               </div>

//             </div>

//           </div>

//           {/* BOTTOM BANNER */}
//           <div className="bottom-banner">
//             <div>
//               <h4>Powering Industries With Excellence</h4>
//               <p>
//                 Let's build reliable industrial solutions together.
//               </p>
//             </div>

//             <a
//               href="mailto:info@artsum.com"
//               className="btn btn-light btn-sm fw-semibold px-4 py-2"
//               style={{ color: "#126039", fontSize: "11px" }}
//             >
//               Contact Us →
//             </a>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default EnquirySection;

import React, { useState } from "react";

const EnquirySection = () => {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "91XXXXXXXXXX";

    const message = `
ARTSUM INFRATECH - NEW ENQUIRY

Name: ${form.name}
Company: ${form.company}
Email: ${form.email}
Phone: ${form.phone}
Product: ${form.product}
Message: ${form.message}
    `;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

        .artsum-contact {
          font-family: 'Poppins', sans-serif;
          padding: 85px 0;
          background: #f5f8f5;
        }

        .artsum-contact .contact-wrapper {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          border-radius: 16px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 15px 45px rgba(0,50,25,0.08);
          border: 1px solid #e5eee6;
        }

        /* LEFT PANEL */

        .artsum-contact .contact-left {
          background: linear-gradient(145deg,#075d3b,#003d2a);
          padding: 55px 42px;
          color: #fff;
          position: relative;
          overflow: hidden;
        }

        .artsum-contact .contact-left::before {
          content: "";
          position: absolute;
          width: 280px;
          height: 280px;
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 50%;
          right: -120px;
          bottom: -100px;
        }

        .artsum-contact .contact-left::after {
          content: "";
          position: absolute;
          width: 200px;
          height: 200px;
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 50%;
          right: -70px;
          bottom: -60px;
        }

        .artsum-contact .eyebrow {
          color: #a6e47a;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .artsum-contact .left-title {
          font-size: 35px;
          font-weight: 800;
          line-height: 1.3;
          margin: 18px 0;
          color: #fff;
        }

        .artsum-contact .left-title span {
          color: #9be36b;
        }

        .artsum-contact .left-desc {
          font-size: 12px;
          color: #d3e4d9;
          line-height: 2;
          margin-bottom: 38px;
        }

        .artsum-contact .info-item {
          display: flex;
          gap: 15px;
          align-items: center;
          margin-bottom: 27px;
          position: relative;
          z-index: 2;
        }

        .artsum-contact .info-icon {
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          border: 1px solid rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.08);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 19px;
          color: #a6e47a;
        }

        .artsum-contact .info-item h6 {
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 5px;
        }

        .artsum-contact .info-item p {
          font-size: 11px;
          color: #d1e0d6;
          margin: 0;
          word-break: break-word;
        }

        .artsum-contact .left-bottom {
          margin-top: 40px;
          padding-top: 25px;
          border-top: 1px solid rgba(255,255,255,0.18);
          font-size: 11px;
          color: #c6e0ce;
          position: relative;
          z-index: 2;
        }

        /* RIGHT PANEL */

        .artsum-contact .contact-right {
          padding: 48px 45px;
          background: #fff;
        }

        .artsum-contact .form-heading {
          font-size: 25px;
          font-weight: 800;
          color: #123c2b;
          margin: 12px 0 8px;
        }

        .artsum-contact .form-subheading {
          color: #7d8980;
          font-size: 11px;
          margin-bottom: 30px;
        }

        .artsum-contact .form-label {
          font-size: 11px;
          font-weight: 600;
          color: #294c39;
          margin-bottom: 8px;
        }

        .artsum-contact .form-control,
        .artsum-contact .form-select {
          background: #f8faf8;
          border: 1px solid #e3eae4;
          border-radius: 7px;
          padding: 13px 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 11px;
          color: #244333;
          box-shadow: none;
        }

        .artsum-contact .form-control:focus,
        .artsum-contact .form-select:focus {
          border-color: #29934c;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(41,147,76,0.08);
        }

        .artsum-contact .form-control::placeholder {
          color: #a6afa8;
        }

        .artsum-contact textarea {
          resize: vertical;
        }

        .artsum-contact .send-btn {
          background: #18813d;
          color: white;
          border: none;
          border-radius: 6px;
          padding: 14px 27px;
          font-size: 11px;
          font-weight: 600;
          font-family: 'Poppins', sans-serif;
          transition: 0.3s;
        }

        .artsum-contact .send-btn:hover {
          background: #075b36;
          transform: translateY(-2px);
        }

        .artsum-contact .form-note {
          color: #8a968d;
          font-size: 10px;
          margin-top: 15px;
        }

        @media(max-width: 991px) {
          .artsum-contact .contact-wrapper {
            grid-template-columns: 1fr;
          }

          .artsum-contact .contact-left {
            padding: 40px 30px;
          }

          .artsum-contact .contact-right {
            padding: 40px 30px;
          }
        }

        @media(max-width: 576px) {
          .artsum-contact {
            padding: 45px 0;
          }

          .artsum-contact .left-title {
            font-size: 28px;
          }

          .artsum-contact .form-heading {
            font-size: 22px;
          }

          .artsum-contact .contact-left,
          .artsum-contact .contact-right {
            padding: 30px 22px;
          }
        }
      `}</style>

      <section className="artsum-contact">
        <div className="container">

          <div className="contact-wrapper">

            {/* LEFT SIDE */}

            <div className="contact-left">

              <span className="eyebrow">
                GET IN TOUCH
              </span>

              <h2 className="left-title">
                Let's Build
                <br />
                Something
                <br />
                <span>Reliable Together.</span>
              </h2>

              <p className="left-desc">
                Have a project in mind? Looking for high-quality
                winding wire, solar transmission or armoured
                cable solutions? Our team is ready to help you
                find the right industrial solution.
              </p>

              <div className="info-item">
                <div className="info-icon">✉</div>
                <div>
                  <h6>Email Address</h6>
                  <p>info@artsum.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">⌖</div>
                <div>
                  <h6>Our Location</h6>
                  <p>Jalgaon, Maharashtra, India</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">✓</div>
                <div>
                  <h6>Our Commitment</h6>
                  <p>Quality Products & Reliable Solutions</p>
                </div>
              </div>

              <div className="left-bottom">
                ARTSUM INFRATECH PVT. LTD.
                <br />
                Powering Industries With Excellence.
              </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="contact-right">

              <span className="eyebrow">
                BUSINESS ENQUIRY
              </span>

              <h3 className="form-heading">
                Tell Us What You Need
              </h3>

              <p className="form-subheading">
                Fill in your details and our team will get back to you.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Company Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="company"
                      placeholder="Your company"
                      value={form.company}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Your email address"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      placeholder="10 digit mobile number"
                      pattern="[0-9]{10}"
                      maxLength="10"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Select Product *</label>
                    <select
                      className="form-select"
                      name="product"
                      value={form.product}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose your product</option>
                      <option>Solar Transmission</option>
                      <option>Solar Water Pump</option>
                      <option>Winding Wire</option>
                      <option>Armoured Cable</option>
                      <option>Other Products</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">
                      Your Requirements *
                    </label>
                    <textarea
                      className="form-control"
                      name="message"
                      rows="4"
                      placeholder="Describe your project or requirements..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mt-4">
                    <button type="submit" className="send-btn">
                      Send Enquiry &nbsp; →
                    </button>

                    <p className="form-note">
                      * Required fields. Your details will be used
                      to respond to your enquiry.
                    </p>
                  </div>

                </div>
              </form>

            </div>

          </div>

        </div>
      </section>
    </>
  );
};

export default EnquirySection;
