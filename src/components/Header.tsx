"use client";

import { useEffect, useState } from "react";
import { person } from "@/content/profile";
import { Close, Menu, Moon, Sun } from "./icons";

const sections = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be unavailable (private mode); the switch still works for this visit.
  }
}

export function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Highlight the section that crosses the middle band of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of sections) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
      <div className="container-page">
        <div className="flex items-center justify-between gap-4 rounded-full border border-line bg-bg/75 py-2 pl-5 pr-2 backdrop-blur-xl">
          <a href="#home" className="flex items-center gap-2.5 font-bold tracking-tight" onClick={() => setOpen(false)}>
            <span className="grid size-7 place-items-center rounded-lg bg-accent text-[0.8rem] font-extrabold text-on-accent">
              om
            </span>
            {person.name}
          </a>

          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-1 text-sm font-medium">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={active === section.id ? "location" : undefined}
                    className={`rounded-full px-3.5 py-2 transition-colors ${
                      active === section.id ? "bg-accent/15 text-accent" : "text-muted hover:text-ink"
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Switch between dark and light theme"
              className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink"
            >
              <Sun className="size-[18px] light:hidden" />
              <Moon className="hidden size-[18px] light:block" />
            </button>
            <a href="#contact" className="btn btn-primary btn-small hidden sm:inline-flex">
              Let&apos;s talk
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="grid size-10 place-items-center rounded-full border border-line md:hidden"
            >
              {open ? <Close className="size-[18px]" /> : <Menu className="size-[18px]" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Sections" className="mt-2 rounded-3xl border border-line bg-bg/95 p-2 backdrop-blur-xl md:hidden">
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 font-medium ${
                      active === section.id ? "bg-accent/15 text-accent" : "text-ink"
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
