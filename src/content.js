import React, { useState, useEffect } from "react";

// Import Bootstrap CSS (you can also include it in index.html or App.js)
import "bootstrap/dist/css/bootstrap.min.css";

const JkuatClone = () => {
  // State for the hero slider
  const [currentSlide, setCurrentSlide] = useState(0);

  // Hero slides data
  const slides = [
    {
      image:
        "https://via.placeholder.com/1200x500/213373/ffffff?text=JKUAT+Main+Campus",
      title: "Welcome to JKUAT",
      subtitle: "Jomo Kenyatta University of Agriculture and Technology",
    },
    {
      image:
        "https://via.placeholder.com/1200x500/96c844/ffffff?text=Research+%26+Innovation",
      title: "Research & Innovation",
      subtitle: "Driving Kenya's Technological Advancement",
    },
    {
      image:
        "https://via.placeholder.com/1200x500/da1318/ffffff?text=Student+Life",
      title: "Student Life",
      subtitle: "Vibrant Campus Community",
    },
  ];

  // Auto-advance slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  // News items
  const newsItems = [
    {
      date: "15 Jan 2024",
      title: "JKUAT Ranked Top University in Kenya",
      excerpt:
        "JKUAT has been ranked as the top university in Kenya for the third consecutive year.",
    },
    {
      date: "10 Jan 2024",
      title: "New Research Grant Awarded",
      excerpt:
        "JKUAT researchers receive a KES 50 million grant for agricultural innovation.",
    },
    {
      date: "05 Jan 2024",
      title: "Graduation Ceremony Announced",
      excerpt: "The 42nd graduation ceremony will be held on 15th March 2024.",
    },
  ];

  // Quick links
  const quickLinks = [
    { label: "Student Portal", icon: "bi-person" },
    { label: "Staff Portal", icon: "bi-briefcase" },
    { label: "E-Learning", icon: "bi-book" },
    { label: "Library", icon: "bi-journal-bookmark" },
    { label: "Alumni", icon: "bi-people" },
    { label: "Contact Us", icon: "bi-envelope" },
  ];

  return (
    <div style={{ fontFamily: "Roboto, sans-serif" }}>
      {/* Top Bar */}
      <div
        style={{
          backgroundColor: "#213373",
          color: "#fff",
          padding: "8px 0",
          fontSize: "14px",
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <span>
                <i className="bi bi-telephone me-2"></i>+254 67 52711
              </span>
              <span className="ms-4">
                <i className="bi bi-envelope me-2"></i>info@jkuat.ac.ke
              </span>
            </div>
            <div className="col-md-6 text-end">
              <a href="#" className="text-white me-3">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="text-white">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header
        style={{
          backgroundColor: "#fff",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <div className="container">
          <div className="row align-items-center py-3">
            <div className="col-md-4">
              <div className="d-flex align-items-center">
                <img
                  src="https://via.placeholder.com/60x60/96c844/ffffff?text=JKUAT"
                  alt="JKUAT Logo"
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    marginRight: "12px",
                  }}
                />
                <div>
                  <h5
                    className="mb-0"
                    style={{
                      color: "#213373",
                      fontWeight: "bold",
                      fontSize: "16px",
                    }}
                  >
                    Jomo Kenyatta University
                  </h5>
                  <small style={{ color: "#96c844", fontWeight: "600" }}>
                    of Agriculture and Technology
                  </small>
                </div>
              </div>
            </div>
            <div className="col-md-8">
              <nav className="navbar navbar-expand-lg navbar-light p-0">
                <button
                  className="navbar-toggler"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div
                  className="collapse navbar-collapse justify-content-end"
                  id="navbarNav"
                >
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <a
                        className="nav-link fw-bold"
                        href="#"
                        style={{ color: "#213373" }}
                      >
                        Home
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link fw-bold"
                        href="#"
                        style={{ color: "#213373" }}
                      >
                        About
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link fw-bold"
                        href="#"
                        style={{ color: "#213373" }}
                      >
                        Academics
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link fw-bold"
                        href="#"
                        style={{ color: "#213373" }}
                      >
                        Admissions
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link fw-bold"
                        href="#"
                        style={{ color: "#213373" }}
                      >
                        Research
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link fw-bold"
                        href="#"
                        style={{ color: "#213373" }}
                      >
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Slider */}
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`carousel-item ${index === currentSlide ? "active" : ""}`}
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "500px",
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(33, 51, 115, 0.6)",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  color: "#fff",
                  textAlign: "center",
                }}
              >
                <h1
                  style={{
                    fontSize: "42px",
                    fontWeight: "bold",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                  }}
                >
                  {slide.title}
                </h1>
                <p
                  style={{
                    fontSize: "20px",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                  }}
                >
                  {slide.subtitle}
                </p>
                <button
                  className="btn mt-3"
                  style={{
                    backgroundColor: "#96c844",
                    color: "#fff",
                    padding: "12px 32px",
                    fontWeight: "bold",
                    border: "none",
                    borderRadius: "4px",
                  }}
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          onClick={() =>
            setCurrentSlide(
              (prev) => (prev - 1 + slides.length) % slides.length,
            )
          }
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Quick Links */}
      <section style={{ backgroundColor: "#0b1c00", padding: "40px 0" }}>
        <div className="container">
          <div className="row">
            {quickLinks.map((link, index) => (
              <div key={index} className="col-md-2 col-6 text-center mb-3">
                <a
                  href="#"
                  className="text-decoration-none"
                  style={{
                    color: "#fff",
                    display: "block",
                    padding: "20px 10px",
                    borderRadius: "8px",
                    transition: "background 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#96c844")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  <i
                    className={`bi ${link.icon}`}
                    style={{
                      fontSize: "32px",
                      display: "block",
                      marginBottom: "8px",
                    }}
                  ></i>
                  <span style={{ fontSize: "14px" }}>{link.label}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section style={{ padding: "60px 0", backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <h2
            className="text-center mb-5"
            style={{ color: "#213373", fontWeight: "bold" }}
          >
            Latest News & Events
          </h2>
          <div className="row">
            {newsItems.map((news, index) => (
              <div key={index} className="col-md-4 mb-4">
                <div
                  className="card h-100"
                  style={{
                    border: "none",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  }}
                >
                  <div
                    style={{
                      height: "180px",
                      backgroundColor:
                        index === 0
                          ? "#213373"
                          : index === 1
                            ? "#96c844"
                            : "#da1318",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className="bi bi-newspaper"
                      style={{ fontSize: "48px", color: "#fff" }}
                    ></i>
                  </div>
                  <div className="card-body">
                    <small style={{ color: "#da1318", fontWeight: "bold" }}>
                      {news.date}
                    </small>
                    <h5
                      className="card-title mt-2"
                      style={{ color: "#213373", fontWeight: "bold" }}
                    >
                      {news.title}
                    </h5>
                    <p className="card-text" style={{ color: "#666" }}>
                      {news.excerpt}
                    </p>
                    <a
                      href="#"
                      style={{
                        color: "#96c844",
                        fontWeight: "bold",
                        textDecoration: "none",
                      }}
                    >
                      Read More <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section
        style={{ padding: "60px 0", backgroundColor: "#213373", color: "#fff" }}
      >
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 mb-3">
              <h2
                style={{
                  fontSize: "48px",
                  fontWeight: "bold",
                  color: "#96c844",
                }}
              >
                30,000+
              </h2>
              <p>Students</p>
            </div>
            <div className="col-md-3 mb-3">
              <h2
                style={{
                  fontSize: "48px",
                  fontWeight: "bold",
                  color: "#96c844",
                }}
              >
                1,200+
              </h2>
              <p>Staff Members</p>
            </div>
            <div className="col-md-3 mb-3">
              <h2
                style={{
                  fontSize: "48px",
                  fontWeight: "bold",
                  color: "#96c844",
                }}
              >
                200+
              </h2>
              <p>Programs</p>
            </div>
            <div className="col-md-3 mb-3">
              <h2
                style={{
                  fontSize: "48px",
                  fontWeight: "bold",
                  color: "#96c844",
                }}
              >
                50+
              </h2>
              <p>Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#0b1c00",
          color: "#fff",
          padding: "60px 0 20px",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <h5
                style={{
                  color: "#96c844",
                  fontWeight: "bold",
                  marginBottom: "20px",
                }}
              >
                About JKUAT
              </h5>
              <p style={{ color: "#ccc", lineHeight: "1.8" }}>
                Jomo Kenyatta University of Agriculture and Technology is a
                public university located in Juja, Kenya. Established in 1981,
                the university offers programs in agriculture, engineering,
                technology, and business.
              </p>
            </div>
            <div className="col-md-4 mb-4">
              <h5
                style={{
                  color: "#96c844",
                  fontWeight: "bold",
                  marginBottom: "20px",
                }}
              >
                Quick Links
              </h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a href="#" style={{ color: "#ccc", textDecoration: "none" }}>
                    Student Portal
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" style={{ color: "#ccc", textDecoration: "none" }}>
                    Staff Portal
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" style={{ color: "#ccc", textDecoration: "none" }}>
                    E-Learning
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" style={{ color: "#ccc", textDecoration: "none" }}>
                    Library
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" style={{ color: "#ccc", textDecoration: "none" }}>
                    Alumni
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-md-4 mb-4">
              <h5
                style={{
                  color: "#96c844",
                  fontWeight: "bold",
                  marginBottom: "20px",
                }}
              >
                Contact Us
              </h5>
              <p style={{ color: "#ccc", marginBottom: "8px" }}>
                <i
                  className="bi bi-geo-alt me-2"
                  style={{ color: "#96c844" }}
                ></i>
                P.O. Box 62000-00200, Nairobi, Kenya
              </p>
              <p style={{ color: "#ccc", marginBottom: "8px" }}>
                <i
                  className="bi bi-telephone me-2"
                  style={{ color: "#96c844" }}
                ></i>
                +254 67 52711
              </p>
              <p style={{ color: "#ccc", marginBottom: "8px" }}>
                <i
                  className="bi bi-envelope me-2"
                  style={{ color: "#96c844" }}
                ></i>
                info@jkuat.ac.ke
              </p>
            </div>
          </div>
          <hr style={{ borderColor: "#333" }} />
          <div
            className="text-center"
            style={{ color: "#888", fontSize: "14px" }}
          >
            © 2024 Jomo Kenyatta University of Agriculture and Technology. All
            Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default JkuatClone;
