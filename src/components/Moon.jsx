import React from "react";
import { useState } from "react";
export default function Moon() {
  const [awake, setAwake] = useState(false);
  function look(event) {
    const moon = event.currentTarget;
    const bounds = moon.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    const distance = Math.max(bounds.width * 0.42, Math.hypot(x, y), 1);
    moon.style.setProperty("--look-x", (7 * x) / distance + "px");
    moon.style.setProperty("--look-y", (7 * y) / distance + "px");
  }
  return (
    <div
      className="moon"
      aria-hidden="true"
      data-awake={awake}
      onPointerEnter={(event) => {
        look(event);
        setAwake(true);
      }}
      onPointerMove={look}
      onPointerLeave={() => setAwake(false)}
      onPointerCancel={() => setAwake(false)}
    >
      <div className="orb">
        <svg viewBox="0 0 200 200" fill="#270414">
          <path
            d="M54 60Q65 50 78 55 M121 52Q136 46 147 58"
            stroke="#270414"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {[75, 125].map((x) => (
            <g key={x} transform={"translate(" + x + " 92)"}>
              <ellipse rx="22" ry="29" fill="#fff6eb" />
              <g className="pupil">
                <ellipse rx="12" ry="17" />
                <circle cx="-4" cy="-7" r="4" fill="white" />
              </g>
            </g>
          ))}
          <g fill="#ff7f85">
            <ellipse cx="46" cy="124" rx="12" ry="6" />
            <ellipse cx="154" cy="124" rx="12" ry="6" />
          </g>
          <path d="M70 131Q100 142 130 131C123 166 78 166 70 131Z" />
          <path d="M84 150Q100 138 116 150Q100 163 84 150" fill="#ff7281" />
        </svg>
      </div>
    </div>
  );
}
