import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

const base = import.meta.env.BASE_URL;

export const Character = () => {
  const wrap = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const rawY = useTransform(scrollY, [0, 1000], [0, 110]);
  const y = useSpring(rawY, { stiffness: 90, damping: 22, mass: 0.4 });
  const scale = useTransform(scrollY, [0, 1000], [1, 0.93]);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = wrap.current;
    if (!node || reduce) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--tilt-y", `${(px * 12).toFixed(2)}deg`);
    node.style.setProperty("--tilt-x", `${(-py * 10).toFixed(2)}deg`);
  };

  const handleLeave = () => {
    const node = wrap.current;
    if (!node) return;
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--tilt-x", "0deg");
  };

  return (
    <motion.div
      ref={wrap}
      style={{ y, scale }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative z-10 mx-auto w-[clamp(250px,34vw,470px)] [perspective:1000px]"
    >
      <div
        className="float-slow relative"
        style={{
          transform: "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
          transformStyle: "preserve-3d",
          transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-[4%] bottom-[2%] top-[6%] rounded-full opacity-80 blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 50% 38%, rgba(255,90,31,0.5), rgba(255,46,147,0.24) 46%, transparent 74%)",
          }}
        />
        <img
          src={`${base}2-portrait.png`}
          alt="Abdelrahman Mohamed"
          width={490}
          height={414}
          fetchPriority="high"
          className="relative w-full select-none drop-shadow-[0_35px_55px_rgba(0,0,0,0.65)]"
          style={{
            maskImage: "linear-gradient(to bottom, #000 80%, rgba(0,0,0,0.35) 93%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 80%, rgba(0,0,0,0.35) 93%, transparent 100%)",
          }}
          draggable={false}
        />
      </div>
    </motion.div>
  );
};
