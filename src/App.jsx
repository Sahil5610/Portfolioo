import React from "react";
import Navigation from "./components/Navigation";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import About from "./sections/About";
import Contact from "./sections/Contact";
import usePortfolioMotion from "./hooks/usePortfolioMotion";
export default function App() {
  usePortfolioMotion();
  return (
    <>
      <Navigation />
      <Hero />
      <main>
        <Work />
        <About />
      </main>
      <Contact />
      <div aria-hidden="true" className="cursorDot" />
    </>
  );
}
