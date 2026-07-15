import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";
import workerImg from "@assets/IMG_0E3A321443D0-1_1783551010530.jpeg";
import customerImg from "@assets/IMG_E36884BFF013-1_1783551070654.jpeg";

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
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Nettoyeur+du+Carrefour,+8585+Bd+Lacroix,+Saint-Georges,+QC+G5Y+5L6";

export default function Deposer() {
  const [, setLocation] = useLocation();
  const scrollY = useScrollY();
  const isScrolled = scrollY > 40;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#F8F4EE", color: "#0D0D0D", minHeight: "100vh" }}>

      {/* ══ NAVBAR ══ */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-white shadow-sm" : "bg-[#F8F4EE]/95 backdrop-blur-sm"}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button data-testid="deposer-nav-logo" onClick={() => setLocation("/")} className="flex items-center gap-3 group">
            <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-10 w-auto object-contain" style={{ filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
          </button>
          <button
            data-testid="deposer-nav-back"
            onClick={() => setLocation("/")}
            className="text-sm text-[#0D0D0D]/55 hover:text-[#0D0D0D] transition-colors duration-300 flex items-center gap-2"
          >
            <span className="text-base">←</span>
            Retour à l'accueil
          </button>
        </div>
      </header>

      {/* ══ HERO — Titre épuré ══ */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mb-8" />
          <motion.p variants={fadeUp} className="text-[#B8924A] text-xs tracking-[0.35em] uppercase mb-5">
            Déposer un vêtement
          </motion.p>
          <motion.h1
            variants={fadeUp}
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.8rem, 6vw, 5rem)", lineHeight: 1.0 }}
          >
            Amenez-nous<br />vos vêtements.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-7 text-[#0D0D0D]/60 text-lg font-light leading-relaxed max-w-lg">
            Aucune prise de rendez-vous. Présentez-vous simplement à notre comptoir au Carrefour Saint-Georges, nos experts s'occupent du reste.
          </motion.p>
        </motion.div>
      </section>

      {/* ══ COMMENT ÇA FONCTIONNE ══ */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-14"
          >
            <motion.p variants={fadeUp} className="text-[#B8924A] text-xs tracking-[0.35em] uppercase mb-4">Comment ça fonctionne</motion.p>
            <motion.h2
              variants={fadeUp}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
            >
              Simple. Rapide. Impeccable.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E8E2D9]"
          >
            {[
              {
                n: "01",
                title: "Vous déposez",
                desc: "Apportez vos vêtements au comptoir. Notre équipe évalue chaque pièce et vous remet un reçu détaillé.",
              },
              {
                n: "02",
                title: "Nous traitons",
                desc: "Chaque vêtement reçoit le soin adapté à sa matière : nettoyage à sec, couture, imperméabilisation.",
              },
              {
                n: "03",
                title: "Vous récupérez",
                desc: "Vos pièces vous sont remises soigneusement pressées et emballées, prêtes à être portées.",
              },
            ].map((step) => (
              <motion.div
                key={step.n}
                data-testid={`step-${step.n}`}
                variants={fadeUp}
                className="bg-white p-8 md:p-10"
              >
                <span
                  className="block text-[#B8924A] mb-5"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 300 }}
                >
                  {step.n}
                </span>
                <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
                <p className="text-[#0D0D0D]/55 text-sm font-light leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ COUTURIERS SUR PLACE ══ */}
      <section className="py-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative order-2 lg:order-1 overflow-hidden"
            style={{ minHeight: "380px" }}
          >
            <img src={workerImg} alt="Couturières sur place" className="absolute inset-0 w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#F8F4EE]/10" />
          </motion.div>

          {/* Texte */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="bg-[#F8F4EE] flex flex-col justify-center px-10 lg:px-16 py-20 order-1 lg:order-2"
          >
            <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mb-8" />
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-[#0D0D0D] text-white px-4 py-2 mb-8 w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-[#B8924A] animate-pulse" />
              <span className="text-xs tracking-[0.25em] uppercase font-medium">Couturiers sur place</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1.1 }}
            >
              De la couture experte,<br />pendant vos heures d'ouverture.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#0D0D0D]/65 text-base font-light leading-relaxed mb-6">
              Nos couturiers sont présents sur place <strong className="font-medium text-[#0D0D0D]">toute la semaine, durant toutes nos heures d'ouverture.</strong> Ourlets, ajustements, réparations : chaque travail de couture est réalisé avec précision, sur place, sans sous-traitance.
            </motion.p>
            <motion.p variants={fadeUp} className="text-[#0D0D0D]/65 text-base font-light leading-relaxed mb-10">
              Pas besoin de prévoir, passez simplement nous voir avec votre vêtement.
            </motion.p>
            {/* Heures */}
            <motion.div variants={fadeUp} className="border-t border-[#0D0D0D]/10 pt-8 space-y-3">
              {[
                { day: "Lun – Mer", hours: "9h30 – 17h30" },
                { day: "Jeu – Ven", hours: "9h30 – 19h00" },
                { day: "Samedi", hours: "9h00 – 16h00" },
                { day: "Dimanche", hours: "Fermé" },
              ].map(({ day, hours }) => (
                <div key={day} className="flex justify-between items-center text-sm">
                  <span className="text-[#0D0D0D]/55 font-light">{day}</span>
                  <span className={`font-medium ${hours === "Fermé" ? "text-[#B8924A]" : "text-[#0D0D0D]"}`}>{hours}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══ LOCALISATION ══ */}
      <section className="bg-[#F0EBE2] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mb-8" />
              <motion.h2
                variants={fadeUp}
                className="text-[#0D0D0D] mb-6"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Où nous trouver
              </motion.h2>
              <motion.address variants={fadeUp} className="not-italic text-[#0D0D0D]/60 font-light text-base leading-relaxed mb-3">
                Carrefour Saint-Georges<br />
                Saint-Georges-de-Beauce, Québec
              </motion.address>
              <motion.a
                variants={fadeUp}
                href="tel:4182277443"
                data-testid="deposer-phone"
                className="block text-[#0D0D0D]/80 hover:text-[#B8924A] transition-colors duration-300 mb-8"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 300 }}
              >
                (418) 227-7443
              </motion.a>
              <motion.a
                variants={fadeUp}
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="deposer-map-link"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#B8924A] text-white text-sm font-medium tracking-wide hover:bg-[#A07A38] transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                Voir sur Google Maps
              </motion.a>
            </motion.div>

            {/* Info card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/70 border border-[#0D0D0D]/08 p-8 md:p-10"
            >
              <p className="text-[#B8924A] text-[10px] tracking-[0.35em] uppercase mb-6">À votre arrivée</p>
              <ul className="space-y-5">
                {[
                  "Présentez-vous directement au comptoir, aucun rendez-vous nécessaire.",
                  "Nos conseillers évaluent chaque pièce et vous informent des délais",
                  "Couturiers disponibles sur place pour vos travaux immédiats",
                  "Reçu détaillé remis à chaque dépôt",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-[#0D0D0D]/65 text-sm font-light leading-relaxed">
                    <span className="text-[#B8924A] mt-0.5 shrink-0">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="bg-[#EDE8DF] border-t border-[#0D0D0D]/06 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-9 w-auto object-contain" style={{ filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
          <p className="text-[#0D0D0D]/35 text-xs tracking-widest text-center font-light uppercase">
            &copy; {new Date().getFullYear()} Nettoyeur du Carrefour
          </p>
          <p className="text-[#B8924A]/70 text-xs italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            La propreté, notre signature.
          </p>
        </div>
      </footer>

    </div>
  );
}
