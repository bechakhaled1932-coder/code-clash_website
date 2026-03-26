import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const BUREAU = [
  { name: "Dhia Elhack Nsibi",      role: "Président",                      Image: "Images/Dhia.jpg" },
  { name: "Khaled Becha",            role: "Responsable Formation",           Image: "Images/khaled.jpg" },
  { name: "Faten Landolsi",          role: "Secrétaire Générale",             Image: "Images/faten.jpg" },
  { name: "Mohamed Hedi Boussofara", role: "Trésorier",                       Image: "Images/Hedi.jpg" },
  { name: "Mohamed Ali Jaziri",      role: "Responsable Projet",              Image: "Images/Jaz.jpg" },
  { name: "Mohamed Slim Issa",       role: "Responsable Ressources Humaines", Image: "Images/Slayem.jpg" },
  { name: "Mouadh Chagra",           role: "Responsable Média",               icon: "📣" },
  { name: "Marwa Khorcheni",         role: "Responsable Qualité",             Image: "Images/marwa.jpg" },
  { name: "Ayoub Gaaloul",           role: "Responsable Qualité",             Image: "Images/gaaloul.jpg" },
];

const COMMITTEE = [
  { name: "Mohamed Slim Issa",        role: "Coordinateur",           Image: "Images/Slim.jpg" },
  { name: "Issra Mrabet",             role: "Responsable Média",      Image: "Images/issra.jpg" },
  { name: "Anis Boubaker",            role: "Responsable Jour-J",     Image: "Images/Anis.jpg" },
  { name: "Imen Hammouda",            role: "Responsable Presse",     Image: "Images/Imen.jpg" },
  { name: "Mohamed Hedi Boussofara",  role: "Trésorier",              Image: "Images/Hedi.jpg" },
  { name: "Zayneb Hcine",             role: "Responsable Sponsoring", Image: "Images/zayneb.jpg" },
  { name: "Ahmed Dhia BHM",           role: "Responsable Logistique", Image: "Images/Bhm.jpg" },
];

// ─── COUNTDOWN HOOK ──────────────────────────────────────────────────────────
function useCountdown(target) {
  const [time, setTime] = useState({ d: "--", h: "--", m: "--", s: "--" });
  useEffect(() => {
    const tick = () => {
      const diff = new Date(target) - new Date();
      if (diff <= 0) { setTime({ d:"00", h:"00", m:"00", s:"00" }); return; }
      const pad = n => String(n).padStart(2, "0");
      setTime({
        d: pad(Math.floor(diff / 86400000)),
        h: pad(Math.floor((diff % 86400000) / 3600000)),
        m: pad(Math.floor((diff % 3600000) / 60000)),
        s: pad(Math.floor((diff % 60000) / 1000)),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

// ─── CURSOR ──────────────────────────────────────────────────────────────────
function Cursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ cx: 0, cy: 0, mx: 0, my: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const onMove = e => {
      pos.current.mx = e.clientX;
      pos.current.my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top  = e.clientY + "px";
      }
    };
    const anim = () => {
      const { cx, cy, mx, my } = pos.current;
      pos.current.cx = cx + (mx - cx) * 0.12;
      pos.current.cy = cy + (my - cy) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.left = pos.current.cx + "px";
        cursorRef.current.style.top  = pos.current.cy + "px";
      }
      rafRef.current = requestAnimationFrame(anim);
    };
    document.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(anim);
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} style={styles.cursor} />
      <div ref={dotRef}    style={styles.cursorDot} />
    </>
  );
}

// ─── PARTICLES ───────────────────────────────────────────────────────────────
function Particles() {
  const particles = useRef(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 10,
    }))
  );

  return (
    <div style={styles.particlesContainer}>
      {particles.current.map(p => (
        <div
          key={p.id}
          style={{
            ...styles.particle,
            left: p.left + "vw",
            width: p.size + "px",
            height: p.size + "px",
            animationDuration: p.duration + "s",
            animationDelay: p.delay + "s",
          }}
        />
      ))}
    </div>
  );
}

