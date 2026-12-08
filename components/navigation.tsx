"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { links } from "@/data/profile";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );
    links.forEach((label) => {
      const section = document.getElementById(label.toLowerCase());
      if (section) observer.observe(section);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === "Tab") {
        const items = [
          toggle.current,
          ...Array.from(
            nav.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = items[0],
          last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1100) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <a className="wordmark" href="#home" aria-label="Ysairen Wendy home">
        Ysairen Wendy<span>GENERAL MANAGER</span>
      </a>
      <button
        ref={toggle}
        className="menu-toggle icon-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="main-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        title={open ? "Close menu" : "Open menu"}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="main-navigation"
        ref={nav}
        className={open ? "navigation open" : "navigation"}
        aria-label="Main navigation"
      >
        {links.map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            aria-current={
              active === label.toLowerCase() ? "location" : undefined
            }
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a
          className="button small"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let&apos;s Connect
        </a>
      </nav>
    </header>
  );
}
