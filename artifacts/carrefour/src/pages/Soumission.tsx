import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

/* ── SVG icons ── */
const IconShirt = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z"/>
  </svg>
);
const IconBriefcase = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
    <line x1="12" y1="12" x2="12" y2="12"/>
    <path d="M8 12h8"/>
  </svg>
);
const IconDroplet = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>
  </svg>
);
const IconWash = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="18" rx="2"/>
    <circle cx="12" cy="13" r="4"/>
    <path d="M6 7h.01M9 7h.01"/>
  </svg>
);
const IconFactory = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 20V8l6-4v4l6-4v4l6-4v16H2z"/>
    <rect x="6" y="14" width="3" height="6"/>
    <rect x="11" y="14" width="3" height="6"/>
  </svg>
);
const IconBuilding = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="1"/>
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>
  </svg>
);
const IconShield = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const IconInsurance = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="9" y1="13" x2="15" y2="13"/>
    <line x1="9" y1="17" x2="15" y2="17"/>
    <line x1="9" y1="9" x2="11" y2="9"/>
  </svg>
);
const IconPeople = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
  </svg>
);
const IconTextile = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3h18v4H3z"/>
    <path d="M3 7v14h18V7"/>
    <path d="M9 7v14M15 7v14"/>
    <path d="M3 12h18M3 17h18"/>
  </svg>
);
const IconTruck = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="1"/>
    <path d="M16 8h4l3 5v4h-7V8z"/>
    <circle cx="5.5" cy="18.5" r="2.5"/>
    <circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const IconClock = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);
const IconDoc = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8924A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="8" y1="13" x2="16" y2="13"/>
    <line x1="8" y1="17" x2="16" y2="17"/>
  </svg>
);

const SERVICES_ENTERPRISE = [
  {
    Icon: IconShirt,
    title: "Location d'uniformes",
    desc: "Nous fournissons et gérons l'inventaire complet : rotation, nettoyage et livraison, sans que votre équipe ait à s'en occuper.",
  },
  {
    Icon: IconBriefcase,
    title: "Vêtements de travail",
    desc: "Entretien régulier des uniformes que possède déjà votre entreprise. Propreté constante, image professionnelle.",
  },
  {
    Icon: IconDroplet,
    title: "Nettoyage après sinistre",
    desc: "Service spécialisé (GUS) pour les compagnies d'assurance, afin de redonner vie aux textiles touchés par le feu, l'eau ou la fumée.",
  },
  {
    Icon: IconWash,
    title: "Buanderie en volume",
    desc: "Linge, draps et serviettes traités en grande quantité pour hôtels, spas et cliniques, selon un horaire régulier.",
  },
  {
    Icon: IconTextile,
    title: "Textiles commerciaux",
    desc: "Nappes, serviettes de table, draps et uniformes pour restaurants, hôtels, spas et établissements de santé. Traitement soigné, retour rapide.",
  },
  {
    Icon: IconTruck,
    title: "Cueillette et livraison",
    desc: "Nous venons chercher vos textiles directement à votre établissement et vous les retournons propres, pliés et prêts à l'usage, selon votre calendrier.",
  },
];

const SECTORS = [
  { Icon: IconFactory, label: "Industries et\nentreprises locales" },
  { Icon: IconBuilding, label: "Bureaux et\ncommerces" },
  { Icon: IconShield, label: "Services publics\net sécurité" },
  { Icon: IconInsurance, label: "Assureurs" },
];

const WHY = [
  { Icon: IconClock, label: "Économisez du temps." },
  { Icon: IconShirt, label: "Vos employés ont toujours des uniformes impeccables." },
  { Icon: IconTruck, label: "Collecte et livraison selon votre horaire." },
  { Icon: IconDoc, label: "Facturation mensuelle." },
  { Icon: IconPeople, label: "Ententes adaptées à votre volume." },
];

