import React from "react";
import { profile } from "../data/profile";
import Moon from "../components/Moon";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

export default function Contact() {
  const { email } = profile;
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus(email);
    }
    setTimeout(() => setStatus(""), 2500);
  }
  return (
    <footer id="contact">
      <h2>Your turn. Say hello</h2>
      <p>Want to discuss an AI project or an internship opportunity?</p>
      <div className="socials">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href={profile.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LeetCode"
          title="LeetCode"
        >
          <SiLeetcode />
        </a>
        <a
          className="email-link"
          href={"mailto:" + email}
          data-email={email}
          aria-label={"Email me at " + email}
        >
          <span>Email me</span>
        </a>
        <button onClick={copy} aria-label="Copy email" title="Copy email">
          {status === "Copied" ? <Check /> : <Copy />}
        </button>
        <a href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn">
          <FaLinkedin />
        </a>
      </div>
      <div role="status" className="h-8 mt-2">
        {status}
      </div>
      <Moon />
    </footer>
  );
}
