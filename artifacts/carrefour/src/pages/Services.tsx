import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";
import workerImg from "@assets/IMG_0E3A321443D0-1_1783551010530.jpeg";
import customerImg from "@assets/IMG_E36884BFF013-1_1783551070654.jpeg";
import storefrontImg from "@assets/IMG_373156D7A3C4-1_1783551036326.jpeg";
import bagImg from "@assets/IMG_3C147871A9A8-1_1783551016439.jpeg";

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

type PhotoVisual = { kind: "photo"; src: string; alt: string; treatment: "standard" | "inset" | "tinted" | "portrait" };
type QuoteVisual = { kind: "quote"; quote: string; author: string };
type Visual = PhotoVisual | QuoteVisual;

interface Service {
  slug: string;
  num: string;
  title: string;
  headline: string;
  intro: string;
  detail: string;
  points: string[];
  dark: boolean;
  visual: Visual;
}

const SERVICES: Service[] = [
  {
    slug: "nettoyage-sec",
    num: "01",
    title: "Nettoyage à sec",
    headline: "Le soin ultime pour vos pièces les plus précieuses.",
    intro: "Le nettoyage à sec est bien plus qu'une simple alternative à la machine. C'est la méthode de référence pour tout vêtement délicat, structuré ou de valeur — un procédé chimique précis qui dissout les impuretés sans jamais altérer la forme, la couleur ou la texture du tissu.",
    detail: "Chez Nettoyeur du Carrefour, chaque pièce est d'abord inspectée individuellement : type de fibre, taches identifiées, finitions fragiles, ornements. Le traitement est ensuite adapté en conséquence. Rien n'est générique ici.",
    points: [
      "Costumes, vestons, pantalons structurés",
      "Robes de soirée et tenues formelles",
      "Manteaux, pardessus et vestes de laine",
      "Soie, cachemire, lin délicat",
      "Vêtements avec broderies ou ornements",
    ],
    dark: false,
    visual: { kind: "photo", src: workerImg, alt: "Spécialiste au travail sur un vêtement", treatment: "standard" },
  },
  {
    slug: "vetements-travail",
    num: "02",
    title: "Vêtements de travail",
    headline: "La propreté professionnelle, sans compromis.",
    intro: "Vos tenues de travail en prennent plus que n'importe quel autre vêtement. Huile, poussière, sueur, odeurs — elles affrontent tout. Notre service d'entretien pour vêtements professionnels leur redonne une apparence impeccable, à chaque nettoyage.",
    detail: "Nous travaillons avec des particuliers comme avec des équipes entières. Notre processus garantit une propreté uniforme, des tenues présentables et une durabilité prolongée — parce que bien entretenir ses vêtements de travail, c'est aussi une économie sur le long terme.",
    points: [
      "Pantalons et chemises de travail",
      "Vêtements de chantier et d'atelier",
      "Tenues de cuisine et d'hôtellerie",
      "Salopettes et combinaisons",
      "Vestes de métier et blouses",
    ],
    dark: true,
    visual: { kind: "photo", src: storefrontImg, alt: "Boutique Nettoyeur du Carrefour", treatment: "tinted" },
  },
  {
    slug: "uniformes",
    num: "03",
    title: "Uniformes d'entreprise",
    headline: "L'image de votre équipe, entretenue avec rigueur.",
    intro: "L'uniforme est l'ambassadeur silencieux de votre entreprise. Un col froissé, une tache visible ou une couleur fanée envoie le mauvais message. Notre service dédié aux entreprises assure que chaque membre de votre équipe se présente impeccablement, à chaque fois.",
    detail: "Nous proposons des ententes adaptées aux entreprises : collectes régulières, délais convenus, traitement standardisé pour une cohérence parfaite entre les tenues. Contactez-nous pour discuter d'un forfait sur mesure.",
    points: [
      "Uniformes de vente au détail",
      "Tenues d'hôtels et de restaurants",
      "Vêtements de santé et de soins",
      "Vestes et chemises corporatives",
      "Pantalons et jupes uniformisés",
    ],
    dark: false,
    visual: { kind: "photo", src: customerImg, alt: "Remise d'un vêtement au client", treatment: "inset" },
  },
  {
    slug: "retouches",
    num: "04",
    title: "Retouches & couture",
    headline: "Parce que le tombé parfait ne s'improvise pas.",
    intro: "Un vêtement bien coupé est un vêtement qui vous va. Nos couturières, présentes sur place toutes les heures d'ouverture, réalisent des ajustements chirurgicaux pour que chaque pièce épouse parfaitement votre silhouette — sans sous-traitance, sans délai inutile.",
    detail: "De l'ourlet express au remodelage complet d'un costume, nos expertes maîtrisent toutes les interventions. Apportez-nous le vêtement, expliquez ce que vous souhaitez, et nous vous conseillons sur les modifications possibles avant toute action.",
    points: [
      "Ourlets de pantalons, jupes et robes",
      "Retrait ou ajout de matière (cintrage, élargissement)",
      "Remplacement de fermetures éclair et boutons",
      "Réparation de déchirures et accrocs",
      "Retouches sur mesure de costumes",
    ],
    dark: true,
    visual: { kind: "photo", src: bagImg, alt: "Vêtement emballé avec soin", treatment: "portrait" },
  },
  {
    slug: "impermeabilisation",
    num: "05",
    title: "Imperméabilisation",
    headline: "Protégez ce qui vous protège.",
    intro: "Avec le temps, les vêtements d'extérieur perdent leur capacité à repousser l'eau. Le traitement imperméabilisant restaure et renforce cette protection — sans alourdir le tissu, sans en altérer le toucher, sans changer l'apparence.",
    detail: "Notre traitement s'applique après le nettoyage, sur des fibres propres, pour une adhérence maximale. Le résultat est une barrière durable contre la pluie, la neige légère et les taches liquides — idéal avant la saison froide.",
    points: [
      "Manteaux d'hiver et imperméables",
      "Parkas et vestes de randonnée",
      "Vêtements de sport et d'extérieur",
      "Bottes et chaussures en tissu",
      "Sacs et accessoires textiles",
    ],
    dark: false,
    visual: { kind: "quote", quote: "Un soin invisible qui change tout. Vos vêtements vous protègent — nous les protégeons.", author: "Imperméabilisation" },
  },
  {
    slug: "cuir-daim",
    num: "06",
    title: "Cuir & daim",
    headline: "Une expertise rare pour des matières d'exception.",
    intro: "Le cuir et le daim sont parmi les matières les plus nobles — et les plus exigeantes. Un mauvais nettoyage peut les assécher, les déformer ou les tacher irrémédiablement. Notre savoir-faire spécialisé garantit un résultat qui respecte et revitalise ces matières d'exception.",
    detail: "Nous utilisons des produits spécifiquement formulés pour les cuirs et les daims — nettoyants doux, nourrissants adaptés, protecteurs de surface. Chaque pièce est traitée à la main, avec la patience que ces matières exigent.",
    points: [
      "Vestes et manteaux en cuir",
      "Chaussures et bottes en cuir",
      "Sacs à main et accessoires",
      "Vêtements en daim et nubuck",
      "Articles de luxe et de collection",
    ],
    dark: true,
    visual: { kind: "quote", quote: "Le cuir parle de lui-même. À nous de faire en sorte qu'il le fasse le plus longtemps possible.", author: "Cuir & daim" },
  },
];

