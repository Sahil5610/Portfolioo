import React from "react";
import { HeartPulse, ArrowRight } from "lucide-react";
import DesktopPreview from "./DesktopPreview";
function Preview({ id }) {
  if (id !== "baymax") return <DesktopPreview id={id} />;
  return (
    <div aria-hidden="true" className="phone ">
      9:41 <b>▮▮▮</b>
      <strong>
        <HeartPulse className="inline mr-2" size={21} />
        BayMax
      </strong>
      <span>Health overview</span>
      <svg viewBox="0 0 200 100">
        <path
          d="M0 54H45L56 40L67 67L79 15L94 89L108 54H133L146 36L160 54H200"
          stroke="#845ad0"
          fill="none"
          strokeWidth="4"
        />
      </svg>
      <span>Symptom tracker　＋</span>
    </div>
  );
}
export default function ProjectCard({ project, open }) {
  const { category, title, description, color, id, wide } = project;
  return (
    <button
      className={"card reveal " + (wide ? "wide" : "")}
      style={{ "--shade": color }}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--x",
          (100 * (e.clientX - box.left)) / box.width + "%",
        );
        e.currentTarget.style.setProperty(
          "--y",
          (100 * (e.clientY - box.top)) / box.height + "%",
        );
      }}
      onClick={() => open(project)}
    >
      <div className="copy">
        <small>{category}</small>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <span className="arrow inline-flex items-center">
        <span>Read more</span>
        <ArrowRight size={18} />
      </span>
      <Preview id={id} />
    </button>
  );
}
