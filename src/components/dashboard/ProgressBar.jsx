import React, { memo, useEffect, useState } from "react";

const ProgressBar = memo(function ProgressBar({
  value,
  color = "var(--primary-color)",
  delay = 0,
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div
      style={{
        width: "100%",
        height: "8px",
        background: "var(--bg-primary)",
        borderRadius: "var(--radius-full)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${width}%`,
          height: "100%",
          background: color,
          borderRadius: "var(--radius-full)",
          transition: "width 1s ease-out",
          animation: width > 0 ? "progressFill 1s ease-out forwards" : "none",
        }}
      />
    </div>
  );
});

export default ProgressBar;
