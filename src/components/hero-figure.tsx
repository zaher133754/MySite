"use client";

import { gsap } from "gsap";
import { Observer } from "gsap/Observer";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import figure from "../../public/images/figure.webp";

const flightDuration = 1.3;
const capeDelay = 0.2;

// Keep the one-shot state if the component is remounted in the same document.
let hasLaunched = false;

export function HeroFigure() {
  const figureRef = useRef<HTMLDivElement>(null);
  const capeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const hero = figureRef.current;
    const cape = capeRef.current;
    if (!hero || !cape) return;

    if (hasLaunched) {
      hero.dataset.flight = "finished";
      return;
    }

    gsap.registerPlugin(Observer);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flight: gsap.core.Timeline | undefined;

    function finishOnReducedMotion(event: MediaQueryListEvent) {
      if (event.matches) flight?.progress(1);
    }

    const observer = Observer.create({
      target: window,
      type: "wheel,touch",
      wheelSpeed: -1,
      lockAxis: true,
      dragMinimum: 10,
      tolerance: 6,
      debounce: false,
      preventDefault: false,
      ignoreCheck(event) {
        if (event.type === "wheel") {
          const wheel = event as WheelEvent;
          return wheel.ctrlKey || Math.abs(wheel.deltaX) > Math.abs(wheel.deltaY);
        }

        return "touches" in event && (event as TouchEvent).touches.length > 1;
      },
      onUp(self) {
        hasLaunched = true;
        self.kill();

        if (reducedMotion.matches) {
          hero.dataset.flight = "finished";
          return;
        }

        const bounds = hero.getBoundingClientRect();
        const exitY = -(Math.max(0, bounds.bottom) + bounds.height * 0.3 + 24);

        // Keep the pose at its on-screen position as the page scrolls underneath.
        Object.assign(hero.style, {
          position: "fixed",
          insetBlockStart: `${bounds.top}px`,
          insetInlineStart: `${bounds.left}px`,
          inlineSize: `${bounds.width}px`,
          maxInlineSize: "none",
        });
        hero.dataset.flight = "flying";

        flight = gsap.timeline({
          onComplete() {
            hero.dataset.flight = "finished";
            reducedMotion.removeEventListener("change", finishOnReducedMotion);
          },
        });

        flight
          .to(hero, {
            x: bounds.width * 0.55,
            y: exitY,
            rotation: 24,
            duration: flightDuration,
            ease: "power1.in",
          }, 0)
          .set(hero, { attr: { "data-cape-moving": "" } }, capeDelay)
          .to(cape, {
            keyframes: {
              rotation: [0, 9, -7, 8, -8, 5, -11],
              scaleY: [1, 1.08, 0.93, 1.1, 0.94, 1.07, 0.86],
              easeEach: "sine.inOut",
            },
            duration: flightDuration - capeDelay,
          }, capeDelay);

        reducedMotion.addEventListener("change", finishOnReducedMotion);
      },
    });

    return () => {
      observer.kill();
      flight?.kill();
      reducedMotion.removeEventListener("change", finishOnReducedMotion);
    };
  }, []);

  return (
    <div ref={figureRef} className="poster-figure" aria-hidden="true">
      <Image className="poster-figure-body" src={figure} alt="" unoptimized loading="eager" />
      <div ref={capeRef} className="poster-figure-cape">
        <Image src={figure} alt="" unoptimized loading="eager" />
      </div>
    </div>
  );
}
