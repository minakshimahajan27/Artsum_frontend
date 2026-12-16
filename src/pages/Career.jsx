
import React, { useState } from "react";
import {
  FaUsers,
  FaBriefcase,
  FaGraduationCap,
  FaChartLine,
  FaHandshake,
  FaCheckCircle,
  FaArrowRight,
  FaRocket,
  FaLightbulb,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane
} from "react-icons/fa";

export default function Career() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    message: ""
  });

  const positions = [
    {
      title: "Sales & Marketing Executive",
      department: "Sales & Marketing",
      type: "Full Time",
      location: "Nashik, Maharashtra",
      icon: <FaChartLine />,
      description:
        "Support business development, customer relationships and marketing activities."
    },
    {
      title: "Electrical Engineer",
      department: "Engineering",
      type: "Full Time",
      location: "Nashik, Maharashtra",
      icon: <FaLightbulb />,
      description:
        "Work on electrical and power-related project requirements and coordination."
    },
    {
      title: "Business Development Executive",
      department: "Business Development",
      type: "Full Time",
      location: "Nashik, Maharashtra",
      icon: <FaBriefcase />,
      description:
        "Explore business opportunities, coordinate with clients and support project development."
    },
    {
      title: "Project Coordinator",
      department: "Project Management",
      type: "Full Time",
      location: "Nashik, Maharashtra",
      icon: <FaUsers />,
      description:
        "Coordinate project activities, documentation and communication with relevant teams."
    }
  ];

  const benefits = [
    {
      icon: <FaGraduationCap />,
      title: "Learning & Development",
      description:
        "Opportunities to develop professional knowledge and practical skills."
    },
    {
      icon: <FaChartLine />,
      title: "Career Growth",
      description:
        "A professional environment focused on learning and career development."
    },
    {
      icon: <FaHandshake />,
      title: "Team Collaboration",
      description:
        "Work with a team that values coordination and shared goals."
    },
    {
      icon: <FaRocket />,
      title: "New Opportunities",
      description:
        "Explore opportunities across energy, electrical and industrial sectors."
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Career Application - ${formData.position}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Position: ${formData.position}
Experience: ${formData.experience}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:careers@siddhesha.org?subject=${subject}&body=${body}`;
  };

  return (
    <div className="career-page">

      {/* HERO SECTION */}
      <section className="career-hero">
        <div className="career-hero-overlay"></div>

        <div className="container career-hero-content">
          <span className="career-tag">
            ARTSUM INFRATECH PRIVATE LIMITED
          </span>

          <h1>
            Build Your <span>Career</span> With Us
          </h1>

          <p>
            Be part of a growing team working across energy,
            electrical and industrial solutions. Explore
            opportunities and grow with us.
          </p>

          <a href="#career-openings" className="career-btn">
            Explore Opportunities <FaArrowRight />
          </a>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="career-intro">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="career-intro-image">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                  alt="Professional team working together"
                />

                <div className="career-image-overlay">
                  <span>GROW WITH US</span>
                  <h3>Ideas. Innovation. Opportunities.</h3>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <span className="career-small-title">
                CAREERS AT ARTSUM
              </span>

              <h2>
                Grow Together,
                <span> Achieve Together</span>
              </h2>

              <p>
                At Artsum Infratech Private Limited, we believe
                people are an important part of business growth.
                We welcome individuals who are enthusiastic about
                learning, teamwork and professional development.
              </p>

              <p>
                Explore opportunities to contribute to projects
                and business activities across the energy,
                electrical and industrial sectors.
              </p>

              <div className="career-highlight">
                <FaCheckCircle />
                <span>Learning and professional development.</span>
              </div>

              <div className="career-highlight">
                <FaCheckCircle />
                <span>Collaborative working environment.</span>
              </div>

              <div className="career-highlight">
                <FaCheckCircle />
                <span>Opportunities to build new skills.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY JOIN US */}
      <section className="career-benefits">
        <div className="container">

          <div className="career-heading">
            <span className="career-small-title">
              WHY JOIN US
            </span>

            <h2>Build Your Future With Us</h2>

            <p>
              Discover opportunities to learn, contribute
              and grow in a professional environment.
            </p>
          </div>

          <div className="row g-4">
            {benefits.map((item, index) => (
              <div className="col-lg-3 col-md-6 col-12" key={index}>
                <div className="career-benefit-card">

                  <div className="career-benefit-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="career-card-line"></div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CAREER OPENINGS */}
      <section className="career-openings" id="career-openings">
        <div className="container">

          <div className="career-heading">
            <span className="career-small-title">
              CAREER OPPORTUNITIES
            </span>

            <h2>Explore Our Job Opportunities</h2>

            <p>
              Explore the following example job roles and
              submit your interest through the application form.
              Actual vacancies should be confirmed by our team.
            </p>
          </div>

          <div className="row g-4">
            {positions.map((job, index) => (
              <div className="col-lg-6 col-md-6 col-12" key={index}>
                <div className="career-job-card">

                  <div className="career-job-top">
                    <div className="career-job-icon">
                      {job.icon}
                    </div>

                    <span className="career-job-type">
                      {job.type}
                    </span>
                  </div>

                  <h3>{job.title}</h3>

                  <p>{job.description}</p>

                  <div className="career-job-details">
                    <span>
                      <FaBriefcase /> {job.department}
                    </span>

                    <span>
                      <FaMapMarkerAlt /> {job.location}
                    </span>
                  </div>

                  <a
                    href="#career-apply"
                    className="career-job-link"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        position: job.title
                      })
                    }
                  >
                    Apply Now <FaArrowRight />
                  </a>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* APPLICATION PROCESS */}
      <section className="career-process">
        <div className="container">

          <div className="career-heading">
            <span className="career-small-title">
              HOW TO APPLY
            </span>

            <h2>Our Application Process</h2>

            <p>
              Follow these simple steps to express your interest
              in career opportunities at Artsum Infratech.
            </p>
          </div>

          <div className="row g-4">
            {[
              {
                no: "01",
                title: "Submit Application",
                desc: "Share your details and resume with our team."
              },
              {
                no: "02",
                title: "Application Review",
                desc: "Our team reviews your application and experience."
              },
              {
                no: "03",
                title: "Discussion",
                desc: "Suitable applicants may be contacted for further discussion."
              },
              {
                no: "04",
                title: "Next Steps",
                desc: "Selected candidates are informed about the next steps."
              }
            ].map((step, index) => (
              <div className="col-lg-3 col-md-6 col-12" key={index}>
                <div className="career-process-card">
                  <span>{step.no}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <FaCheckCircle className="career-process-check" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="career-apply" id="career-apply">
        <div className="container">
          <div className="row g-5 align-items-start">

            <div className="col-lg-5">
              <span className="career-small-title">
                JOIN OUR TEAM
              </span>

              <h2>
                Ready to Start Your
                <span> Career Journey?</span>
              </h2>

              <p>
                Interested in working with us? Share your details
                through the application form. Our team can contact
                you if a suitable opportunity is available.
              </p>

              <div className="career-contact-info">
                <div>
                  <FaEnvelope />
                  <span>Contact our team for career enquiries.</span>
                </div>

                <div>
                  <FaMapMarkerAlt />
                  <span>Nashik, Maharashtra, India</span>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <form
                className="career-form"
                onSubmit={handleSubmit}
              >

                <h3>Career Application</h3>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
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
                    <label>Position Applying For *</label>
                    <select
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Position</option>

                      {positions.map((job, index) => (
                        <option key={index} value={job.title}>
                          {job.title}
                        </option>
                      ))}

                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label>Experience</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                    >
                      <option value="">Select Experience</option>
                      <option value="Fresher">Fresher</option>
                      <option value="1-2 Years">1-2 Years</option>
                      <option value="3-5 Years">3-5 Years</option>
                      <option value="5+ Years">5+ Years</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label>Message</label>
                    <textarea
                      name="message"
                      rows="4"
                      placeholder="Tell us about yourself..."
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="career-submit-btn">
                      Submit Application <FaPaperPlane />
                    </button>
                  </div>

                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="career-cta">
        <div className="container">
          <h2>Let's Grow Together</h2>

          <p>
            Be a part of our journey towards new opportunities
            and professional growth.
          </p>

          <a href="/contact" className="career-btn">
            Contact Us <FaArrowRight />
          </a>
        </div>
      </section>

      {/* CSS */}
      <style>{`

        .career-page {
          font-family: Arial, sans-serif;
          color: #183d2e;
          overflow: hidden;
        }

        /* HERO */

        .career-hero {
          min-height: 440px;
          display: flex;
          align-items: center;
          position: relative;
          background:
            linear-gradient(90deg, rgba(5,38,27,.94), rgba(10,75,49,.75)),
            url("https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85")
            center/cover no-repeat;
        }

        .career-hero-content {
          position: relative;
          z-index: 2;
          padding-top: 75px;
          padding-bottom: 75px;
          color: #fff;
        }

        .career-tag,
        .career-small-title {
          color: #78c943;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .career-hero h1 {
          font-size: clamp(38px, 6vw, 66px);
          font-weight: 800;
          margin: 18px 0;
        }

        .career-hero h1 span {
          color: #8bd64d;
        }

        .career-hero p {
          max-width: 650px;
          font-size: 17px;
          line-height: 1.8;
          color: #e3eee7;
        }

        .career-btn {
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

        .career-btn:hover {
          background: #fff;
          color: #174c35;
          transform: translateY(-3px);
        }

        /* INTRO */

        .career-intro {
          padding: 85px 0;
        }

        .career-intro-image {
          height: 420px;
          position: relative;
          overflow: hidden;
          border-radius: 14px;
        }

        .career-intro-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .career-image-overlay {
          position: absolute;
          inset: 0;
          padding: 35px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          background: linear-gradient(
            0deg,
            rgba(5,39,26,.9),
            transparent
          );
          color: #fff;
        }

        .career-image-overlay span {
          color: #a7e576;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .career-image-overlay h3 {
          font-size: 30px;
          font-weight: 800;
          margin-top: 10px;
        }

        .career-intro h2,
        .career-apply h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          margin: 15px 0;
          line-height: 1.25;
        }

        .career-intro h2 span,
        .career-apply h2 span {
          color: #69b33e;
        }

        .career-intro p,
        .career-apply p {
          color: #68776f;
          font-size: 15px;
          line-height: 1.9;
        }

        .career-highlight {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 16px;
          color: #315640;
          font-weight: 600;
          font-size: 14px;
        }

        .career-highlight svg {
          color: #70b83e;
          font-size: 19px;
          flex-shrink: 0;
        }

        /* HEADINGS */

        .career-heading {
          max-width: 700px;
          margin: 0 auto 45px;
          text-align: center;
        }

        .career-heading h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          color: #173d2e;
          margin: 15px 0;
        }

        .career-heading p {
          color: #68776f;
          line-height: 1.8;
        }

        /* BENEFITS */

        .career-benefits {
          padding: 80px 0;
          background: #f4f8f4;
        }

        .career-benefit-card {
          height: 100%;
          padding: 35px 25px;
          background: #fff;
          border-radius: 10px;
          border: 1px solid #e5eee5;
          transition: .3s;
        }

        .career-benefit-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(20,65,42,.12);
        }

        .career-benefit-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #eaf5e5;
          color: #58a43b;
          font-size: 27px;
          margin-bottom: 25px;
        }

        .career-benefit-card h3 {
          font-size: 19px;
          font-weight: 800;
          margin-bottom: 14px;
        }

        .career-benefit-card p {
          color: #718077;
          font-size: 14px;
          line-height: 1.8;
        }

        .career-card-line {
          height: 3px;
          width: 45px;
          background: #7bc344;
          border-radius: 5px;
          margin-top: 20px;
        }

        /* JOB OPENINGS */

        .career-openings {
          padding: 85px 0;
        }

        .career-job-card {
          height: 100%;
          padding: 30px;
          border: 1px solid #e3ece4;
          border-radius: 12px;
          background: #fff;
          transition: .3s;
        }

        .career-job-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(20,65,42,.1);
          border-color: #8bc85b;
        }

        .career-job-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
        }

        .career-job-icon {
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: #eaf5e5;
          color: #58a43b;
          font-size: 24px;
        }

        .career-job-type {
          background: #eef7e9;
          color: #438d34;
          padding: 7px 13px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
        }

        .career-job-card h3 {
          font-size: 21px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .career-job-card p {
          color: #718077;
          font-size: 14px;
          line-height: 1.8;
          min-height: 75px;
        }

        .career-job-details {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 17px 0;
          border-top: 1px solid #edf1ed;
          color: #607267;
          font-size: 13px;
        }

        .career-job-details span {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .career-job-details svg {
          color: #68ae3e;
        }

        .career-job-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 8px;
          color: #438d34;
          font-weight: 700;
          text-decoration: none;
        }

        .career-job-link:hover {
          gap: 15px;
          color: #173d2e;
        }

        /* APPLICATION PROCESS */

        .career-process {
          padding: 80px 0;
          background: #f4f8f4;
        }

        .career-process-card {
          height: 100%;
          padding: 30px 25px;
          background: #fff;
          border-radius: 10px;
          border: 1px solid #e5eee5;
          transition: .3s;
        }

        .career-process-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 25px rgba(20,65,42,.1);
        }

        .career-process-card > span {
          display: block;
          color: #78c442;
          font-size: 35px;
          font-weight: 800;
          margin-bottom: 20px;
        }

        .career-process-card h3 {
          font-size: 19px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .career-process-card p {
          color: #718077;
          font-size: 14px;
          line-height: 1.8;
        }

        .career-process-check {
          color: #75bd43;
          font-size: 22px;
          margin-top: 15px;
        }

        /* APPLICATION FORM */

        .career-apply {
          padding: 85px 0;
        }

        .career-contact-info {
          margin-top: 30px;
        }

        .career-contact-info div {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 18px;
          color: #315640;
          font-weight: 600;
        }

        .career-contact-info svg {
          color: #68ae3e;
          font-size: 20px;
        }

        .career-form {
          padding: 35px;
          background: #f5f8f5;
          border-radius: 12px;
          border: 1px solid #e4ece4;
        }

        .career-form h3 {
          font-size: 25px;
          font-weight: 800;
          margin-bottom: 25px;
          color: #173d2e;
        }

        .career-form label {
          display: block;
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #315640;
        }

        .career-form input,
        .career-form select,
        .career-form textarea {
          width: 100%;
          padding: 13px 14px;
          border: 1px solid #dce6dc;
          background: #fff;
          border-radius: 5px;
          outline: none;
          color: #263e31;
          font-size: 14px;
        }

        .career-form input:focus,
        .career-form select:focus,
        .career-form textarea:focus {
          border-color: #78c442;
          box-shadow: 0 0 0 3px rgba(120,196,66,.12);
        }

        .career-form textarea {
          resize: vertical;
        }

        .career-submit-btn {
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

        .career-submit-btn:hover {
          background: #174c35;
          color: #fff;
        }

        /* CTA */

        .career-cta {
          padding: 75px 15px;
          text-align: center;
          color: #fff;
          background: linear-gradient(120deg, #103e2c, #17613e);
        }

        .career-cta h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
        }

        .career-cta p {
          color: #d5e6dc;
          line-height: 1.8;
        }

        /* RESPONSIVE */

        @media(max-width: 767px) {

          .career-hero {
            min-height: 380px;
          }

          .career-hero-content {
            padding-top: 60px;
            padding-bottom: 60px;
          }

          .career-hero p {
            font-size: 15px;
          }

          .career-intro {
            padding: 55px 0;
          }

          .career-intro-image {
            height: 300px;
          }

          .career-image-overlay {
            padding: 22px;
          }

          .career-image-overlay h3 {
            font-size: 23px;
          }

          .career-benefits,
          .career-process {
            padding: 55px 0;
          }

          .career-openings {
            padding: 55px 0;
          }

          .career-apply {
            padding: 55px 0;
          }

          .career-benefit-card {
            padding: 28px 22px;
          }

          .career-job-card {
            padding: 23px;
          }

          .career-form {
            padding: 23px 18px;
          }

          .career-cta {
            padding: 55px 15px;
          }
        }

      `}</style>

    </div>
  );
}
