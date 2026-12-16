
import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
  FaPaperPlane,
  FaBuilding,
  FaGlobe,
  FaCheckCircle
} from "react-icons/fa";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = "YOUR_EMAIL@example.com";

    const subject = encodeURIComponent(
      formData.subject || "Website Enquiry"
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="container contact-hero-content">
          <span className="contact-tag">
            ARTSUM INFRATECH PRIVATE LIMITED
          </span>

          <h1>
            Get In <span>Touch</span>
          </h1>

          <p>
            Have a project or business enquiry? Connect with our
            team to discuss your requirements. We look forward
            to hearing from you.
          </p>

          <a href="#contact-details" className="contact-btn">
            Contact Us <FaArrowRight />
          </a>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="contact-intro" id="contact-details">
        <div className="container">

          <div className="contact-heading">
            <span className="contact-small-title">
              CONTACT US
            </span>

            <h2>
              Let's Start a <span>Conversation</span>
            </h2>

            <p>
              Whether you have a question, project requirement
              or business enquiry, our team is ready to connect
              with you.
            </p>
          </div>

          <div className="row g-4">

            {/* PHONE */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <FaPhoneAlt />
                </div>

                <h3>Call Us</h3>

                <p>
                  Connect with our team for business enquiries
                  and assistance.
                </p>

                <span className="contact-detail-placeholder">
                  +91 XXXXX XXXXX
                </span>
              </div>
            </div>

            {/* EMAIL */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <FaEnvelope />
                </div>

                <h3>Email Us</h3>

                <p>
                  Send us your enquiries and project requirements
                  through email.
                </p>

                <span className="contact-detail-placeholder">
                  artsuminfra@gmail.com
                </span>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="col-lg-4 col-md-6 col-12">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <FaMapMarkerAlt />
                </div>

                <h3>Our Location</h3>

                <p>
                  Visit or connect with our team for business
                  discussions.
                </p>

                <span className="contact-detail-placeholder">
                 Plot No. A 26/1, NICE Area, MIDC Satpur, Nashik – 422007.
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="contact-main">
        <div className="container">

          <div className="row g-5 align-items-stretch">

            {/* LEFT INFORMATION */}
            <div className="col-lg-5">
              <div className="contact-left">

                <span className="contact-small-title">
                  GET IN TOUCH
                </span>

                <h2>
                  We Are Here to
                  <span> Help You</span>
                </h2>

                <p>
                  At Artsum Infratech Private Limited, we value
                  every enquiry. Share your requirements with us
                  and our team can connect with you for further
                  discussion.
                </p>

                <div className="contact-left-item">
                  <div className="contact-left-icon">
                    <FaBuilding />
                  </div>

                  <div>
                    <h4>Company</h4>
                    <p>ARTSUM INFRATECH PRIVATE LIMITED</p>
                  </div>
                </div>

                <div className="contact-left-item">
                  <div className="contact-left-icon">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <h4>Address</h4>
                    <p>
                      Plot No. 25, MIDC Rahud,
                      Chandwad, Nashik, Maharashtra - 423104
                    </p>
                  </div>
                </div>

                <div className="contact-left-item">
                  <div className="contact-left-icon">
                    <FaClock />
                  </div>

                  <div>
                    <h4>Business Enquiries</h4>
                    <p>Contact us for project and business discussions.</p>
                  </div>
                </div>

                <div className="contact-social-text">
                  <FaGlobe />
                  <span>Let's connect and grow together.</span>
                </div>

              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="col-lg-7">
              <div className="contact-form-box">

                <div className="contact-form-heading">
                  <span className="contact-small-title">
                    SEND AN ENQUIRY
                  </span>

                  <h3>Write To Us</h3>

                  <p>
                    Fill in the details below and share your
                    requirements with our team.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label>Full Name *</label>

                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label>Email Address *</label>

                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label>Mobile Number *</label>

                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label>Subject *</label>

                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Enquiry Type</option>
                        <option value="Solar Energy Enquiry">
                          Solar Energy
                        </option>
                        <option value="Power Transmission Enquiry">
                          Power Transmission
                        </option>
                        <option value="Winding Wire Enquiry">
                          Winding Wire
                        </option>
                        <option value="Armoured Cable Enquiry">
                          Armoured Cable
                        </option>
                        <option value="Business Enquiry">
                          Business Enquiry
                        </option>
                        <option value="Other Enquiry">
                          Other
                        </option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label>Your Message *</label>

                      <textarea
                        name="message"
                        rows="5"
                        placeholder="Write your enquiry here..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="contact-submit-btn"
                      >
                        Send Message <FaPaperPlane />
                      </button>
                    </div>

                  </div>

                </form>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="contact-map-section">
        <div className="container">

          <div className="contact-heading">
            <span className="contact-small-title">
              FIND US
            </span>

            <h2>
              Our <span>Location</span>
            </h2>

            <p>
              Find our business location in Chandwad,
              Nashik, Maharashtra.
            </p>
          </div>

          {/* <div className="contact-map">
            <iframe
              title="ARTSUM INFRATECH Location"
              src="https://www.google.com/maps?q=Plot%20No.%2025%2C%20MIDC%20Rahud%2C%20Chandwad%2C%20Nashik%2C%20Maharashtra%20423104&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div> */}

<div className="contact-map">
  <iframe
    title="ARTSUM INFRATECH Location - Nashik"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7127.499546477292!2d73.74090294131565!3d19.997598125623504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb802ca9b0c5%3A0xc6a3376ea59e07f8!2sNICE%20Area%2C%20MIDC%2C%20Parijat%20Nagar%2C%20Nashik%2C%20Maharashtra!5e1!3m2!1sen!2sin!4v1797397190048!5m2!1sen!2sin"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
  ></iframe>
</div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="contact-cta">
        <div className="container">

          <div className="contact-cta-content">
            <span>ARTSUM INFRATECH PRIVATE LIMITED</span>

            <h2>
              Let's Work Together
              to Build a Better Future
            </h2>

            <p>
              Connect with us for your next project,
              business enquiry or partnership opportunity.
            </p>

            <a href="#contact-details" className="contact-btn">
              Get In Touch <FaArrowRight />
            </a>
          </div>

        </div>
      </section>

      {/* CSS */}
      <style>{`

        .contact-page {
          font-family: Arial, sans-serif;
          color: #183d2e;
          overflow: hidden;
        }

        /* HERO */

        .contact-hero {
          min-height: 430px;
          display: flex;
          align-items: center;
          position: relative;
          background:
            linear-gradient(
              90deg,
              rgba(5,38,27,.94),
              rgba(10,75,49,.75)
            ),
            url("https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85")
            center/cover no-repeat;
        }

        .contact-hero-content {
          position: relative;
          z-index: 2;
          padding-top: 75px;
          padding-bottom: 75px;
          color: #fff;
        }

        .contact-tag,
        .contact-small-title {
          color: #78c943;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .contact-hero h1 {
          font-size: clamp(42px, 6vw, 68px);
          font-weight: 800;
          margin: 18px 0;
        }

        .contact-hero h1 span {
          color: #8bd64d;
        }

        .contact-hero p {
          max-width: 650px;
          font-size: 17px;
          line-height: 1.8;
          color: #e3eee7;
        }

        .contact-btn {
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

        .contact-btn:hover {
          background: #fff;
          color: #174c35;
          transform: translateY(-3px);
        }

        /* INTRO */

        .contact-intro {
          padding: 80px 0;
        }

        .contact-heading {
          max-width: 700px;
          margin: 0 auto 45px;
          text-align: center;
        }

        .contact-heading h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          color: #173d2e;
          margin: 15px 0;
        }

        .contact-heading h2 span {
          color: #69b33e;
        }

        .contact-heading p {
          color: #68776f;
          line-height: 1.8;
        }

        /* INFO CARDS */

        .contact-info-card {
          height: 100%;
          padding: 35px 25px;
          text-align: center;
          border: 1px solid #e5eee5;
          border-radius: 12px;
          background: #fff;
          transition: .3s;
        }

        .contact-info-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(20,65,42,.12);
        }

        .contact-info-icon {
          width: 65px;
          height: 65px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eaf5e5;
          color: #58a43b;
          border-radius: 12px;
          font-size: 25px;
        }

        .contact-info-card h3 {
          font-size: 21px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .contact-info-card p {
          color: #718077;
          font-size: 14px;
          line-height: 1.8;
        }

        .contact-detail-placeholder {
          display: block;
          margin-top: 15px;
          color: #438d34;
          font-weight: 700;
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        /* CONTACT MAIN */

        .contact-main {
          padding: 85px 0;
          background: #f4f8f4;
        }

        .contact-left {
          padding: 20px 0;
        }

        .contact-left h2 {
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 800;
          line-height: 1.25;
          margin: 18px 0;
        }

        .contact-left h2 span {
          color: #69b33e;
        }

        .contact-left > p {
          color: #68776f;
          font-size: 15px;
          line-height: 1.9;
        }

        .contact-left-item {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          margin-top: 28px;
        }

        .contact-left-icon {
          min-width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #e3f1dc;
          color: #58a43b;
          border-radius: 8px;
          font-size: 19px;
        }

        .contact-left-item h4 {
          font-size: 17px;
          font-weight: 800;
          margin-bottom: 7px;
        }

        .contact-left-item p {
          color: #68776f;
          font-size: 14px;
          line-height: 1.7;
          margin: 0;
        }

        .contact-social-text {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 30px;
          color: #438d34;
          font-weight: 700;
        }

        /* FORM */

        .contact-form-box {
          padding: 38px;
          background: #fff;
          border-radius: 12px;
          border: 1px solid #e5eee5;
          box-shadow: 0 8px 30px rgba(20,65,42,.06);
        }

        .contact-form-heading {
          margin-bottom: 28px;
        }

        .contact-form-heading h3 {
          font-size: 28px;
          font-weight: 800;
          margin: 12px 0;
          color: #173d2e;
        }

        .contact-form-heading p {
          color: #718077;
          font-size: 14px;
        }

        .contact-form-box label {
          display: block;
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #315640;
        }

        .contact-form-box input,
        .contact-form-box select,
        .contact-form-box textarea {
          width: 100%;
          padding: 13px 14px;
          border: 1px solid #dce6dc;
          background: #fff;
          border-radius: 5px;
          outline: none;
          color: #263e31;
          font-size: 14px;
        }

        .contact-form-box input:focus,
        .contact-form-box select:focus,
        .contact-form-box textarea:focus {
          border-color: #78c442;
          box-shadow: 0 0 0 3px rgba(120,196,66,.12);
        }

        .contact-form-box textarea {
          resize: vertical;
        }

        .contact-submit-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 25px;
          border: none;
          border-radius: 5px;
          background: #78c442;
          color: #153c2b;
          font-weight: 700;
          cursor: pointer;
          transition: .3s;
        }

        .contact-submit-btn:hover {
          background: #174c35;
          color: #fff;
        }

        /* MAP */

        .contact-map-section {
          padding: 80px 0;
        }

        .contact-map {
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid #e4ece4;
          box-shadow: 0 8px 25px rgba(20,65,42,.08);
        }

        .contact-map iframe {
          display: block;
        }

        /* CTA */

        .contact-cta {
          padding: 80px 15px;
          text-align: center;
          color: #fff;
          background: linear-gradient(120deg, #103e2c, #17613e);
        }

        .contact-cta-content {
          max-width: 750px;
          margin: auto;
        }

        .contact-cta-content > span {
          color: #a4df70;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .contact-cta h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          margin: 18px 0;
        }

        .contact-cta p {
          color: #d5e6dc;
          line-height: 1.8;
        }

        /* RESPONSIVE */

        @media(max-width: 767px) {

          .contact-hero {
            min-height: 370px;
          }

          .contact-hero-content {
            padding-top: 60px;
            padding-bottom: 60px;
          }

          .contact-hero p {
            font-size: 15px;
          }

          .contact-intro,
          .contact-main,
          .contact-map-section {
            padding: 55px 0;
          }

          .contact-info-card {
            padding: 28px 22px;
          }

          .contact-form-box {
            padding: 25px 18px;
          }

          .contact-form-heading h3 {
            font-size: 24px;
          }

          .contact-map iframe {
            height: 300px;
          }

          .contact-cta {
            padding: 55px 15px;
          }
        }

      `}</style>

    </div>
  );
}

