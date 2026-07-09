import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";
import workerImg from "@assets/IMG_0E3A321443D0-1_1783551010530.jpeg";
import customerImg from "@assets/IMG_E36884BFF013-1_1783551070654.jpeg";
import storefrontImg from "@assets/IMG_373156D7A3C4-1_1783551036326.jpeg";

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
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.11 } } };

const SERVICES = [
  {
    slug: "nettoyage-sec",
    num: "01",
    title: "Nettoyage à sec",
    headline: "Le soin ultime pour vos pièces les plus précieuses.",
    intro:
      "Le nettoyage à sec est bien plus qu'une simple alternative à la machine. C'est la méthode de référence pour tout vêtement délicat, structuré ou de valeur — un procédé chimique précis qui dissout les impuretés sans jamais altérer la forme, la couleur ou la texture du tissu.",
    detail:
      "Chez Nettoyeur du Carrefour, chaque pièce reçue est d'abord inspectée individuellement : type de fibre, taches identifiées, finitions fragiles, ornements. Le traitement est ensuite adapté en conséquence. Rien n'est générique ici.",
    points: [
      "Costumes, vestons, pantalons structurés",
      "Robes de soirée et tenues formelles",
      "Manteaux, pardessus et vestes de laine",
      "Soie, cachemire, lin délicat",
      "Vêtements avec broderies ou ornements",
    ],
    photo: workerImg,
    photoAlt: "Traitement de vêtements délicats",
    dark: false,
  },
  {
    slug: "vetements-travail",
    num: "02",
    title: "Vêtements de travail",
    headline: "La propreté professionnelle, sans compromis.",
    intro:
      "Vos tenues de travail en prennent plus que n'importe quel autre vêtement. Huile, poussière, sueur, odeurs — elles affrontent tout. Notre service d'entretien pour vêtements professionnels leur redonne une apparence impeccable, à chaque nettoyage.",
    detail:
      "Nous travaillons avec des particuliers comme avec des équipes entières. Notre processus garantit une propreté uniforme, des tenues présentables et une durabilité prolongée — parce que bien entretenir ses vêtements de travail, c'est aussi une économie sur le long terme.",
    points: [
      "Pantalons et chemises de travail",
      "Vêtements de chantier et d'atelier",
      "Tenues de cuisine et d'hôtellerie",
      "Salopettes et combinaisons",
      "Vestes de métier et blouses",
    ],
    photo: storefrontImg,
    photoAlt: "Entretien de vêtements professionnels",
    dark: true,
  },
  {
    slug: "uniformes",
    num: "03",
    title: "Uniformes d'entreprise",
    headline: "L'image de votre équipe, entretenue avec rigueur.",
    intro:
      "L'uniforme est l'ambassadeur silencieux de votre entreprise. Un col froissé, une tache visible ou une couleur fanée envoie le mauvais message. Notre service dédié aux entreprises assure que chaque membre de votre équipe se présente impeccablement, à chaque fois.",
    detail:
      "Nous proposons des ententes adaptées aux entreprises : collectes régulières, délais convenus, traitement standardisé pour une cohérence parfaite entre les tenues. Contactez-nous pour discuter d'un forfait sur mesure.",
    points: [
      "Uniformes de vente au détail",
      "Tenues d'hôtels et de restaurants",
      "Vêtements de santé et de soins",
      "Vestes et chemises corporatives",
      "Pantalons et jupes uniformisés",
    ],
    photo: customerImg,
    photoAlt: "Service aux entreprises",
    dark: false,
  },
  {
    slug: "retouches",
    num: "04",
    title: "Retouches & couture",
    headline: "Parce que le tombé parfait ne s'improvise pas.",
    intro:
      "Un vêtement bien coupé est un vêtement qui vous va. Nos couturières, présentes sur place toutes les heures d'ouverture, réalisent des ajustements chirurgicaux pour que chaque pièce épouse parfaitement votre silhouette — sans sous-traitance, sans délai inutile.",
    detail:
      "De l'ourlet express au remodelage complet d'un costume, nos expertes maîtrisent toutes les interventions. Apportez-nous le vêtement, expliquez ce que vous souhaitez, et nous vous conseillons sur les modifications possibles avant toute action.",
    points: [
      "Ourlets de pantalons, jupes et robes",
      "Retrait ou ajout de matière (cintrage, élargissement)",
      "Remplacement de fermetures éclair et boutons",
      "Réparation de déchirures et accrocs",
      "Retouches sur mesure de costumes",
    ],
    photo: workerImg,
    photoAlt: "Couturières expertes sur place",
    dark: true,
  },
  {
    slug: "impermeabilisation",
    num: "05",
    title: "Imperméabilisation",
    headline: "Protégez ce qui vous protège.",
    intro:
      "Avec le temps, les vêtements d'extérieur perdent leur capacité à repousser l'eau. Le traitement imperméabilisant restaure et renforce cette protection — sans alourdir le tissu, sans en altérer le toucher, sans changer l'apparence.",
    detail:
      "Notre traitement s'applique après le nettoyage, sur des fibres propres, pour une adhérence maximale. Le résultat est une barrière durable contre la pluie, la neige légère et les taches liquides — idéal avant la saison froide.",
    points: [
      "Manteaux d'hiver et imperméables",
      "Parkas et vestes de randonnée",
      "Vêtements de sport et d'extérieur",
      "Bottes et chaussures en tissu",
      "Sacs et accessoires textiles",
    ],
    photo: storefrontImg,
    photoAlt: "Protection imperméabilisante",
    dark: false,
  },
  {
    slug: "cuir-daim",
    num: "06",
    title: "Cuir & daim",
    headline: "Une expertise rare pour des matières d'exception.",
    intro:
      "Le cuir et le daim sont parmi les matières les plus nobles — et les plus exigeantes. Un mauvais nettoyage peut les assécher, les déformer ou les tacher irrémédiablement. Notre savoir-faire spécialisé garantit un résultat qui respecte et revitalise ces matières d'exception.",
    detail:
      "Nous utilisons des produits spécifiquement formulés pour les cuirs et les daims — nettoyants doux, nourrissants adaptés, protecteurs de surface. Chaque pièce est traitée à la main, avec la patience que ces matières exigent.",
    points: [
      "Vestes et manteaux en cuir",
      "Chaussures et bottes en cuir",
      "Sacs à main et accessoires",
      "Vêtements en daim et nubuck",
      "Articles de luxe et de collection",
    ],
    photo: customerImg,
    photoAlt: "Traitement cuir et daim",
    dark: true,
  },
];

