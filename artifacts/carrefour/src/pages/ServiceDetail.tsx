import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation, useParams } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const DETAILS: Record<string, {
  num: string;
  title: string;
  headline: string;
  intro: string;
  body: string;
  points: string[];
}> = {
  buanderie: {
    num: "01",
    title: "Buanderie",
    headline: "Votre linge du quotidien, traité avec le même soin que vos pièces les plus précieuses.",
    intro: "Chez Nettoyeur du Carrefour, le service de buanderie va bien au-delà du simple lavage. Chaque article est trié, traité et repassé selon sa composition pour lui redonner fraîcheur et apparence impeccable.",
    body: "Nous prenons en charge draps, serviettes, nappes, chemises et tout votre linge de maison ou professionnel. Le repassage est inclus, réalisé à la main ou au rouleau selon la pièce. Résultat : un linge rendu plié, propre et prêt à l'emploi.",
    points: [
      "Linge de maison : draps, serviettes, nappes, taies",
      "Chemises et vêtements du quotidien",
      "Repassage professionnel inclus",
      "Traitement adapté à chaque fibre",
      "Service disponible pour particuliers et entreprises",
    ],
  },
  "nettoyage-sec": {
    num: "02",
    title: "Nettoyage à sec",
    headline: "Le soin ultime pour vos pièces les plus précieuses.",
    intro: "Le nettoyage à sec est la méthode de référence pour tout vêtement délicat, structuré ou de valeur. Un procédé précis qui dissout les impuretés sans jamais altérer la forme, la couleur ou la texture du tissu.",
    body: "Chaque pièce est d'abord inspectée individuellement : type de fibre, taches identifiées, finitions fragiles, ornements. Le traitement est ensuite adapté en conséquence. Rien n'est générique ici.",
    points: [
      "Costumes, vestons, pantalons structurés",
      "Robes de soirée et tenues formelles",
      "Manteaux et vêtements d'hiver",
      "Laine, soie, cachemire, velours",
      "Vêtements à ornements ou broderies",
    ],
  },
  "couture-alteration": {
    num: "03",
    title: "Couture & altération",
    headline: "Parce que le tombé parfait ne s'improvise pas.",
    intro: "Nos couturiers, présents sur place toutes les heures d'ouverture, réalisent des ajustements pour que chaque pièce épouse parfaitement votre silhouette, sans sous-traitance ni délai inutile.",
    body: "De l'ourlet express au remodelage complet d'un costume, nos experts maîtrisent toutes les interventions. Apportez-nous le vêtement, expliquez ce que vous souhaitez, et nous vous conseillons sur les modifications possibles avant toute action.",
    points: [
      "Ourlets de pantalons, jupes et robes",
      "Cintrage, élargissement et ajustements de forme",
      "Remplacement de fermetures éclair et boutons",
      "Réparation de déchirures et accrocs",
      "Couture sur mesure de costumes",
    ],
  },
  "location-uniformes": {
    num: "04",
    title: "Location de linge et uniformes",
    headline: "Gestion complète de votre vestiaire d'entreprise, sans effort.",
    intro: "Nous fournissons et gérons l'inventaire complet de vos uniformes et linge professionnel : rotation, nettoyage et livraison, sans que votre équipe ait à s'en occuper.",
    body: "Ce service est conçu pour les entreprises qui souhaitent déléguer entièrement la gestion de leur vestiaire. Nous assurons une rotation régulière, un suivi des inventaires et une qualité constante à chaque livraison.",
    points: [
      "Uniformes de cuisine, hôtellerie, commerce et industrie",
      "Draps et linge pour hôtels, spas et cliniques",
      "Collecte et livraison selon votre horaire",
      "Inventaire géré par notre équipe",
      "Ententes sur mesure adaptées à votre volume",
    ],
  },
  "nettoyage-sinistre": {
    num: "05",
    title: "Nettoyage après sinistre",
    headline: "Redonner vie à vos textiles après le feu, l'eau ou la fumée.",
    intro: "Notre service spécialisé (agréé GUS) s'adresse aux particuliers et aux compagnies d'assurance. Nous intervenons rapidement pour sauver et restaurer les textiles touchés par un sinistre.",
    body: "Chaque cas est unique. Nos techniciens évaluent les dommages, documentent l'état des pièces et appliquent les traitements appropriés : désodorisation, élimination des résidus de suie, traitement anti-moisissures. Nous travaillons en collaboration avec les ajusteurs et les assureurs.",
    points: [
      "Textiles touchés par la fumée et la suie",
      "Dommages causés par l'eau et les inondations",
      "Odeurs persistantes après incendie",
      "Documentation pour réclamations d'assurance",
      "Service agréé GUS, en lien avec les assureurs",
    ],
  },
  "services-entreprises": {
    num: "06",
    title: "Services aux entreprises",
    headline: "Votre image commence par l'uniforme.",
    intro: "Nous prenons en charge l'entretien complet de vos tenues d'entreprise (restauration, hôtellerie, santé, vente au détail), avec des ententes sur mesure adaptées à votre volume et votre fréquence.",
    body: "Une équipe bien habillée reflète le sérieux de votre entreprise. Nous offrons des ententes commerciales avec collecte, nettoyage et livraison selon votre calendrier. Propreté constante, image soignée, zéro gestion de votre côté.",
    points: [
      "Uniformes et vêtements de travail",
      "Entretien régulier avec fréquence sur mesure",
      "Collecte et livraison à votre établissement",
      "Un seul interlocuteur dédié",
      "Tarification adaptée au volume",
    ],
  },
};

