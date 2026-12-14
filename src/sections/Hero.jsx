import React from "react";
import { profile } from "../data/profile";
import Moon from "../components/Moon";
import { Download } from "lucide-react";
export default function Hero() {
  return (
    <header id="home">
      <Moon />
      <h1>
        Hi there,
        <br />
        I’m {profile.name}
      </h1>
      <p>
        I’m an AI and Data Science student building Python APIs, AI agents and
        search tools that understand what people ask for.
      </p>
      <div className="hero-actions flex items-center justify-center gap-3">
        <a className="pill" href="#contact">
          Get in touch
        </a>
        <a
          className="pill gap-2"
          href={profile.pdf}
          download="Sahil-Tamboli-CV.pdf"
        >
          <Download size={17} aria-hidden="true" />
          Download CV
        </a>
      </div>
    </header>
  );
}
