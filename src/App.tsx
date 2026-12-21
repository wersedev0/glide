import Lenis from "lenis";
import { languages, locales, type Language } from "./locales";
import { FaDiscord } from "react-icons/fa6";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  X,
  BookOpen,
  Menu,
  ChevronDown,
  ArrowUpRight,
  Mic,
  MousePointer2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
function Logo() {
  return (
    <svg
      className="logo"
      viewBox="0 0 570 242"
      role="img"
      aria-label="glide"
      fill="white"
      fillRule="evenodd"
    >
      <path d="M106 73C106 49 142 48 142 72V174Q142 241 66 241Q38 241 21 231C4 220 16 194 35 202Q50 210 67 210Q106 210 106 165C80 202 1 190 1 120C1 51 74 37 106 73ZM36 120a34.5 34.5 0 1 0 69 0a34.5 34.5 0 1 0-69 0" />
      <rect x="165" width="37" height="186" rx="18.5" />
      <rect x="225" y="55" width="37" height="131" rx="18.5" />
      <circle cx="243.5" cy="25" r="21" />
      <path d="M385 73V19a18.5 18.5 0 0 1 37 0V167C422 191 387 192 385 166C355 204 280 186 280 120C280 53 352 35 385 73ZM316 120a34.5 34.5 0 1 0 69 0a34.5 34.5 0 1 0-69 0" />
      <path d="M475 132C480 159 514 163 535 145C552 130 574 154 554 170C518 201 439 188 439 120C439 32 570 30 570 116Q570 132 554 132ZM475 106H534C526 74 484 74 475 106" />
    </svg>
  );
}
function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 252 186" fill="currentColor">
      <path d="M0 81 81 0H175L94 81H67L92 106H25Z M252 105 171 186H77L158 105H185L160 80H227Z" />
    </svg>
  );
}
const invite = "https://discord.gg/WvnejFVXU";
function saved(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
function Brand() {
  return (
    <a href="#home" className="brand">
      <Mark />
      sourcecore
      <X strokeWidth={1.4} />
      <Logo />
    </a>
  );
}
export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const l = saved("sourcecode-language");
    return l && Object.keys(languages).includes(l) ? (l as Language) : "tr";
  });
  const t = locales[lang];
  const { apps, faq, nav } = t;
  const [expanded, expand] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!picker.current?.contains(e.target as Node)) expand(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const attempted = useRef(false);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `Sourcecode — Sourcecore × Glide | ${t.line1} ${t.line2}`;
    save("sourcecode-language", lang);
  }, [lang, t]);
  useEffect(() => {
    if (attempted.current || saved("sourcecode-discord")) return;
    attempted.current = true;
    save("sourcecode-discord", "seen");
    try {
      const tab = window.open("about:blank", "_blank");
      if (tab) {
        tab.opener = null;
        tab.location.replace(invite);
      }
    } catch {
      // The persistent Discord link remains available if popups are blocked.
    }
  }, []);
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: Lenis | undefined;
    function setup() {
      scroll?.destroy();
      scroll = undefined;
      if (motion.matches) return;
      scroll = new Lenis({
        autoRaf: true,
        anchors: true,
        smoothWheel: true,
        wheelMultiplier: 0.65,
        lerp: 0.055,
        syncTouch: true,
        touchMultiplier: 0.8,
        syncTouchLerp: 0.055,
        prevent: () => !!modal.current?.open,
      });
    }
    setup();
    motion.addEventListener("change", setup);
    return () => {
      motion.removeEventListener("change", setup);
      scroll?.destroy();
    };
  }, []);
  const [menu, setMenu] = useState(false),
    [app, select] = useState(0),
    [active, setActive] = useState<number | null>(null);
  function docs(i = 0) {
    setMenu(false);
    select(i);
    if (modal.current?.open) return;
    modal.current?.showModal();
  }
  return (
    <>
      <main>
        <section className="sky" id="home">
          <header>
            <Brand />
            <nav className={menu ? "open" : ""}>
              {nav.map((t, i) => (
                <a key={t} href={"#s" + i} onClick={() => setMenu(false)}>
                  {t}
                </a>
              ))}
            </nav>
            <div className="actions">
              <div
                ref={picker}
                className="picker"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    expand(false);
                    trigger.current?.focus();
                  }
                  if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                    e.preventDefault();
                    const items = Array.from(
                      e.currentTarget.querySelectorAll<HTMLButtonElement>(
                        ".choices button",
                      ),
                    );
                    if (!items.length) {
                      expand(true);
                      setMenu(false);
                      requestAnimationFrame(() =>
                        picker.current
                          ?.querySelector<HTMLButtonElement>(
                            "[aria-pressed=true]",
                          )
                          ?.focus(),
                      );
                      return;
                    }
                    const i = items.indexOf(
                      document.activeElement as HTMLButtonElement,
                    );
                    items[
                      (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) %
                        items.length
                    ].focus();
                  }
                }}
              >
                <button
                  className="language"
                  ref={trigger}
                  aria-label={t.language + ": " + languages[lang]}
                  aria-expanded={expanded}
                  onClick={() => {
                    setMenu(false);
                    expand(!expanded);
                  }}
                >
                  <span className={"flag " + lang} />
                  <span>{lang.toUpperCase()}</span>
                  <ChevronDown size={15} />
                </button>
                {expanded && (
                  <div className="choices" role="group" aria-label={t.language}>
                    {(Object.keys(languages) as Language[]).map((key) => (
                      <button
                        key={key}
                        lang={key}
                        aria-pressed={key === lang}
                        onClick={() => {
                          setLang(key);
                          expand(false);
                          trigger.current?.focus();
                        }}
                      >
                        <span className={"flag " + key} />
                        {languages[key]}
                        {lang === key && <Check size={17} />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="try" onClick={() => docs()}>
                <BookOpen size={18} />
                {t.docs}
              </button>
            </div>
            <button
              className="menu"
              aria-label={t.menu}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </header>
          <div className="hero">
            <h1>
              <Mark />
              sourcecode
            </h1>
            <p>
              {t.line1}
              <br />
              {t.line2}
            </p>
            <button
              className="assistant"
              onClick={() => docs()}
              aria-label={t.guide}
            >
              <img src="glide.webp" alt="Glide" />
              <span>
                <b>
                  {[6, 13, 22, 12, 18, 9, 5].map((h, i) => (
                    <i
                      key={i}
                      style={{ height: h, animationDelay: `${i * 0.13}s` }}
                    />
                  ))}
                </b>
                {t.listening}
                <span className="stop">
                  <span />
                </span>
              </span>
            </button>
          </div>
          {apps.map(([title], i) => (
            <button
              key={title}
              className={"float f" + i}
              onClick={() => docs(i)}
              title={title}
            >
              <img src={`app${i}.webp`} alt={title} />
            </button>
          ))}
          <a
            className="join"
            href={invite}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaDiscord size={23} />
            {t.discord}
            <ArrowUpRight size={18} />
          </a>
        </section>
        <section className="blockWrap" id="s0">
          <h2>{t.features}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {apps.map(([title, text], i) => (
              <button className="card" key={title} onClick={() => docs(i)}>
                <ArrowUpRight className="float-right" />
                <img src={`app${i}.webp`} alt="" />
                <h3>{title}</h3>
                <p>{text}</p>
              </button>
            ))}
          </div>
        </section>
        <section id="s1" className="blockWrap">
          <h2>{t.how}</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[Mic, MousePointer2, ShieldCheck].map((Icon, i) => (
              <div key={i}>
                <Icon size={32} color="#1683e5" />
                <h3>{[t.speak, t.review, t.approve][i]}</h3>
                <p>{[t.speakText, t.reviewText, t.approveText][i]}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="s2" className="blockWrap">
          <h2>{t.questions}</h2>
          {faq.map(([q, a], i) => (
            <div className="question" key={q}>
              <button
                className="ask"
                aria-expanded={active === i}
                aria-controls={"answer" + i}
                onClick={() => setActive(active === i ? null : i)}
              >
                {q}
                <ChevronDown />
              </button>
              <div
                className="answer"
                id={"answer" + i}
                aria-hidden={active !== i}
              >
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
      <footer>
        <Brand />
        <a
          className="discord"
          href={invite}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaDiscord size={18} />
          {t.discord}
        </a>
        <span>Sourcecode · {t.concept}</span>
      </footer>
      <dialog
        ref={modal}
        aria-labelledby="docs-title"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="panel">
          <button
            className="float-right"
            onClick={() => modal.current?.close()}
            aria-label={t.close}
          >
            <X />
          </button>
          <h3 id="docs-title">
            <BookOpen size={23} />
            Sourcecode {t.docs}
          </h3>
          <p>{t.guide}</p>
          <div className="topics">
            {apps.map(([name], i) => (
              <button
                className="tab"
                key={name}
                aria-pressed={app === i}
                onClick={() => select(i)}
              >
                <img src={`app${i}.webp`} alt="" />
                {name}
              </button>
            ))}
          </div>
          <div className="guide" key={app}>
            <h3>{apps[app][0]}</h3>
            <p>{apps[app][1]}</p>
            <blockquote>
              <Mic size={19} />“{apps[app][2]}”
            </blockquote>
            <strong>{t.tip}</strong>
            <p>{t.tips[app]}</p>
            <strong>{t.before}</strong>
            <p>{apps[app][3]}</p>
            <strong>{t.after}</strong>
            <p>{apps[app][4]}</p>
          </div>
          <button
            className="next"
            onClick={() => select((app + 1) % apps.length)}
          >
            {t.next}: {apps[(app + 1) % apps.length][0]}{" "}
            <ArrowRight size={18} />
          </button>
        </div>
      </dialog>
    </>
  );
}
