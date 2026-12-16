
import React, { useState } from "react";

const FAQSection = () => {
  const [active, setActive] = useState(0);

  const faqs = [
    {
      q: "What products does ARTSUM INFRATECH offer?",
      a: "ARTSUM INFRATECH offers industrial products and solutions including winding wire, solar transmission products, solar water pumps and armoured cables."
    },
    {
      q: "Which industries do you serve?",
      a: "We aim to serve manufacturing, infrastructure, renewable energy and power utility sectors with reliable industrial solutions."
    },
    {
      q: "Can I place bulk orders?",
      a: "Yes. You can share your bulk quantity and product requirements with our team to discuss availability and quotations."
    },
    {
      q: "Do you offer customized solutions?",
      a: "Share your technical specifications and application requirements with our team for a review of suitable product solutions."
    },
    {
      q: "How can I get a product quotation?",
      a: "Submit your enquiry through our website with product details, required quantity and specifications. Our team can then discuss your quotation."
    },
    {
      q: "How can I contact your team?",
      a: "You can contact our team through the website enquiry form or your verified company email address."
    }
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

        .artsum-faq-new {
          font-family: 'Poppins', sans-serif;
          background: #f5f8f5;
          padding: 90px 0;
          overflow: hidden;
        }

        .artsum-faq-new .faq-label {
          color: #23934a;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .artsum-faq-new .faq-left-title {
          font-size: 39px;
          font-weight: 800;
          color: #103e2c;
          line-height: 1.3;
        }

        .artsum-faq-new .faq-left-title span {
          color: #24934a;
        }

        .artsum-faq-new .faq-left-desc {
          font-size: 13px;
          line-height: 2;
          color: #7a887f;
          max-width: 380px;
          margin-top: 18px;
        }

        .artsum-faq-new .faq-count {
          margin-top: 35px;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #164b30;
          font-size: 12px;
          font-weight: 600;
        }

        .artsum-faq-new .faq-count span {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #e0f0e3;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #218747;
          font-weight: 700;
        }

        .artsum-faq-new .faq-card {
          background: white;
          border: 1px solid #e7eee8;
          border-radius: 10px;
          margin-bottom: 13px;
          transition: all .3s ease;
          overflow: hidden;
        }

        .artsum-faq-new .faq-card.open {
          border-color: #a9d5b3;
          box-shadow: 0 7px 22px rgba(17, 74, 39, .06);
        }

        .artsum-faq-new .faq-btn {
          width: 100%;
          padding: 20px 22px;
          border: none;
          background: transparent;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          text-align: left;
          font-family: inherit;
          cursor: pointer;
        }

        .artsum-faq-new .faq-question {
          display: flex;
          align-items: center;
          gap: 15px;
          color: #173f2d;
          font-size: 12px;
          font-weight: 600;
        }

        .artsum-faq-new .faq-number {
          color: #26964c;
          font-size: 11px;
          font-weight: 700;
        }

        .artsum-faq-new .faq-plus {
          width: 29px;
          height: 29px;
          min-width: 29px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #eef6ef;
          color: #218747;
          font-size: 19px;
          transition: .3s;
        }

        .artsum-faq-new .open .faq-plus {
          background: #18813d;
          color: white;
          transform: rotate(180deg);
        }

        .artsum-faq-new .faq-answer {
          padding: 0 65px 21px;
          font-size: 11px;
          line-height: 2;
          color: #77857b;
          animation: faqFade .25s ease;
        }

        @keyframes faqFade {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .artsum-faq-new .faq-help {
          margin-top: 28px;
          padding: 23px;
          background: #103f2d;
          border-radius: 10px;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .artsum-faq-new .faq-help h5 {
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .artsum-faq-new .faq-help p {
          font-size: 10px;
          color: #d0e2d5;
          margin: 0;
        }

        .artsum-faq-new .faq-help a {
          background: #a5df79;
          color: #10432d;
          text-decoration: none;
          padding: 11px 17px;
          border-radius: 5px;
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
        }

        @media(max-width:991px) {
          .artsum-faq-new .faq-left {
            margin-bottom: 35px;
          }
        }

        @media(max-width:576px) {
          .artsum-faq-new {
            padding: 55px 0;
          }

          .artsum-faq-new .faq-left-title {
            font-size: 30px;
          }

          .artsum-faq-new .faq-btn {
            padding: 17px 14px;
          }

          .artsum-faq-new .faq-question {
            font-size: 11px;
            gap: 9px;
          }

          .artsum-faq-new .faq-answer {
            padding: 0 48px 18px;
          }

          .artsum-faq-new .faq-help {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <section className="artsum-faq-new">
        <div className="container">
          <div className="row align-items-start">

            {/* LEFT CONTENT */}
            <div className="col-lg-4 faq-left">

              <span className="faq-label">
                HAVE QUESTIONS?
              </span>

              <h2 className="faq-left-title mt-3">
                Everything
                <br />
                You Need To
                <br />
                <span>Know.</span>
              </h2>

              <p className="faq-left-desc">
                Explore answers to frequently asked questions
                about our products, services and industrial
                solutions. We are here to make things simple
                for you.
              </p>

              <div className="faq-count">
                <span>06</span>
                Questions Answered
              </div>

            </div>

            {/* RIGHT FAQ */}
            <div className="col-lg-8">

              <div className="faq-list">

                {faqs.map((item, index) => (
                  <div
                    key={index}
                    className={`faq-card ${
                      active === index ? "open" : ""
                    }`}
                  >

                    <button
                      className="faq-btn"
                      onClick={() =>
                        setActive(active === index ? null : index)
                      }
                      aria-expanded={active === index}
                    >

                      <div className="faq-question">
                        <span className="faq-number">
                          0{index + 1}
                        </span>
                        <span>{item.q}</span>
                      </div>

                      <span className="faq-plus">
                        {active === index ? "−" : "+"}
                      </span>

                    </button>

                    {active === index && (
                      <div className="faq-answer">
                        {item.a}
                      </div>
                    )}

                  </div>
                ))}

              </div>

              <div className="faq-help">
                <div>
                  <h5>Still Have Questions?</h5>
                  <p>Let's discuss your business requirements.</p>
                </div>

                <a href="/contact">
                  CONTACT US →
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default FAQSection;
