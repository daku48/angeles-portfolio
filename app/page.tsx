"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
];

export default function Home() {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    links.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? "active" : ""}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="section">
          <h1>wapay unod</h1>
        </section>
        <section id="about" className="section">
          <h2>wapay unod</h2>
        </section>
        <section id="skills" className="section">
          <h2>way unod</h2>
        </section>
      </main>
    </>
  );
}