import React, { useState, useEffect } from "react";

const StudentDashboard = () => {
  const [socialOpen, setSocialOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 992 : true,
  );

  // Track viewport size to control sidebar default behavior
  useEffect(() => {
    const onResize = () => {
      const desktop = window.innerWidth >= 992;
      setIsDesktop(desktop);
      // Auto-open on desktop, auto-close on mobile when crossing the breakpoint
      setSidebarOpen(desktop);
    };
    window.addEventListener("resize", onResize);
    // Initialize once on mount
    setSidebarOpen(window.innerWidth >= 992);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const menuItems = [
    { icon: "bi-grid", label: "Dashboard" },
    {
      icon: "bi-globe",
      label: "Socials",
      hasSub: true,
      subItems: ["News", "Events"],
    },
    { icon: "bi-chat-dots", label: "Message" },
    { icon: "bi-building", label: "Admission", hasArrow: true },
    { icon: "bi-book", label: "Academic", hasArrow: true },
    { icon: "bi-folder", label: "Repository" },
    { icon: "bi-bank", label: "Financials", hasArrow: true },
    { icon: "bi-clipboard-check", label: "Online Survey", hasArrow: true },
    { icon: "bi-question-circle", label: "Evaluations", hasArrow: true },
    { icon: "bi-chat-square-text", label: "Complaints" },
    { icon: "bi-question-octagon", label: "FAQs" },
    { icon: "bi-headset", label: "Virtual Assistant" },
  ];

  const handleMenuClick = (item) => {
    if (item.hasSub) {
      setSocialOpen(!socialOpen);
    } else {
      setActiveMenu(item.label);
      // Close sidebar on mobile after selecting a menu item
      if (!isDesktop) setSidebarOpen(false);
    }
  };

  const sidebarWidth = "240px";

  return (
    <div
      className="d-flex flex-column vh-100"
      style={{ fontFamily: "Roboto, sans-serif", backgroundColor: "#f5f6fa" }}
    >
      {/* Top Header */}
      <header
        className="d-flex align-items-center justify-content-between px-3 bg-white border-bottom"
        style={{ height: "70px", flexShrink: 0, zIndex: 20 }}
      >
        <div className="d-flex align-items-center" style={{ minWidth: 0 }}>
          <img
            src="https://via.placeholder.com/50x50/2e7d32/ffffff?text=JKUAT"
            alt="Logo"
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              marginRight: "16px",
              flexShrink: 0,
            }}
          />
          <button
            className="btn btn-link text-success p-0 me-2"
            style={{ fontSize: "22px", flexShrink: 0 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
          >
            <i className="bi bi-list"></i>
          </button>
          <h5
            className="mb-0 text-truncate"
            style={{
              color: "#7cb342",
              fontWeight: "bold",
              fontSize: "20px",
            }}
            title="Jomo Kenyatta University Of Agriculture And Technology"
          >
            <span className="d-none d-md-inline">
              Jomo Kenyatta University Of Agriculture And Technology
            </span>
            <span className="d-inline d-md-none">JKUAT Portal</span>
          </h5>
        </div>
        <div className="d-flex align-items-center" style={{ flexShrink: 0 }}>
          <div className="position-relative me-3 me-md-4">
            <i className="bi bi-bell fs-4 text-secondary"></i>
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: "10px" }}
            >
              0
            </span>
          </div>
          <div className="d-flex align-items-center">
            <i className="bi bi-person-circle fs-3 text-secondary me-2"></i>
            <span className="text-secondary d-none d-sm-inline">
              Hi, <strong>Okwaro</strong>
            </span>
            <i
              className="bi bi-caret-down-fill ms-1 text-secondary"
              style={{ fontSize: "10px" }}
            ></i>
          </div>
        </div>
      </header>

      {/* Body: Sidebar + Main */}
      <div
        className="d-flex flex-grow-1"
        style={{ overflow: "hidden", position: "relative" }}
      >
        {/* Mobile backdrop */}
        {sidebarOpen && !isDesktop && (
          <div
            onClick={() => setSidebarOpen(false)}
            style={{
              position: "fixed",
              top: "70px",
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.4)",
              zIndex: 10,
            }}
          />
        )}

        {/* Sidebar */}
        <aside
          style={{
            width: sidebarWidth,
            minWidth: sidebarWidth,
            backgroundColor: "#8bc34a",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transition: "transform 0.25s ease, margin-left 0.25s ease",
            // Desktop: collapse by negative margin. Mobile: slide off-screen.
            marginLeft: isDesktop
              ? sidebarOpen
                ? "0"
                : `-${sidebarWidth}`
              : "0",
            position: isDesktop ? "relative" : "fixed",
            top: isDesktop ? "auto" : "70px",
            bottom: isDesktop ? "auto" : "0",
            left: 0,
            zIndex: 15,
            transform: isDesktop
              ? "none"
              : sidebarOpen
                ? "translateX(0)"
                : "translateX(-100%)",
          }}
        >
          <ul className="list-unstyled mb-0">
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <div
                  onClick={() => handleMenuClick(item)}
                  className="d-flex align-items-center justify-content-between px-3 py-3"
                  style={{
                    backgroundColor:
                      activeMenu === item.label
                        ? "#7cb342"
                        : item.label === "Socials"
                          ? "#d32f2f"
                          : "transparent",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: 500,
                    fontSize: "14px",
                    borderBottom: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <div className="d-flex align-items-center">
                    <i
                      className={`bi ${item.icon} me-3`}
                      style={{ fontSize: "18px" }}
                    ></i>
                    <span>{item.label}</span>
                  </div>
                  {item.hasSub && (
                    <i
                      className={`bi bi-chevron-${socialOpen ? "down" : "right"}`}
                      style={{ fontSize: "12px" }}
                    ></i>
                  )}
                  {item.hasArrow && (
                    <i
                      className="bi bi-chevron-right"
                      style={{ fontSize: "12px" }}
                    ></i>
                  )}
                </div>
                {item.hasSub && socialOpen && (
                  <ul
                    className="list-unstyled"
                    style={{ backgroundColor: "#b71c1c" }}
                  >
                    {item.subItems.map((sub, sIdx) => (
                      <li
                        key={sIdx}
                        className="px-5 py-2 text-white"
                        style={{
                          cursor: "pointer",
                          fontSize: "13px",
                          borderBottom: "1px solid rgba(255,255,255,0.05)",
                        }}
                        onClick={() => {
                          setActiveMenu(sub);
                          if (!isDesktop) setSidebarOpen(false);
                        }}
                      >
                        {sub}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div
            className="p-3 text-white"
            style={{ fontSize: "11px", opacity: 0.8 }}
          >
            ©2026 - ABNO Softwares International
          </div>
        </aside>

        {/* Main Content */}
        <main
          className="flex-grow-1 p-3 p-md-4"
          style={{ overflowY: "auto", minWidth: 0 }}
        >
          {/* Top Sub-nav */}
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
            <h6
              className="mb-0"
              style={{ color: "#7cb342", fontWeight: "bold" }}
            >
              Dashboard
            </h6>
            <div className="d-flex">
              <a
                href="#/statement"
                className="text-decoration-none me-3 me-md-5"
                style={{
                  color: "#7cb342",
                  fontWeight: "500",
                  fontSize: "14px",
                }}
              >
                Finance
              </a>
              <a
                href="#/finance"
                className="text-decoration-none"
                style={{
                  color: "#7cb342",
                  fontWeight: "500",
                  fontSize: "14px",
                }}
              >
                View Statement
              </a>
            </div>
          </div>

          <div className="row g-3 g-md-4">
            {/* Left Column */}
            <div className="col-12 col-lg-8">
              {/* Welcome Card */}
              <div
                className="card border-0 shadow-sm mb-4"
                style={{ borderRadius: "8px", padding: "24px" }}
              >
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                  <div style={{ minWidth: 0 }}>
                    <h3
                      style={{
                        color: "#7cb342",
                        fontWeight: "bold",
                        marginBottom: "15px",
                        fontSize: "clamp(20px, 3vw, 28px)",
                      }}
                    >
                      Welcome back, Okwaro
                    </h3>
                    <p
                      className="mb-0 text-secondary"
                      style={{ fontSize: "15px" }}
                    >
                      We're delighted to have you. Need help on system walk
                      through?
                      <br />
                      Navigate to virtual assistant on the side menu
                    </p>
                  </div>
                  <div
                    className="d-none d-sm-block"
                    style={{ fontSize: "80px", color: "#7cb342", opacity: 0.7 }}
                  >
                    <i className="bi bi-laptop"></i>
                  </div>
                </div>
              </div>

              {/* Current Registered Units */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5
                  className="mb-0"
                  style={{
                    color: "#7cb342",
                    fontWeight: "bold",
                    fontSize: "18px",
                  }}
                >
                  Current Registered Units
                </h5>
                <a
                  href="#/units"
                  className="text-decoration-none"
                  style={{
                    color: "#7cb342",
                    fontWeight: "500",
                    fontSize: "14px",
                  }}
                >
                  View All
                </a>
              </div>

              <div
                className="card border-0 shadow-sm"
                style={{ borderRadius: "8px", overflow: "hidden" }}
              >
                <div className="table-responsive">
                  <table className="table mb-0">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "#f8f9fa",
                          borderBottom: "1px solid #eee",
                        }}
                      >
                        <th className="fw-normal text-secondary border-0 py-3 ps-4">
                          Unit Name
                        </th>
                        <th className="fw-normal text-secondary border-0 py-3">
                          Unit Code
                        </th>
                        <th className="fw-normal text-secondary border-0 py-3 pe-4">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan="3" className="text-center py-5 border-0">
                          <div style={{ fontSize: "60px", color: "#9e9e9e" }}>
                            <i className="bi bi-inbox"></i>
                          </div>
                          <p
                            className="mt-2 mb-0 fw-bold"
                            style={{ color: "#333" }}
                          >
                            No Units
                          </p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-12 col-lg-4">
              {/* Fee Balance Card */}
              <div
                className="card border-0 shadow-sm mb-4 text-white"
                style={{
                  backgroundColor: "#0d6efd",
                  borderRadius: "8px",
                  padding: "24px",
                }}
              >
                <div className="d-flex align-items-center">
                  <div>
                    <h5 className="mb-1" style={{ fontWeight: "bold" }}>
                      Fee Balance
                    </h5>
                    <p className="mb-0" style={{ fontSize: "15px" }}>
                      KES -116,336.00
                    </p>
                  </div>
                </div>
              </div>

              {/* Semester Progress Card */}
              <div
                className="card border-0 shadow-sm mb-4 text-white"
                style={{
                  backgroundColor: "#3f51b5",
                  borderRadius: "8px",
                  padding: "24px",
                }}
              >
                <div className="d-flex">
                  <div
                    className="d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: "50px",
                      height: "60px",
                      backgroundColor: "#fff",
                      borderRadius: "4px",
                      flexShrink: 0,
                    }}
                  >
                    <i
                      className="bi bi-bookmark-fill"
                      style={{ color: "#3f51b5", fontSize: "24px" }}
                    ></i>
                  </div>
                  <div className="flex-grow-1" style={{ minWidth: 0 }}>
                    <h6
                      className="mb-1"
                      style={{ fontWeight: "bold", fontSize: "13px" }}
                    >
                      SEMESTER 1 2026/2027
                    </h6>
                    <p
                      className="mb-2"
                      style={{ fontSize: "11px", opacity: 0.9 }}
                    >
                      B.Sc. Information Technology
                    </p>
                    <p
                      className="mb-2"
                      style={{ fontSize: "13px", fontWeight: "bold" }}
                    >
                      Current Session Progress
                    </p>
                    <div className="d-flex align-items-center">
                      <div
                        className="progress flex-grow-1"
                        style={{
                          height: "10px",
                          backgroundColor: "rgba(255,255,255,0.3)",
                          borderRadius: "5px",
                        }}
                      >
                        <div
                          className="progress-bar"
                          style={{
                            width: "93%",
                            backgroundColor: "#0d6efd",
                            borderRadius: "5px",
                          }}
                        ></div>
                      </div>
                      <span
                        className="ms-2"
                        style={{ fontSize: "11px", fontWeight: "bold" }}
                      >
                        93%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hostel Info */}
              <div
                className="card border-0 shadow-sm"
                style={{ borderRadius: "8px", padding: "20px" }}
              >
                <h5
                  className="mb-0"
                  style={{
                    color: "#7cb342",
                    fontWeight: "bold",
                    fontSize: "18px",
                  }}
                >
                  Hostel info
                </h5>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
