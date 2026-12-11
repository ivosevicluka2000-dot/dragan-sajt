"use client";

import { useEffect, useRef, useState } from "react";
import { type Content, type Locale } from "@/lib/content";
import { LanguageSwitcher } from "./language-switcher";
import { BrandLogo } from "./brand-logo";

const FIRST_FRAME = 30;
const LAST_FRAME = 199;

export function Hero({ locale, hero, nav, action }: { locale: Locale; hero: Content["hero"]; nav: Content["nav"]; action: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [chapter, setChapter] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const images = new Map<number, HTMLImageElement>();
    let target = FIRST_FRAME;
    let current = FIRST_FRAME;
    let animation = 0;
    let disposed = false;
    let visible = true;
    let previousTime = 0;

    function drawImage(image: HTMLImageElement, alpha = 1) {
      if (!canvas || !ctx) return;
      ctx.globalAlpha = alpha;
      if (window.innerWidth < 700) {
        const scale = canvas.width / image.naturalWidth;
        const height = image.naturalHeight * scale;
        ctx.drawImage(image, 0, canvas.height - height - canvas.height * .09, canvas.width, height);
      } else {
        const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
        const width = image.naturalWidth * scale;
        const height = image.naturalHeight * scale;
        ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      }
      ctx.globalAlpha = 1;
    }

    function render() {
      if (!canvas || !ctx) return;
      const frame = Math.floor(current);
      let image = images.get(frame);
      if (!image?.complete || !image.naturalWidth) {
        // Keep the nearest loaded frame visible even during a fast scroll.
        const nearest = [...images.entries()].filter(([, img]) => img.complete && img.naturalWidth)
          .sort(([a], [b]) => Math.abs(a - current) - Math.abs(b - current))[0];
        image = nearest?.[1];
      }
      if (!image) return;
      ctx.fillStyle = "#080808";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawImage(image);
      const next = images.get(Math.min(LAST_FRAME, frame + 1));
      if (next?.complete && next.naturalWidth && current % 1 > .015) drawImage(next, current % 1);
    }

    function tick(time: number) {
      animation = 0;
      if (disposed || !visible) return;
      const delta = previousTime ? Math.min((time - previousTime) / 1000, .05) : 1 / 60;
      previousTime = time;
      current += (target - current) * (1 - Math.exp(-14 * delta));
      if (Math.abs(target - current) < .015) current = target;
      loadRange(Math.round(current));
      render();
      if (current !== target) animation = requestAnimationFrame(tick);
      else previousTime = 0;
    }

    function schedule() {
      if (!animation && !disposed && visible) animation = requestAnimationFrame(tick);
    }

    function load(index: number) {
      if (index < FIRST_FRAME || index > LAST_FRAME || images.has(index)) return;
      const image = new Image();
      images.set(index, image);
      image.decoding = "async";
      image.fetchPriority = index === FIRST_FRAME || Math.abs(index - target) < 3 ? "high" : "low";
      image.onload = () => { if (!disposed) { setLoaded(true); schedule(); } };
      image.src = `/template-frames/consulting/frame-${String(index + 1).padStart(3, "0")}.webp`;
    }

    function loadRange(center: number) {
      load(center);
      if (media.matches) return;
      for (let offset = -4; offset <= 12; offset++) load(center + offset);
      // Bound decoded image memory, particularly on mobile devices.
      for (const [index, image] of images) {
        if (index !== FIRST_FRAME && Math.abs(index - current) > 24 && Math.abs(index - target) > 24) {
          image.onload = null;
          images.delete(index);
        }
      }
    }

    function update() {
      if (!section || !canvas) return;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / Math.max(1, section.offsetHeight - canvas.clientHeight)));
      target = media.matches ? FIRST_FRAME : FIRST_FRAME + progress * (LAST_FRAME - FIRST_FRAME);
      setChapter(media.matches ? 0 : progress >= .7 ? 2 : progress >= .34 ? 1 : 0);
      loadRange(Math.round(target));
      schedule();
    }

    function resize() {
      if (!canvas) return;
      const ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      update();
    }

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) update(); });
    observer.observe(section);
    resize();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    media.addEventListener("change", resize);
    return () => {
      disposed = true;
      cancelAnimationFrame(animation);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
      media.removeEventListener("change", resize);
      images.forEach((image) => { image.onload = null; });
      images.clear();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") { setMenuOpen(false); menuButtonRef.current?.focus(); }
      if (event.key !== "Tab") return;
      const focusable = [...(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []), menuButtonRef.current].filter(Boolean) as HTMLElement[];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    const desktop = window.matchMedia("(min-width: 1321px)");
    function closeOnDesktop() { if (desktop.matches) setMenuOpen(false); }
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", closeOnDesktop);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown); desktop.removeEventListener("change", closeOnDesktop); };
  }, [menuOpen]);

  const active = hero.chapters[chapter];
  return <section ref={sectionRef} className="ct-sequence" id="top" aria-label={hero.label}>
    <div className={`ct-sequence-sticky${loaded ? " is-loaded" : ""}`}>
      <div className="ct-hero-poster" aria-hidden="true" />
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="ct-sequence-shade" />
      <header className={`ct-site-header${menuOpen ? " is-menu-open" : ""}`}>
        <BrandLogo placement="header" />
        <div ref={menuRef} id="site-menu" className={`ct-header-links${menuOpen ? " is-open" : ""}`}>
          <nav aria-label={nav.navigation} onClick={() => setMenuOpen(false)}>
            <a href="#pristup">{nav.approach}</a><a href="#usluge">{nav.services}</a><a href="#proces">{nav.process}</a><a className="ct-nav-cta" href="#kontakt">{action}</a>
          </nav>
          <LanguageSwitcher locale={locale} label={nav.language} />
        </div>
        <button ref={menuButtonRef} className="ct-menu-toggle" type="button" aria-label={menuOpen ? nav.close : nav.open} aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </header>
      <div className="ct-sequence-copy" key={chapter}>
        <p className="ct-eyebrow">{active.kicker}</p>
        <h1>{active.title.map((line) => <span key={line}>{line}</span>)}</h1>
        <p className="ct-hero-summary">{hero.summary}</p>
        <a className="ct-hero-action" href="#kontakt">{action}<span aria-hidden="true">↘</span></a>
      </div>
      <div className="ct-scroll-cue" aria-hidden="true"><i><b /></i><span>{hero.scroll}</span></div>
      <p className="ct-frame-counter" aria-hidden="true">{hero.scene} 0{chapter + 1}</p>
    </div>
  </section>;
}
