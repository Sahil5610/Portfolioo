import React from "react";
import { X, ArrowUpRight } from "lucide-react";
export default function ProjectDialog({ modal, detail }) {
  return (
    <dialog ref={modal} data-lenis-prevent="" aria-labelledby="title">
      <form method="dialog" className="float-right">
        <button aria-label="Close">
          <X size={20} />
        </button>
      </form>
      {detail && (
        <>
          <h3 id="title">{detail.title}</h3>
          <p>{detail.category}</p>
          <p>{detail.description}</p>
          <p>{detail.story}</p>
          <p>{detail.stack}</p>
          {detail.source && (
            <a href={detail.source} className="inline-flex gap-2 items-center">
              View source <ArrowUpRight size={18} />
            </a>
          )}
        </>
      )}
    </dialog>
  );
}
