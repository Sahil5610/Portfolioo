import React from "react";
import { profile } from "../data/profile";
import Timeline from "../components/Timeline";
import { ArrowUpRight, Trophy } from "lucide-react";
export default function About() {
  return (
    <section id="about">
      <h2 className="reveal">A bit about me</h2>
      <div className="bio">
        <article className="card reveal context">
          <h3>Some context</h3>
         <p>
  I’m Sahil Tamboli, an Artificial Intelligence and Data Science student
  at Dr. D. Y. Patil Institute of Technology in Pimpri, Pune.
</p>
<p>
  I’m especially interested in generative AI and machine learning.
  I enjoy experimenting with large language models, building AI agents,
  and training models on real-world datasets. I also like building Python
  backends and using Flutter to bring these ideas into mobile apps.
</p>
        </article>
        <div
          className="card portrait reveal"
          role="img"
          aria-label={profile.name}
        />
        <article className="card reveal education">
          <h3>Education</h3>
          <Timeline
            entries={[
              [
                "2023 – 2027 (expected)",
                "B.E. in AI & Data Science",
                "DYPIT, Pimpri · 8.5 CGPA",
              ],
            ]}
          />
        </article>
        <article className="card reveal experience">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h3>Project experience</h3>
            <button
              className="flex items-center gap-1"
              onClick={() =>
                window.open(profile.pdf, "_blank", "noopener,noreferrer")
              }
            >
              Resume  <ArrowUpRight size={16} />
            </button>
          </div>
          <Timeline
            entries={[
              ["Jun – Aug 2025", "FoodieAI", "Semantic search"],
              ["Oct – Nov 2025", "BayMax", "Flutter & Firebase"],
              [
                "Jun – Aug 2026",
                "Resumate & churn prediction",
                "AI agents & ML",
              ],
            ]}
          />
        </article>
        <article className="card reveal skills">
          <h3>Technical skills</h3>
          <p>
            Python · C++ · SQL · JavaScript · Dart
            <br />
            FastAPI · MySQL · PostgreSQL · React · Flutter
            <br />
            LangChain · LlamaIndex · ChromaDB · Scikit-learn
            <br />
            AWS · Docker · Terraform · Linux · Git
          </p>
        </article>
        <article className="card reveal award">
          <Trophy size={26} />
          <h3>Super X</h3>
          <p>
            My team placed among the top 12+ teams in Core2Web’s project
            competition.
          </p>
        </article>
      </div>
    </section>
  );
}
