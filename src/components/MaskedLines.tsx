import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  stagger?: number;
};

export const MaskedLines = ({ lines, className, lineClassName, stagger = 0.09 }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (still.matches) {
      setReduce(true);
      setShown(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden">
          <span
            className={`block ${reduce ? "" : "transition-transform duration-[900ms] ease-out"} ${
              shown ? "translate-y-0" : "translate-y-[105%]"
            } ${lineClassName ?? ""}`}
            style={reduce ? undefined : { transitionDelay: `${index * stagger}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
};
