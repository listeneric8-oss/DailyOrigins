"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { Button, Badge } from "./ui";
import { formatINR, PRODUCT } from "@/lib/product";
import { useMounted } from "@/lib/use-mounted";
import sequenceConfig from "@/data/heroSequence.json";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const { folderPath, extension, startFrame, endFrame, totalFrames } = sequenceConfig;
const framePath = (i: number) => `${folderPath}${String(i).padStart(4, "0")}${extension}`;

const SCENES = [
  {
    id: 1,
    label: "Daily Origins",
    title: "Rediscover\nSweetness.",
    subtitle: "Nature gave us the sweetness.\nWe just turned the sugar off.",
    position: "top-left",
  },
  {
    id: 2,
    label: "Introducing",
    title: "Off Sugar",
    subtitle: "A 1:1 monk fruit sweetener that measures and dissolves exactly like sugar.",
    position: "bottom-right",
    pills: ["Monk Fruit Extract", "Erythritol", "Just 2 Ingredients"],
  },
  {
    id: 3,
    label: "Everyday Habits",
    title: "Made for\nEvery Cup.",
    subtitle: "Perfect for tea, coffee, and your everyday routine.",
    position: "top-right",
    stat: { value: "0", unit: "kcal", label: "per serving (4g)", note: "vs. ~16 kcal in sugar" },
  },
  {
    id: 4,
    label: "Baking Alternative",
    title: "Bake Without\nCompromise.",
    subtitle: "Same measurements you already use — no conversion charts.",
    position: "bottom-left",
    stat: { value: "1:1", unit: "", label: "Sugar Replacement", note: "Substitute spoon-for-spoon" },
  },
  {
    id: 5,
    label: "Wellness Choices",
    title: "Small Choices.\nBig Difference.",
    subtitle: "Zero glycemic index and keto-friendly — support your goals without losing the sweetness.",
    position: "center",
    benefits: ["Zero Glycemic Index", "Keto Friendly", "Diabetic Friendly", "Just 2 Ingredients"],
  },
  {
    id: 6,
    label: "Shop Off Sugar",
    title: "Welcome to\nDaily Origins.",
    subtitle: "Experience sweetness in its purest, simplest form.",
    position: "center",
    showCTAs: true,
  },
] as const;

const positionClasses: Record<string, string> = {
  "top-left": "top-12 left-6 md:top-24 md:left-16 text-left items-start",
  "bottom-right": "bottom-12 right-6 md:bottom-24 md:right-16 text-right items-end",
  "top-right": "top-12 right-6 md:top-24 md:right-16 text-right items-end",
  "bottom-left": "bottom-12 left-6 md:bottom-24 md:left-16 text-left items-start",
  center:
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center items-center max-w-2xl w-[90%]",
};

