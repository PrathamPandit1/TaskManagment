import React from "react";
import {
  FaProjectDiagram,
  FaTasks,
  FaChartLine,
  FaUsers,
  FaRocket,
  FaCheck,
  FaArrowRight,
  FaMoon,
  FaSun,
} from "react-icons/fa";

function LandingPage({ onEnter }) {
  const features = [
    {
      icon: FaTasks,
      title: "Kanban Board",
      description:
        "Visualize your workflow with our intuitive drag-and-drop kanban board.",
    },
    {
      icon: FaChartLine,
      title: "Analytics Dashboard",
      description:
        "Track your productivity with real-time statistics and progress metrics.",
    },
    {
      icon: FaUsers,
      title: "Team Collaboration",
      description:
        "Work together seamlessly with shared tasks and real-time updates.",
    },
  ];

  const benefits = [
    "Drag and drop task management",
    "Real-time progress tracking",
    "Subtask support with progress calculation",
    "Dark mode support",
    "Persistent local storage",
    "Responsive design for all devices",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
        color: "white",
        overflow: "auto",
      }}
    >
      {/* Navigation */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          padding: "1.5rem 3rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(15, 23, 42, 0.8)",
          backdropFilter: "blur(10px)",
          zIndex: 100,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FaProjectDiagram style={{ color: "white", fontSize: "1.25rem" }} />
          </div>
          <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>
            TaskFlow Pro
          </span>
        </div>
        <button
          onClick={onEnter}
          style={{
            padding: "0.75rem 1.5rem",
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            border: "none",
            borderRadius: "10px",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "all 0.3s ease",
          }}
        >
          Get Started <FaArrowRight />
        </button>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "6rem 2rem 4rem",
          position: "relative",
        }}
      >
        {/* Background decorations */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "10%",
            width: "300px",
            height: "300px",
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)",
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            right: "10%",
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
            borderRadius: "50%",
            filter: "blur(80px)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.5rem 1rem",
              background: "rgba(99, 102, 241, 0.2)",
              borderRadius: "50px",
              marginBottom: "1.5rem",
              border: "1px solid rgba(99, 102, 241, 0.3)",
            }}
          >
            <FaRocket style={{ color: "#818cf8" }} />
            <span style={{ color: "#818cf8", fontSize: "0.875rem" }}>
              Now with AI-powered features
            </span>
          </div>

          <h1
            style={{
              fontSize: "4rem",
              fontWeight: "800",
              lineHeight: "1.1",
              marginBottom: "1.5rem",
              background: "linear-gradient(135deg, #fff 0%, #a5b4fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Manage Your Tasks
            <br />
            <span style={{ color: "#818cf8" }}>Like Never Before</span>
          </h1>

          <p
            style={{
              fontSize: "1.25rem",
              color: "#94a3b8",
              maxWidth: "600px",
              margin: "0 auto 2.5rem",
              lineHeight: "1.7",
            }}
          >
            TaskFlow Pro is a modern task management application designed to
            boost your productivity with intuitive kanban boards, detailed
            analytics, and seamless workflow.
          </p>

          <div
            style={{ display: "flex", gap: "1rem", justifyContent: "center" }}
          >
            <button
              onClick={onEnter}
              style={{
                padding: "1rem 2rem",
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                border: "none",
                borderRadius: "12px",
                color: "white",
                fontWeight: "600",
                fontSize: "1.125rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                transition: "all 0.3s ease",
                boxShadow: "0 0 30px rgba(99, 102, 241, 0.4)",
              }}
            >
              Start Free Trial <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        style={{
          padding: "6rem 2rem",
          background: "rgba(15, 23, 42, 0.5)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              textAlign: "center",
              marginBottom: "1rem",
            }}
          >
            Everything You Need
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#94a3b8",
              textAlign: "center",
              marginBottom: "4rem",
              maxWidth: "600px",
              margin: "0 auto 4rem",
            }}
          >
            Powerful features to help you manage your tasks efficiently
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2rem",
            }}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  background: "rgba(30, 41, 59, 0.5)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(99, 102, 241, 0.2)",
                  borderRadius: "20px",
                  padding: "2.5rem",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.5)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 40px rgba(99, 102, 241, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.2)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background:
                      "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.5rem",
                  }}
                >
                  <feature.icon
                    style={{ fontSize: "1.5rem", color: "white" }}
                  />
                </div>
                <h3
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    marginBottom: "0.75rem",
                  }}
                >
                  {feature.title}
                </h3>
                <p style={{ color: "#94a3b8", lineHeight: "1.7" }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        style={{
          padding: "6rem 2rem",
          background:
            "linear-gradient(180deg, rgba(15, 23, 42, 0.5) 0%, transparent 100%)",
        }}
      >
        <div
          style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}
        >
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              marginBottom: "3rem",
            }}
          >
            Why Choose TaskFlow Pro?
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.5rem",
              textAlign: "left",
            }}
          >
            {benefits.map((benefit, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1rem 1.5rem",
                  background: "rgba(30, 41, 59, 0.5)",
                  borderRadius: "12px",
                  border: "1px solid rgba(99, 102, 241, 0.1)",
                }}
              >
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    background:
                      "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <FaCheck style={{ fontSize: "12px", color: "white" }} />
                </div>
                <span style={{ color: "#e2e8f0" }}>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          padding: "6rem 2rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            background:
              "linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)",
            borderRadius: "30px",
            padding: "4rem 2rem",
            border: "1px solid rgba(99, 102, 241, 0.3)",
          }}
        >
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              marginBottom: "1rem",
            }}
          >
            Ready to Get Started?
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#94a3b8",
              marginBottom: "2rem",
            }}
          >
            Join thousands of users who have transformed their productivity
          </p>
          <button
            onClick={onEnter}
            style={{
              padding: "1rem 3rem",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              border: "none",
              borderRadius: "12px",
              color: "white",
              fontWeight: "600",
              fontSize: "1.125rem",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              transition: "all 0.3s ease",
              boxShadow: "0 0 30px rgba(99, 102, 241, 0.4)",
            }}
          >
            Launch TaskFlow Pro <FaRocket />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "2rem",
          textAlign: "center",
          borderTop: "1px solid rgba(99, 102, 241, 0.1)",
          color: "#64748b",
        }}
      >
        <p>© 2024 TaskFlow Pro. Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
