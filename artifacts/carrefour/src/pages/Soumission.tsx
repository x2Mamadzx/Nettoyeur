import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

const BENEFITS = [
  {
    num: "01",
    title: "Ententes entièrement sur mesure",
    body: "Volume, fréquence de collecte, délais de retour, modalités de livraison — chaque aspect du service est négocié selon votre réalité opérationnelle. Aucun forfait générique.",
  },
  {
    num: "02",
    title: "Qualité constante, passage après passage",
    body: "Chaque tenue est traitée avec la même rigueur, qu'il s'agisse du premier nettoyage ou du centième. Vos employés se présentent toujours impeccablement, sans variance.",
  },
  {
    num: "03",
    title: "Votre image est notre responsabilité",
    body: "Un uniforme froissé ou taché nuit à votre marque. Nous prenons en charge l'apparence de votre équipe afin que chaque interaction client reflète votre standard.",
  },
  {
    num: "04",
    title: "Trente ans d'expertise en Beauce",
    body: "Depuis 1994, nous servons les entreprises de la région. Restauration, hôtellerie, santé, vente au détail — nous connaissons les exigences de chaque secteur.",
  },
];

const STEPS = [
  { n: "1", title: "Vous nous contactez", desc: "Remplissez notre formulaire guidé en moins de 2 minutes. Une question à la fois." },
  { n: "2", title: "Soumission personnalisée", desc: "Sous 24 heures ouvrables, vous recevez une proposition claire adaptée à votre volume." },
  { n: "3", title: "Service régulier sans friction", desc: "Collecte, nettoyage, retour — tout roule selon l'entente, sans que vous ayez à gérer quoi que ce soit." },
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

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", color: "#0D0D0D" }}>

      {/* ── NAVBAR ── */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, transition: "background 0.4s, border-color 0.4s", background: isScrolled ? "rgba(250,248,245,0.98)" : "rgba(250,248,245,0.82)", backdropFilter: "blur(14px)", borderBottom: isScrolled ? "1px solid rgba(13,13,13,0.07)" : "1px solid transparent" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => setLocation("/")} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ background: "white", borderRadius: "4px", padding: "6px 10px" }}>
              <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "28px", width: "auto", display: "block", objectFit: "contain" }} />
            </div>
          </button>
          <button onClick={() => setLocation("/")} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.45)", fontSize: "13px", display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Inter', sans-serif" }}>
            <span>←</span> Retour
          </button>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section style={{ paddingTop: "9rem", paddingBottom: "6rem", maxWidth: "1200px", margin: "0 auto", padding: "9rem 1.5rem 6rem" }}>
        <motion.div initial="hidden" animate="visible" variants={stagger} style={{ maxWidth: "720px" }}>
          <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2.5rem" }} />
          <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.45em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
            Solutions pour entreprises
          </motion.p>
          <motion.h1
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(3rem, 7vw, 5.5rem)", lineHeight: 0.95, color: "#0D0D0D", marginBottom: "2rem" }}
          >
            L'image de votre<br /><em>équipe, impeccable.</em>
          </motion.h1>
          <motion.p variants={fadeUp} style={{ color: "rgba(13,13,13,0.60)", fontSize: "16px", fontWeight: 300, lineHeight: 1.8, maxWidth: "520px", marginBottom: "2.5rem" }}>
            Depuis 1994, les entreprises de la Beauce nous confient l'entretien de leurs uniformes. Une entente sur mesure, un service sans friction, une équipe toujours présentable.
          </motion.p>
          <motion.button
            variants={fadeUp}
            onClick={() => setLocation("/formulaire")}
            style={{ background: "#B8924A", color: "#fff", border: "none", padding: "16px 36px", fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", transition: "background 0.3s", fontFamily: "'Inter', sans-serif", display: "inline-flex", alignItems: "center", gap: "12px" }}
            onMouseEnter={e => (e.currentTarget.style.background = "#A07A38")}
            onMouseLeave={e => (e.currentTarget.style.background = "#B8924A")}
          >
            Demander une soumission <span style={{ fontSize: "16px" }}>→</span>
          </motion.button>
        </motion.div>
      </section>

      {/* ══ POURQUOI NOUS ══ */}
      <section style={{ background: "#F0EBE2", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={stagger} style={{ marginBottom: "5rem" }}>
            <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2rem" }} />
            <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>Pourquoi nous choisir</motion.p>
            <motion.h2
              variants={fadeUp}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.2rem, 4vw, 3.8rem)", lineHeight: 1.05, color: "#0D0D0D", maxWidth: "600px" }}
            >
              Ce qui distingue une entente<br /><em>avec le Carrefour.</em>
            </motion.h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "0" }}>
            {BENEFITS.map((b, i) => (
              <motion.div
                key={b.num}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                style={{ padding: "2.5rem 2.5rem 2.5rem 0", borderTop: "1px solid rgba(13,13,13,0.10)", borderRight: i < BENEFITS.length - 1 ? "1px solid rgba(13,13,13,0.07)" : "none", position: "relative", overflow: "hidden" }}
              >
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "5rem", fontWeight: 300, color: "rgba(184,146,74,0.10)", position: "absolute", top: "-0.5rem", right: "0.5rem", lineHeight: 1, letterSpacing: "-0.05em", userSelect: "none" }}>
                  {b.num}
                </span>
                <div style={{ width: "20px", height: "1px", background: "#B8924A", marginBottom: "1.5rem" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.35rem", color: "#0D0D0D", marginBottom: "0.875rem", lineHeight: 1.2 }}>{b.title}</h3>
                <p style={{ color: "rgba(13,13,13,0.58)", fontSize: "14px", fontWeight: 300, lineHeight: 1.75 }}>{b.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROCESSUS ══ */}
      <section style={{ background: "#FAF8F5", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ marginBottom: "4rem" }}>
            <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2rem" }} />
            <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>Le processus</motion.p>
            <motion.h2 variants={fadeUp} style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1.1, color: "#0D0D0D" }}>
              Simple.<br /><em>Rapide. Efficace.</em>
            </motion.h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0", marginBottom: "4rem" }}>
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                style={{ padding: "2rem 2.5rem 2.5rem 0", borderTop: "2px solid rgba(13,13,13,0.08)", position: "relative" }}
              >
                <div style={{ width: "40px", height: "2px", background: "#B8924A", position: "absolute", top: "-2px", left: "0" }} />
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "3.5rem", fontWeight: 300, color: "rgba(13,13,13,0.07)", lineHeight: 1, marginBottom: "1.25rem", letterSpacing: "-0.03em" }}>{s.n}</div>
                <h3 style={{ fontSize: "15px", fontWeight: 500, color: "#0D0D0D", marginBottom: "0.75rem", letterSpacing: "0.01em" }}>{s.title}</h3>
                <p style={{ color: "rgba(13,13,13,0.55)", fontSize: "14px", fontWeight: 300, lineHeight: 1.7 }}>{s.desc}</p>
                {i < STEPS.length - 1 && (
                  <div style={{ position: "absolute", top: "50%", right: "-1px", transform: "translateY(-50%)", color: "rgba(184,146,74,0.35)", fontSize: "20px" }}>→</div>
                )}
              </motion.div>
            ))}
          </div>

          {/* 2e CTA — sous le processus */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            style={{ borderTop: "1px solid rgba(13,13,13,0.08)", paddingTop: "3rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem" }}
          >
            <motion.div variants={fadeUp}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 300, color: "#0D0D0D", lineHeight: 1.2, marginBottom: "0.5rem" }}>
                Prêt à commencer ?
              </p>
              <p style={{ color: "rgba(13,13,13,0.45)", fontSize: "13px", fontWeight: 300 }}>
                Aucun engagement — réponse sous 24 heures ouvrables.
              </p>
            </motion.div>
            <motion.button
              variants={fadeUp}
              onClick={() => setLocation("/formulaire")}
              style={{ background: "none", border: "1px solid #B8924A", color: "#B8924A", padding: "15px 34px", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", transition: "all 0.3s", fontFamily: "'Inter', sans-serif", display: "inline-flex", alignItems: "center", gap: "10px", flexShrink: 0 }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#B8924A"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "none"; (e.currentTarget as HTMLButtonElement).style.color = "#B8924A"; }}
            >
              Remplir le formulaire <span style={{ fontSize: "15px" }}>→</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: "#EDE8DF", padding: "2.5rem 1.5rem", borderTop: "1px solid rgba(13,13,13,0.06)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.25rem" }}>
          <div style={{ background: "white", borderRadius: "4px", padding: "6px 10px" }}>
            <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "28px", width: "auto", objectFit: "contain", display: "block" }} />
          </div>
          <p style={{ color: "rgba(13,13,13,0.32)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", textAlign: "center" }}>
            &copy; {new Date().getFullYear()} Nettoyeur du Carrefour — Saint-Georges-de-Beauce
          </p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(184,146,74,0.65)", fontSize: "13px", fontStyle: "italic" }}>
            La propreté, notre signature.
          </p>
        </div>
      </footer>
    </div>
  );
}