const ORDER = [
  "buanderie",
  "nettoyage-sec",
  "couture-alteration",
  "location-uniformes",
  "nettoyage-sinistre",
  "services-entreprises",
];

export default function ServiceDetail() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const slug = params.slug ?? "";
  const service = DETAILS[slug];
  const isScrolled = scrollY > 40;

  const currentIdx = ORDER.indexOf(slug);
  const nextSlug = currentIdx >= 0 && currentIdx < ORDER.length - 1 ? ORDER[currentIdx + 1] : null;
  const nextService = nextSlug ? DETAILS[nextSlug] : null;

  if (!service) {
    return (
      <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1.5rem" }}>
        <p style={{ color: "rgba(13,13,13,0.5)", fontSize: "14px" }}>Service introuvable.</p>
        <button onClick={() => setLocation("/services")} style={{ background: "#0D0D0D", color: "#fff", border: "none", padding: "12px 28px", cursor: "pointer", fontSize: "13px" }}>
          Voir tous les services
        </button>
      </div>
    );
  }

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
            <button onClick={() => setLocation("/services")} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.45)", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
              ← Nos services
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
      <section style={{ paddingTop: "9rem", paddingBottom: "5rem", maxWidth: "820px", margin: "0 auto", padding: "9rem 1.5rem 5rem" }}>
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeUp} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", letterSpacing: "0.3em", color: "#B8924A" }}>{service.num}</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(184,146,74,0.3)" }} />
          </motion.div>
          <motion.h1
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.8rem, 6vw, 5rem)", lineHeight: 1, color: "#0D0D0D", marginBottom: "1.5rem" }}
          >
            {service.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "clamp(1.1rem, 2vw, 1.4rem)", color: "#B8924A", lineHeight: 1.5, marginBottom: "2.5rem" }}
          >
            {service.headline}
          </motion.p>
        </motion.div>
      </section>

      {/* ══ CONTENU ══ */}
      <section style={{ background: "#F0EBE2", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto" }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} style={{ fontSize: "16px", fontWeight: 300, lineHeight: 1.85, color: "rgba(13,13,13,0.72)", marginBottom: "1.75rem" }}>
              {service.intro}
            </motion.p>
            <motion.p variants={fadeUp} style={{ fontSize: "16px", fontWeight: 300, lineHeight: 1.85, color: "rgba(13,13,13,0.58)", marginBottom: "3rem" }}>
              {service.body}
            </motion.p>

            <motion.div variants={fadeUp} style={{ borderTop: "1px solid rgba(13,13,13,0.09)", paddingTop: "2.5rem" }}>
              <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Ce que nous traitons</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {service.points.map((p) => (
                  <motion.li key={p} variants={fadeUp} style={{ display: "flex", alignItems: "flex-start", gap: "0.875rem", fontSize: "14px", fontWeight: 300, color: "rgba(13,13,13,0.65)", lineHeight: 1.6 }}>
                    <span style={{ color: "#B8924A", flexShrink: 0, marginTop: "2px" }}>→</span>
                    {p}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══ CTA ENTREPRISES ══ */}
      <section style={{ background: "#FAF8F5", padding: "5rem 1.5rem" }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          style={{ maxWidth: "820px", margin: "0 auto" }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "rgba(13,13,13,0.08)" }}>

            {/* Vers entreprises */}
            <motion.div
              variants={fadeUp}
              style={{ background: "#0D0D0D", padding: "3rem 2.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}
            >
              <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase" }}>Pour votre entreprise</p>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "#fff", lineHeight: 1.2 }}>
                Des solutions sur mesure pour les entreprises.
              </h3>
              <p style={{ fontSize: "13px", fontWeight: 300, color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>
                Volume, fréquence, collecte : on s'adapte à votre réalité.
              </p>
              <button
                onClick={() => setLocation("/soumission")}
                style={{ background: "#B8924A", color: "#fff", border: "none", padding: "14px 28px", fontSize: "13px", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter', sans-serif", letterSpacing: "0.05em", width: "fit-content", marginTop: "0.5rem", transition: "background 0.3s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#A07A38")}
                onMouseLeave={e => (e.currentTarget.style.background = "#B8924A")}
              >
                Voir les solutions entreprises →
              </button>
            </motion.div>

            {/* Service suivant ou déposer */}
            <motion.div
              variants={fadeUp}
              style={{ background: "#F0EBE2", padding: "3rem 2.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}
            >
              {nextService ? (
                <>
                  <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase" }}>Service suivant</p>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "#0D0D0D", lineHeight: 1.2 }}>
                    {nextService.title}
                  </h3>
                  <p style={{ fontSize: "13px", fontWeight: 300, color: "rgba(13,13,13,0.55)", lineHeight: 1.7, flex: 1 }}>
                    {nextService.headline}
                  </p>
                  <button
                    onClick={() => setLocation(`/services/${nextSlug}`)}
                    style={{ background: "none", border: "1px solid rgba(13,13,13,0.25)", color: "#0D0D0D", padding: "14px 28px", fontSize: "13px", fontWeight: 400, cursor: "pointer", fontFamily: "'Inter', sans-serif", width: "fit-content", marginTop: "0.5rem", transition: "border-color 0.3s, color 0.3s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#B8924A"; e.currentTarget.style.color = "#B8924A"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(13,13,13,0.25)"; e.currentTarget.style.color = "#0D0D0D"; }}
                  >
                    Découvrir →
                  </button>
                </>
              ) : slug === "nettoyage-sinistre" ? (
                <>
                  <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase" }}>Entreprises &amp; assurances</p>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "#0D0D0D", lineHeight: 1.2 }}>
                    Vous gérez un sinistre ?
                  </h3>
                  <p style={{ fontSize: "13px", fontWeight: 300, color: "rgba(13,13,13,0.55)", lineHeight: 1.7 }}>
                    Contactez-nous pour une prise en charge rapide et une documentation complète pour votre réclamation.
                  </p>
                  <button
                    onClick={() => setLocation("/soumission")}
                    style={{ background: "none", border: "1px solid rgba(13,13,13,0.25)", color: "#0D0D0D", padding: "14px 28px", fontSize: "13px", fontWeight: 400, cursor: "pointer", fontFamily: "'Inter', sans-serif", width: "fit-content", marginTop: "0.5rem", transition: "border-color 0.3s, color 0.3s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#B8924A"; e.currentTarget.style.color = "#B8924A"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(13,13,13,0.25)"; e.currentTarget.style.color = "#0D0D0D"; }}
                  >
                    En savoir plus →
                  </button>
                </>
              ) : (
                <>
                  <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase" }}>Prêt ?</p>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "#0D0D0D", lineHeight: 1.2 }}>
                    Déposez un vêtement dès maintenant.
                  </h3>
                  <p style={{ fontSize: "13px", fontWeight: 300, color: "rgba(13,13,13,0.55)", lineHeight: 1.7 }}>
                    Aucun rendez-vous nécessaire. Présentez-vous au comptoir.
                  </p>
                  <button
                    onClick={() => setLocation("/deposer")}
                    style={{ background: "none", border: "1px solid rgba(13,13,13,0.25)", color: "#0D0D0D", padding: "14px 28px", fontSize: "13px", fontWeight: 400, cursor: "pointer", fontFamily: "'Inter', sans-serif", width: "fit-content", marginTop: "0.5rem", transition: "border-color 0.3s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#B8924A"; e.currentTarget.style.color = "#B8924A"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(13,13,13,0.25)"; e.currentTarget.style.color = "#0D0D0D"; }}
                  >
                    Comment déposer →
                  </button>
                </>
              )}
            </motion.div>
          </div>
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