export default function Soumission() {
  const [, setLocation] = useLocation();
  const [scrollY, setScrollY] = useState(0);

  React.useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const isScrolled = scrollY > 40;

  const CtaBtn = ({ children }: { children: React.ReactNode }) => (
    <button
      onClick={() => setLocation("/formulaire")}
      style={{
        background: "#0D0D0D",
        color: "#fff",
        border: "none",
        padding: "16px 36px",
        fontSize: "14px",
        fontWeight: 500,
        cursor: "pointer",
        transition: "background 0.3s",
        fontFamily: "'Inter', sans-serif",
        letterSpacing: "0.02em",
        borderRadius: "2px",
      }}
      onMouseEnter={e => (e.currentTarget.style.background = "#B8924A")}
      onMouseLeave={e => (e.currentTarget.style.background = "#0D0D0D")}
    >
      {children}
    </button>
  );

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", color: "#0D0D0D" }}>

      {/* ── NAVBAR ── */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, transition: "background 0.4s, border-color 0.4s", background: isScrolled ? "rgba(250,248,245,0.98)" : "rgba(250,248,245,0.85)", backdropFilter: "blur(14px)", borderBottom: isScrolled ? "1px solid rgba(13,13,13,0.07)" : "1px solid transparent" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => setLocation("/")} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "34px", width: "auto", display: "block", objectFit: "contain", filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <button onClick={() => setLocation("/")} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.45)", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
              ← Accueil
            </button>
            <button
              onClick={() => setLocation("/formulaire")}
              style={{ background: "#B8924A", color: "#fff", border: "none", padding: "10px 22px", fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "background 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "#A07A38")}
              onMouseLeave={e => (e.currentTarget.style.background = "#B8924A")}
            >
              Soumission
            </button>
          </div>
        </div>
      </header>

      {/* ══ HERO — centré ══ */}
      <section style={{ paddingTop: "9rem", paddingBottom: "6rem", textAlign: "center", maxWidth: "820px", margin: "0 auto", padding: "9rem 1.5rem 6rem" }}>
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", margin: "0 auto 2rem" }} />
          <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.45em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
            Pour les entreprises
          </motion.p>
          <motion.h1
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.4rem, 6vw, 4.2rem)", lineHeight: 1.1, color: "#0D0D0D", marginBottom: "1.5rem" }}
          >
            Des solutions textiles<br />pensées pour votre entreprise.
          </motion.h1>
          <motion.p variants={fadeUp} style={{ color: "rgba(13,13,13,0.58)", fontSize: "16px", fontWeight: 300, lineHeight: 1.7, maxWidth: "480px", margin: "0 auto 2.5rem" }}>
            Fiabilité, régularité et image soignée. Un service sur mesure, peu importe votre secteur.
          </motion.p>
          <motion.div variants={fadeUp}>
            <CtaBtn>Demander une soumission</CtaBtn>
          </motion.div>
        </motion.div>
      </section>

      {/* ══ SERVICES ENTREPRISE — 2×2 grid ══ */}
      <section style={{ background: "#F0EBE2", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)", color: "#0D0D0D", textAlign: "center", marginBottom: "3rem", lineHeight: 1.15 }}
          >
            Nos services aux entreprises
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={stagger}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1px", background: "rgba(13,13,13,0.08)" }}
          >
            {SERVICES_ENTERPRISE.map((s) => (
              <motion.div
                key={s.title}
                variants={fadeUp}
                style={{ background: "#FAF8F5", padding: "2.5rem 2rem", display: "flex", flexDirection: "column", gap: "1rem" }}
              >
                <s.Icon />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.35rem", color: "#0D0D0D", lineHeight: 1.2 }}>
                  {s.title}
                </h3>
                <p style={{ color: "rgba(13,13,13,0.60)", fontSize: "14px", fontWeight: 300, lineHeight: 1.75, flex: 1 }}>
                  {s.desc}
                </p>
                <button
                  onClick={() => setLocation("/formulaire")}
                  style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: "6px", color: "#B8924A", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 500, fontFamily: "'Inter', sans-serif", width: "fit-content", marginTop: "0.25rem" }}
                >
                  En savoir plus <span style={{ fontSize: "14px" }}>→</span>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ QUI DESSERVONS-NOUS ══ */}
      <section style={{ background: "#FAF8F5", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#0D0D0D", marginBottom: "3rem" }}
          >
            Qui desservons-nous
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "2rem", marginBottom: "0" }}
          >
            {SECTORS.map((s) => (
              <motion.div key={s.label} variants={fadeUp} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                <s.Icon />
                <p style={{ fontSize: "13px", fontWeight: 300, color: "rgba(13,13,13,0.68)", lineHeight: 1.5, textAlign: "center", whiteSpace: "pre-line" }}>
                  {s.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ POURQUOI CARREFOUR — stats ══ */}
      <section style={{ background: "#FAF8F5", padding: "0 1.5rem 5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ borderTop: "1px solid rgba(13,13,13,0.09)", paddingTop: "4rem" }}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              style={{ marginBottom: "2.5rem" }}
            >
              <motion.h2
                variants={fadeUp}
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#0D0D0D", textAlign: "center", marginBottom: "1rem" }}
              >
                Pourquoi faire affaire avec le Nettoyeur du Carrefour&nbsp;?
              </motion.h2>
              <motion.p
                variants={fadeUp}
                style={{ textAlign: "center", fontSize: "15px", fontWeight: 300, color: "rgba(13,13,13,0.55)", lineHeight: 1.75, maxWidth: "560px", margin: "0 auto" }}
              >
                Nous aidons les entreprises de la Beauce à économiser du temps grâce à un service clé en main, fiable et adapté à leur réalité.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              style={{ display: "flex", flexDirection: "column" }}
            >
              {WHY.map((w, i) => (
                <motion.div
                  key={w.label}
                  variants={fadeUp}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                    padding: "1.25rem 0",
                    borderBottom: i < WHY.length - 1 ? "1px solid rgba(13,13,13,0.09)" : "none",
                  }}
                >
                  <div style={{ flexShrink: 0, width: "36px", display: "flex", justifyContent: "center" }}>
                    <w.Icon />
                  </div>
                  <p style={{ fontSize: "15px", fontWeight: 300, color: "rgba(13,13,13,0.75)", lineHeight: 1.5, margin: 0 }}>
                    {w.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ CTA FINAL ══ */}
      <section style={{ background: "#F0EBE2", padding: "5rem 1.5rem" }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}
        >
          <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", margin: "0 auto 2rem" }} />
          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "#0D0D0D", marginBottom: "2rem", lineHeight: 1.2 }}
          >
            Prêt à simplifier l'entretien<br />de vos textiles ?
          </motion.h2>
          <motion.div variants={fadeUp}>
            <CtaBtn>Demander une soumission</CtaBtn>
          </motion.div>
        </motion.div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: "#EDE8DF", padding: "2.5rem 1.5rem", borderTop: "1px solid rgba(13,13,13,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "48px", width: "auto", objectFit: "contain", display: "block", filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <div style={{ background: "#1a1a1a", borderRadius: "4px", padding: "6px 10px" }}>
                <img src="/gus-logo.webp" alt="GUS" style={{ height: "28px", width: "auto", objectFit: "contain", display: "block" }} />
              </div>
              <span style={{ color: "rgba(13,13,13,0.35)", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 300 }}>Franchise sinistre</span>
            </div>
          </div>
          <p style={{ color: "rgba(13,13,13,0.32)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", textAlign: "center" }}>
            &copy; {new Date().getFullYear()} Nettoyeur du Carrefour · Saint-Georges-de-Beauce
          </p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(184,146,74,0.65)", fontSize: "13px", fontStyle: "italic" }}>
            La propreté, notre signature.
          </p>
        </div>
      </footer>
    </div>
  );
}
