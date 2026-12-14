import React from "react";
import { profile } from "../data/profile";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
export default function Navigation() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    function track() {
      const active = ["contact", "about", "work"].find(
        (id) =>
          document.getElementById(id).getBoundingClientRect().top <
          innerHeight * 0.5,
      );
      setCurrent(active || (scrollY > innerHeight * 0.36 ? "work" : ""));
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <nav className={current ? "visibleNav" : ""}>
      <a href="#home" aria-label="Home">
        ST
      </a>
      {["work", "about", "contact"].map((id, i) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={current === id ? "location" : undefined}
        >
          {["Work", "About me", "Contact"][i]}
        </a>
      ))}
      <a
        className="flex items-center gap-1"
        href={profile.Resume }
        target="_blank"
        rel="noopener noreferrer"
      >
        Resume <ArrowUpRight size={14} />
      </a>
    </nav>
  );
}