function PhotoPanel({ v, dark }: { v: PhotoVisual; dark: boolean }) {
  if (v.treatment === "inset") {
    return (
      <div className="flex items-center justify-center p-10" style={{ background: dark ? "#0D0D0D" : "#F8F4EE", minHeight: "480px" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full overflow-hidden"
          style={{ maxWidth: "440px", height: "500px", boxShadow: "0 32px 64px rgba(0,0,0,0.18)" }}
          whileHover={{ scale: 1.02 }}
        >
          <img src={v.src} alt={v.alt} className="w-full h-full object-cover" />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 50%)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px", borderTop: "1px solid rgba(184,146,74,0.4)" }}>
            <span style={{ color: "rgba(184,146,74,0.8)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase" }}>{v.alt}</span>
          </div>
        </motion.div>
      </div>
    );
  }
  if (v.treatment === "portrait") {
    return (
      <div className="relative overflow-hidden flex items-stretch" style={{ minHeight: "480px" }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={v.src} alt={v.alt} className="w-full h-full object-cover object-center" />
        </motion.div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 50%, rgba(184,146,74,0.12) 100%)" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: "3px", background: "#B8924A" }} />
      </div>
    );
  }
  if (v.treatment === "tinted") {
    return (
      <div className="relative overflow-hidden" style={{ minHeight: "480px" }}>
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img src={v.src} alt={v.alt} className="w-full h-full object-cover" />
        </motion.div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom right, rgba(184,146,74,0.22) 0%, rgba(0,0,0,0.65) 100%)" }} />
        <div style={{ position: "absolute", inset: "1.5rem" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: "60%", height: "1px", background: "rgba(184,146,74,0.5)" }} />
          <div style={{ position: "absolute", top: 0, bottom: "60%", left: 0, width: "1px", background: "rgba(184,146,74,0.5)" }} />
        </div>
      </div>
    );
  }
  return (
    <div className="relative overflow-hidden" style={{ minHeight: "480px" }}>
      <motion.div
        className="absolute inset-0"
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <img src={v.src} alt={v.alt} className="w-full h-full object-cover" />
      </motion.div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.0) 50%, rgba(248,244,238,0.25) 100%)" }} />
      <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem" }}>
        <div style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)", padding: "8px 16px" }}>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase" }}>{v.alt}</span>
        </div>
      </div>
    </div>
  );
}

