import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLocation } from "wouter";

import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";
import storefrontImg from "@assets/IMG_373156D7A3C4-1_1783551036326.jpeg";
import workerImg from "@assets/IMG_0E3A321443D0-1_1783551010530.jpeg";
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

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const duration = 1400;
    const startTime = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(ease * end));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end]);
  const formatted = val >= 1000
    ? Math.floor(val / 1000) + "\u00A0" + String(val % 1000).padStart(3, "0")
    : String(val);
  return <span ref={ref}>{formatted}{suffix}</span>;
}

function CursorFollower() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onMove = (e: MouseEvent) => { setPos({ x: e.clientX, y: e.clientY }); setVisible(true); };
    const onLeave = () => setVisible(false);
    const onEnterEl = () => setHovered(true);
    const onLeaveEl = () => setHovered(false);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.querySelectorAll("button, a").forEach(el => {
      el.addEventListener("mouseenter", onEnterEl);
      el.addEventListener("mouseleave", onLeaveEl);
    });
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  return (
    <>
      <motion.div
        animate={{ x: pos.x - 4, y: pos.y - 4, opacity: visible ? 1 : 0, scale: hovered ? 0 : 1 }}
        transition={{ type: "spring", damping: 40, stiffness: 400, mass: 0.3 }}
        style={{ position: "fixed", top: 0, left: 0, width: 8, height: 8, borderRadius: "50%", background: "#B8924A", pointerEvents: "none", zIndex: 9999 }}
      />
      <motion.div
        animate={{ x: pos.x - 18, y: pos.y - 18, opacity: visible ? 1 : 0, scale: hovered ? 1.6 : 1 }}
        transition={{ type: "spring", damping: 28, stiffness: 160, mass: 0.6 }}
        style={{ position: "fixed", top: 0, left: 0, width: 36, height: 36, borderRadius: "50%", border: "1px solid rgba(184,146,74,0.45)", pointerEvents: "none", zIndex: 9998 }}
      />
    </>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Home() {
  const scrollY = useScrollY();
  const isScrolled = scrollY > 60;
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [maxScroll, setMaxScroll] = useState(1);
  useEffect(() => {
    const update = () => setMaxScroll(document.body.scrollHeight - window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const scrollProgress = scrollY / Math.max(maxScroll, 1);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", color: "#0D0D0D" }}>
      {/* ── Scroll progress bar ── */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: "2px", zIndex: 200, background: "rgba(0,0,0,0.06)" }}>
        <motion.div
          style={{ height: "100%", background: "#B8924A", transformOrigin: "left", scaleX: scrollProgress }}
        />
      </div>

      {/* ══ NAVBAR ══ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-white shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          {/* Logo */}
          <button data-testid="nav-logo" onClick={() => scrollTo("hero")} className="shrink-0">
            <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-12 w-auto object-contain" style={{ filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
          </button>

          {/* Nav links — desktop only */}
          <nav className="hidden md:flex items-center gap-7">
            {[
              { id: "services", label: "Services" },
              { id: "expertise", label: "Notre expertise" },
              { id: "contact", label: "Nous joindre" },
            ].map(({ id, label }) => (
              <button
                key={id}
                data-testid={`nav-${id}`}
                onClick={() => scrollTo(id)}
                className={`nav-link-underline text-sm font-medium transition-colors duration-300 ${
                  isScrolled ? "text-[#0D0D0D]/70 hover:text-[#0D0D0D]" : "text-white/80 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
            <button
              data-testid="nav-entreprises"
              onClick={() => setLocation("/soumission")}
              className={`nav-link-underline text-sm font-medium transition-colors duration-300 ${
                isScrolled ? "text-[#B8924A] hover:text-[#A07A38]" : "text-[#B8924A] hover:text-[#D4A85C]"
              }`}
            >
              Entreprises
            </button>
          </nav>

          {/* CTA — desktop */}
          <button
            data-testid="nav-contact"
            onClick={() => scrollTo("contact")}
            className="hidden md:block shrink-0 px-5 py-2.5 bg-[#0D0D0D] text-white text-sm font-medium hover:bg-[#B8924A] transition-colors duration-300"
          >
            Nous joindre
          </button>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden shrink-0 flex flex-col justify-center items-center w-10 h-10 gap-[5px]"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Menu"
          >
            <span style={{ display: "block", width: "22px", height: "1.5px", background: isScrolled ? "#0D0D0D" : "#ffffff", transition: "background 0.3s" }} />
            <span style={{ display: "block", width: "16px", height: "1.5px", background: isScrolled ? "#0D0D0D" : "#ffffff", transition: "background 0.3s" }} />
            <span style={{ display: "block", width: "22px", height: "1.5px", background: isScrolled ? "#0D0D0D" : "#ffffff", transition: "background 0.3s" }} />
          </button>
        </div>
      </header>

      {/* ── MOBILE MENU OVERLAY ── */}
      {mobileMenuOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 200, background: "#FAF8F5", display: "flex", flexDirection: "column" }}
          onClick={e => { if (e.target === e.currentTarget) setMobileMenuOpen(false); }}
        >
          {/* Top bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 1.5rem", borderBottom: "1px solid rgba(13,13,13,0.07)" }}>
            <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "34px", width: "auto", objectFit: "contain", display: "block", filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
            <button
              onClick={() => setMobileMenuOpen(false)}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "24px", color: "rgba(13,13,13,0.5)", lineHeight: 1, padding: "4px 8px" }}
              aria-label="Fermer"
            >
              ×
            </button>
          </div>

          {/* Nav items */}
          <nav style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "2rem 2rem" }}>
            <div style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2.5rem" }} />
            {[
              { label: "Services", action: () => { setMobileMenuOpen(false); setTimeout(() => scrollTo("services"), 100); } },
              { label: "Notre expertise", action: () => { setMobileMenuOpen(false); setTimeout(() => scrollTo("expertise"), 100); } },
              { label: "Nous joindre", action: () => { setMobileMenuOpen(false); setTimeout(() => scrollTo("contact"), 100); } },
            ].map((item, i) => (
              <button
                key={item.label}
                onClick={item.action}
                style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: "1.25rem 0", borderBottom: "1px solid rgba(13,13,13,0.06)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1.75rem, 6vw, 2.5rem)", color: "#0D0D0D", display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                {item.label}
                <span style={{ color: "#B8924A", fontSize: "1.25rem", fontFamily: "'Inter', sans-serif" }}>→</span>
              </button>
            ))}
            <button
              onClick={() => { setMobileMenuOpen(false); setLocation("/soumission"); }}
              style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: "1.25rem 0", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1.75rem, 6vw, 2.5rem)", color: "#B8924A", display: "flex", justifyContent: "space-between", alignItems: "center" }}
            >
              Entreprises
              <span style={{ fontSize: "1.25rem", fontFamily: "'Inter', sans-serif" }}>→</span>
            </button>
          </nav>

          {/* Bottom CTA */}
          <div style={{ padding: "1.5rem 2rem 2.5rem" }}>
            <button
              onClick={() => { setMobileMenuOpen(false); setTimeout(() => scrollTo("contact"), 100); }}
              style={{ width: "100%", background: "#0D0D0D", color: "#fff", border: "none", padding: "16px", fontSize: "12px", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}
            >
              Nous joindre
            </button>
          </div>
        </div>
      )}

      {/* ══ HERO ══ */}
      <section id="hero" className="relative h-screen overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ transform: `translateY(${scrollY * 0.08}px)`, scale: 1.1 }}
        >
          <img src={storefrontImg} alt="Boutique Nettoyeur du Carrefour" className="w-full h-full object-cover" fetchPriority="high" decoding="async" />
        </div>
        {/* Dark overlay — slightly reduced so the glass "transmits" more light */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/48 to-black/78" />

        {/* ── GLASS PANE ── subtle frosted window between viewer and store ── */}

        {/* 1 — Glass surface: micro-blur + slight brightness lift */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backdropFilter: "blur(0.4px) brightness(1.05) saturate(0.96)",
            background: "rgba(200,215,230,0.03)",
            zIndex: 1,
          }}
        />

        {/* 2 — Primary reflection sweep (upper-left to lower-right) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(
              116deg,
              transparent 20%,
              transparent 31%,
              rgba(255,255,255,0.03)  34%,
              rgba(255,255,255,0.095) 36%,
              rgba(255,255,255,0.14)  37.5%,
              rgba(255,255,255,0.095) 39%,
              rgba(255,255,255,0.03)  42%,
              transparent 45%
            )`,
            zIndex: 1,
          }}
        />

        {/* 3 — Secondary faint reflection (mid-right) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(
              116deg,
              transparent 58%,
              transparent 62%,
              rgba(255,255,255,0.02) 63.5%,
              rgba(255,255,255,0.05) 64.5%,
              rgba(255,255,255,0.02) 65.5%,
              transparent 67%
            )`,
            zIndex: 1,
          }}
        />

        {/* 4 — Top edge highlight: glass thickness catching light */}
        <div
          className="absolute top-0 left-0 right-0 pointer-events-none"
          style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 12%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0.18) 88%, transparent 100%)",
            zIndex: 1,
          }}
        />

        {/* Bottom fade: hero dissolves into the white services section */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{ height: "28px", background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.55))", zIndex: 1 }}
        />

        <div className="relative h-full flex flex-col items-center justify-center text-center px-6" style={{ zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-4"
          >
            <span className="text-white/60 text-xs tracking-[0.4em] uppercase">Saint-Georges-de-Beauce · Depuis 1994</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-white max-w-4xl mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(3rem, 8vw, 7rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.01em",
            }}
          >
            La propreté,<br />
            <em>notre signature.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="text-white/70 text-base md:text-lg font-light max-w-md mb-10"
          >
            Nettoyage à sec, entretien de vêtements et couture. Un service expert au cœur de la Beauce.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <button
              data-testid="hero-deposer-cta"
              onClick={() => setLocation("/deposer")}
              className="px-8 py-4 bg-[#B8924A] text-white text-sm font-semibold tracking-wide hover:bg-[#A07A38] transition-colors duration-300"
            >
              Déposer un item
            </button>
            <button
              data-testid="hero-services-cta"
              onClick={() => scrollTo("services")}
              className="px-8 py-4 bg-white text-[#0D0D0D] text-sm font-semibold tracking-wide hover:bg-white/90 transition-colors duration-300"
            >
              Nos services
            </button>
            <button
              data-testid="hero-contact-cta"
              onClick={() => scrollTo("contact")}
              className="px-8 py-4 border border-white/50 text-white text-sm font-medium tracking-wide hover:bg-white/10 transition-colors duration-300"
            >
              Heures &amp; localisation
            </button>
          </motion.div>

          {/* Scroll indicator — hidden on small phones to avoid trust-bar overlap */}
          <div
            className="flex"
            style={{
              marginTop: "2.25rem",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
              opacity: Math.max(0, 1 - scrollY / 80),
              transition: "opacity 0.4s ease",
              pointerEvents: "none",
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 2.1 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}
            >
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "8px",
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.38)",
              }}>
                Défiler
              </span>
              <div style={{ position: "relative", width: "1px", height: "36px", background: "rgba(255,255,255,0.15)" }}>
                <motion.div
                  animate={{ y: [0, 30, 0] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.7 }}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "-1.5px",
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    background: "#B8924A",
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="absolute bottom-8 sm:bottom-12 left-0 right-0 flex flex-wrap justify-center gap-x-6 sm:gap-x-10 md:gap-x-16 gap-y-3 px-6 text-white/60"
          >
            {([
              [<CountUp end={30} suffix="+" />, "Années d'expérience"],
              ["★★★★★", "Service 5 étoiles"],
              [<CountUp end={100} suffix="%" />, "Satisfaction garantie"],
            ] as [React.ReactNode, string][]).map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="text-white text-lg font-medium">{val}</div>
                <div className="text-[11px] tracking-wide mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ SERVICES ══ */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-[#B8924A] text-xs tracking-[0.35em] uppercase mb-4">Ce que nous faisons</motion.p>
            <motion.h2
              variants={fadeUp}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              Nos services
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E8E2D9]"
          >
            {[
              { title: "Buanderie", slug: "nettoyage-sec", desc: "Lavage et repassage professionnel de votre linge du quotidien, traité avec soin." },
              { title: "Nettoyage à sec", slug: "nettoyage-sec", desc: "Costumes, robes, manteaux et textiles délicats. Un soin en profondeur qui respecte chaque fibre." },
              { title: "Couture & altération", slug: "couture", desc: "Ajustements, réparations et modifications par nos couturiers experts." },
              { title: "Location de linge et uniformes", slug: "couture", desc: "Gestion et rotation continue d'uniformes et de linge, sans souci pour votre entreprise." },
              { title: "Nettoyage après sinistre", slug: "nettoyage-sec", desc: "Redonner vie à vos textiles touchés par le feu, l'eau ou la fumée." },
              { title: "Services aux entreprises", slug: "vetements-travail", desc: "Nettoyage de vos vêtements de travail et uniformes. Propreté constante, image soignée." },
            ].map((s) => (
              <motion.div
                key={s.title}
                data-testid={`service-card-${s.slug}`}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }}
                className="bg-white p-8 md:p-10 group hover:bg-[#0D0D0D] transition-colors duration-500 flex flex-col"
                style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
              >
                <span className="text-[#B8924A] text-xs mb-5 block">✦</span>
                <h3
                  className="font-medium mb-3 group-hover:text-white transition-colors duration-500"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem" }}
                >
                  {s.title}
                </h3>
                <p className="text-[#0D0D0D]/55 group-hover:text-white/55 text-sm font-light leading-relaxed transition-colors duration-500 flex-1">
                  {s.desc}
                </p>
                <button
                  data-testid={`service-detail-${s.slug}`}
                  onClick={() => setLocation(`/services#${s.slug}`)}
                  className="mt-6 text-xs tracking-[0.2em] uppercase text-[#B8924A] group-hover:text-[#B8924A] flex items-center gap-2 hover:gap-3 transition-all duration-300 w-fit"
                >
                  En savoir plus
                  <span className="text-base leading-none">→</span>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ EXPERTISE — photo gauche, texte droite ══ */}
      <section id="expertise" className="relative overflow-hidden bg-[#F8F4EE]">
        <div className="max-w-6xl mx-auto px-6 py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[620px]">
            {/* Photo — déborde sur le bord gauche */}
            <div
              className="relative lg:-ml-6 overflow-hidden"
              style={{ minHeight: "480px" }}
            >
              {/* Ken Burns reveal */}
              <motion.img
                src={workerImg}
                alt="Expertise artisanale"
                loading="lazy"
                decoding="async"
                initial={{ scale: 1.12, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              {/* Gold curtain wipe (slides right → left) */}
              <motion.div
                initial={{ scaleX: 1 }}
                whileInView={{ scaleX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] }}
                style={{ position: "absolute", inset: 0, background: "#B8924A", zIndex: 2, transformOrigin: "right", pointerEvents: "none" }}
              />
              {/* Thin dark edge fade */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#F8F4EE]/30" style={{ zIndex: 1 }} />
            </div>

            {/* Texte */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
              className="flex flex-col justify-center py-20 lg:pl-16"
            >
              <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mb-8" />
              <motion.p variants={fadeUp} className="text-[#B8924A] text-xs tracking-[0.35em] uppercase mb-5">Notre expertise</motion.p>
              <motion.h2
                variants={fadeUp}
                className="mb-7"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400,
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  lineHeight: 1.1,
                }}
              >
                Plus de 30 ans<br />à votre service.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-[#0D0D0D]/65 text-base font-light leading-relaxed mb-5">
                Depuis 1994, Nettoyeur du Carrefour est la référence à Saint-Georges pour l'entretien de vos vêtements. Buanderie, nettoyage à sec, couture, altération et réparation : notre équipe maîtrise tous les aspects du soin textile avec la même rigueur.
              </motion.p>
              <motion.p variants={fadeUp} className="text-[#0D0D0D]/65 text-base font-light leading-relaxed">
                Nous offrons également un service de vestiaire, la livraison, ainsi qu'un service spécialisé de nettoyage après sinistre pour redonner vie à vos textiles touchés par le feu, l'eau ou la fumée.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-10 grid grid-cols-2 gap-6">
                {([
                  [<CountUp end={30} suffix="+" />, "Années d'expérience"],
                  [<CountUp end={10000} suffix="+" />, "Clients satisfaits"],
                ] as [React.ReactNode, string][]).map(([n, l]) => (
                  <div key={l as string}>
                    <div
                      className="text-[#0D0D0D] mb-1"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.5rem", fontWeight: 300 }}
                    >
                      {n}
                    </div>
                    <div className="text-[#0D0D0D]/50 text-xs tracking-wide uppercase">{l}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ ENTREPRISES ══ */}
      <section className="bg-[#F0EBE2] py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
            {/* Left — copy */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mb-8" />
              <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                Pour les entreprises
              </motion.p>
              <motion.h2
                variants={fadeUp}
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 3.8vw, 3.4rem)", lineHeight: 1.05, color: "#0D0D0D", marginBottom: "1.25rem" }}
              >
                Votre image<br /><em>commence par l'uniforme.</em>
              </motion.h2>
              <motion.p variants={fadeUp} style={{ color: "rgba(13,13,13,0.62)", fontSize: "15px", fontWeight: 300, lineHeight: 1.8, maxWidth: "420px", marginBottom: "2.5rem" }}>
                Nous prenons en charge l'entretien complet de vos tenues d'entreprise (restauration, hôtellerie, santé, vente au détail), avec des ententes sur mesure adaptées à votre volume et votre fréquence.
              </motion.p>
              <motion.button
                variants={fadeUp}
                data-testid="home-soumission-cta"
                onClick={() => setLocation("/soumission")}
                style={{ background: "#B8924A", color: "#ffffff", border: "none", padding: "16px 36px", fontSize: "12px", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", transition: "background 0.3s", fontFamily: "'Inter', sans-serif", display: "inline-flex", alignItems: "center", gap: "12px" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#A07A38")}
                onMouseLeave={e => (e.currentTarget.style.background = "#B8924A")}
              >
                Demander une soumission
                <span style={{ fontSize: "16px", lineHeight: 1 }}>→</span>
              </motion.button>
            </motion.div>

            {/* Right — stats / avantages */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
              style={{ display: "flex", flexDirection: "column", gap: "0" }}
            >
              {[
                { n: "Ententes sur mesure", d: "Fréquence, volume, collecte : tout s'adapte à votre réalité." },
                { n: "Qualité constante", d: "Chaque tenue rendue impeccable, à chaque passage." },
                { n: "Image professionnelle", d: "Votre équipe représente votre entreprise. Nous la soignons." },
              ].map((item, idx) => (
                <motion.div
                  key={item.n}
                  variants={fadeUp}
                  style={{ padding: "1.75rem 0", borderTop: "1px solid rgba(13,13,13,0.08)", display: "flex", gap: "1.5rem", alignItems: "flex-start" }}
                >
                  <span style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.2em", paddingTop: "4px", minWidth: "28px" }}>0{idx + 1}</span>
                  <div>
                    <p style={{ color: "#0D0D0D", fontSize: "15px", fontWeight: 400, marginBottom: "4px", fontFamily: "'Inter', sans-serif" }}>{item.n}</p>
                    <p style={{ color: "rgba(13,13,13,0.55)", fontSize: "13px", fontWeight: 300, lineHeight: 1.6 }}>{item.d}</p>
                  </div>
                </motion.div>
              ))}
              <div style={{ borderTop: "1px solid rgba(13,13,13,0.08)" }} />
            </motion.div>
          </div>
        </div>
      </section>


      {/* ══ AVIS CLIENTS ══ */}
      <section className="bg-[#FAF8F5] py-24 px-6" style={{ borderTop: "1px solid rgba(13,13,13,0.06)" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mb-8 mx-auto" />
            <motion.h2
              variants={fadeUp}
              className="text-[#0D0D0D] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 3vw, 2.8rem)", lineHeight: 1.1 }}
            >
              Ils nous ont fait confiance
            </motion.h2>
            {/* Étoiles + note Google */}
            <motion.div variants={fadeUp} className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} width="22" height="22" viewBox="0 0 24 24" fill="#B8924A">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 400, color: "#0D0D0D" }}>4,5&thinsp;/&thinsp;5</span>
                <span style={{ fontSize: "13px", color: "rgba(13,13,13,0.4)", fontWeight: 300 }}>sur Google</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Cards avis */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { name: "Pascal L.", stars: 5, text: "Travail impeccable. Chandail pratiquement irrécupérable réparé méticuleusement et avec précision. Toujours un service rapide !" },
              { name: "Tony", stars: 5, text: "Excellent service ! L'équipe est professionnelle et accueillante. Mes vêtements ont été remis propres et bien entretenus, avec un bon souci du détail. Une belle entreprise locale que je recommande." },
              { name: "Pierre P.", stars: 5, text: "Le personnel est super, autant pour le service de nettoyage que pour la couture." },
            ].map(({ name, stars, text }) => (
              <motion.div
                key={name}
                variants={fadeUp}
                style={{ background: "#F0EBE2", padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}
              >
                {/* Étoiles */}
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: stars }).map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#B8924A">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                {/* Texte */}
                <p style={{ fontSize: "14px", fontWeight: 300, color: "rgba(13,13,13,0.7)", lineHeight: 1.75, fontStyle: "italic", flex: 1 }}>
                  « {text} »
                </p>
                {/* Nom */}
                <p style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#B8924A", fontWeight: 500 }}>
                  {name}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ CONTACT & HEURES ══ */}
      <section id="contact" className="bg-[#F8F4EE] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-16"
          >
            <motion.div variants={fadeUp} className="w-8 h-px bg-[#B8924A] mb-8" />
            <motion.h2
              variants={fadeUp}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Trouvez-nous
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {/* Adresse */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.p variants={fadeUp} className="text-[#B8924A] text-[10px] tracking-[0.35em] uppercase mb-4">Adresse</motion.p>
              <motion.address variants={fadeUp} className="not-italic text-base font-light text-[#0D0D0D]/75 leading-relaxed">
                8585 Bd Lacroix<br />
                Saint-Georges, QC G5Y 5L6
              </motion.address>
              <motion.a
                variants={fadeUp}
                href="tel:4182283433"
                data-testid="contact-phone"
                className="block mt-5 text-[#0D0D0D] font-medium hover:text-[#B8924A] transition-colors duration-300"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem" }}
              >
                (418) 228-3433
              </motion.a>
              <div className="mt-5 flex flex-col items-start gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nettoyeur+du+Carrefour,+8585+Bd+Lacroix,+Saint-Georges,+QC+G5Y+5L6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#0D0D0D]/20 text-sm font-light text-[#0D0D0D]/65 hover:text-[#B8924A] hover:border-[#B8924A] transition-colors duration-300"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                    <circle cx="12" cy="9" r="2.5"/>
                  </svg>
                  Voir sur Google Maps
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61591727973718"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#0D0D0D]/20 text-sm font-light text-[#0D0D0D]/65 hover:text-[#B8924A] hover:border-[#B8924A] transition-colors duration-300"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/nettoyeurducarrefour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#0D0D0D]/20 text-sm font-light text-[#0D0D0D]/65 hover:text-[#B8924A] hover:border-[#B8924A] transition-colors duration-300"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                  </svg>
                  Instagram
                </a>
              </div>
            </motion.div>

            {/* Heures */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="md:col-span-2"
            >
              <motion.p variants={fadeUp} className="text-[#B8924A] text-[10px] tracking-[0.35em] uppercase mb-4">Heures d'ouverture</motion.p>
              <motion.div variants={stagger} className="space-y-0 max-w-sm">
                {[
                  { day: "Lundi – Mercredi", hours: "9h30 – 17h30", open: true },
                  { day: "Jeudi – Vendredi", hours: "9h30 – 19h00", open: true },
                  { day: "Samedi", hours: "9h00 – 16h00", open: true },
                  { day: "Dimanche", hours: "Fermé", open: false },
                ].map(({ day, hours, open }) => (
                  <motion.div
                    key={day}
                    variants={fadeUp}
                    className="flex justify-between items-center py-4 border-b border-[#0D0D0D]/10 last:border-0"
                  >
                    <span className="text-base font-light text-[#0D0D0D]/70">{day}</span>
                    <span
                      className={`text-base font-medium ${open ? "text-[#0D0D0D]" : "text-[#B8924A]"}`}
                      style={open ? { fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" } : {}}
                    >
                      {hours}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="bg-[#EDE8DF] py-12 px-6" style={{ borderTop: "1px solid rgba(13,13,13,0.06)" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-16 w-auto object-contain" style={{ filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
            <div className="flex flex-col items-start gap-1">
              <div className="bg-[#1a1a1a] rounded px-3 py-2">
                <img src="/gus-logo.webp" alt="GUS" className="h-7 w-auto object-contain" />
              </div>
              <span className="text-[#0D0D0D]/35 text-[10px] tracking-widest font-light uppercase">Franchise sinistre</span>
            </div>
          </div>
          <p className="text-[#0D0D0D]/35 text-xs tracking-widest text-center font-light uppercase">
            &copy; {new Date().getFullYear()} Nettoyeur du Carrefour · Saint-Georges-de-Beauce
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61591727973718"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0D0D0D]/30 hover:text-[#B8924A] transition-colors duration-300"
              aria-label="Facebook"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/nettoyeurducarrefour"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0D0D0D]/30 hover:text-[#B8924A] transition-colors duration-300"
              aria-label="Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            <p className="text-[#B8924A]/70 text-xs tracking-wide italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              La propreté, notre signature.
            </p>
            <a href="/admin" style={{ color: "transparent", fontSize: "1px", userSelect: "none", display: "inline-block", width: "8px", height: "8px" }} aria-hidden="true">·</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
