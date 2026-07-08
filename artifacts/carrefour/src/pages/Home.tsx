import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";
import storefrontImg from "@assets/IMG_373156D7A3C4-1_1783551036326.jpeg";
import workerImg from "@assets/IMG_0E3A321443D0-1_1783551010530.jpeg";
import customerImg from "@assets/IMG_E36884BFF013-1_1783551070654.jpeg";
import bagImg from "@assets/IMG_3C147871A9A8-1_1783551016439.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

export default function Home() {
  const scrollY = useScrollY();
  const isScrolled = scrollY > 60;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#F8F4EE] text-[#0D0D0D] overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── NAVBAR ── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled
            ? "bg-[#F8F4EE]/95 backdrop-blur-md border-b border-[#0D0D0D]/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-8 py-5 flex items-center justify-between">
          <button data-testid="nav-logo" onClick={() => scrollTo("hero")} className="relative z-10">
            <img
              src={logoImg}
              alt="Nettoyeur du Carrefour"
              className={`object-contain transition-all duration-700 ${isScrolled ? "h-9" : "h-0 opacity-0 pointer-events-none"}`}
            />
          </button>
          <div
            className={`absolute left-1/2 -translate-x-1/2 transition-all duration-700 ${
              isScrolled ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <span
              className="text-xs tracking-[0.3em] uppercase font-medium"
              style={{ color: isScrolled ? "#0D0D0D" : "white" }}
            >
              Saint-Georges-de-Beauce
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["expertise", "services", "boutique", "contact"].map((s) => (
              <button
                key={s}
                data-testid={`nav-${s}`}
                onClick={() => scrollTo(s)}
                className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
                  isScrolled ? "text-[#0D0D0D]/70 hover:text-[#0D0D0D]" : "text-white/80 hover:text-white"
                }`}
              >
                {s === "expertise" ? "Expertise" : s === "services" ? "Services" : s === "boutique" ? "Boutique" : "Contact"}
              </button>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* ── HERO — Photo plein-écran, texte superposé ── */}
      <section id="hero" className="relative h-screen w-full overflow-hidden">
        <div
          className="absolute inset-0 scale-110"
          style={{ transform: `scale(1.1) translateY(${scrollY * 0.08}px)` }}
        >
          <img src={storefrontImg} alt="" className="w-full h-full object-cover object-center" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/70" />

        <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white/60 text-xs tracking-[0.4em] uppercase mb-8 font-medium"
          >
            Nettoyeur du Carrefour
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-white text-6xl md:text-8xl lg:text-[10rem] leading-[0.88] tracking-tight mb-10 max-w-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
          >
            La propreté,<br />
            <span className="italic">notre signature.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-col items-center gap-5"
          >
            <p className="text-white/50 text-sm tracking-widest font-light uppercase">
              Saint-Georges-de-Beauce, Québec
            </p>
            <button
              data-testid="hero-cta"
              onClick={() => scrollTo("services")}
              className="mt-2 px-12 py-4 border border-white/30 text-white text-xs tracking-[0.3em] uppercase hover:bg-white hover:text-[#0D0D0D] transition-all duration-500"
            >
              Découvrir nos services
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-[10px] tracking-[0.3em] uppercase">Défiler</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-10 bg-white/30"
          />
        </div>
      </section>

      {/* ── MANIFESTE ── */}
      <section className="bg-[#0D0D0D] py-32 px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div variants={fadeIn} className="w-16 h-px bg-[#B8924A] mx-auto mb-12" />
          <motion.p
            variants={fadeUp}
            className="text-white/90 text-2xl md:text-4xl leading-snug font-light italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            "Chaque vêtement qui nous est confié est traité comme une œuvre à préserver — avec soin, discrétion, et une exigence que nous n'avons jamais abaissée."
          </motion.p>
          <motion.div variants={fadeIn} className="w-16 h-px bg-[#B8924A] mx-auto mt-12" />
        </motion.div>
      </section>

      {/* ── EXPERTISE — Photo 60% gauche, texte à droite ── */}
      <section id="expertise" className="relative min-h-screen flex overflow-hidden bg-[#F8F4EE]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="w-full lg:w-[58%] h-[50vh] lg:h-auto relative flex-shrink-0"
        >
          <img
            src={workerImg}
            alt="Notre expertise"
            className="w-full h-full object-cover object-center"
            style={{ minHeight: "500px" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#F8F4EE]/30 hidden lg:block" />
        </motion.div>

        <div className="flex-1 flex items-center px-10 lg:px-16 py-20 lg:py-0">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="max-w-md"
          >
            <motion.div variants={fadeIn} className="w-10 h-px bg-[#B8924A] mb-8" />
            <motion.h2
              variants={fadeUp}
              className="text-4xl md:text-5xl lg:text-6xl leading-tight mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              L'artisanat<br />derrière<br />chaque fibre.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#0D0D0D]/65 text-base font-light leading-relaxed mb-6">
              Ce n'est pas seulement du nettoyage. C'est une restauration minutieuse de ce que vous portez avec fierté. Chaque pièce confiée à notre atelier est inspectée, traitée et pressée avec une attention obsessionnelle aux détails.
            </motion.p>
            <motion.p variants={fadeUp} className="text-[#0D0D0D]/65 text-base font-light leading-relaxed">
              Nos artisans connaissent le langage des tissus — des laines les plus délicates aux cuirs les plus robustes.
            </motion.p>
            <motion.div variants={fadeIn} className="mt-10 flex items-center gap-4">
              <div className="w-10 h-px bg-[#B8924A]" />
              <span className="text-[#B8924A] text-xs tracking-[0.25em] uppercase">Depuis Saint-Georges-de-Beauce</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES — Dark, liste numérotée architecturale ── */}
      <section id="services" className="bg-[#111] py-28 px-8">
        <div className="max-w-screen-xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-20"
          >
            <motion.div variants={fadeIn} className="w-10 h-px bg-[#B8924A] mb-8" />
            <motion.h2
              variants={fadeUp}
              className="text-white text-4xl md:text-6xl"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
            >
              Nos services
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="space-y-0"
          >
            {[
              { n: "01", title: "Nettoyage à sec", desc: "Le soin par excellence pour vos costumes, robes et textiles délicats." },
              { n: "02", title: "Vêtements de travail", desc: "Propreté impeccable pour les professionnels. Rigueur et régularité garanties." },
              { n: "03", title: "Uniformes d'entreprise", desc: "L'image de votre équipe, entretenue avec soin et cohérence." },
              { n: "04", title: "Retouches & couture", desc: "Nos couturières ajustent, réparent et perfectionnent pour un tombé parfait." },
              { n: "05", title: "Imperméabilisation", desc: "Traitement de protection avancé pour vos manteaux et vêtements d'extérieur." },
              { n: "06", title: "Cuir & daim", desc: "Expertise rare pour nourrir, nettoyer et raviver vos pièces les plus précieuses." },
            ].map((s) => (
              <motion.div
                key={s.n}
                data-testid={`service-${s.n}`}
                variants={fadeUp}
                className="group border-t border-white/10 py-7 md:py-9 flex items-start md:items-center justify-between gap-8 cursor-default hover:border-[#B8924A]/40 transition-colors duration-500"
              >
                <div className="flex items-start md:items-center gap-6 md:gap-12 flex-1">
                  <span
                    className="text-[#B8924A] text-sm tracking-widest shrink-0 mt-1 md:mt-0"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {s.n}
                  </span>
                  <h3
                    className="text-white text-xl md:text-3xl group-hover:text-[#B8924A] transition-colors duration-500"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
                  >
                    {s.title}
                  </h3>
                </div>
                <p className="text-white/40 text-sm font-light max-w-xs hidden md:block text-right">{s.desc}</p>
                <div className="w-6 h-px bg-white/20 group-hover:bg-[#B8924A] group-hover:w-10 transition-all duration-500 shrink-0" />
              </motion.div>
            ))}
            <div className="border-t border-white/10" />
          </motion.div>
        </div>
      </section>

      {/* ── BOUTIQUE — Photo plein-écran avec texte en surimpression ── */}
      <section id="boutique" className="relative h-[90vh] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ transform: `translateY(${(scrollY - 2000) * 0.06}px)` }}
        >
          <img src={customerImg} alt="L'expérience boutique" className="w-full h-full object-cover object-top" style={{ minHeight: "110%" }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

        <div className="relative h-full flex items-end">
          <div className="max-w-screen-xl mx-auto px-8 md:px-16 pb-20 w-full">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeIn} className="w-10 h-px bg-[#B8924A] mb-6" />
              <motion.h2
                variants={fadeUp}
                className="text-white text-5xl md:text-7xl lg:text-8xl leading-none mb-6 max-w-2xl"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
              >
                L'expérience<br />en boutique.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/70 text-base md:text-lg font-light max-w-md leading-relaxed">
                Poussez les portes de notre boutique au Carrefour Saint-Georges. Un accueil chaleureux, un conseil expert, et le parfum rassurant du linge propre.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SAC / PACKAGING — Split asymétrique ── */}
      <section className="flex flex-col-reverse lg:flex-row min-h-[70vh] overflow-hidden">
        <div className="flex-1 bg-[#0D0D0D] flex items-center px-10 lg:px-20 py-20 lg:py-0">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="max-w-sm"
          >
            <motion.div variants={fadeIn} className="w-10 h-px bg-[#B8924A] mb-8" />
            <motion.h2
              variants={fadeUp}
              className="text-white text-4xl md:text-5xl leading-tight mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
            >
              Le souci du détail,<br />jusqu'à l'emballage.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/55 text-base font-light leading-relaxed">
              L'excellence de notre service se prolonge dans la présentation. Vos vêtements vous reviennent soigneusement emballés, préservant leur pressage parfait jusqu'à votre domicile.
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="w-full lg:w-[55%] h-[60vw] lg:h-auto relative"
          style={{ minHeight: "400px" }}
        >
          <img src={bagImg} alt="Sac Nettoyeur du Carrefour" className="w-full h-full object-cover object-center" />
        </motion.div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="relative overflow-hidden bg-[#F8F4EE]">
        <div className="absolute right-0 top-0 w-[45%] h-full hidden lg:block opacity-10">
          <img src={storefrontImg} alt="" className="w-full h-full object-cover" />
        </div>

        <div className="relative max-w-screen-xl mx-auto px-8 md:px-16 py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-2xl"
          >
            <motion.div variants={fadeIn} className="w-10 h-px bg-[#B8924A] mb-10" />
            <motion.h2
              variants={fadeUp}
              className="text-5xl md:text-6xl mb-20"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
            >
              Rendez-nous visite
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-16">
              <motion.div variants={stagger}>
                <motion.div variants={fadeUp} className="mb-8">
                  <span className="text-[#B8924A] text-[10px] tracking-[0.3em] uppercase block mb-3">Adresse</span>
                  <p className="text-[#0D0D0D]/80 font-light text-lg leading-relaxed">
                    Carrefour Saint-Georges<br />
                    Saint-Georges-de-Beauce, QC
                  </p>
                </motion.div>
                <motion.div variants={fadeUp}>
                  <span className="text-[#B8924A] text-[10px] tracking-[0.3em] uppercase block mb-3">Téléphone</span>
                  <a
                    href="tel:4182277443"
                    data-testid="contact-phone"
                    className="text-[#0D0D0D] text-2xl font-light hover:text-[#B8924A] transition-colors duration-300"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    (418) 227-7443
                  </a>
                </motion.div>
              </motion.div>

              <motion.div variants={stagger}>
                <span className="text-[#B8924A] text-[10px] tracking-[0.3em] uppercase block mb-6">Heures d'ouverture</span>
                {[
                  ["Lundi au Vendredi", "8h30 – 17h30"],
                  ["Samedi", "9h00 – 14h00"],
                  ["Dimanche", "Fermé"],
                ].map(([day, hours]) => (
                  <motion.div
                    key={day}
                    variants={fadeUp}
                    className="flex justify-between py-4 border-b border-[#0D0D0D]/10 last:border-0"
                  >
                    <span className="font-light text-[#0D0D0D]/70">{day}</span>
                    <span
                      className={`font-light ${hours === "Fermé" ? "text-[#B8924A]" : "text-[#0D0D0D]"}`}
                      style={hours !== "Fermé" ? { fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" } : {}}
                    >
                      {hours}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0D0D0D] py-14 px-8">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-10 object-contain brightness-0 invert opacity-70" />
          <div className="text-white/30 text-xs tracking-widest text-center md:text-right font-light uppercase">
            <p>&copy; {new Date().getFullYear()} Nettoyeur du Carrefour</p>
            <p className="mt-1 text-[#B8924A]/60">La propreté, notre signature.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