export default function Services() {
  const [, setLocation] = useLocation();
  const scrollY = useScrollY();
  const isScrolled = scrollY > 40;
  const [activeSlug, setActiveSlug] = useState(SERVICES[0].slug);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // Scroll to anchor on mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 400);
    }
  }, []);

  // Track which section is visible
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
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#F8F4EE", color: "#0D0D0D" }}>

      {/* ══ NAVBAR ══ */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-white shadow-sm" : "bg-[#0D0D0D]/90 backdrop-blur-md"}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <button data-testid="services-nav-logo" onClick={() => setLocation("/")} className="shrink-0">
            <div className="bg-white rounded px-2 py-1.5">
              <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-8 w-auto object-contain" />
            </div>
          </button>

          {/* Pill nav — visible once scrolled */}
          <nav className={`hidden md:flex items-center gap-1 transition-all duration-500 ${isScrolled ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            {SERVICES.map((s) => (
              <button
                key={s.slug}
                onClick={() => scrollToService(s.slug)}
                className={`px-3 py-1.5 text-[11px] tracking-[0.15em] uppercase transition-all duration-300 ${
                  activeSlug === s.slug
                    ? "bg-[#0D0D0D] text-white"
                    : "text-[#0D0D0D]/50 hover:text-[#0D0D0D]"
                }`}
              >
                {s.title.split(" ")[0]}
              </button>
            ))}
          </nav>

          <button
            data-testid="services-nav-back"
            onClick={() => setLocation("/")}
            className={`shrink-0 text-sm flex items-center gap-2 transition-colors duration-300 ${isScrolled ? "text-[#0D0D0D]/55 hover:text-[#0D0D0D]" : "text-white/60 hover:text-white"}`}
          >
            <span>←</span> Accueil
          </button>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section className="relative bg-[#0D0D0D] pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-8">
          <img src={storefrontImg} alt="" className="w-full h-full object-cover" style={{ opacity: 0.08 }} />
        </div>
        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mb-10" />
            <motion.p variants={fadeUp} className="text-[#B8924A] text-xs tracking-[0.4em] uppercase mb-6">
              Nettoyeur du Carrefour
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-white max-w-3xl"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.95 }}
            >
              Chaque service,<br /><em>pensé pour durer.</em>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-lg font-light mt-8 max-w-xl leading-relaxed">
              Six expertises distinctes, une seule exigence — rendre à vos vêtements toute leur noblesse.
            </motion.p>

            {/* Service quick links */}
            <motion.div variants={fadeUp} className="mt-14 flex flex-wrap gap-3">
              {SERVICES.map((s) => (
                <button
                  key={s.slug}
                  onClick={() => scrollToService(s.slug)}
                  className="px-5 py-2.5 border border-white/35 text-white/80 text-xs tracking-[0.2em] uppercase hover:border-[#B8924A] hover:text-[#B8924A] transition-all duration-300"
                >
                  {s.title}
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══ SERVICE SECTIONS ══ */}
      {SERVICES.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={s.dark ? "bg-[#111]" : "bg-white"}
          style={{ scrollMarginTop: "80px" }}
        >
          <div className={`max-w-6xl mx-auto px-6 ${i % 2 === 0 ? "" : ""}`}>
            <div className={`grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[580px] ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}>

              {/* Text side */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={stagger}
                className={`flex flex-col justify-center py-20 ${i % 2 !== 0 ? "lg:pl-16 lg:col-start-2" : "lg:pr-16"}`}
              >
                <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
                  <span
                    className="text-[#B8924A]"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", letterSpacing: "0.2em" }}
                  >
                    {s.num}
                  </span>
                  <div className="flex-1 h-px bg-[#B8924A]/30" />
                </motion.div>

                <motion.h2
                  variants={fadeUp}
                  className={s.dark ? "text-white" : "text-[#0D0D0D]"}
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1.05 }}
                >
                  {s.title}
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  className={`mt-3 mb-6 text-base font-light italic ${s.dark ? "text-[#B8924A]" : "text-[#B8924A]"}`}
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem" }}
                >
                  {s.headline}
                </motion.p>

                <motion.p variants={fadeUp} className={`text-base font-light leading-relaxed mb-4 ${s.dark ? "text-white/60" : "text-[#0D0D0D]/60"}`}>
                  {s.intro}
                </motion.p>
                <motion.p variants={fadeUp} className={`text-base font-light leading-relaxed mb-8 ${s.dark ? "text-white/55" : "text-[#0D0D0D]/55"}`}>
                  {s.detail}
                </motion.p>

                {/* Points */}
                <motion.ul variants={stagger} className="space-y-2.5 mb-10">
                  {s.points.map((p) => (
                    <motion.li
                      key={p}
                      variants={fadeUp}
                      className={`flex items-start gap-3 text-sm font-light ${s.dark ? "text-white/55" : "text-[#0D0D0D]/55"}`}
                    >
                      <span className="text-[#B8924A] mt-0.5 shrink-0 text-xs">→</span>
                      {p}
                    </motion.li>
                  ))}
                </motion.ul>

                <motion.button
                  variants={fadeUp}
                  data-testid={`services-deposer-${s.slug}`}
                  onClick={() => setLocation("/deposer")}
                  className={`group w-fit flex items-center gap-4 text-xs tracking-[0.3em] uppercase font-light transition-all duration-500 ${
                    s.dark ? "text-[#B8924A]" : "text-[#0D0D0D]"
                  }`}
                >
                  <span className={`flex-1 h-px transition-all duration-500 group-hover:w-10 ${s.dark ? "bg-[#B8924A]/40 w-8 group-hover:bg-[#B8924A]" : "bg-[#0D0D0D]/25 w-8 group-hover:bg-[#0D0D0D]"}`} />
                  Déposer cet article
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5 text-sm">→</span>
                </motion.button>
              </motion.div>

              {/* Photo side */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className={`relative overflow-hidden ${i % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""}`}
                style={{ minHeight: "420px" }}
              >
                <img
                  src={s.photo}
                  alt={s.photoAlt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Overlay badge */}
                <div className="absolute bottom-6 left-6">
                  <div className="bg-black/70 backdrop-blur-sm px-4 py-2">
                    <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase">{s.title}</span>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>
      ))}

      {/* ══ CTA FINAL ══ */}
      <section className="bg-[#F8F4EE] py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mx-auto mb-10" />
            <motion.h2
              variants={fadeUp}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 1 }}
            >
              Prêt à nous confier<br />vos vêtements ?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#0D0D0D]/55 text-lg font-light mt-6 mb-12 max-w-md mx-auto">
              Aucun rendez-vous nécessaire. Présentez-vous simplement au Carrefour Saint-Georges.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
              <button
                data-testid="services-final-deposer"
                onClick={() => setLocation("/deposer")}
                className="px-10 py-4 bg-[#B8924A] text-white text-sm font-semibold tracking-wide hover:bg-[#A07A38] transition-colors duration-300"
              >
                Déposer un item
              </button>
              <button
                data-testid="services-final-accueil"
                onClick={() => setLocation("/")}
                className="px-10 py-4 border border-[#0D0D0D]/20 text-[#0D0D0D] text-sm font-medium tracking-wide hover:border-[#0D0D0D] transition-colors duration-300"
              >
                Retour à l'accueil
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="bg-[#0D0D0D] py-10 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="bg-white rounded px-3 py-2">
            <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-7 w-auto object-contain" />
          </div>
          <p className="text-white/25 text-xs tracking-widest text-center font-light uppercase">
            &copy; {new Date().getFullYear()} Nettoyeur du Carrefour
          </p>
          <p className="text-[#B8924A]/50 text-xs italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            La propreté, notre signature.
          </p>
        </div>
      </footer>

    </div>
  );
}
