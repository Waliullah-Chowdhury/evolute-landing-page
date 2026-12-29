import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

function Letters({
  text,
  delay,
  ready,
}: {
  text: string;
  delay: number;
  ready: boolean;
}) {
  return (
    <span className="inline-flex overflow-hidden py-[0.1em] -my-[0.1em]">
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={{ y: "115%", rotate: 6 }}
          animate={ready ? { y: "0%", rotate: 0 } : {}}
          transition={{ duration: 1.2, ease, delay: delay + i * 0.045 }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}

export function Counter({
  to,
  suffix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, {
      duration: 2.2,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals) + suffix;
      },
    });
    return () => c.stop();
  }, [inView, to, suffix, decimals]);
  return <span ref={ref}>0{suffix}</span>;
}

export function Hero({ ready }: { ready: boolean }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const { scrollY } = useScroll();

  const robotX = useTransform(sx, (v) => v * -28);
  const robotYm = useTransform(sy, (v) => v * -16);
  const robotYs = useTransform(scrollY, [0, 900], [0, 140]);
  const textX = useTransform(sx, (v) => v * 36);
  const textYs = useTransform(scrollY, [0, 900], [0, -90]);
  const dimX = useTransform(sx, (v) => v * -24);
  const heroOpacity = useTransform(scrollY, [0, 700], [1, 0.2]);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease, delay: d },
  });

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-black"
      style={{ minHeight: "max(100svh, 820px)" }}
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-[38%] h-[70vw] max-h-[900px] w-[70vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,154,31,0.14),transparent_60%)] pulse-glow" />

      <motion.div style={{ opacity: heroOpacity }} className="absolute inset-0">
        {/* HEADLINE — behind robot */}
        <motion.div
          style={{ x: textX, y: textYs }}
          className="tight absolute left-0 right-0 top-[15vh] z-0 select-none text-center text-[#d6d6d6]"
        >
          <div
            className="flex items-center justify-center gap-[2vw] font-medium"
            style={{ fontSize: "clamp(4.2rem, 17.5vw, 17rem)" }}
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={ready ? { scaleX: 1 } : {}}
              transition={{ duration: 1, ease, delay: 0.5 }}
              className="mt-[0.04em] block h-[0.045em] w-[0.22em] origin-right bg-[#d6d6d6]"
            />
            <Letters text="the future" delay={0.3} ready={ready} />
            <motion.span
              initial={{ scaleX: 0 }}
              animate={ready ? { scaleX: 1 } : {}}
              transition={{ duration: 1, ease, delay: 0.5 }}
              className="mt-[0.04em] block h-[0.045em] w-[0.22em] origin-left bg-[#d6d6d6]"
            />
          </div>
        </motion.div>

        <motion.div
          style={{ x: dimX, y: textYs }}
          className="tight absolute left-0 right-0 top-[calc(15vh+clamp(3.6rem,14.5vw,14rem))] z-0 select-none text-center font-medium text-[#262626]"
        >
          <div style={{ fontSize: "clamp(4.2rem, 17.5vw, 17rem)" }} className="pl-[6vw]">
            <Letters text="of thinking" delay={0.7} ready={ready} />
          </div>
        </motion.div>

        {/* ROBOT */}
        <motion.div
          style={{ x: robotX, y: robotYs }}
          className="absolute left-1/2 top-[11vh] z-10 w-[min(88vw,640px)] -translate-x-1/2 md:top-[9vh] md:w-[min(48vw,660px)]"
        >
          <motion.div style={{ y: robotYm }}>
            <motion.img
              src="images/robot.png"
              alt="Evolute AI robot"
              initial={{ opacity: 0, scale: 1.08, filter: "blur(20px)" }}
              animate={ready ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
              transition={{ duration: 1.8, ease, delay: 0.2 }}
              className="w-full select-none"
              draggable={false}
            />
            {/* scan line */}
            <div className="pointer-events-none absolute inset-x-[20%] top-0 h-[55%] overflow-hidden">
              <div className="scan h-20 w-full bg-gradient-to-b from-transparent via-amber-glow/15 to-transparent" />
            </div>
          </motion.div>
        </motion.div>

        {/* bottom fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[45%] bg-gradient-to-t from-black via-black/80 to-transparent" />

        {/* left small label + tagline */}
        <motion.div
          {...fade(1.5)}
          className="absolute left-5 top-[34vh] z-20 hidden text-[12px] text-white/90 md:left-[16vw] md:block"
        >
          Our Rate
        </motion.div>
        <motion.p
          {...fade(1.6)}
          className="absolute left-1/2 top-[58vh] z-20 w-[260px] -translate-x-1/2 text-center text-[13px] leading-snug text-white/60 md:left-[22vw] md:top-[56vh] md:w-[240px] md:translate-x-[-50%]"
        >
          An AI Assistant that works as fast as your mind, no fuss, no limits.
        </motion.p>

        {/* small head badge */}
        <motion.a
          href="#about"
          {...fade(1.8)}
          className="absolute right-5 top-[52vh] z-20 hidden md:right-[8vw] md:block"
        >
          <div className="floaty group relative h-28 w-28 rounded-full">
            <div className="absolute -inset-3 rounded-full border border-dashed border-white/20 spin-slow" />
            <img
              src="images/head.jpg"
              alt=""
              className="h-full w-full rounded-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 flex items-center justify-center text-lg text-white/80">↗</span>
          </div>
        </motion.a>

        {/* divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : {}}
          transition={{ duration: 1.6, ease, delay: 1.2 }}
          className="absolute inset-x-5 top-[calc(100%-300px)] z-20 hidden h-px origin-left bg-gradient-to-r from-transparent via-white/30 to-transparent md:block md:inset-x-10"
          style={{ top: "max(calc(100svh - 270px), 560px)" }}
        />

        {/* bottom row */}
        <div className="absolute inset-x-5 bottom-8 z-30 flex flex-col items-start justify-between gap-6 md:inset-x-10 md:flex-row md:items-end">
          <div>
            <motion.div {...fade(1.9)} className="mb-5 flex gap-2">
              {["Technology", "Robot"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/30 px-5 py-2.5 text-[12px] text-white/80 transition-colors hover:border-amber-glow hover:text-amber-glow"
                >
                  {t}
                </span>
              ))}
            </motion.div>
            <motion.div {...fade(2.05)} className="flex items-center gap-10">
              <a
                href="#about"
                className="btn-shine group relative border-b border-b-amber-glow/60 bg-[#3a3637] px-12 py-5 text-[14px] text-white transition-all hover:bg-white hover:text-black"
              >
                Read More
              </a>
              <button className="group flex items-center gap-3 text-[15px] text-white/70 transition-colors hover:text-white">
                Play
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[10px] transition-all group-hover:border-amber-glow group-hover:bg-amber-glow group-hover:text-black">
                  ▶
                </span>
              </button>
            </motion.div>
          </div>

          <motion.div {...fade(2.2)} className="flex gap-3 md:gap-4">
            {[
              { n: 300, s: "+", l: "Processed", l2: "Client" },
              { n: 98, s: "%", l: "Accuracy", l2: "Increase" },
            ].map((s) => (
              <div
                key={s.l}
                className="group relative flex h-[116px] w-[150px] flex-col justify-between overflow-hidden border border-white/20 bg-gradient-to-br from-white/[0.07] to-transparent p-4 backdrop-blur-sm transition-colors duration-500 hover:border-amber-glow/70 md:h-[118px] md:w-[122px] lg:w-[140px]"
              >
                <div className="absolute inset-0 translate-y-full bg-gradient-to-t from-amber-glow/20 to-transparent transition-transform duration-500 group-hover:translate-y-0" />
                <div className="relative text-right text-3xl font-light tracking-tight">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div className="relative text-[12px] leading-tight text-white/50">
                  {s.l}
                  <br />
                  {s.l2}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
