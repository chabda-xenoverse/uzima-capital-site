import { useEffect, useRef, useState } from "react";
import "./Reveal.css";

/**
 * Anime un élément à l'entrée ET à la sortie du viewport (pas de "once").
 * L'élément repasse à son état initial quand il quitte l'écran, donc le
 * scroll vers le haut rejoue l'animation en sens inverse — comportement
 * explicitement voulu par le client (confirmé après l'avoir vu désactivé,
 * voir le README de ce composant).
 */
export default function Reveal({
  children,
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className = "",
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={
        "reveal reveal--" +
        variant +
        (visible ? " is-visible" : "") +
        (className ? " " + className : "")
      }
      style={delay ? { transitionDelay: delay + "ms" } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
