import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const SilverFlower = () => (
  <svg viewBox="0 0 200 200" className="h-full w-full">
    <defs>
      <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="42%" stopColor="#d5dbe4" />
        <stop offset="70%" stopColor="#8d97a6" />
        <stop offset="100%" stopColor="#eef2f7" />
      </linearGradient>
    </defs>
    {[0, 72, 144, 216, 288].map((angle) => (
      <ellipse
        key={angle}
        cx="100"
        cy="58"
        rx="30"
        ry="46"
        fill="url(#silver)"
        opacity="0.95"
        transform={`rotate(${angle} 100 100)`}
      />
    ))}
    <circle cx="100" cy="100" r="26" fill="#c3cbd6" />
  </svg>
);

const PurpleCube = () => (
  <svg viewBox="0 0 200 200" className="h-full w-full">
    <defs>
      <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#c7b4ff" />
        <stop offset="100%" stopColor="#8b6cff" />
      </linearGradient>
      <linearGradient id="cubeLeft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6d4cf0" />
        <stop offset="100%" stopColor="#3a1fa8" />
      </linearGradient>
      <linearGradient id="cubeRight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9a7bff" />
        <stop offset="100%" stopColor="#512fd6" />
      </linearGradient>
    </defs>
    <path d="M100 24l76 40-76 40-76-40z" fill="url(#cubeTop)" />
    <path d="M24 64l76 40v72l-76-40z" fill="url(#cubeLeft)" />
    <path d="M176 64l-76 40v72l76-40z" fill="url(#cubeRight)" />
  </svg>
);

const RedBall = () => (
  <div
    className="h-full w-full rounded-full"
    style={{
      background:
        "radial-gradient(circle at 34% 28%, #ff8f7a 0%, #f0432f 38%, #b8180d 72%, #6d0a05 100%)",
      boxShadow: "inset -14px -18px 40px rgba(0,0,0,0.45), 0 30px 60px -20px rgba(184,24,13,0.55)",
    }}
  />
);

const PurpleFlower = () => (
  <svg viewBox="0 0 200 200" className="h-full w-full">
    <defs>
      <linearGradient id="petal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#d3a6ff" />
        <stop offset="60%" stopColor="#a45df5" />
        <stop offset="100%" stopColor="#6f2ecb" />
      </linearGradient>
    </defs>
    {[0, 60, 120, 180, 240, 300].map((angle) => (
      <ellipse key={angle} cx="100" cy="52" rx="27" ry="44" fill="url(#petal)" transform={`rotate(${angle} 100 100)`} />
    ))}
    <circle cx="100" cy="100" r="24" fill="#f5c542" />
    <circle cx="100" cy="100" r="15" fill="#e2a92c" />
  </svg>
);

const Item = ({
  className,
  range,
  children,
  duration,
}: {
  className: string;
  range: [number, number];
  children: React.ReactNode;
  duration: number;
}) => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 3000], range);

  return (
    <motion.div
      aria-hidden="true"
      style={reduce ? undefined : { y }}
      className={`pointer-events-none absolute ${className}`}
    >
      <div className="float-slow h-full w-full" style={{ animationDuration: `${duration}s` }}>
        {children}
      </div>
    </motion.div>
  );
};

export const FloatingObjects = () => (
  <>
    <Item className="left-[-3%] top-[6%] h-[clamp(70px,9vw,130px)] w-[clamp(70px,9vw,130px)]" range={[40, -90]} duration={11}>
      <SilverFlower />
    </Item>
    <Item className="right-[-2%] top-[2%] h-[clamp(80px,10vw,150px)] w-[clamp(80px,10vw,150px)]" range={[80, -60]} duration={9}>
      <PurpleCube />
    </Item>
    <Item className="bottom-[4%] left-[-2%] h-[clamp(60px,8vw,120px)] w-[clamp(60px,8vw,120px)]" range={[-40, 70]} duration={13}>
      <RedBall />
    </Item>
    <Item className="bottom-[0%] right-[2%] h-[clamp(70px,9vw,130px)] w-[clamp(70px,9vw,130px)]" range={[10, 120]} duration={10}>
      <PurpleFlower />
    </Item>
  </>
);

export const FloatingObjectsHero = () => (
  <>
    <Item className="left-[-4%] top-[26%] h-[clamp(44px,7vw,96px)] w-[clamp(44px,7vw,96px)] sm:left-[2%] sm:top-[30%]" range={[30, -60]} duration={12}>
      <SilverFlower />
    </Item>
    <Item className="right-[-3%] top-[42%] h-[clamp(40px,6.5vw,88px)] w-[clamp(40px,6.5vw,88px)] sm:right-[3%] sm:top-[38%]" range={[50, -40]} duration={9}>
      <PurpleCube />
    </Item>
    <Item className="hidden sm:block left-[3%] top-[44%] h-[clamp(40px,5vw,72px)] w-[clamp(40px,5vw,72px)]" range={[-30, 50]} duration={13}>
      <RedBall />
    </Item>
    <Item className="hidden sm:block right-[5%] top-[56%] h-[clamp(44px,5.5vw,80px)] w-[clamp(44px,5.5vw,80px)]" range={[20, 90]} duration={11}>
      <PurpleFlower />
    </Item>
  </>
);

export const FloatingObjectsProjects = () => (
  <>
    <Item className="right-[-4%] top-[-2%] h-[clamp(48px,7vw,110px)] w-[clamp(48px,7vw,110px)]" range={[40, -70]} duration={10}>
      <PurpleFlower />
    </Item>
    <Item className="left-[-3%] bottom-[6%] h-[clamp(44px,6vw,96px)] w-[clamp(44px,6vw,96px)]" range={[-20, 80]} duration={12}>
      <SilverFlower />
    </Item>
  </>
);
