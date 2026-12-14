import { useEffect } from "react";
import Lenis from "lenis";
export default function usePortfolioMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.095 });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("shown");
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px 4% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    const dot = document.querySelector(".cursorDot");
    function follow(e) {
      dot.style.transform =
        "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
      dot.classList.toggle("over", !!e.target.closest("a,button"));
    }
    window.addEventListener("pointermove", follow);
    return () => {
      lenis.destroy();
      observer.disconnect();
      window.removeEventListener("pointermove", follow);
    };
  }, []);
}
