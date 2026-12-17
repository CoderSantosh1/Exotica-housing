"use client";

/**
 * Site-wide animation engine (GSAP + ScrollTrigger + Lenis smooth scroll).
 * Add data attributes in any component – no extra code needed:
 *   data-anim="words"   heading: words rise up one by one
 *   data-anim="fade"    fade + slide up
 *   data-anim="img"     image wrapper: clip-path reveal + zoom-out
 *   data-anim="line"    hairline draws from left
 *   data-stagger        children fade up one after another
 *   data-parallax="0.15"  inner image moves slower than the page
// *   data-count="20"     number counts up
 *   data-hscroll + data-hscroll-track   horizontal scroll section (desktop)
 *   data-draw           vertical line that grows while scrolling (timeline)
 */
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Wrap every word of an element (keeping nested spans like .accent) in .w > .wi */
function splitWords(el: HTMLElement) {
  // Normally already split on the server (data-split="1"); this is only a fallback.
  if (el.dataset.split || el.querySelector(".wi")) return;
  el.dataset.split = "1";
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent ?? "";
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const w = document.createElement("span");
            w.className = "w";
            const wi = document.createElement("span");
            wi.className = "wi";
            wi.textContent = part;
            w.appendChild(wi);
            frag.appendChild(w);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as HTMLElement).tagName !== "BR") {
        walk(child);
      }
    });
  };
  walk(el);
}

const ANIMATED = "[data-expand],[data-panels],[data-anim],[data-stagger],[data-parallax],[data-hero],[data-curtain],[data-wipe],[data-pill],[data-badge],[data-drift],[data-inview],[data-draw],[data-hscroll]";

/** React puts a "__reactFiber$…" key on every DOM node it has hydrated. */
function allHydrated() {
  const els = document.querySelectorAll(ANIMATED);
  for (const el of Array.from(els)) {
    if (!Object.keys(el).some((k) => k.startsWith("__reactFiber$"))) return false;
  }
  const main = document.querySelector("main");
  const last = main?.lastElementChild;
  return !last || Object.keys(last).some((k) => k.startsWith("__reactFiber$"));
}

