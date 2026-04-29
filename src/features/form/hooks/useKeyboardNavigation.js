import { useEffect, useRef } from "react";

export function useKeyboardNavigation(onEnter) {
  const ref = useRef(onEnter);

  useEffect(() => {
    ref.current = onEnter;
  }, [onEnter]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key !== "Enter") return;

      const tag = e.target.tagName.toLowerCase();
      if (tag === "textarea" || tag === "button") return;

      e.preventDefault();
      ref.current();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
}