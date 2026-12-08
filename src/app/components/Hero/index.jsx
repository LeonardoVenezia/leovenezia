'use client'
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import portfolio from "../../mockPortfolio.json";
import Modal from "../Modal";
import styles from "./Hero.module.scss";

const LINKS = {
  email: "mailto:hi@leovenezia.dev",
  github: "https://github.com/LeonardoVenezia",
  linkedin: "https://www.linkedin.com/in/leovenezia/",
  resume: "/Resume Leonardo Venezia.pdf",
  blog: "https://silicontheway.hashnode.dev/",
};
const THEMES = ["A", "B"]; // A: blue, B: ink
const pad = (n) => String(n).padStart(2, "0");

const Hero = () => {
  const [time, setTime] = useState("--:--:--");
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState("A");
  const [modal, setModal] = useState(null);
  const [preview, setPreview] = useState(null);
  const nameRef = useRef(null);
  const previewRef = useRef(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "America/Argentina/Buenos_Aires",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    if (THEMES.includes(saved)) setTheme(saved);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setPos({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
        if (previewRef.current) {
          previewRef.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 110}px)`;
        }
        if (reduce || !nameRef.current) return;
        nameRef.current.querySelectorAll("span").forEach((el) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          const d = Math.min(Math.hypot(dx, dy), 420);
          const k = 1 - d / 420;
          el.style.transform = `translateY(${(-k * 22).toFixed(1)}px) scaleY(${(1 + k * 0.12).toFixed(3)})`;
        });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  const toggleTheme = () => {
    const next = theme === "A" ? "B" : "A";
    setTheme(next);
    window.localStorage.setItem("theme", next);
  };

  const letters = (word) => word.split("").map((c, i) => <span key={i} className={styles.ch}>{c}</span>);

  return (
    <div className={styles.Hero} data-theme={theme}>
      <header className={styles.top}>
        <span className={styles.mono}>LEONARDO VENEZIA</span>
        <nav className={styles.mono}>
          <a href="#work">[WORK]</a>
          <a href="#about">[ABOUT]</a>
          <a href="#contact">[CONTACT]</a>
          <button onClick={toggleTheme} aria-label="Toggle theme">THEME[{theme}]</button>
        </nav>
      </header>

      <section className={styles.screen}>
        <h1 className={styles.name} ref={nameRef} aria-label="Leo Venezia">
          <span className={styles.line} aria-hidden="true">{letters("LEO")}</span>
          <span className={styles.line} aria-hidden="true">{letters("VENEZIA")}</span>
        </h1>
        <div className={styles.bottom}>
          <p className={`${styles.mono} ${styles.intro}`}>
            FRONTEND ENGINEER.<br />
            6 YEARS SHIPPING INTERFACES FOR BANKS, STARTUPS AND PRODUCTS PEOPLE ACTUALLY USE.
          </p>
          <ol className={`${styles.mono} ${styles.index}`} id="work">
            {portfolio.data.map((p, i) => (
              <li key={p.name}>
                <button
                  onClick={() => setModal(p)}
                  onMouseEnter={() => setPreview(p)}
                  onMouseLeave={() => setPreview(null)}
                  onFocus={() => setPreview(p)}
                  onBlur={() => setPreview(null)}
                >
                  <span>{pad(i + 1)} &nbsp;{p.name.toUpperCase()}</span>
                  <span>{p.company.toUpperCase()} ↗</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <footer className={`${styles.mono} ${styles.hud}`}>
          <span>BUENOS AIRES &nbsp;GMT-3 &nbsp;{time}</span>
          <span className={styles.coords}>{pad(pos.x).padStart(4, "0")} X {pad(pos.y).padStart(4, "0")} Y</span>
          <span>SCROLL ↓</span>
        </footer>
      </section>

      <section className={styles.about} id="about">
        <div className={styles.photo}>
          <Image src="/profile.png" fill sizes="220px" alt="Leonardo Venezia" style={{ objectFit: "cover" }} />
        </div>
        <p className={styles.statement}>
          Six years building interfaces for banks and startups. Numerous projects. Several friends. Improving the world one line of code at a time.
        </p>
      </section>

      <section className={styles.contact} id="contact">
        <a href={LINKS.email} className={styles.cta}>SAY HELLO ↗</a>
        <p className={`${styles.mono} ${styles.links}`}>
          <a href={LINKS.email}>[HI@LEOVENEZIA.DEV]</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer">[GITHUB]</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">[LINKEDIN]</a>
          <a href={LINKS.resume} target="_blank" rel="noreferrer">[RESUME]</a>
          <a href={LINKS.blog} target="_blank" rel="noreferrer">[BLOG]</a>
        </p>
      </section>

      <div ref={previewRef} className={`${styles.preview} ${preview ? styles.on : ""}`} aria-hidden="true">
        {preview && <Image src={preview.img} width={320} height={210} alt="" style={{ objectFit: "cover" }} />}
      </div>

      {modal && <Modal data={modal} onClose={(e) => { e && e.preventDefault && e.preventDefault(); setModal(null); }} />}
    </div>
  );
};

export default Hero;