function setup(root: HTMLElement) {
  const ease = "power4.out";
  const once = (trigger: Element, start = "top 88%") => ({ trigger, start, once: true });

  root.querySelectorAll<HTMLElement>('[data-anim="words"]').forEach((el) => {
    splitWords(el);
    const words = el.querySelectorAll(".wi");
    gsap.set(el, { visibility: "visible" });
    gsap.fromTo(words, { yPercent: 115, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.15, ease, stagger: 0.045, scrollTrigger: once(el) });
  });

  root.querySelectorAll<HTMLElement>('[data-anim="fade"]').forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 1.2, ease, delay: Number(el.dataset.delay || 0), scrollTrigger: once(el) });
  });

  root.querySelectorAll<HTMLElement>("[data-stagger]").forEach((el) => {
    const kids = Array.from(el.children);
    gsap.fromTo(kids, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1.1, ease, stagger: 0.12, scrollTrigger: once(el, "top 85%") });
  });

  root.querySelectorAll<HTMLElement>('[data-anim="img"]').forEach((el) => {
    const img = el.querySelector("img, video");
    gsap.set(el, { visibility: "visible" });
    const tl = gsap.timeline({ scrollTrigger: once(el, "top 90%") });
    tl.fromTo(el, { clipPath: "inset(14% 12% 14% 12% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.6, ease: "expo.out" });
    if (img) tl.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.9, ease: "expo.out" }, 0);
  });

  root.querySelectorAll<HTMLElement>('[data-anim="line"]').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", duration: 1.4, ease: "expo.out", scrollTrigger: once(el) });
  });

  // Hero / banner: image slowly zooms and drifts, text floats up and fades as you scroll away
  root.querySelectorAll<HTMLElement>("[data-hero]").forEach((hero) => {
    const media = hero.querySelector(".hero__media, .banner__media");
    const content = hero.querySelector(".hero__content, .banner__content");
    const shade = hero.querySelector(".hero__shade, .banner__shade");
    const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
    if (media) gsap.to(media, { yPercent: 14, scale: 1.1, ease: "none", scrollTrigger: st });
    if (content) gsap.to(content, { y: -160, autoAlpha: 0, ease: "none", scrollTrigger: { ...st, end: "75% top" } });
    if (shade) gsap.to(shade, { opacity: 0.6, ease: "none", scrollTrigger: st });
  });

  // Paragraph words go from faint to full colour while scrolling
  root.querySelectorAll<HTMLElement>('[data-anim="highlight"]').forEach((el) => {
    const words = el.querySelectorAll(".hw");
    gsap.set(el, { visibility: "visible" });
    gsap.fromTo(words, { opacity: 0.16 }, { opacity: 1, ease: "none", stagger: 0.06, scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: 0.6 } });
  });

  // Small photo inside a heading opens up after the words have risen
  root.querySelectorAll<HTMLElement>("[data-pill]").forEach((el) => {
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: once(el, "top 90%") });
    tl.from(el, { width: 0, marginLeft: 0, marginRight: 0, duration: 1.5, ease: "expo.inOut" }, 0.45);
    if (img) tl.from(img, { scale: 1.6, duration: 1.8, ease: "expo.out" }, 0.6);
  });

  // Photo revealed by a gold curtain that lifts away, image settles from a zoom
  root.querySelectorAll<HTMLElement>("[data-curtain]").forEach((el) => {
    const curtain = el.querySelector(".ab__curtain");
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: once(el, "top 80%") });
    tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" });
    if (curtain) tl.fromTo(curtain, { scaleY: 1 }, { scaleY: 0, transformOrigin: "top center", duration: 1.3, ease: "expo.inOut" }, 0.75);
    if (img) tl.fromTo(img, { scale: 1.45 }, { scale: 1, duration: 2.2, ease: "expo.out" }, 0.75);
  });

  // Wide photo slides open from the left
  root.querySelectorAll<HTMLElement>("[data-wipe]").forEach((el) => {
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: once(el, "top 88%") });
    tl.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" });
    if (img) tl.fromTo(img, { scale: 1.35, xPercent: -8 }, { scale: 1, xPercent: 0, duration: 2, ease: "expo.out" }, 0.3);
  });

  // Badge pops in spinning (its text ring keeps turning via CSS)
  root.querySelectorAll<HTMLElement>("[data-badge]").forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, scale: 0.2, rotate: -180 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.6, ease: "back.out(1.4)", delay: 1.1, scrollTrigger: once(el, "top 92%") });
  });

  // Showcase photo grows from a rounded card to full width while scrolling
  root.querySelectorAll<HTMLElement>("[data-expand]").forEach((el) => {
    const img = el.querySelector(".o32__img img");
    const side = window.innerWidth < 900 ? 4 : 7;
    gsap.fromTo(el, { clipPath: `inset(0% ${side}% 0% ${side}% round 32px)` }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 10%", scrub: true } });
    if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Focus panels rise in one after another
  root.querySelectorAll<HTMLElement>("[data-panels]").forEach((el) => {
    const panels = el.querySelectorAll(":scope > .fpanel");
    gsap.fromTo(panels, { clipPath: "inset(100% 0% 0% 0%)", y: 60 }, { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 1.5, ease: "expo.inOut", stagger: 0.16, scrollTrigger: once(el, "top 82%") });
  });

  // Giant background words drift sideways while scrolling
  root.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
    gsap.fromTo(el, { xPercent: 6 }, { xPercent: -28, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Elements that only need an "is-in" class (CSS does the rest, e.g. self-drawing lines)
  root.querySelectorAll<HTMLElement>("[data-inview]").forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: "top 86%", once: true, onEnter: () => el.classList.add("is-in") });
  });

  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amt = Number(el.dataset.parallax || 0.15) * 100;
    const target = el.querySelector("img, video") ?? el;
    gsap.fromTo(target, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  root.querySelectorAll<HTMLElement>("[data-draw]").forEach((el) => {
    gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, transformOrigin: "top center", ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 70%", end: "bottom 70%", scrub: true } });
  });

  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px)", () => {
    root.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((section) => {
      const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
      if (!track) return;
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
      if (distance() < 40) return;
      section.classList.add("is-pinned");
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: section, start: "center 56%", end: () => "+=" + distance(), pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      return () => section.classList.remove("is-pinned");
    });
  });
  return mm;
}

export default function MotionProvider() {
  const pathname = usePathname();

  // Smooth scroll (once)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.documentElement.classList.add("motion-off");
      return;
    }
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -90 } });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // pause smooth scroll while a modal / menu locks the page
    const html = document.documentElement;
    const mo = new MutationObserver(() => {
      if (html.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    mo.observe(html, { attributes: true, attributeFilter: ["style"] });
    return () => {
      mo.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Animations for each page
  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("motion-off")) return;
    window.__lenis?.scrollTo(0, { immediate: true });
    let mm: gsap.MatchMedia | undefined;
    const ctx = gsap.context(() => {});
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          ctx.add(() => {
            try {
              mm = setup(document.body);
            } catch (e) {
              console.error(e);
              html.classList.add("motion-off");
            }
          })
        )
      );
    };
    // Wait until React has hydrated every element we are going to animate.
    // Animating earlier changes the HTML React is still checking -> hydration errors.
    let tStart = 0;
    let tries = 0;
    const waitForHydration = () => {
      if (allHydrated() || tries++ > 100) start();
      else tStart = window.setTimeout(waitForHydration, 80);
    };
    const onStartLoad = () => waitForHydration();
    if (document.readyState === "complete") tStart = window.setTimeout(waitForHydration, 30);
    else window.addEventListener("load", onStartLoad, { once: true });
    // images loading late change layout → recalc
    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.clearTimeout(tStart);
      window.removeEventListener("load", onStartLoad);
      window.clearTimeout(t1);
      window.removeEventListener("load", onLoad);
      mm?.revert();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
