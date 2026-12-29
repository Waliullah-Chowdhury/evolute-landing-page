import { useCallback, useState } from "react";
import { Intro } from "./components/Intro";
import { Cursor, ScrollBar } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import {
  BigMarquee,
  Contact,
  Features,
  Humanity,
  Partners,
  Pricing,
  Statement,
} from "./components/Sections";

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  return (
    <div className="grain relative bg-black text-white">
      <Intro onDone={done} />
      <ScrollBar />
      <Cursor />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Partners />
        <Statement />
        <Humanity />
        <Features />
        <BigMarquee />
        <Pricing />
      </main>
      <Contact />
    </div>
  );
}