export function ScrollFrameHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const [loadPercent, setLoadPercent] = useState(0);
  const [isPreloaded, setIsPreloaded] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [forceMotion, setForceMotion] = useState(false);

  const mounted = useMounted();
  const prefersReducedMotion = useReducedMotion();
  // Respect the OS-level "reduce motion" preference by default — some users
  // rely on it for genuine motion sensitivity. But don't strand everyone else
  // who happens to have it toggled on for unrelated reasons (battery saving,
  // a default they never noticed): the fallback below offers an explicit,
  // one-tap opt-in to the full experience instead of silently overriding
  // their setting.
  const showReducedMotion = mounted && prefersReducedMotion && !forceMotion;

  useEffect(() => {
    if (showReducedMotion) return;
    let active = true;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const drawFirstFrame = (img: HTMLImageElement) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    for (let i = startFrame; i <= endFrame; i++) {
      const img = new window.Image();
      img.src = framePath(i);
      loadedImages.push(img);
    }

    const loadBatch = async (batch: HTMLImageElement[]) => {
      await Promise.all(
        batch.map(
          (img) =>
            new Promise<void>((resolve) => {
              const onComplete = async () => {
                if (!active) return resolve();
                if ("decode" in img) {
                  try {
                    await img.decode();
                  } catch {
                    // Safari occasionally fails to decode ahead of paint; ignore and continue.
                  }
                }
                loadedCount++;
                setLoadPercent(Math.round((loadedCount / totalFrames) * 100));
                if (loadedCount === 1) drawFirstFrame(img);
                resolve();
              };
              if (img.complete) onComplete();
              else {
                img.onload = onComplete;
                img.onerror = onComplete;
              }
            })
        )
      );
    };

    const runLoading = async () => {
      const BATCH_SIZE = 12;
      for (let i = 0; i < loadedImages.length; i += BATCH_SIZE) {
        if (!active) break;
        await loadBatch(loadedImages.slice(i, i + BATCH_SIZE));
      }
      if (active) {
        imagesRef.current = loadedImages;
        setIsPreloaded(true);
      }
    };

    runLoading();
    return () => {
      active = false;
    };
  }, [showReducedMotion]);

  useEffect(() => {
    if (!isPreloaded || showReducedMotion) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!canvas || !container || !stage) return;
    const canvasCtx = canvas.getContext("2d");
    if (!canvasCtx) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };

    const renderFrame = (index: number) => {
      const img = imagesRef.current[index];
      if (!img) return;
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;
      canvasCtx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    resizeCanvas();

    const handleResize = () => {
      resizeCanvas();
      const scrollFraction = window.scrollY / (container.scrollHeight - window.innerHeight);
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(scrollFraction * totalFrames))
      );
      renderFrame(frameIndex);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    renderFrame(0);

    // gsap.context() scopes every tween/ScrollTrigger created inside it so
    // ctx.revert() below can fully and synchronously tear them down. Plain
    // tl.kill() cleanup isn't reliable under React 18 Strict Mode, which runs
    // this effect twice on mount — the pin can end up active while the
    // timeline driving it is the stale, half-cleaned-up instance (pins but
    // never scrubs).
    const ctx = gsap.context(() => {
      const sequenceState = { frame: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          pin: stage,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const sceneIndex = Math.min(SCENES.length - 1, Math.floor(self.progress * SCENES.length));
            setActiveScene(sceneIndex);
          },
        },
      });

      tl.to(sequenceState, {
        frame: totalFrames - 1,
        ease: "none",
        duration: 10,
        onUpdate: () => renderFrame(Math.floor(sequenceState.frame)),
      });

      SCENES.forEach((scene, i) => {
        const sceneEl = container.querySelector(`[data-scene-id="${scene.id}"]`);
        if (!sceneEl) return;
        const segmentStart = i * (10 / SCENES.length);
        const segmentEnd = (i + 1) * (10 / SCENES.length);

        if (i === 0) {
          tl.fromTo(sceneEl, { opacity: 1, y: 0 }, { opacity: 0, y: -20, ease: "power1.inOut" }, segmentEnd - 0.3);
        } else if (i === SCENES.length - 1) {
          tl.fromTo(sceneEl, { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: "power2.out" }, segmentStart);
        } else {
          tl.fromTo(sceneEl, { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: "power2.out" }, segmentStart).to(
            sceneEl,
            { opacity: 0, y: -25, ease: "power2.in" },
            segmentEnd - 0.3
          );
        }
      });

      const indicatorEl = container.querySelector("[data-scroll-indicator]");
      if (indicatorEl) tl.to(indicatorEl, { opacity: 0, y: 20, ease: "power1.out" }, 0.5);
    }, container);

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, [isPreloaded, showReducedMotion]);

  if (showReducedMotion) {
    return (
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden bg-obsidian px-6 py-24 text-center">
        <Image
          src={`${folderPath}${String(endFrame).padStart(4, "0")}${extension}`}
          alt="Off Sugar, 250g pack, by Daily Origins"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="relative">
          <h1 className="font-display text-5xl font-semibold tracking-tight text-on-obsidian md:text-7xl">
            Off Sugar
          </h1>
          <p className="mt-4 text-lg text-on-obsidian-soft">{PRODUCT.tagline}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/product" variant="onDark">
              Shop — {formatINR(PRODUCT.price)}
            </Button>
            <Button
              href="/science"
              variant="outline"
              className="border-white/25 text-on-obsidian hover:bg-white hover:text-ink"
            >
              See the Science
            </Button>
          </div>
          <button
            onClick={() => setForceMotion(true)}
            className="mt-6 cursor-pointer text-xs font-medium text-on-obsidian-soft underline underline-offset-4 hover:text-on-obsidian"
          >
            Your device has motion reduced — play the animated experience anyway
          </button>
        </div>
      </section>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[600vh] w-full select-none bg-obsidian">
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian transition-opacity duration-700 ease-out ${
          isPreloaded ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"
        }`}
      >
        <div className="flex flex-col items-center gap-6 px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-on-obsidian-soft">
            Daily Origins
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-on-obsidian md:text-4xl">
            Off Sugar
          </h2>
          <div className="relative h-1 w-48 overflow-hidden rounded-full bg-white/15">
            <div
              className="absolute left-0 top-0 h-full bg-white transition-all duration-300 ease-out"
              style={{ width: `${loadPercent}%` }}
            />
          </div>
          <span className="text-xs font-medium tracking-wide text-on-obsidian-soft">
            Preparing your experience — {loadPercent}%
          </span>
        </div>
      </div>

      <div ref={stageRef} className="relative h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />

        <div className="pointer-events-none absolute inset-0 z-10 mx-auto w-full max-w-7xl px-6 md:px-16">
          {SCENES.map((scene, i) => (
            <div
              key={scene.id}
              data-scene-id={scene.id}
              className={`absolute flex flex-col opacity-0 ${positionClasses[scene.position]}`}
              style={{ display: activeScene === i || (i === 0 && !isPreloaded) ? "flex" : "none" }}
            >
              <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                {scene.label}
              </span>
              <h1 className="mb-4 whitespace-pre-line font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] md:text-6xl">
                {scene.title}
              </h1>
              {scene.subtitle && (
                <p className="max-w-lg whitespace-pre-line text-lg font-medium leading-relaxed text-white/90 drop-shadow-[0_4px_15px_rgba(0,0,0,0.5)] md:text-xl">
                  {scene.subtitle}
                </p>
              )}

              {"pills" in scene && scene.pills && (
                <div className="pointer-events-auto mt-6 flex flex-wrap gap-2.5">
                  {scene.pills.map((pill) => (
                    <Badge key={pill}>{pill}</Badge>
                  ))}
                </div>
              )}

              {"stat" in scene && scene.stat && (
                <div className="mt-6 flex max-w-[220px] flex-col rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur-md">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-3xl font-bold text-white">{scene.stat.value}</span>
                    {scene.stat.unit && (
                      <span className="text-xs font-bold text-white/90">{scene.stat.unit}</span>
                    )}
                  </div>
                  <span className="mt-1 text-[11px] font-bold uppercase tracking-wider text-white/80">
                    {scene.stat.label}
                  </span>
                  <span className="mt-0.5 text-[10px] text-white/70">{scene.stat.note}</span>
                </div>
              )}

              {"benefits" in scene && scene.benefits && (
                <div className="pointer-events-auto mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-3.5">
                  {scene.benefits.map((b) => (
                    <div
                      key={b}
                      className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/45 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/85" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}

              {"showCTAs" in scene && scene.showCTAs && (
                <div className="pointer-events-auto mt-8 flex flex-col items-center gap-5">
                  <div className="flex flex-col justify-center gap-4 sm:flex-row">
                    <Button href="/product" variant="onDark">
                      Shop — {formatINR(PRODUCT.price)}
                    </Button>
                    <Button
                      href="/science"
                      variant="outline"
                      className="border-white/25 text-on-obsidian hover:bg-white hover:text-ink"
                    >
                      See the Science
                    </Button>
                  </div>
                  <span className="text-xs text-white/70">
                    {PRODUCT.packSize} pack · Ships across India
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div
          data-scroll-indicator
          className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-center"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
            Scroll to Explore
          </span>
          <span className="h-8 w-px bg-white/40" />
        </div>
      </div>
    </div>
  );
}