function QuotePanel({ v, dark }: { v: QuoteVisual; dark: boolean }) {
  const bg = dark ? "#0a0a0a" : "#F0EBE3";
  const numColor = dark ? "rgba(184,146,74,0.07)" : "rgba(184,146,74,0.10)";
  return (
    <div className="relative flex items-center justify-center overflow-hidden" style={{ background: bg, minHeight: "480px" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", userSelect: "none", pointerEvents: "none" }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(10rem, 20vw, 18rem)", lineHeight: 1, color: numColor, letterSpacing: "-0.04em" }}>
          {v.author === "Imperméabilisation" ? "05" : "06"}
        </span>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 px-12 py-16 text-center max-w-xs"
      >
        <div style={{ width: "32px", height: "1px", background: "#B8924A", margin: "0 auto 2rem" }} />
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1.25rem, 2vw, 1.55rem)", lineHeight: 1.55, color: dark ? "rgba(255,255,255,0.85)" : "#1a1a1a", fontStyle: "italic" }}>
          "{v.quote}"
        </p>
        <p style={{ marginTop: "2rem", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#B8924A" }}>
          {v.author}
        </p>
      </motion.div>
    </div>
  );
}

export default function Services() {
  const [, setLocation] = useLocation();
  const scrollY = useScrollY();
  const isScrolled = scrollY > 40;
  const [activeSlug, setActiveSlug] = useState(SERVICES[0].slug);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 400);
    }
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SERVICES.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSlug(s.slug); },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollToService = (slug: string) => {
    const el = document.getElementById(slug);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ══ NAVBAR ══ */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, transition: "background 0.5s, box-shadow 0.5s", background: isScrolled ? "#ffffff" : "rgba(13,13,13,0.92)", backdropFilter: "blur(12px)", boxShadow: isScrolled ? "0 1px 0 rgba(0,0,0,0.08)" : "none" }}>
        <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5rem" }}>
          <button data-testid="services-nav-logo" onClick={() => setLocation("/")} style={{ flexShrink: 0, background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ background: "white", borderRadius: "4px", padding: "6px 10px" }}>
              <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "32px", width: "auto", objectFit: "contain", display: "block" }} />
            </div>
          </button>

          <nav style={{ display: "flex", alignItems: "center", gap: "4px", opacity: isScrolled ? 1 : 0, pointerEvents: isScrolled ? "auto" : "none", transition: "opacity 0.4s" }} className="hidden md:flex">
            {SERVICES.map((s) => (
              <button key={s.slug} onClick={() => scrollToService(s.slug)} style={{ padding: "6px 12px", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", background: activeSlug === s.slug ? "#0D0D0D" : "transparent", color: activeSlug === s.slug ? "#fff" : "rgba(13,13,13,0.45)", border: "none", cursor: "pointer", transition: "all 0.3s" }}>
                {s.title.split(" ")[0]}
              </button>
            ))}
          </nav>

          <button data-testid="services-nav-back" onClick={() => setLocation("/")} style={{ flexShrink: 0, background: "none", border: "none", cursor: "pointer", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", color: isScrolled ? "rgba(13,13,13,0.5)" : "rgba(255,255,255,0.65)", transition: "color 0.3s" }}>
            <span>←</span> Accueil
          </button>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section style={{ position: "relative", background: "#0D0D0D", paddingTop: "8rem", paddingBottom: "6rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={storefrontImg} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.07 }} />
        </div>
        <div style={{ position: "relative", maxWidth: "1152px", margin: "0 auto", padding: "0 1.5rem" }}>
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2.5rem" }} />
            <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "11px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              Nettoyeur du Carrefour
            </motion.p>
            <motion.h1
              variants={fadeUp}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.95, color: "#ffffff", maxWidth: "48rem", marginBottom: "2rem" }}
            >
              Chaque service,<br /><em>pensé pour durer.</em>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.125rem", fontWeight: 300, maxWidth: "36rem", lineHeight: 1.7, marginBottom: "3.5rem" }}>
              Six expertises distinctes, une seule exigence — rendre à vos vêtements toute leur noblesse.
            </motion.p>
            <motion.div variants={fadeUp} style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {SERVICES.map((s) => (
                <button key={s.slug} onClick={() => scrollToService(s.slug)} style={{ padding: "10px 20px", border: "1px solid rgba(255,255,255,0.32)", color: "rgba(255,255,255,0.78)", background: "none", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "border-color 0.3s, color 0.3s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#B8924A"; (e.currentTarget as HTMLButtonElement).style.color = "#B8924A"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.32)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.78)"; }}
                >
                  {s.title}
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══ SERVICE SECTIONS ══ */}
      {SERVICES.map((s, i) => {
        const bg = s.dark ? "#111111" : "#ffffff";
        const textPrimary = s.dark ? "#ffffff" : "#0D0D0D";
        const textSecondary = s.dark ? "rgba(255,255,255,0.68)" : "rgba(13,13,13,0.62)";
        const textMuted = s.dark ? "rgba(255,255,255,0.52)" : "rgba(13,13,13,0.50)";
        const dividerColor = s.dark ? "rgba(184,146,74,0.25)" : "rgba(184,146,74,0.25)";
        const isOdd = i % 2 !== 0;

        return (
          <section key={s.slug} id={s.slug} style={{ background: bg, scrollMarginTop: "80px" }}>
            <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 1.5rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "560px" }} className="block lg:grid">

                {/* Text column */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={stagger}
                  style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "5rem 0", ...(isOdd ? { paddingLeft: "4rem", order: 2 } : { paddingRight: "4rem", order: 1 }) }}
                  className="px-0 py-16 lg:py-20"
                >
                  <motion.div variants={fadeUp} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem", letterSpacing: "0.25em", color: "#B8924A" }}>{s.num}</span>
                    <div style={{ flex: 1, height: "1px", background: dividerColor }} />
                  </motion.div>

                  <motion.h2 variants={fadeUp} style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1.9rem, 3.2vw, 2.9rem)", lineHeight: 1.05, color: textPrimary, marginBottom: "0.75rem" }}>
                    {s.title}
                  </motion.h2>

                  <motion.p variants={fadeUp} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", fontStyle: "italic", color: "#B8924A", marginBottom: "1.5rem", lineHeight: 1.5 }}>
                    {s.headline}
                  </motion.p>

                  <motion.p variants={fadeUp} style={{ fontSize: "0.95rem", fontWeight: 300, lineHeight: 1.8, color: textSecondary, marginBottom: "0.875rem" }}>
                    {s.intro}
                  </motion.p>
                  <motion.p variants={fadeUp} style={{ fontSize: "0.95rem", fontWeight: 300, lineHeight: 1.8, color: textMuted, marginBottom: "2rem" }}>
                    {s.detail}
                  </motion.p>

                  <motion.ul variants={stagger} style={{ listStyle: "none", padding: 0, margin: "0 0 2.5rem 0", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                    {s.points.map((p) => (
                      <motion.li key={p} variants={fadeUp} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "0.875rem", fontWeight: 300, color: textMuted }}>
                        <span style={{ color: "#B8924A", marginTop: "2px", flexShrink: 0, fontSize: "0.75rem" }}>→</span>
                        {p}
                      </motion.li>
                    ))}
                  </motion.ul>

                  <motion.button
                    variants={fadeUp}
                    data-testid={`services-deposer-${s.slug}`}
                    onClick={() => setLocation("/deposer")}
                    style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "1rem", fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 300, color: s.dark ? "#B8924A" : "#0D0D0D", padding: 0 }}
                    className="group"
                  >
                    <span style={{ width: "2rem", height: "1px", background: s.dark ? "rgba(184,146,74,0.45)" : "rgba(13,13,13,0.25)", display: "inline-block", transition: "width 0.4s, background 0.4s" }} className="group-hover:!w-12" />
                    Déposer cet article
                    <span style={{ transition: "transform 0.3s" }} className="group-hover:translate-x-1.5">→</span>
                  </motion.button>

                  {s.slug === "uniformes" && (
                    <motion.div variants={fadeUp} style={{ marginTop: "1rem", paddingTop: "1.5rem", borderTop: `1px solid ${s.dark ? "rgba(255,255,255,0.08)" : "rgba(13,13,13,0.08)"}` }}>
                      <p style={{ fontSize: "11px", letterSpacing: "0.05em", color: s.dark ? "rgba(255,255,255,0.35)" : "rgba(13,13,13,0.4)", marginBottom: "1rem", fontStyle: "italic" }}>
                        Vous gérez plusieurs employés ?
                      </p>
                      <button
                        data-testid="services-soumission-entreprise"
                        onClick={() => setLocation("/soumission")}
                        style={{ background: "#B8924A", color: "#ffffff", border: "none", padding: "14px 28px", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", transition: "background 0.3s", fontFamily: "'Inter', sans-serif", display: "inline-flex", alignItems: "center", gap: "10px" }}
                        onMouseEnter={e => (e.currentTarget.style.background = "#A07A38")}
                        onMouseLeave={e => (e.currentTarget.style.background = "#B8924A")}
                      >
                        Demander une soumission
                        <span style={{ fontSize: "14px", lineHeight: 1 }}>→</span>
                      </button>
                    </motion.div>
                  )}
                </motion.div>

                {/* Visual column */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  style={{ overflow: "hidden", minHeight: "420px", ...(isOdd ? { order: 1 } : { order: 2 }) }}
                >
                  {s.visual.kind === "photo"
                    ? <PhotoPanel v={s.visual} dark={s.dark} />
                    : <QuotePanel v={s.visual} dark={s.dark} />
                  }
                </motion.div>

              </div>
            </div>
          </section>
        );
      })}

      {/* ══ CTA FINAL ══ */}
      <section style={{ background: "#F8F4EE", padding: "7rem 1.5rem" }}>
        <div style={{ maxWidth: "1152px", margin: "0 auto" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ textAlign: "center" }}>
            <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", margin: "0 auto 2.5rem" }} />
            <motion.h2 variants={fadeUp} style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 1, color: "#0D0D0D" }}>
              Prêt à nous confier<br />vos vêtements ?
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: "rgba(13,13,13,0.55)", fontSize: "1.1rem", fontWeight: 300, marginTop: "1.5rem", marginBottom: "3rem", maxWidth: "28rem", marginLeft: "auto", marginRight: "auto", lineHeight: 1.7 }}>
              Aucun rendez-vous nécessaire. Présentez-vous simplement au Carrefour Saint-Georges.
            </motion.p>
            <motion.div variants={fadeUp} style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
              <button data-testid="services-final-deposer" onClick={() => setLocation("/deposer")} style={{ padding: "1rem 2.5rem", background: "#B8924A", color: "#ffffff", border: "none", fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", cursor: "pointer", transition: "background 0.3s" }}>
                Déposer un item
              </button>
              <button data-testid="services-final-accueil" onClick={() => setLocation("/")} style={{ padding: "1rem 2.5rem", background: "none", border: "1px solid rgba(13,13,13,0.2)", color: "#0D0D0D", fontSize: "13px", fontWeight: 400, letterSpacing: "0.08em", cursor: "pointer", transition: "border-color 0.3s" }}>
                Retour à l'accueil
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: "#0D0D0D", padding: "2.5rem 1.5rem", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "1152px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.25rem" }}>
          <div style={{ background: "white", borderRadius: "4px", padding: "6px 10px" }}>
            <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "28px", width: "auto", objectFit: "contain", display: "block" }} />
          </div>
          <p style={{ color: "rgba(255,255,255,0.22)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", textAlign: "center" }}>
            &copy; {new Date().getFullYear()} Nettoyeur du Carrefour
          </p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(184,146,74,0.45)", fontSize: "13px", fontStyle: "italic" }}>
            La propreté, notre signature.
          </p>
        </div>
      </footer>

    </div>
  );
}
