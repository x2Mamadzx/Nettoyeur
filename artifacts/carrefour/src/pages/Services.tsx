import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";
import storefrontImg from "@assets/IMG_373156D7A3C4-1_1783551036326.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

const SERVICES = [
  {
    slug: "buanderie",
    title: "Buanderie",
    desc: "Lavage et repassage professionnel de votre linge du quotidien, traité avec soin.",
  },
  {
    slug: "nettoyage-sec",
    title: "Nettoyage à sec",
    desc: "Costumes, robes, manteaux et textiles délicats. Un soin en profondeur qui respecte chaque fibre.",
  },
  {
    slug: "couture-alteration",
    title: "Couture & altération",
    desc: "Ajustements, réparations et modifications par nos couturiers experts.",
  },
  {
    slug: "location-uniformes",
    title: "Location de linge et uniformes",
    desc: "Gestion et rotation continue d'uniformes et de linge, sans souci pour votre entreprise.",
  },
  {
    slug: "nettoyage-sinistre",
    title: "Nettoyage après sinistre",
    desc: "Redonner vie à vos textiles touchés par le feu, l'eau ou la fumée.",
  },
  {
    slug: "services-entreprises",
    title: "Services aux entreprises",
    desc: "Nettoyage de vos vêtements de travail et uniformes. Propreté constante, image soignée.",
  },
];

export default function Services() {
  const [, setLocation] = useLocation();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const isScrolled = scrollY > 40;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", color: "#0D0D0D", minHeight: "100vh" }}>

      {/* ── NAVBAR ── */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: isScrolled ? "rgba(250,248,245,0.98)" : "rgba(250,248,245,0.85)",
        backdropFilter: "blur(14px)",
        borderBottom: isScrolled ? "1px solid rgba(13,13,13,0.07)" : "1px solid transparent",
        transition: "background 0.4s, border-color 0.4s",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => setLocation("/")} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ background: "white", borderRadius: "4px", padding: "6px 10px" }}>
              <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "28px", width: "auto", display: "block", objectFit: "contain" }} />
            </div>
          </button>
          <button
            data-testid="services-nav-back"
            onClick={() => setLocation("/")}
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.45)", fontSize: "13px", fontFamily: "'Inter', sans-serif", display: "flex", alignItems: "center", gap: "6px" }}
          >
            ← Accueil
          </button>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section style={{ position: "relative", background: "#FAF8F5", paddingTop: "8rem", paddingBottom: "5rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={storefrontImg} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.04 }} />
        </div>
        <div style={{ position: "relative", maxWidth: "1100px", margin: "0 auto", padding: "0 1.5rem" }}>
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2rem" }} />
            <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.45em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              Nettoyeur du Carrefour
            </motion.p>
            <motion.h1
              variants={fadeUp}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.8rem, 6vw, 5rem)", lineHeight: 1, color: "#0D0D0D", marginBottom: "1.5rem" }}
            >
              Chaque service,<br /><em>pensé pour durer.</em>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ color: "rgba(13,13,13,0.58)", fontSize: "16px", fontWeight: 300, maxWidth: "480px", lineHeight: 1.7 }}>
              Six expertises distinctes, une seule exigence : rendre à vos vêtements toute leur noblesse.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ══ GRILLE 6 CARTES ══ */}
      <section style={{ background: "#F0EBE2", padding: "0" }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger}
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1px",
            background: "rgba(13,13,13,0.09)",
          }}
        >
          {SERVICES.map((s) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              style={{
                background: "#FAF8F5",
                padding: "2.75rem 2.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <span style={{ color: "#B8924A", fontSize: "16px" }}>✦</span>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize: "clamp(1.25rem, 2vw, 1.5rem)",
                color: "#0D0D0D",
                lineHeight: 1.2,
              }}>
                {s.title}
              </h2>
              <p style={{ color: "rgba(13,13,13,0.60)", fontSize: "14px", fontWeight: 300, lineHeight: 1.75, flex: 1 }}>
                {s.desc}
              </p>
              <button
                onClick={() => setLocation(`/services/${s.slug}`)}
                style={{
                  background: "none", border: "none", cursor: "pointer", padding: 0,
                  display: "flex", alignItems: "center", gap: "6px",
                  color: "#B8924A", fontSize: "10px", letterSpacing: "0.25em",
                  textTransform: "uppercase", fontWeight: 500,
                  fontFamily: "'Inter', sans-serif", width: "fit-content",
                  marginTop: "0.25rem",
                }}
              >
                En savoir plus <span style={{ fontSize: "14px" }}>→</span>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{ background: "#FAF8F5", padding: "5rem 1.5rem", textAlign: "center" }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          style={{ maxWidth: "520px", margin: "0 auto" }}
        >
          <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", margin: "0 auto 2rem" }} />
          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.7rem, 3.5vw, 2.5rem)", color: "#0D0D0D", marginBottom: "2rem", lineHeight: 1.2 }}
          >
            Prêt à confier vos vêtements<br />à des experts ?
          </motion.h2>
          <motion.button
            variants={fadeUp}
            onClick={() => setLocation("/deposer")}
            style={{
              background: "#0D0D0D", color: "#fff", border: "none",
              padding: "16px 36px", fontSize: "14px", fontWeight: 500,
              cursor: "pointer", fontFamily: "'Inter', sans-serif",
              letterSpacing: "0.02em", borderRadius: "2px", transition: "background 0.3s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#B8924A")}
            onMouseLeave={e => (e.currentTarget.style.background = "#0D0D0D")}
          >
            Nous déposer un vêtement
          </motion.button>
        </motion.div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: "#EDE8DF", padding: "2.5rem 1.5rem", borderTop: "1px solid rgba(13,13,13,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.25rem" }}>
          <div style={{ background: "white", borderRadius: "4px", padding: "6px 10px" }}>
            <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "28px", width: "auto", objectFit: "contain", display: "block" }} />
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
