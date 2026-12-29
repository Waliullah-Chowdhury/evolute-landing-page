import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { Counter } from "./Hero";
import { Logo } from "./Intro";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- helpers ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/50">
      <span className="h-px w-8 bg-amber-glow" />
      {children}
    </div>
  );
}

/* ---------- Partners ---------- */
const partners = [
  { name: "BookStore", icon: "▤" },
  { name: "zantic", icon: "✕" },
  { name: "Crona", icon: "◈" },
  { name: "Mercury", icon: "⩔" },
  { name: "Wager", icon: "✤" },
  { name: "Northwind", icon: "◬" },
  { name: "Halcyon", icon: "◍" },
];

export function Partners() {
  const row = [...partners, ...partners];
  return (
    <section className="relative bg-black pb-20 pt-6">
      <Reveal className="mb-10 text-center text-[11px] uppercase tracking-[0.25em] text-white/70">
        Our Partners:
      </Reveal>
      <div
        className="overflow-hidden"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)",
        }}
      >
        <div className="marquee flex w-max items-center gap-16 pr-16 md:gap-24 md:pr-24">
          {row.map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-xl font-medium tracking-tight text-white/70 transition-colors hover:text-white md:text-2xl"
            >
              <span className="text-amber-glow/80">{p.icon}</span>
              {p.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Scroll-scrubbed statement ---------- */
function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.1, 1]);
  const y = useTransform(progress, range, [14, 0]);
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.22em] inline-block">
      {children}
    </motion.span>
  );
}