// ─── MEMBER CARD ─────────────────────────────────────────────────────────────
function MemberCard({ name, role, emoji }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        ...styles.memberCard,
        ...(hovered ? styles.memberCardHover : {}),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && <div style={styles.cardTopLine} />}
      <div style={styles.memberAvatar}>{emoji || "👤"}</div>
      <div style={styles.memberName}>{name}</div>
      <div style={styles.memberRole}>{role}</div>
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about",     label: "Événement" },
    { href: "#club",      label: "Club" },
    { href: "#bureau",    label: "Bureau" },
    { href: "#committee", label: "Comité" },
  ];

  return (
    <nav style={{ ...styles.nav, ...(scrolled ? styles.navScrolled : {}) }}>
      <div style={styles.navBrand}>Code Clash</div>
      <ul style={styles.navLinks}>
        {links.map(l => (
          <li key={l.href} style={{ listStyle: "none" }}>
            <a href={l.href} style={styles.navLink}
              onMouseEnter={e => (e.target.style.color = "#e8ddf8")}
              onMouseLeave={e => (e.target.style.color = "#4a3668")}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="hero" style={styles.hero}>
      <div style={styles.heroBg} />
      <div style={styles.heroOverlay} />
      <Particles />

      {/* Pyramids SVG */}
      <svg style={styles.pyramids} viewBox="0 0 1440 200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="0,200 180,60 360,200"    fill="#06050f"/>
        <polygon points="280,200 500,20 720,200"  fill="#0c0a1a"/>
        <polygon points="620,200 800,50 980,200"  fill="#06050f"/>
        <polygon points="900,200 1080,30 1260,200" fill="#0c0a1a"/>
        <polygon points="1150,200 1300,70 1440,200" fill="#06050f"/>
        {[[180,60],[500,20],[800,50],[1080,30],[1300,70]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r={i%2===0?3:4} fill="#7b5ea7" opacity="0.45"/>
        ))}
      </svg>

      <div style={styles.heroContent}>
        <p style={styles.eyebrow}>ACM ENISo présente</p>
        <h1 style={styles.heroTitle}>
          Code Clash
          <span style={styles.heroTitleSpan}>V2.0</span>
        </h1>
        <div style={styles.divider}>
          <div style={styles.dividerLineLeft} />
          <span style={styles.ankh}>☽</span>
          <div style={styles.dividerLineRight} />
        </div>
        <p style={styles.heroSub}>Moon Knight Edition</p>
        <p style={styles.heroDate}>Le 19 Avril 2026</p>
      </div>

      <div style={styles.scrollHint}>
        <span style={styles.scrollLabel}>Descendre</span>
        <div style={styles.scrollLine} />
      </div>
    </section>
  );
}

// ─── COUNTDOWN ───────────────────────────────────────────────────────────────
function Countdown() {
  const time = useCountdown("2026-04-19T09:00:00");
  const units = [
    { val: time.d, label: "Jours" },
    { val: time.h, label: "Heures" },
    { val: time.m, label: "Minutes" },
    { val: time.s, label: "Secondes" },
  ];
  return (
    <section id="countdown" style={styles.countdown}>
      <p style={styles.sectionTitle}>⟣ Compte à rebours ⟢</p>
      <h2 style={styles.countdownLabel}>Le temps s'écoule…</h2>
      <div style={styles.countdownGrid}>
        {units.map(u => (
          <CountdownItem key={u.label} val={u.val} label={u.label} />
        ))}
      </div>
      <EgyptBorder glyph="𓂀" />
    </section>
  );
}

function CountdownItem({ val, label }) {
  const [prev, setPrev] = useState(val);
  const [flip, setFlip] = useState(false);
  useEffect(() => {
    if (val !== prev) { setFlip(true); setTimeout(() => { setPrev(val); setFlip(false); }, 300); }
  }, [val]);
  return (
    <div style={styles.countdownItem}>
      <div style={styles.countdownTopLine} />
      <span style={{ ...styles.countdownNum, ...(flip ? styles.countdownFlip : {}) }}>{val}</span>
      <span style={styles.countdownUnit}>{label}</span>
      <div style={styles.countdownBottomLine} />
    </div>
  );
}

// ─── EGYPT BORDER ────────────────────────────────────────────────────────────
function EgyptBorder({ glyph = "𓂀" }) {
  return (
    <div style={styles.egyptBorder}>
      <div style={styles.egyptLine} />
      <span style={styles.egyptGlyph}>{glyph}</span>
      <div style={styles.egyptLine} />
    </div>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
function About() {
  const details = [
    { icon: "📅", key: "Date",  val: "19 Avril 2026" },
    { icon: "📍", key: "Lieu",  val: "ENISo — Sousse, Tunisie" },
    { icon: "⚔️", key: "Type",  val: "Compétition de Programmation Externe" },
    { icon: "🌙", key: "Thème", val: "Moon Knight — 2ème Édition" },
  ];
  return (
    <section id="about" style={styles.about}>
      <div style={styles.aboutInner}>
        <div style={styles.aboutGlyph}>
          <div style={styles.glyphBox}><span style={{ fontSize: "4rem" }}>𓇳</span></div>
          <div style={styles.glyphLabel}>Khonsou</div>
          <div style={styles.glyphLabel}>Dieu de la lune</div>
        </div>
        <div style={styles.aboutText}>
          <p style={styles.sectionTitle}>⟣ L'Événement ⟢</p>
          <h2 style={styles.aboutH2}>Code Clash V2.0</h2>
          <p style={styles.aboutP}>
            Code Clash revient dans sa deuxième édition, plus intense, plus mystérieux, plus épique.
            Sous l'égide de Moon Knight — gardien de la nuit et protecteur des voyageurs —
            les meilleurs esprits de la programmation compétitive s'affrontent dans une arène digne des dieux.
          </p>
          <p style={styles.aboutP}>
            Résous des problèmes algorithmiques complexes, prouve ta maîtrise du code et inscris
            ton nom dans les annales de l'ENISo. Que le meilleur programmeur triomphe.
          </p>
          <div style={styles.eventDetails}>
            {details.map(d => (
              <div key={d.key} style={styles.detailRow}>
                <span style={styles.detailIcon}>{d.icon}</span>
                <span style={styles.detailKey}>{d.key}</span>
                <span style={styles.detailVal}>{d.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CLUB ─────────────────────────────────────────────────────────────────────
function Club() {
  return (
    <section id="club" style={styles.club}>
      <div style={styles.clubInner}>
        <EgyptBorder glyph="𓅓" />
        <div style={styles.clubLogoBox}>
          <span style={{ fontSize: "3rem" }}>⚡</span>
        </div>
        <p style={styles.sectionTitle}>⟣ Notre Club ⟢</p>
        <h2 style={styles.clubH2}>ACM ENISo</h2>
        <p style={styles.clubTagline}>Association of Coding Masters</p>
        <p style={styles.clubP}>
          Le club ACM ENISo est la communauté de référence pour les passionnés d'informatique
          à l'École Nationale d'Ingénieurs de Sousse. Affilié à l'ACM international, notre club
          rassemble des étudiants qui partagent une passion commune : résoudre des problèmes
          complexes, explorer les frontières de l'algorithmique, et pousser les limites du code.
        </p>
        <br />
        <p style={styles.clubP}>
          À travers des ateliers, des formations, et des compétitions comme Code Clash,
          nous façonnons la prochaine génération d'ingénieurs brillants, capables de
          conquérir les plus grands défis technologiques.
        </p>
        <EgyptBorder glyph="𓂀" />
      </div>
    </section>
  );
}

// ─── SECTION WITH CARDS ───────────────────────────────────────────────────────
function MembersSection({ id, eyebrow, title, members }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id={id} style={id === "committee" ? styles.committee : styles.bureau} ref={ref}>
      <div style={styles.sectionHeader}>
        <p style={styles.sectionTitle}>{eyebrow}</p>
        <h2 style={styles.sectionH2}>{title}</h2>
      </div>
      <div style={styles.cardsGrid}>
        {members.map((m, i) => (
          <div
            key={m.name + i}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`,
            }}
          >
            <MemberCard {...m} />
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={styles.footer}>
      <EgyptBorder glyph="𓇳 𓂀 𓅓" />
      <p style={styles.footerText}>
        𓂀 Code Clash V2.0 &nbsp;·&nbsp; ACM ENISo &nbsp;·&nbsp; 2026 &nbsp;·&nbsp; Moon Knight Edition 𓂀
      </p>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <Cursor />
      <div style={styles.hieroBg} />
      <div style={styles.noise} />
      <Nav />
      <Hero />
      <Countdown />
      <About />
      <Club />
      <MembersSection
        id="bureau"
        eyebrow="⟣ Garde Royale ⟢"
        title="Bureau Exécutif 2025–2026"
        members={BUREAU}
      />
      <MembersSection
        id="committee"
        eyebrow="⟣ Les Architectes ⟢"
        title="Comité d'Organisation"
        members={COMMITTEE}
      />
      <Footer />
    </>
  );
}

// ─── GLOBAL CSS ──────────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
  html { scroll-behavior: smooth; }
  body { background:#06050f; color:#e8e0f5; font-family:'EB Garamond',serif; overflow-x:hidden; cursor:none; }
  a { text-decoration:none; }

  @keyframes float {
    0%   { transform:translateY(100vh); opacity:0; }
    10%  { opacity:0.5; }
    90%  { opacity:0.2; }
    100% { transform:translateY(-10vh) translateX(20px); opacity:0; }
  }
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(20px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes scrollLine {
    0%,100% { opacity:0.3; transform:scaleY(0.8); }
    50%     { opacity:1;   transform:scaleY(1); }
  }
  @keyframes pulse {
    0%,100% { box-shadow: 0 0 15px rgba(123,94,167,0.3); }
    50%     { box-shadow: 0 0 35px rgba(123,94,167,0.6); }
  }
  @keyframes flip {
    0%   { opacity:1; transform:translateY(0) rotateX(0); }
    50%  { opacity:0; transform:translateY(-8px) rotateX(45deg); }
    100% { opacity:1; transform:translateY(0) rotateX(0); }
  }

  .particle { animation: float linear infinite; }

  #hero .hero-content > * {
    animation: fadeUp 0.8s ease forwards;
  }
`;

// ─── STYLES ───────────────────────────────────────────────────────────────────
const C = {
  primary: "#7b5ea7",
  primaryLight: "#b89fd4",
  primaryDim: "#4a3668",
  accent: "#c8b8e8",
  accentBright: "#e8ddf8",
  moonWhite: "#f0eeff",
  dark: "#06050f",
  dark2: "#0c0a1a",
  dark3: "#130f22",
  stone: "#1e1630",
  cream: "#e8e0f5",
  sand: "#b8a8d8",
};

const styles = {
  // Cursor
  cursor: {
    width:20, height:20,
    border: `2px solid ${C.primaryLight}`,
    borderRadius: "50%",
    position: "fixed",
    pointerEvents: "none",
    zIndex: 9999,
    transform: "translate(-50%,-50%)",
    mixBlendMode: "screen",
    transition: "width .2s, height .2s, border-color .2s",
  },
  cursorDot: {
    width:4, height:4,
    background: C.accentBright,
    borderRadius: "50%",
    position: "fixed",
    pointerEvents: "none",
    zIndex: 9999,
    transform: "translate(-50%,-50%)",
  },

  // Backgrounds
  hieroBg: {
    position: "fixed", inset: 0,
    backgroundImage: `
      repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(123,94,167,0.04) 60px, rgba(123,94,167,0.04) 61px),
      repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(123,94,167,0.04) 60px, rgba(123,94,167,0.04) 61px)
    `,
    pointerEvents: "none",
    zIndex: 0,
  },
  noise: {
    position: "fixed", inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
    pointerEvents: "none",
    zIndex: 0,
    opacity: 0.35,
  },

  // Nav
  nav: {
    position: "fixed", top:0, left:0, right:0,
    zIndex: 100,
    padding: "1.2rem 3rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "linear-gradient(to bottom, rgba(6,5,15,0.92), transparent)",
    backdropFilter: "blur(6px)",
    transition: "background .3s",
  },
  navScrolled: {
    background: "rgba(6,5,15,0.95)",
  },
  navBrand: {
    fontFamily: "'Cinzel Decorative', serif",
    fontSize: "1rem",
    color: C.primaryLight,
    letterSpacing: ".1em",
  },
  navLinks: {
    display: "flex", gap: "2rem", listStyle: "none",
  },
  navLink: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".65rem",
    letterSpacing: ".3em",
    color: C.primaryDim,
    textTransform: "uppercase",
    transition: "color .2s",
    cursor: "none",
  },

  // Hero
  hero: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    padding: "2rem",
    overflow: "hidden",
  },
  heroBg: {
    position: "absolute", inset: 0,
    background: `radial-gradient(ellipse at 50% 30%, rgba(123,94,167,0.18) 0%, transparent 70%), 
                 radial-gradient(ellipse at 80% 60%, rgba(74,54,104,0.15) 0%, transparent 60%)`,
    zIndex: 0,
  },
  heroOverlay: {
    position: "absolute", inset: 0,
    background: `linear-gradient(to bottom, rgba(6,5,15,0.3) 0%, rgba(6,5,15,0.1) 35%, rgba(6,5,15,0.05) 55%, rgba(6,5,15,0.7) 80%, rgba(6,5,15,1) 100%)`,
    zIndex: 1,
    pointerEvents: "none",
  },
  particlesContainer: {
    position: "absolute", inset: 0,
    pointerEvents: "none",
    zIndex: 2,
    overflow: "hidden",
  },
  particle: {
    position: "absolute",
    background: C.accent,
    borderRadius: "50%",
    opacity: 0,
  },
  pyramids: {
    position: "absolute", bottom:0, left:0, right:0,
    height: 200,
    zIndex: 3,
    pointerEvents: "none",
    width: "100%",
  },
  heroContent: {
    position: "relative",
    zIndex: 10,
    textAlign: "center",
    marginTop: "52vh",
  },
  eyebrow: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".75rem",
    letterSpacing: ".4em",
    color: C.primaryLight,
    textTransform: "uppercase",
    marginBottom: "1.5rem",
    animation: "fadeUp .8s ease forwards .3s",
    opacity: 0,
  },
  heroTitle: {
    fontFamily: "'Cinzel Decorative', serif",
    fontSize: "clamp(3rem, 8vw, 7rem)",
    fontWeight: 900,
    lineHeight: 0.9,
    background: `linear-gradient(180deg, #ffffff 0%, ${C.accent} 40%, ${C.primary} 100%)`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    animation: "fadeUp .8s ease forwards .5s",
    opacity: 0,
    filter: "drop-shadow(0 0 30px rgba(123,94,167,0.6))",
  },
  heroTitleSpan: {
    display: "block",
    fontSize: "0.45em",
    fontWeight: 400,
    letterSpacing: ".3em",
    marginTop: ".5rem",
    background: `linear-gradient(90deg, ${C.primaryDim}, ${C.accentBright}, ${C.primaryDim})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  divider: {
    display: "flex", alignItems: "center", gap: "1rem",
    margin: "1.5rem auto",
    width: "fit-content",
    animation: "fadeUp .8s ease forwards .7s",
    opacity: 0,
  },
  dividerLineLeft: {
    width:80, height:1,
    background: `linear-gradient(90deg, transparent, ${C.primary})`,
  },
  dividerLineRight: {
    width:80, height:1,
    background: `linear-gradient(90deg, ${C.primary}, transparent)`,
  },
  ankh: {
    color: C.primaryLight,
    fontSize: "1.5rem",
    filter: "drop-shadow(0 0 8px rgba(184,159,212,0.8))",
  },
  heroSub: {
    fontSize: "1.25rem",
    color: C.sand,
    fontStyle: "italic",
    letterSpacing: ".05em",
    animation: "fadeUp .8s ease forwards .9s",
    opacity: 0,
    marginBottom: ".5rem",
  },
  heroDate: {
    fontFamily: "'Cinzel', serif",
    fontSize: "1.1rem",
    letterSpacing: ".2em",
    color: C.accentBright,
    animation: "fadeUp .8s ease forwards 1.1s",
    opacity: 0,
    textShadow: "0 0 20px rgba(123,94,167,0.8)",
  },
  scrollHint: {
    position: "absolute",
    bottom: "2rem", left: "50%",
    transform: "translateX(-50%)",
    zIndex: 10,
    display: "flex", flexDirection: "column", alignItems: "center", gap: ".5rem",
    animation: "fadeUp .8s ease forwards 1.5s",
    opacity: 0,
  },
  scrollLabel: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".6rem", letterSpacing: ".3em",
    color: C.primaryDim, textTransform: "uppercase",
  },
  scrollLine: {
    width: 1, height: 40,
    background: `linear-gradient(to bottom, ${C.primaryDim}, transparent)`,
    animation: "scrollLine 1.5s ease-in-out infinite",
  },

  // Countdown
  countdown: {
    padding: "6rem 2rem",
    textAlign: "center",
    position: "relative",
    zIndex: 5,
    background: `linear-gradient(180deg, ${C.dark} 0%, ${C.dark2} 100%)`,
  },
  countdownLabel: {
    fontFamily: "'Cinzel Decorative', serif",
    fontSize: "clamp(1.5rem,4vw,2.5rem)",
    color: C.accent,
    marginBottom: "3rem",
  },
  countdownGrid: {
    display: "flex", gap: "1rem",
    justifyContent: "center", flexWrap: "wrap",
    maxWidth: 700, margin: "0 auto",
  },
  countdownItem: {
    background: `linear-gradient(135deg, ${C.dark3}, ${C.stone})`,
    border: "1px solid rgba(123,94,167,0.3)",
    borderRadius: 4,
    padding: "2rem 2.5rem",
    minWidth: 140,
    position: "relative",
    overflow: "hidden",
    animation: "pulse 3s ease-in-out infinite",
  },
  countdownTopLine: {
    position: "absolute", top:0, left:0, right:0, height:2,
    background: `linear-gradient(90deg, transparent, ${C.primary}, transparent)`,
  },
  countdownBottomLine: {
    position: "absolute", bottom:0, left:0, right:0, height:2,
    background: `linear-gradient(90deg, transparent, ${C.primaryDim}, transparent)`,
  },
  countdownNum: {
    fontFamily: "'Cinzel Decorative', serif",
    fontSize: "3.5rem", fontWeight: 900,
    background: `linear-gradient(180deg, #ffffff, ${C.primaryLight})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    lineHeight: 1,
    display: "block",
    filter: "drop-shadow(0 0 12px rgba(123,94,167,0.5))",
    transition: "transform .3s",
  },
  countdownFlip: {
    animation: "flip .3s ease",
  },
  countdownUnit: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".65rem", letterSpacing: ".3em",
    color: C.primaryDim, textTransform: "uppercase",
    marginTop: ".5rem",
    display: "block",
  },

  // Egypt border
  egyptBorder: {
    display: "flex", alignItems: "center", justifyContent: "center",
    gap: ".5rem", margin: "2rem 0",
    color: C.primaryDim, fontSize: "1.2rem",
  },
  egyptLine: {
    flex: 1, maxWidth: 200, height: 1,
    background: `linear-gradient(90deg, transparent, ${C.primaryDim}, transparent)`,
  },
  egyptGlyph: { color: C.primaryDim },

  // About
  about: {
    padding: "6rem 2rem",
    maxWidth: 900, margin: "0 auto",
    position: "relative", zIndex: 5,
  },
  aboutInner: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: "4rem",
    alignItems: "start",
  },
  aboutGlyph: {
    textAlign: "center",
    position: "sticky", top: "4rem",
  },
  glyphBox: {
    width:140, height:140,
    border: `1px solid ${C.primaryDim}`,
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 1rem",
    position: "relative",
    background: "rgba(123,94,167,0.05)",
  },
  glyphLabel: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".65rem", letterSpacing: ".3em",
    color: C.primaryDim, textTransform: "uppercase",
    marginTop: ".25rem",
  },
  aboutText: { /* just a container */ },
  aboutH2: {
    fontFamily: "'Cinzel Decorative', serif",
    fontSize: "2rem", color: C.accent,
    marginBottom: "1.5rem", lineHeight: 1.2,
  },
  aboutP: {
    color: C.sand, lineHeight: 1.9, fontSize: "1.1rem", marginBottom: "1.5rem",
  },
  eventDetails: {
    display: "flex", flexDirection: "column", gap: ".75rem", marginTop: "2rem",
  },
  detailRow: {
    display: "flex", alignItems: "center", gap: "1rem",
    padding: ".75rem 1rem",
    borderLeft: `2px solid ${C.primaryDim}`,
    background: "rgba(123,94,167,0.05)",
  },
  detailIcon: { fontSize: "1.2rem" },
  detailKey: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".65rem", letterSpacing: ".2em",
    color: C.primaryDim, textTransform: "uppercase", minWidth: 80,
  },
  detailVal: { color: C.cream, fontSize: "1rem" },

  // Club
  club: {
    padding: "6rem 2rem",
    background: `linear-gradient(180deg, ${C.dark2}, ${C.dark3})`,
    position: "relative", zIndex: 5, textAlign: "center",
  },
  clubInner: { maxWidth: 800, margin: "0 auto" },
  clubLogoBox: {
    width:120, height:120, borderRadius: "50%",
    border: `2px solid ${C.primaryDim}`,
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 2rem",
    background: `radial-gradient(circle, ${C.dark3}, ${C.dark})`,
    boxShadow: "0 0 30px rgba(123,94,167,0.25)",
  },
  clubH2: {
    fontFamily: "'Cinzel Decorative', serif",
    fontSize: "2rem", color: C.accent, marginBottom: ".5rem",
  },
  clubTagline: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".75rem", letterSpacing: ".4em",
    color: C.primaryDim, marginBottom: "2rem", textTransform: "uppercase",
  },
  clubP: {
    color: C.sand, fontSize: "1.1rem", lineHeight: 1.9,
    maxWidth: 650, margin: "0 auto",
  },

  // Bureau / Committee sections
  bureau: {
    padding: "6rem 2rem",
    maxWidth: 1100, margin: "0 auto",
    position: "relative", zIndex: 5,
  },
  committee: {
    padding: "6rem 2rem",
    background: `linear-gradient(180deg, ${C.dark3}, ${C.dark})`,
    position: "relative", zIndex: 5,
  },
  sectionHeader: { textAlign: "center", marginBottom: "4rem" },
  sectionTitle: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".7rem", letterSpacing: ".5em",
    color: C.primaryDim, textTransform: "uppercase", marginBottom: "1rem",
  },
  sectionH2: {
    fontFamily: "'Cinzel Decorative', serif",
    fontSize: "clamp(1.5rem,3vw,2.2rem)",
    color: C.accent, marginBottom: ".5rem",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))",
    gap: "1.5rem",
    maxWidth: 1100, margin: "0 auto",
  },

  // Member cards
  memberCard: {
    background: `linear-gradient(135deg, ${C.dark2}, ${C.dark3})`,
    border: "1px solid rgba(123,94,167,0.2)",
    borderRadius: 2,
    padding: "2rem 1.5rem",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
    transition: "border-color .3s, transform .3s, box-shadow .3s",
    cursor: "none",
  },
  memberCardHover: {
    borderColor: "rgba(123,94,167,0.5)",
    transform: "translateY(-4px)",
    boxShadow: "0 8px 30px rgba(123,94,167,0.2)",
  },
  cardTopLine: {
    position: "absolute", top:0, left:0, right:0, height:1,
    background: `linear-gradient(90deg, transparent, ${C.primary}, transparent)`,
  },
  memberAvatar: {
    width:70, height:70, borderRadius: "50%",
    border: `1px solid ${C.primaryDim}`,
    background: `radial-gradient(circle, ${C.stone}, ${C.dark})`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "1.8rem",
    margin: "0 auto 1rem",
    overflow: "hidden",
  },
  memberName: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".9rem", color: C.cream,
    marginBottom: ".3rem", fontWeight: 600,
  },
  memberRole: {
    fontSize: ".8rem", color: C.primaryDim, fontStyle: "italic",
  },

  // Footer
  footer: {
    padding: "3rem 2rem",
    textAlign: "center",
    borderTop: "1px solid rgba(123,94,167,0.15)",
    position: "relative", zIndex: 5,
  },
  footerText: {
    fontFamily: "'Cinzel', serif",
    fontSize: ".65rem", letterSpacing: ".3em",
    color: C.primaryDim, textTransform: "uppercase",
  },
};