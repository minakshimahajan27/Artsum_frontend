
import React, { useEffect, useRef, useState } from "react";

export default function WireScrollShowcase() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  const pages = [
    {
      label: "ARTSUM INFRATECH",
      number: "01",
      title: "Engineering Quality.",
      highlight: "Powering Industries.",
      description:
        "Precision-focused wire manufacturing solutions for dependable industrial applications.",
      tag: "OUR MANUFACTURING",
      type: "intro",
    },
    {
      label: "OUR PRODUCTS",
      number: "02",
      title: "Copper",
      highlight: "Winding Wire",
      description:
        "Copper winding wire solutions designed for electrical and industrial applications.",
      tag: "COPPER SERIES",
      type: "copper",
    },
    {
      label: "OUR PRODUCTS",
      number: "03",
      title: "Aluminium",
      highlight: "Winding Wire",
      description:
        "Reliable aluminium winding wire for a range of electrical manufacturing requirements.",
      tag: "ALUMINIUM SERIES",
      type: "aluminium",
    },
    {
      label: "OUR PRODUCTS",
      number: "04",
      title: "Enamelled",
      highlight: "Copper Wire",
      description:
        "Insulated copper wire solutions for electrical winding applications.",
      tag: "ENAMELLED SERIES",
      type: "enamel",
    },
    {
      label: "OUR PROCESS",
      number: "05",
      title: "Precision in",
      highlight: "Every Process.",
      description:
        "From material selection to processing and quality inspection, we focus on consistency at every stage.",
      tag: "QUALITY & MANUFACTURING",
      type: "factory",
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame;

    const updateScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const total = section.offsetHeight - window.innerHeight;

        if (total <= 0) return;

        const current = Math.max(
          0,
          Math.min(1, -rect.top / total)
        );

        const index = Math.min(
          pages.length - 1,
          Math.floor(current * pages.length)
        );

        setProgress(current * 100);
        setActive(index);
      });
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });
    window.addEventListener("resize", updateScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const page = pages[active];

  return (
    <>
      <section
        className="artsum-scroll-section"
        ref={sectionRef}
      >
        <div className="artsum-sticky-screen">
          <div className="artsum-progress">
            <div
              className="artsum-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="artsum-top-label">
            <span>ARTSUM INFRATECH</span>
            <span>WIRE MANUFACTURING</span>
          </div>

          <div className="artsum-slide" key={page.number}>
            <div className="artsum-slide-content">
              <div className="artsum-copy">
                <span className="artsum-tag">
                  <i /> {page.tag}
                </span>

                <span className="artsum-number">
                  {page.number} / 05
                </span>

                <h1>
                  {page.title}
                  <span>{page.highlight}</span>
                </h1>

                <p>{page.description}</p>

                <div className="artsum-scroll-hint">
                  <span className="artsum-mouse">
                    <span />
                  </span>
                  <span>SCROLL TO EXPLORE</span>
                </div>
              </div>

              <div className="artsum-visual">
                <WireArtwork type={page.type} />

                <div className="artsum-visual-caption">
                  <span>ARTSUM</span>
                  <span>ENGINEERED FOR PERFORMANCE</span>
                </div>
              </div>
            </div>
          </div>

          <div className="artsum-bottom">
            <span>PRECISION • QUALITY • RELIABILITY</span>

            <div className="artsum-dots">
              {pages.map((item, index) => (
                <span
                  key={item.number}
                  className={active === index ? "active" : ""}
                />
              ))}
            </div>

            <span>SCROLL {page.number}</span>
          </div>
        </div>
      </section>

      <style>{`
        .artsum-scroll-section {
          position: relative;
          height: 500vh;
          background: #f7f9f5;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .artsum-sticky-screen {
          position: sticky;
          top: 0;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          overflow: hidden;
          background:
            radial-gradient(circle at 80% 45%, #e5f0e4 0%, transparent 38%),
            #f7f9f5;
          display: flex;
          flex-direction: column;
        }

        .artsum-progress {
          height: 4px;
          width: 100%;
          background: #dce8dd;
          position: absolute;
          top: 0;
          left: 0;
          z-index: 5;
        }

        .artsum-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #176b3a, #a6df58);
          transition: width .08s linear;
        }

        .artsum-top-label {
          display: flex;
          justify-content: space-between;
          padding: 27px 7%;
          color: #183b2b;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          border-bottom: 1px solid #e1ece3;
        }

        .artsum-slide {
          flex: 1;
          display: flex;
          align-items: center;
          animation: artsumEnter .65s ease both;
        }

        @keyframes artsumEnter {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .artsum-slide-content {
          width: 86%;
          max-width: 1450px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 50px;
          align-items: center;
        }

        .artsum-copy {
          position: relative;
          z-index: 2;
        }

        .artsum-tag {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #176b3a;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .artsum-tag i {
          width: 28px;
          height: 3px;
          border-radius: 5px;
          background: #80b85b;
        }

        .artsum-number {
          display: block;
          color: #a5b6a8;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          margin-bottom: 15px;
        }

        .artsum-copy h1 {
          font-size: clamp(38px, 5.2vw, 76px);
          line-height: 1.12;
          font-weight: 800;
          color: #183b2b;
          margin: 0 0 22px;
        }

        .artsum-copy h1 span {
          display: block;
          color: #258348;
        }

        .artsum-copy p {
          color: #68756d;
          font-size: 16px;
          line-height: 1.9;
          max-width: 480px;
          margin-bottom: 35px;
        }

        .artsum-scroll-hint {
          display: flex;
          align-items: center;
          gap: 13px;
          color: #176b3a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .artsum-mouse {
          width: 23px;
          height: 35px;
          border: 2px solid #176b3a;
          border-radius: 15px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }

        .artsum-mouse span {
          width: 3px;
          height: 7px;
          background: #176b3a;
          border-radius: 5px;
          animation: artsumMouse 1.3s infinite;
        }

        @keyframes artsumMouse {
          to {
            transform: translateY(10px);
            opacity: 0;
          }
        }

        .artsum-visual {
          position: relative;
          min-height: 480px;
          height: min(65vh, 650px);
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(140deg, #e5f0e5, #f8faf5);
          border-radius: 28px;
          overflow: hidden;
          border: 1px solid #dce9dc;
        }

        .artsum-visual svg {
          width: 100%;
          height: 100%;
          max-height: 540px;
        }

        .artsum-visual-caption {
          position: absolute;
          bottom: 25px;
          left: 28px;
          right: 28px;
          display: flex;
          justify-content: space-between;
          color: #183b2b;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .artsum-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 22px 7%;
          border-top: 1px solid #e1ece3;
          color: #68756d;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .artsum-dots {
          display: flex;
          gap: 9px;
        }

        .artsum-dots span {
          width: 7px;
          height: 7px;
          border-radius: 10px;
          background: #c5d7c7;
          transition: .3s;
        }

        .artsum-dots span.active {
          width: 25px;
          background: #176b3a;
        }

        @media(max-width: 767px) {
          .artsum-scroll-section {
            height: 450vh;
          }

          .artsum-sticky-screen {
            min-height: 560px;
          }

          .artsum-top-label {
            padding: 20px 5%;
            font-size: 8px;
            letter-spacing: 1px;
          }

          .artsum-slide-content {
            width: 90%;
            grid-template-columns: 1fr;
            gap: 15px;
            padding: 18px 0;
          }

          .artsum-copy h1 {
            font-size: clamp(34px, 9vw, 48px);
          }

          .artsum-copy p {
            font-size: 12px;
            line-height: 1.7;
            margin-bottom: 15px;
          }

          .artsum-tag {
            margin-bottom: 12px;
            font-size: 9px;
          }

          .artsum-number {
            margin-bottom: 8px;
          }

          .artsum-visual {
            min-height: 210px;
            height: 29vh;
            border-radius: 18px;
          }

          .artsum-visual-caption {
            bottom: 12px;
            left: 15px;
            right: 15px;
            font-size: 7px;
          }

          .artsum-scroll-hint {
            font-size: 8px;
          }

          .artsum-mouse {
            width: 18px;
            height: 27px;
          }

          .artsum-bottom {
            padding: 15px 5%;
            font-size: 7px;
          }

          .artsum-dots {
            gap: 5px;
          }

          .artsum-dots span {
            width: 5px;
            height: 5px;
          }

          .artsum-dots span.active {
            width: 17px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .artsum-slide,
          .artsum-mouse span {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

function WireArtwork({ type }) {
  const isAluminium = type === "aluminium";
  const isEnamel = type === "enamel";
  const isFactory = type === "factory";
  const isIntro = type === "intro";

  const wireColor = isAluminium
    ? "#b7c2c8"
    : isEnamel
    ? "#9e3525"
    : "#c77a35";

  return (
    <svg viewBox="0 0 600 500" fill="none">
      <defs>
        <linearGradient id="artsumMetal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff2cf"/>
          <stop offset=".4" stopColor={wireColor}/>
          <stop offset="1" stopColor="#58371e"/>
        </linearGradient>
        <linearGradient id="artsumDark" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#315e42"/>
          <stop offset="1" stopColor="#102f21"/>
        </linearGradient>
      </defs>

      {isFactory ? (
        <>
          <path d="M60 390V180L180 110V180L310 100V180L440 120V390Z" fill="#d1e3d2"/>
          <path d="M85 210H420V390H85Z" fill="#183b2b"/>
          <path d="M110 245H400V355H110Z" fill="#8cae91"/>
          {[150,220,290,360].map(x => (
            <rect key={x} x={x} y="255" width="25" height="85" rx="4" fill="#dcebdc"/>
          ))}
          <path d="M75 390H475" stroke="#176b3a" strokeWidth="12"/>
          <circle cx="300" cy="205" r="54" stroke="#b77a3c" strokeWidth="16"/>
          <circle cx="300" cy="205" r="23" fill="#f7f9f5" stroke="#b77a3c" strokeWidth="9"/>
        </>
      ) : (
        <>
          <ellipse cx="300" cy="380" rx="195" ry="35" fill="#b8cdb9"/>
          <path d="M170 155H430V365H170Z" fill="url(#artsumDark)" opacity=".95"/>
          <ellipse cx="300" cy="155" rx="130" ry="43" fill="#244d34"/>
          <ellipse cx="300" cy="365" rx="130" ry="43" fill="#102e20"/>
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="300"
              cy="155"
              rx={125 - i * 7}
              ry={39 - i * 2}
              stroke="url(#artsumMetal)"
              strokeWidth="5"
              fill="none"
            />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d={`M${175 + i * 4} 165 Q${300} ${250 + i * 4} ${425 - i * 4} 165`}
              stroke={wireColor}
              strokeWidth="4"
              opacity=".85"
              fill="none"
            />
          ))}
          <ellipse cx="300" cy="365" rx="65" ry="20" fill="#f7f9f5"/>
          <ellipse cx="300" cy="365" rx="48" ry="13" fill="#a9bca9"/>
          <path d="M300 365V155" stroke="#f7f9f5" strokeWidth="3" opacity=".25"/>
        </>
      )}

      {isIntro && (
        <g fill="#176b3a">
          <circle cx="100" cy="100" r="9"/>
          <circle cx="470" cy="115" r="6"/>
          <circle cx="480" cy="410" r="11"/>
        </g>
      )}
    </svg>
  );
}
