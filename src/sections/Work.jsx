import React from "react";
import { useRef, useState } from "react";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectDialog from "../components/projects/ProjectDialog";
import { projects } from "../data/projects";
export default function Work() {
  const [detail, setDetail] = useState(null);
  const modal = useRef(null);
  function open(project) {
    setDetail(project);
    modal.current.showModal();
  }
  return (
    <section id="work">
      <h2 className="reveal">A few things I’ve built</h2>
      <div className="grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} open={open} />
        ))}
      </div>
      <ProjectDialog modal={modal} detail={detail} />
    </section>
  );
}
