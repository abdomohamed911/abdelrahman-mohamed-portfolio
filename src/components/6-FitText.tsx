import { useEffect, useLayoutEffect, useRef, useState } from "react";

type FitTextProps = {
  text: string;
  className?: string;
};

/**
 * Sets the type size so the line always spans exactly the width of its box,
 * which is how the reference keeps one headline edge to edge at every width.
 */
export const FitText = ({ text, className = "" }: FitTextProps) => {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(0);

  const measure = () => {
    const node = box.current;
    if (!node) return;
    const width = node.clientWidth;
    if (!width) return;
    const probe = document.createElement("span");
    probe.textContent = text;
    probe.style.cssText = [
      "position:absolute",
      "visibility:hidden",
      "white-space:nowrap",
      "font-family:'Titillium Web',sans-serif",
      "font-weight:900",
      "text-transform:uppercase",
      "letter-spacing:0",
      "font-size:200px",
    ].join(";");
    document.body.appendChild(probe);
    const textWidth = probe.getBoundingClientRect().width;
    document.body.removeChild(probe);
    if (textWidth > 0) setSize((width / textWidth) * 200);
  };

  useLayoutEffect(measure, [text]);

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => undefined);
    return () => observer.disconnect();
  }, [text]);

  return (
    <div ref={box} className={className}>
      <span style={{ fontSize: size ? `${size}px` : "1px", whiteSpace: "nowrap" }}>{text}</span>
    </div>
  );
};
