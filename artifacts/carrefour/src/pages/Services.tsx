import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";
import storefrontImg from "@assets/IMG_373156D7A3C4-1_1783551036326.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

const SERVICES = [
  {
    num: "01",
    title: "Buanderie",
    headline: "Votre linge du quotidien, traité avec soin.",
    desc: "Lavage et repassage professionnel de votre linge du quotidien. Chaque article est trié, traité et repassé selon sa composition pour lui redonner fraîcheur et apparence impeccable.",
    points: [
      "Draps, serviettes, nappes et linge de maison",
      "Chemises et vêtements du quotidien",
      "Repassage professionnel inclus",
      "Service pour particuliers et entreprises",
    ],
    cta: { label: "Déposer un vêtement", path: "/deposer" },
    enterprise: false,
  },
  {
    num: "02",
    title: "Nettoyage à sec",
    headline: "Le soin ultime pour vos pièces les plus précieuses.",
    desc: "Le nettoyage à sec est la méthode de référence pour tout vêtement délicat, structuré ou de valeur. Un procédé précis qui dissout les impuretés sans jamais altérer la forme, la couleur ou la texture du tissu.",
    points: [
      "Costumes, vestons, pantalons structurés",
      "Robes de soirée et tenues formelles",
      "Manteaux et vêtements d'hiver",
      "Laine, soie, cachemire, velours",
    ],
    cta: { label: "Déposer un vêtement", path: "/deposer" },
    enterprise: false,
  },
  {
    num: "03",
    title: "Couture & altération",
    headline: "Parce que le tombé parfait ne s'improvise pas.",
    desc: "Nos couturiers, présents sur place toutes les heures d'ouverture, réalisent des ajustements pour que chaque pièce épouse parfaitement votre silhouette, sans sous-traitance ni délai inutile.",
    points: [
      "Ourlets de pantalons, jupes et robes",
      "Cintrage, élargissement et ajustements de forme",
      "Remplacement de fermetures éclair et boutons",
      "Couture sur mesure de costumes",
    ],
    cta: { label: "Déposer un vêtement", path: "/deposer" },
    enterprise: false,
  },
  {
    num: "04",
    title: "Location de linge et uniformes",
    headline: "Gestion complète de votre vestiaire, sans effort.",
    desc: "Nous fournissons et gérons l'inventaire complet de vos uniformes et linge professionnel : rotation, nettoyage et livraison, sans que votre équipe ait à s'en occuper.",
    points: [
      "Uniformes de cuisine, hôtellerie, commerce et industrie",
      "Draps et linge pour hôtels, spas et cliniques",
      "Collecte et livraison selon votre horaire",
      "Inventaire géré par notre équipe",
    ],
    cta: { label: "En savoir plus", path: "/soumission" },
    enterprise: false,
  },
  {
    num: "05",
    title: "Nettoyage après sinistre",
    headline: "Redonner vie à vos textiles après le feu, l'eau ou la fumée.",
    desc: "Notre service spécialisé (agréé GUS) s'adresse aux particuliers et aux compagnies d'assurance. Nous intervenons rapidement pour sauver et restaurer les textiles touchés par un sinistre.",
    points: [
      "Textiles touchés par la fumée et la suie",
      "Dommages causés par l'eau et les inondations",
      "Désodorisation et traitement anti-moisissures",
      "Documentation pour réclamations d'assurance",
    ],
    cta: { label: "Déposer un vêtement", path: "/deposer" },
    enterprise: false,
  },
  {
    num: "06",
    title: "Services aux entreprises",
    headline: "Votre image commence par l'uniforme.",
    desc: "Nous prenons en charge l'entretien complet de vos tenues d'entreprise (restauration, hôtellerie, santé, vente au détail), avec des ententes sur mesure adaptées à votre volume et votre fréquence.",
    points: [
      "Uniformes et vêtements de travail",
      "Collecte et livraison à votre établissement",
      "Ententes sur mesure adaptées au volume",
      "Un seul interlocuteur dédié",
    ],
    cta: { label: "Demander une soumission", path: "/formulaire" },
    enterprise: true,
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
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", color: "#0D0D0D" }}>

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
            <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "34px", width: "auto", display: "block", objectFit: "contain", filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <button onClick={() => setLocation("/")} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.45)", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
              ← Accueil
            </button>
            <button
              onClick={() => setLocation("/soumission")}
              style={{ background: "#B8924A", color: "#fff", border: "none", padding: "10px 22px", fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "background 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "#A07A38")}
              onMouseLeave={e => (e.currentTarget.style.background = "#B8924A")}
            >
              Entreprises
            </button>
          </div>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section style={{ position: "relative", background: "#FAF8F5", paddingTop: "8rem", paddingBottom: "5rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={storefrontImg} alt="" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.04 }} />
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

      {/* ══ SERVICES — un par un ══ */}
      {SERVICES.map((s, i) => {
        const bg = i % 2 === 0 ? "#FAF8F5" : "#F0EBE2";
        return (
          <section key={s.num} style={{ background: bg, borderTop: "1px solid rgba(13,13,13,0.06)" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "4rem 1.5rem" }}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={stagger}
                style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "4rem", alignItems: "start" }}
                className="service-grid"
              >
                {/* Numéro + titre */}
                <motion.div variants={fadeUp}>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", letterSpacing: "0.3em", color: "#B8924A", marginBottom: "0.75rem" }}>{s.num}</p>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.7rem, 3vw, 2.5rem)", color: "#0D0D0D", lineHeight: 1.1, marginBottom: "1rem" }}>
                    {s.title}
                  </h2>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1rem", color: "#B8924A", lineHeight: 1.5 }}>
                    {s.headline}
                  </p>
                </motion.div>

                {/* Contenu + CTA */}
                <motion.div variants={fadeUp}>
                  <p style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.85, color: "rgba(13,13,13,0.68)", marginBottom: "2rem" }}>
                    {s.desc}
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2.5rem 0", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                    {s.points.map(p => (
                      <li key={p} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "13px", fontWeight: 300, color: "rgba(13,13,13,0.55)", lineHeight: 1.6 }}>
                        <span style={{ color: "#B8924A", flexShrink: 0, marginTop: "1px" }}>→</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setLocation(s.cta.path)}
                    style={{
                      background: s.enterprise ? "#B8924A" : "#0D0D0D",
                      color: "#fff",
                      border: "none",
                      padding: "14px 32px",
                      fontSize: "13px",
                      fontWeight: 500,
                      cursor: "pointer",
                      fontFamily: "'Inter', sans-serif",
                      letterSpacing: "0.03em",
                      borderRadius: "2px",
                      transition: "background 0.3s",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = s.enterprise ? "#A07A38" : "#B8924A")}
                    onMouseLeave={e => (e.currentTarget.style.background = s.enterprise ? "#B8924A" : "#0D0D0D")}
                  >
                    {s.cta.label} →
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </section>
        );
      })}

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
