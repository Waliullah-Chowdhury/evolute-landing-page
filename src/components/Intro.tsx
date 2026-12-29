import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-medium tracking-[-0.06em] ${className}`}>
      evolut<span className="inline-block -scale-x-100">e</span>
    </span>
  );
}

export function Intro({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1700;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setShow(false);
          document.body.style.overflow = "";
          onDone();
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1 }}
            >
              <Logo className="text-6xl md:text-8xl" />
            </motion.div>
            <div className="mt-8 h-px w-56 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-amber-glow"
                style={{ width: `${count}%` }}
              />
            </div>
            <div className="mt-4 text-xs tracking-[0.3em] text-white/50 tabular-nums">
              {String(count).padStart(3, "0")}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