export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const text =
    "We make thinking faster, smarter, and accessible for everyone — from curious beginners to power users.";
  const words = text.split(" ");
  return (
    <section className="relative bg-black px-5 py-32 md:py-48">
      <div
        ref={ref}
        className="mx-auto max-w-[1100px] text-center text-[clamp(2rem,5.6vw,5.4rem)] font-medium uppercase leading-[0.98] tracking-[-0.05em]"
      >
        {words.map((w, i) => {
          const start = i / words.length;
          const end = start + 1.6 / words.length;
          return (
            <Word key={i} progress={scrollYProgress} range={[start, Math.min(end, 1)]}>
              {w}
            </Word>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- AI × Humanity ---------- */
export function Humanity() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.25, 1.05]);
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-black py-20 md:py-32">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div style={{ y: textY }} className="px-5 md:px-10 lg:pl-[8vw] lg:pr-0">
          <Reveal>
            <Eyebrow>About Evolute</Eyebrow>
            <h2 className="text-[clamp(2.6rem,5.2vw,5rem)] font-medium uppercase leading-[0.95] tracking-[-0.055em]">
              AI × Humanity:
              <br />
              <span className="text-white/20">One Future, One Force</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-[480px] text-[14px] leading-relaxed text-white/60">
              Power your brand through seamless integration with next-generation AI systems.
              Build connections that continually adapt, evolve, and touch every digital
              touchpoint — from logic to emotion, from code to culture.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center gap-8">
              <a
                href="#contact"
                className="btn-shine bg-white px-9 py-5 text-[12px] uppercase tracking-wide text-black transition-transform hover:scale-[1.05]"
              >
                Explore Demo
              </a>
              <div className="flex gap-8 text-white/80">
                <div>
                  <div className="text-4xl font-light tracking-tight">
                    <Counter to={12} suffix="ms" />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-white/40">Latency</div>
                </div>
                <div>
                  <div className="text-4xl font-light tracking-tight">
                    <Counter to={99.9} suffix="%" decimals={1} />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-white/40">Uptime</div>
                </div>
              </div>
            </div>
          </Reveal>
        </motion.div>

        <motion.div
          initial={{ clipPath: "inset(0 0 0 100%)" }}
          whileInView={{ clipPath: "inset(0 0 0 0%)" }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.6, ease }}
          className="relative h-[60vh] min-h-[420px] overflow-hidden rounded-l-[2rem] lg:h-[80vh]"
        >
          <motion.img
            src="images/chip.jpg"
            alt="AI accelerator chip"
            style={{ y, scale }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-full border border-white/20 bg-black/40 px-5 py-2.5 text-[11px] uppercase tracking-widest backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-amber-glow pulse-glow" />
            Spyre Accelerator · Live
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Features ---------- */
const features = [
  {
    n: "01",
    title: "Instant Reasoning",
    body: "Responses at the speed of thought. Our inference stack compresses minutes of analysis into milliseconds.",
  },
  {
    n: "02",
    title: "Memory that Evolves",
    body: "Evolute learns your voice, your context and your goals — and gets sharper with every conversation.",
  },
  {
    n: "03",
    title: "Private by Design",
    body: "End-to-end encryption and on-device processing. Your thinking stays yours, always.",
  },
  {
    n: "04",
    title: "Built for Everyone",
    body: "From curious beginners to power users — an interface that scales with your ambition.",
  },
];

function FeatureCard({ f, i }: { f: (typeof features)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, ease, delay: (i % 2) * 0.12 }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        className="group relative h-full overflow-hidden border border-white/10 bg-white/[0.02] p-8 transition-colors duration-500 hover:border-amber-glow/40 md:p-10"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(400px circle at var(--x) var(--y), rgba(255,154,31,0.16), transparent 60%)",
          }}
        />
        <div className="relative flex h-full min-h-[260px] flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="text-[12px] tracking-[0.3em] text-white/40">{f.n}</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-sm transition-all duration-500 group-hover:rotate-45 group-hover:border-amber-glow group-hover:bg-amber-glow group-hover:text-black">
              ↗
            </span>
          </div>
          <div>
            <h3 className="text-3xl font-medium tracking-[-0.04em] md:text-4xl">{f.title}</h3>
            <p className="mt-4 max-w-[380px] text-[14px] leading-relaxed text-white/50 transition-colors duration-500 group-hover:text-white/75">
              {f.body}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative bg-black px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <Eyebrow>Features</Eyebrow>
            <h2 className="text-[clamp(2.6rem,6vw,6rem)] font-medium leading-[0.9] tracking-[-0.06em]">
              Intelligence,
              <br />
              <span className="text-white/20">redefined.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-[340px] text-[14px] leading-relaxed text-white/50">
              Every detail engineered to feel effortless. Four principles behind the world's
              most refined AI assistant.
            </p>
          </Reveal>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {features.map((f, i) => (
            <FeatureCard key={f.n} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Big marquee ---------- */
export function BigMarquee() {
  const items = ["Evolve", "Think", "Create", "Scale", "Evolve", "Think", "Create", "Scale"];
  return (
    <section className="overflow-hidden border-y border-white/10 bg-black py-8">
      <div className="marquee flex w-max gap-12 whitespace-nowrap" style={{ animationDuration: "40s" }}>
        {[...items, ...items].map((t, i) => (
          <span
            key={i}
            className={`flex items-center gap-12 text-[clamp(4rem,10vw,9rem)] font-medium leading-none tracking-[-0.06em] ${
              i % 2 ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]" : "text-white/90"
            }`}
          >
            {t}
            <span className="text-[0.4em] text-amber-glow">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */
const plans = [
  {
    name: "Starter",
    monthly: 0,
    desc: "For curious minds exploring what's possible.",
    perks: ["500 queries / month", "Standard speed", "Community support"],
  },
  {
    name: "Pro",
    monthly: 29,
    desc: "For power users who demand more from every minute.",
    perks: ["Unlimited queries", "Instant reasoning engine", "Evolving memory", "Priority support"],
    featured: true,
  },
  {
    name: "Enterprise",
    monthly: null,
    desc: "Dedicated infrastructure for teams that lead.",
    perks: ["Private deployment", "SSO & audit logs", "Custom models", "24/7 white-glove support"],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="pricing" className="relative bg-black px-5 py-24 md:px-10 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,154,31,0.08),transparent_65%)]" />
      <div className="relative mx-auto max-w-[1300px]">
        <Reveal className="mb-16 text-center">
          <div className="flex justify-center">
            <Eyebrow>Pricing</Eyebrow>
          </div>
          <h2 className="text-[clamp(2.6rem,6vw,6rem)] font-medium leading-[0.9] tracking-[-0.06em]">
            Simple. <span className="text-white/20">Transparent.</span>
          </h2>
          <div className="mx-auto mt-10 inline-flex rounded-full border border-white/15 p-1 text-[12px]">
            {["Monthly", "Yearly"].map((l) => {
              const on = (l === "Yearly") === yearly;
              return (
                <button
                  key={l}
                  onClick={() => setYearly(l === "Yearly")}
                  className={`relative rounded-full px-6 py-2.5 transition-colors ${on ? "text-black" : "text-white/60"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="bill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{l}{l === "Yearly" && " −20%"}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p, i) => {
            const price = p.monthly === null ? "Custom" : `$${yearly ? Math.round(p.monthly * 0.8) : p.monthly}`;
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, ease, delay: i * 0.12 }}
                whileHover={{ y: -8 }}
                className={`relative flex flex-col overflow-hidden p-8 md:p-10 ${
                  p.featured
                    ? "border border-amber-glow/60 bg-gradient-to-b from-amber-glow/[0.12] to-transparent shadow-[0_0_80px_-20px_rgba(255,154,31,0.5)]"
                    : "border border-white/10 bg-white/[0.02]"
                }`}
              >
                {p.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-amber-glow px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-black">
                    Popular
                  </span>
                )}
                <div className="text-[13px] uppercase tracking-[0.25em] text-white/50">{p.name}</div>
                <div className="mt-8 flex h-20 items-end overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={price}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="text-7xl font-light leading-none tracking-[-0.06em]"
                    >
                      {price}
                    </motion.span>
                  </AnimatePresence>
                  {p.monthly !== null && <span className="mb-1 ml-2 text-sm text-white/40">/mo</span>}
                </div>
                <p className="mt-6 text-[14px] leading-relaxed text-white/50">{p.desc}</p>
                <ul className="mt-8 flex-1 space-y-3 border-t border-white/10 pt-8 text-[14px] text-white/80">
                  {p.perks.map((k) => (
                    <li key={k} className="flex items-center gap-3">
                      <span className="text-amber-glow">✦</span>
                      {k}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`btn-shine mt-10 block py-4 text-center text-[13px] font-medium transition-transform hover:scale-[1.03] ${
                    p.featured ? "bg-white text-black" : "border border-white/25 text-white hover:bg-white hover:text-black"
                  }`}
                >
                  {p.monthly === null ? "Contact Sales" : "Get Started"}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact / Footer ---------- */
export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <footer id="contact" className="relative overflow-hidden bg-black px-5 pb-10 pt-28 md:px-10 md:pt-40">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[700px] w-[120vw] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,154,31,0.22),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1300px]">
        <Reveal>
          <h2 className="text-[clamp(3rem,9.5vw,9.5rem)] font-medium leading-[0.86] tracking-[-0.06em]">
            Ready to<br />
            <span className="text-white/20">evolve</span> your mind?
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-16 max-w-[560px]">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-amber-glow/50 px-6 py-5 text-[15px] text-amber-glow"
              >
                ✦ You're on the list. We'll be in touch shortly.
              </motion.div>
            ) : (
              <motion.form
                key="form"
                exit={{ opacity: 0 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="flex border-b border-white/30 transition-colors focus-within:border-amber-glow"
              >
                <input
                  required
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-transparent py-5 text-lg outline-none placeholder:text-white/30"
                />
                <button className="btn-shine my-2 shrink-0 bg-white px-8 text-[13px] font-medium text-black transition-transform hover:scale-[1.04]">
                  Try Now
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>

        <div className="mt-28 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo className="text-5xl" />
            <p className="mt-4 max-w-[260px] text-[13px] leading-relaxed text-white/40">
              The AI assistant that works as fast as your mind.
            </p>
          </div>
          {[
            { h: "Product", l: ["Features", "Pricing", "Changelog", "Roadmap"] },
            { h: "Company", l: ["About", "Careers", "Press", "Partners"] },
            { h: "Connect", l: ["hello@evolute.ai", "X / Twitter", "LinkedIn", "Dribbble"] },
          ].map((c) => (
            <div key={c.h}>
              <div className="mb-5 text-[11px] uppercase tracking-[0.25em] text-white/40">{c.h}</div>
              <ul className="space-y-3 text-[14px]">
                {c.l.map((x) => (
                  <li key={x}>
                    <a href="#" className="group inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white">
                      <span className="h-px w-0 bg-amber-glow transition-all duration-300 group-hover:w-4" />
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-2 text-[12px] text-white/30 md:flex-row">
          <span>© 2026 Evolute Labs. All rights reserved.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  );
}
