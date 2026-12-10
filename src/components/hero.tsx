"use client";

import { useEffect, useRef, useState } from "react";
import { type Content, type Locale } from "@/lib/content";
import { LanguageSwitcher } from "./language-switcher";
import { BrandLogo } from "./brand-logo";

export function Hero({ locale, hero, nav, action }: { locale: Locale; hero: Content["hero"]; nav: Content["nav"]; action: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [chapter, setChapter] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateChapter() {
      if (!section || !sticky) return;
      const scrollDistance = section.offsetHeight - sticky.clientHeight;
      const progress = -section.getBoundingClientRect().top / Math.max(1, scrollDistance);
      setChapter(media.matches ? 0 : progress >= .7 ? 2 : progress >= .34 ? 1 : 0);
    }

    updateChapter();
    window.addEventListener("scroll", updateChapter, { passive: true });
    window.addEventListener("resize", updateChapter);
    media.addEventListener("change", updateChapter);
    return () => {
      window.removeEventListener("scroll", updateChapter);
      window.removeEventListener("resize", updateChapter);
      media.removeEventListener("change", updateChapter);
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
    <div ref={stickyRef} className="ct-sequence-sticky" data-chapter={chapter}>
      <div className="ct-hero-poster" aria-hidden="true">
        <div className="ct-hero-scene ct-hero-scene-site" />
        <div className="ct-hero-scene ct-hero-scene-coordination" />
        <div className="ct-hero-scene ct-hero-scene-structure" />
      </div>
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
