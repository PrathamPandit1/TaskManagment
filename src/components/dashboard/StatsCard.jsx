import React, { memo, useEffect, useState } from "react";
import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";

const StatsCard = memo(function StatsCard({
  title,
  value,
  icon: Icon,
  color,
  delay = 0,
}) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = value / steps;
    let current = 0;

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setAnimatedValue(value);
          clearInterval(interval);
        } else {
          setAnimatedValue(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div
      className="stats-card"
      style={{
        background: "var(--bg-card)",
        borderRadius: "var(--radius-xl)",
        padding: "var(--spacing-xl)",
        border: "1px solid var(--border-color)",
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-lg)",
        transition: "all var(--transition-base)",
        cursor: "pointer",
        animation: "slideUp 0.5s ease forwards",
        animationDelay: `${delay}ms`,
        opacity: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "var(--shadow-sm)";
      }}
    >
      <div
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "var(--radius-lg)",
          background: `${color}15`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: color,
          fontSize: "1.5rem",
        }}
      >
        <Icon />
      </div>
      <div>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.875rem",
            marginBottom: "var(--spacing-xs)",
          }}
        >
          {title}
        </p>
        <h3
          style={{
            fontSize: "2rem",
            fontWeight: "700",
            color: "var(--text-primary)",
          }}
        >
          {animatedValue}
        </h3>
      </div>
    </div>
  );
});

export default StatsCard;
