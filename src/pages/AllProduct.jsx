
import React, { useState } from "react";

import {
  FaArrowRight,
  FaCheckCircle,
  FaSearch,
  FaSlidersH,
  FaIndustry,
  FaLayerGroup,
  FaEnvelope,
} from "react-icons/fa";

import about1 from "../image/about1.png";
import about2 from "../image/about2.png";
import about3 from "../image/about3.png";

export default function AllProduct() {

  const [activeCategory, setActiveCategory] = useState("All Products");
  const [search, setSearch] = useState("");

  const categories = [
    "All Products",
    "Copper Winding Wire",
    "Aluminium Winding Wire",
    "Enamelled Copper Wire",
    "Bonding Wire",
  ];

  const products = [
    {
      id: 1,
      name: "Copper Winding Wire",
      category: "Copper Winding Wire",
      image: about1,
      number: "01",
      description:
        "Copper winding wire solutions for suitable electrical and industrial applications.",
      features: ["Quality Focus", "Reliable Performance"],
    },
    {
      id: 2,
      name: "Aluminium Winding Wire",
      category: "Aluminium Winding Wire",
      image: about2,
      number: "02",
      description:
        "Aluminium winding wire solutions for different electrical winding requirements.",
      features: ["Consistent Quality", "Industrial Applications"],
    },
    {
      id: 3,
      name: "Enamelled Copper Wire",
      category: "Enamelled Copper Wire",
      image: about3,
      number: "03",
      description:
        "Enamelled copper wire for suitable electrical coils and winding applications.",
      features: ["Insulated Wire", "Precision Focus"],
    },
    {
      id: 4,
      name: "Bonding Wire",
      category: "Bonding Wire",
      image: about1,
      number: "04",
      description:
        "Bonding wire solutions for suitable industrial and electrical requirements.",
      features: ["Dependable Solutions", "Quality Focus"],
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All Products" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="artsum-all-products">

      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .artsum-all-products {
          --green: #176B3A;
          --dark-green: #183B2B;
          --light-green: #258348;
          --accent: #80B85B;
          --soft-green: #EAF4EB;
          --surface: #F7F9F5;

          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #FFFFFF;
          color: #183B2B;
          overflow: hidden;
        }

        .artsum-all-products * {
          box-sizing: border-box;
        }

        /* HERO */

        .artsum-all-products .ap-hero {
          padding: 65px 0 60px;
          background: #F7F9F5;
          position: relative;
          overflow: hidden;
        }

        .artsum-all-products .ap-hero::before {
          content: "";
          position: absolute;
          width: 360px;
          height: 360px;
          border: 55px solid rgba(128,184,91,.10);
          border-radius: 50%;
          right: -100px;
          top: -150px;
        }

        .artsum-all-products .ap-hero::after {
          content: "";
          position: absolute;
          width: 200px;
          height: 200px;
          background: rgba(23,107,58,.04);
          border-radius: 50%;
          right: 24%;
          bottom: -120px;
        }

        .artsum-all-products .ap-hero-content {
          position: relative;
          z-index: 2;
        }

        .artsum-all-products .ap-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #176B3A;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .artsum-all-products .ap-eyebrow::before {
          content: "";
          width: 28px;
          height: 3px;
          background: #80B85B;
          border-radius: 5px;
        }

        .artsum-all-products .ap-hero h1 {
          font-size: clamp(34px, 4.5vw, 52px);
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -1.5px;
          color: #183B2B;
          margin-bottom: 17px;
        }

        .artsum-all-products .ap-hero h1 span {
          color: #258348;
        }

        .artsum-all-products .ap-hero p {
          max-width: 630px;
          color: #68756D;
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        .artsum-all-products .ap-hero-info {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 14px;
          position: relative;
          z-index: 2;
        }

        .artsum-all-products .ap-hero-info-box {
          width: 135px;
          min-height: 115px;
          padding: 18px 12px;
          border-radius: 15px;
          background: #FFFFFF;
          border: 1px solid #E1ECE3;
          text-align: center;
          box-shadow: 0 8px 25px rgba(23,107,58,.05);
        }

        .artsum-all-products .ap-hero-info-box svg {
          font-size: 25px;
          color: #258348;
          margin-bottom: 10px;
        }

        .artsum-all-products .ap-hero-info-box strong {
          display: block;
          font-size: 12px;
          color: #183B2B;
          font-weight: 800;
        }

        .artsum-all-products .ap-hero-info-box span {
          display: block;
          font-size: 10px;
          color: #68756D;
          margin-top: 5px;
        }

        /* BREADCRUMB */

        .artsum-all-products .ap-breadcrumb {
          padding: 17px 0;
          border-bottom: 1px solid #E8EEE8;
          font-size: 12px;
          color: #68756D;
        }

        .artsum-all-products .ap-breadcrumb span {
          color: #176B3A;
          font-weight: 700;
        }

        /* CATALOGUE */

        .artsum-all-products .ap-catalogue {
          padding: 65px 0 85px;
          background: #FFFFFF;
        }

        /* SIDEBAR */

        .artsum-all-products .ap-sidebar {
          background: #F7F9F5;
          border: 1px solid #E1ECE3;
          border-radius: 17px;
          padding: 25px 20px;
          position: sticky;
          top: 100px;
        }

        .artsum-all-products .ap-sidebar-heading {
          display: flex;
          align-items: center;
          gap: 11px;
          padding-bottom: 20px;
          border-bottom: 1px solid #DFE9DF;
          margin-bottom: 20px;
        }

        .artsum-all-products .ap-sidebar-heading svg {
          color: #176B3A;
          font-size: 20px;
        }

        .artsum-all-products .ap-sidebar-heading h3 {
          font-size: 16px;
          font-weight: 800;
          color: #183B2B;
          margin: 0;
        }

        .artsum-all-products .ap-category-label {
          font-size: 10px;
          color: #89958B;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 13px;
        }

        .artsum-all-products .ap-category-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 12px 11px;
          margin-bottom: 7px;
          background: transparent;
          border: 0;
          border-radius: 9px;
          text-align: left;
          color: #526257;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: .25s ease;
        }

        .artsum-all-products .ap-category-btn:hover {
          background: #EAF4EB;
          color: #176B3A;
        }

        .artsum-all-products .ap-category-btn.active {
          background: #176B3A;
          color: #FFFFFF;
        }

        .artsum-all-products .ap-category-btn svg {
          font-size: 10px;
        }

        .artsum-all-products .ap-sidebar-note {
          background: #EAF4EB;
          border-radius: 12px;
          padding: 17px 14px;
          margin-top: 25px;
        }

        .artsum-all-products .ap-sidebar-note svg {
          color: #258348;
          font-size: 21px;
          margin-bottom: 10px;
        }

        .artsum-all-products .ap-sidebar-note h4 {
          color: #183B2B;
          font-size: 13px;
          font-weight: 800;
          margin-bottom: 7px;
        }

        .artsum-all-products .ap-sidebar-note p {
          color: #68756D;
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }

        /* PRODUCT HEADER */

        .artsum-all-products .ap-products-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        .artsum-all-products .ap-products-heading h2 {
          font-size: 25px;
          font-weight: 800;
          color: #183B2B;
          margin: 0 0 5px;
        }

        .artsum-all-products .ap-products-heading h2 span {
          color: #258348;
        }

        .artsum-all-products .ap-products-heading p {
          color: #89958B;
          font-size: 12px;
          margin: 0;
        }

        .artsum-all-products .ap-search {
          position: relative;
          width: 240px;
        }

        .artsum-all-products .ap-search input {
          width: 100%;
          height: 43px;
          padding: 10px 40px 10px 15px;
          border: 1px solid #DFE9DF;
          border-radius: 9px;
          outline: none;
          background: #FFFFFF;
          color: #183B2B;
          font-family: inherit;
          font-size: 12px;
        }

        .artsum-all-products .ap-search input:focus {
          border-color: #258348;
          box-shadow: 0 0 0 3px rgba(37,131,72,.08);
        }

        .artsum-all-products .ap-search svg {
          position: absolute;
          right: 14px;
          top: 14px;
          color: #258348;
          font-size: 14px;
        }

        /* PRODUCT CARD */

        .artsum-all-products .ap-product-card {
          height: 100%;
          background: #FFFFFF;
          border: 1px solid #E4EBE4;
          border-radius: 16px;
          overflow: hidden;
          transition: all .3s ease;
          position: relative;
        }

        .artsum-all-products .ap-product-card:hover {
          transform: translateY(-7px);
          border-color: #80B85B;
          box-shadow: 0 15px 35px rgba(23,107,58,.10);
        }

        .artsum-all-products .ap-product-image-wrap {
          position: relative;
          overflow: hidden;
          background: #F4F7F2;
          height: 205px;
          padding: 12px;
        }

        .artsum-all-products .ap-product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 10px;
          transition: transform .5s ease;
        }

        .artsum-all-products .ap-product-card:hover .ap-product-image {
          transform: scale(1.06);
        }

        .artsum-all-products .ap-product-number {
          position: absolute;
          top: 22px;
          left: 22px;
          background: #FFFFFF;
          color: #176B3A;
          border-radius: 7px;
          padding: 6px 10px;
          font-size: 10px;
          font-weight: 800;
          box-shadow: 0 3px 10px rgba(0,0,0,.06);
        }

        .artsum-all-products .ap-product-body {
          padding: 20px 19px 22px;
        }

        .artsum-all-products .ap-product-category {
          display: inline-block;
          color: #258348;
          background: #EAF4EB;
          padding: 5px 9px;
          border-radius: 5px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .5px;
          margin-bottom: 12px;
        }

        .artsum-all-products .ap-product-body h3 {
          font-size: 16px;
          font-weight: 800;
          color: #183B2B;
          line-height: 1.4;
          margin-bottom: 9px;
        }

        .artsum-all-products .ap-product-body p {
          color: #68756D;
          font-size: 11px;
          line-height: 1.8;
          min-height: 60px;
          margin-bottom: 15px;
        }

        .artsum-all-products .ap-product-features {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 18px;
        }

        .artsum-all-products .ap-product-features span {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #536458;
          font-size: 9px;
          font-weight: 600;
        }

        .artsum-all-products .ap-product-features svg {
          color: #65B73A;
          font-size: 10px;
        }

        .artsum-all-products .ap-product-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 14px;
          border-top: 1px solid #E8EEE8;
          color: #176B3A;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          transition: .2s ease;
        }

        .artsum-all-products .ap-product-link:hover {
          color: #80B85B;
        }

        .artsum-all-products .ap-product-link svg {
          transition: transform .2s ease;
        }

        .artsum-all-products .ap-product-link:hover svg {
          transform: translateX(5px);
        }

        .artsum-all-products .ap-empty {
          text-align: center;
          padding: 55px 20px;
          border: 1px dashed #C8DCC9;
          border-radius: 15px;
          color: #68756D;
          font-size: 14px;
        }

        /* CTA */

        .artsum-all-products .ap-cta {
          padding: 0 0 75px;
        }

        .artsum-all-products .ap-cta-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          padding: 35px 40px;
          background: #183B2B;
          border-radius: 19px;
          position: relative;
          overflow: hidden;
        }

        .artsum-all-products .ap-cta-inner::after {
          content: "";
          position: absolute;
          width: 230px;
          height: 230px;
          border: 30px solid rgba(128,184,91,.12);
          border-radius: 50%;
          right: 14%;
          top: -140px;
        }

        .artsum-all-products .ap-cta-content {
          position: relative;
          z-index: 2;
        }

        .artsum-all-products .ap-cta h2 {
          font-size: clamp(22px, 3vw, 31px);
          color: #FFFFFF;
          font-weight: 800;
          line-height: 1.35;
          margin-bottom: 10px;
        }

        .artsum-all-products .ap-cta h2 span {
          color: #A6D47F;
        }

        .artsum-all-products .ap-cta p {
          color: #D8E8DC;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .artsum-all-products .ap-cta-btn {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 22px;
          background: #80B85B;
          color: #183B2B;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
          transition: .3s ease;
        }

        .artsum-all-products .ap-cta-btn:hover {
          background: #FFFFFF;
          color: #176B3A;
          transform: translateY(-3px);
        }

        /* TABLET */

        @media(max-width: 991px) {

          .artsum-all-products .ap-hero-info {
            justify-content: flex-start;
            margin-top: 25px;
          }

          .artsum-all-products .ap-sidebar {
            position: static;
            margin-bottom: 30px;
          }

          .artsum-all-products .ap-category-btn {
            display: inline-flex;
            width: auto;
            margin-right: 5px;
          }

          .artsum-all-products .ap-sidebar-note {
            display: none;
          }

        }

        /* MOBILE */

        @media(max-width: 767px) {

          .artsum-all-products .ap-hero {
            padding: 45px 12px;
          }

          .artsum-all-products .ap-hero h1 {
            font-size: 34px;
          }

          .artsum-all-products .ap-hero p {
            font-size: 13px;
          }

          .artsum-all-products .ap-hero-info {
            gap: 8px;
          }

          .artsum-all-products .ap-hero-info-box {
            width: 33.33%;
            min-height: 95px;
            padding: 12px 5px;
          }

          .artsum-all-products .ap-hero-info-box svg {
            font-size: 20px;
          }

          .artsum-all-products .ap-hero-info-box strong {
            font-size: 10px;
          }

          .artsum-all-products .ap-hero-info-box span {
            font-size: 9px;
          }

          .artsum-all-products .ap-catalogue {
            padding: 40px 10px 55px;
          }

          .artsum-all-products .ap-sidebar {
            padding: 18px 14px;
          }

          .artsum-all-products .ap-category-btn {
            font-size: 10px;
            padding: 9px 10px;
          }

          .artsum-all-products .ap-products-heading {
            align-items: flex-start;
          }

          .artsum-all-products .ap-products-heading h2 {
            font-size: 21px;
          }

          .artsum-all-products .ap-search {
            width: 100%;
          }

          .artsum-all-products .ap-product-image-wrap {
            height: 145px;
            padding: 7px;
          }

          .artsum-all-products .ap-product-body {
            padding: 14px 11px;
          }

          .artsum-all-products .ap-product-body h3 {
            font-size: 12px;
          }

          .artsum-all-products .ap-product-body p {
            font-size: 10px;
            min-height: 75px;
          }

          .artsum-all-products .ap-product-features {
            gap: 5px;
          }

          .artsum-all-products .ap-product-features span {
            font-size: 8px;
          }

          .artsum-all-products .ap-product-link {
            font-size: 10px;
          }

          .artsum-all-products .ap-cta {
            padding: 0 12px 45px;
          }

          .artsum-all-products .ap-cta-inner {
            flex-direction: column;
            align-items: flex-start;
            padding: 28px 22px;
            gap: 20px;
          }

          .artsum-all-products .ap-cta h2 {
            font-size: 24px;
          }

        }

      `}</style>

      {/* HERO SECTION */}

      <section className="ap-hero">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-7">

              <div className="ap-hero-content">

                <span className="ap-eyebrow">
                  ARTSUM INFRATECH
                </span>

                <h1>
                  Our Products.
                  <span> Our Commitment.</span>
                </h1>

                <p>
                  Explore our range of winding wire solutions,
                  developed with a focus on quality, precision
                  and dependable industrial applications.
                </p>

              </div>

            </div>

            <div className="col-lg-5">

              <div className="ap-hero-info">

                <div className="ap-hero-info-box">
                  <FaIndustry />
                  <strong>Industrial</strong>
                  <span>Applications</span>
                </div>

                <div className="ap-hero-info-box">
                  <FaCheckCircle />
                  <strong>Quality</strong>
                  <span>Focused</span>
                </div>

                <div className="ap-hero-info-box">
                  <FaLayerGroup />
                  <strong>Product</strong>
                  <span>Solutions</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* BREADCRUMB */}

      <div className="ap-breadcrumb">
        <div className="container">
          Home &nbsp; / &nbsp;
          <span>All Products</span>
        </div>
      </div>

      {/* PRODUCT CATALOGUE */}

      <section className="ap-catalogue">

        <div className="container">

          <div className="row">

            {/* CATEGORY SIDEBAR */}

            <div className="col-lg-3">

              <aside className="ap-sidebar">

                <div className="ap-sidebar-heading">
                  <FaSlidersH />
                  <h3>Product Categories</h3>
                </div>

                <div className="ap-category-label">
                  BROWSE BY CATEGORY
                </div>

                {categories.map((category, index) => (
                  <button
                    type="button"
                    key={index}
                    className={`ap-category-btn ${
                      activeCategory === category ? "active" : ""
                    }`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                    <FaArrowRight />
                  </button>
                ))}

                <div className="ap-sidebar-note">
                  <FaEnvelope />
                  <h4>Need Product Details?</h4>
                  <p>
                    Contact our team to discuss your product
                    requirements and specifications.
                  </p>
                </div>

              </aside>

            </div>

            {/* PRODUCT GRID */}

            <div className="col-lg-9">

              <div className="ap-products-heading">

                <div>
                  <h2>
                    Explore Our <span>Products</span>
                  </h2>

                  <p>
                    Showing {filteredProducts.length} products
                  </p>
                </div>

                <div className="ap-search">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />

                  <FaSearch />
                </div>

              </div>

              {filteredProducts.length > 0 ? (

                <div className="row g-4">

                  {filteredProducts.map((product) => (

                    <div className="col-6 col-md-6 col-xl-6" key={product.id}>

                      <article className="ap-product-card">

                        <div className="ap-product-image-wrap">

                          <img
                            src={product.image}
                            alt={product.name}
                            className="ap-product-image"
                          />

                          <span className="ap-product-number">
                            PRODUCT {product.number}
                          </span>

                        </div>

                        <div className="ap-product-body">

                          <span className="ap-product-category">
                            {product.category}
                          </span>

                          <h3>{product.name}</h3>

                          <p>{product.description}</p>

                          <div className="ap-product-features">

                            {product.features.map((feature, index) => (
                              <span key={index}>
                                <FaCheckCircle />
                                {feature}
                              </span>
                            ))}

                          </div>

                          <a
                            href="/contact"
                            className="ap-product-link"
                          >
                            Enquire Now
                            <FaArrowRight />
                          </a>

                        </div>

                      </article>

                    </div>

                  ))}

                </div>

              ) : (

                <div className="ap-empty">
                  No products found. Try another search.
                </div>

              )}

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT BANNER */}

      <section className="ap-cta">

        <div className="container">

          <div className="ap-cta-inner">

            <div className="ap-cta-content">

              <h2>
                Looking for the Right
                <span>Winding Wire Solution?</span>
              </h2>

              <p>
                Share your requirements with our team.
                We will help you explore suitable product options.
              </p>

            </div>

            <a href="/contact" className="ap-cta-btn">
              Get a Quote
              <FaArrowRight />
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}
