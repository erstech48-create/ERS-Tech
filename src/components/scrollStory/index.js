import React, { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import Preloader from "./Preloader";
import TravelCube from "./Cube";
import HeroScene, { globeReady } from "./HeroScene";
import TrustScene from "./TrustScene";
import BuildScene from "./BuildScene";
import ServicesScene from "./ServicesScene";
import IndustriesScene from "./IndustriesScene";
import ChainScene from "./ChainScene";
import PortfolioScene from "./PortfolioScene";
import TestimonialsScene from "./TestimonialsScene";
import ValuesCtaScene from "./ValuesCtaScene";

/** The full home page scroll story (9 scenes + travelling cube). */
export default function ScrollStory() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const id = window.setTimeout(refresh, 150);
    window.addEventListener("load", refresh);
    document.fonts?.ready?.then(refresh);

    const root = document.documentElement;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    let done = false;
    let enteredTimer = null;
    let btnsEl = null;
    let onAnimEnd = null;
    const markEntered = () => root.classList.add("hs-entered");

    const finish = () => {
      if (done) return;
      done = true;
      root.classList.add("hs-ready"); // NEVER remove this class anywhere
      root.classList.remove("hs-loading");
      ScrollTrigger.refresh();
      const r = parseFloat(sessionStorage.getItem("hs-scroll-ratio") || "");
      if (!isNaN(r)) {
        sessionStorage.removeItem("hs-scroll-ratio");
        window.scrollTo(0, r * document.documentElement.scrollHeight);
      }
      if (!root.classList.contains("hs-entered")) {
        // Wait for the last intro element (.hs-btns: .55s delay + .8s) to finish before locking hs-entered
        btnsEl = document.querySelector(".hs-hero-text > .hs-btns");
        if (btnsEl) {
          onAnimEnd = () => {
            markEntered();
            btnsEl?.removeEventListener("animationend", onAnimEnd);
          };
          btnsEl.addEventListener("animationend", onAnimEnd, { once: true });
        }
        enteredTimer = window.setTimeout(markEntered, 2500);
      }
    };

    if (root.classList.contains("hs-ready") || !root.classList.contains("hs-loading")) {
      markEntered();
      finish();
    } else {
      // Wait for the real Poppins webfont files (not the fallback metric face or
      // bare document.fonts.ready) before revealing the hero, so the text never
      // animates in fallback Arial and visibly swaps/re-draws when Poppins arrives.
      const rawFam = getComputedStyle(root).getPropertyValue("--font-poppins").trim();
      let primaryFam = rawFam ? rawFam.split(",")[0].trim() : "";
      if (!primaryFam && document.fonts) {
        for (const face of document.fonts) {
          const famName = (face.family || "").replace(/['"]/g, "");
          if (/poppins/i.test(famName) && !/fallback/i.test(famName)) {
            primaryFam = `"${famName}"`;
            break;
          }
        }
      }
      const heroSample =
        "Transform Your Ideas Into Intelligent Solutions. BLOCKCHAIN · FINTECH · AI YOUR VISION, OUR CODE. View Our Work Talk to Sales";
      const weights = ["400", "500", "600", "700"];

      const fontsLoaded =
        primaryFam && document.fonts?.load
          ? Promise.all(
              weights.map((w) =>
                document.fonts.load(`${w} 40px ${primaryFam}`, heroSample).catch(() => null)
              )
            ).then(() => document.fonts.ready)
          : document.fonts?.ready ?? Promise.resolve();

      Promise.race([
        Promise.all([fontsLoaded, globeReady, wait(600)]),
        wait(5000), // safety cap on very slow networks
      ]).then(finish);
    }

    return () => {
      window.clearTimeout(id);
      if (enteredTimer) window.clearTimeout(enteredTimer);
      if (btnsEl && onAnimEnd) btnsEl.removeEventListener("animationend", onAnimEnd);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <div className="hs-root">
      <Preloader />
      <TravelCube />
      <HeroScene />
      <TrustScene />
      <BuildScene />
      <ServicesScene />
      <IndustriesScene />
      <ChainScene />
      <PortfolioScene />
      <TestimonialsScene />
      <ValuesCtaScene />
    </div>
  );
}
