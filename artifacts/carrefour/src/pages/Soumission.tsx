import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const staggerFast = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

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
  { n: "1", title: "Vous nous contactez", desc: "Remplissez le formulaire ci-dessous. Nous analysons votre demande en détail." },
  { n: "2", title: "Soumission personnalisée", desc: "Sous 24 heures ouvrables, vous recevez une proposition claire adaptée à votre volume." },
  { n: "3", title: "Service régulier sans friction", desc: "Collecte, nettoyage, retour — tout roule selon l'entente, sans que vous ayez à gérer quoi que ce soit." },
];

type Field = {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  half?: boolean;
  tag?: "select" | "textarea";
  options?: string[];
};

const FIELDS: Field[] = [
  { id: "entreprise", label: "Nom de l'entreprise", placeholder: "Ex. Restaurant Le Moulin", required: true, half: false },
  { id: "contact", label: "Nom du responsable", placeholder: "Prénom et nom", required: true, half: true },
  { id: "email", label: "Courriel professionnel", type: "email", placeholder: "contact@votreentreprise.ca", required: true, half: true },
  { id: "telephone", label: "Numéro de téléphone", type: "tel", placeholder: "(418) 000-0000", half: true },
  { id: "employes", label: "Nombre d'employés concernés", type: "number", placeholder: "Ex. 12", half: true },
  {
    id: "type",
    label: "Type de vêtements",
    tag: "select",
    required: true,
    options: [
      "Uniformes de restauration",
      "Tenues corporatives (vestes, chemises)",
      "Vêtements de travail / chantier",
      "Sarraus et tenues médicales",
      "Uniformes hôteliers",
      "Autre",
    ],
  },
  {
    id: "frequence",
    label: "Fréquence souhaitée",
    tag: "select",
    options: ["Hebdomadaire", "Bihebdomadaire", "Mensuelle", "Au besoin", "À discuter"],
  },
  {
    id: "notes",
    label: "Notes ou besoins particuliers",
    tag: "textarea",
    placeholder: "Décrivez vos besoins, contraintes ou questions…",
  },
];

function InputField({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false);
  const base: React.CSSProperties = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: `1px solid ${focused ? "#B8924A" : "rgba(13,13,13,0.15)"}`,
    color: "#0D0D0D",
    fontSize: "15px",
    fontWeight: 300,
    fontFamily: "'Inter', sans-serif",
    padding: "14px 0",
    outline: "none",
    transition: "border-color 0.3s",
    resize: "none" as const,
    lineHeight: 1.6,
  };
  return (
    <motion.div variants={fadeUp} style={{ gridColumn: field.half ? "span 1" : "span 2", display: "flex", flexDirection: "column", gap: "8px" }}>
      <label style={{ fontSize: "9px", letterSpacing: "0.35em", textTransform: "uppercase", color: focused ? "#B8924A" : "rgba(13,13,13,0.4)", transition: "color 0.3s" }}>
        {field.label}{field.required && <span style={{ color: "#B8924A", marginLeft: "4px" }}>*</span>}
      </label>
      {field.tag === "select" ? (
        <select value={value} onChange={(e) => onChange(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={{ ...base, appearance: "none", cursor: "pointer" }}>
          <option value="" style={{ background: "#fff", color: "#999" }}>Sélectionner…</option>
          {field.options?.map((o) => <option key={o} value={o} style={{ background: "#fff", color: "#0D0D0D" }}>{o}</option>)}
        </select>
      ) : field.tag === "textarea" ? (
        <textarea rows={4} value={value} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={{ ...base }} />
      ) : (
        <input type={field.type || "text"} value={value} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={{ ...base }} />
      )}
    </motion.div>
  );
}

export default function Soumission() {
  const [, setLocation] = useLocation();
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  React.useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const isScrolled = scrollY > 40;
  const set = (id: string) => (v: string) => setValues((prev) => ({ ...prev, [id]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSubmitted(true); }, 1400);
  };

  const isValid = ["entreprise", "contact", "email", "type"].every((id) => values[id]?.trim());

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", color: "#0D0D0D" }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        ::placeholder { color: rgba(13,13,13,0.25); }
      `}</style>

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
            onClick={() => { document.getElementById("formulaire")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{ background: "#B8924A", color: "#fff", border: "none", padding: "16px 36px", fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", transition: "background 0.3s", fontFamily: "'Inter', sans-serif", display: "inline-flex", alignItems: "center", gap: "12px" }}
            onMouseEnter={e => (e.currentTarget.style.background = "#A07A38")}
            onMouseLeave={e => (e.currentTarget.style.background = "#B8924A")}
          >
            Demander une soumission <span style={{ fontSize: "16px" }}>↓</span>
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
                style={{ padding: "2.5rem 2rem 2.5rem 0", borderTop: "1px solid rgba(13,13,13,0.10)", borderRight: i < BENEFITS.length - 1 ? "1px solid rgba(13,13,13,0.07)" : "none", paddingRight: i < BENEFITS.length - 1 ? "2.5rem" : "0", position: "relative", overflow: "hidden" }}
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
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ marginBottom: "4rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <motion.div variants={fadeUp} style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2rem" }} />
              <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>Le processus</motion.p>
              <motion.h2 variants={fadeUp} style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1.1, color: "#0D0D0D" }}>
                Simple.<br /><em>Rapide. Efficace.</em>
              </motion.h2>
            </div>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0" }}>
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
        </div>
      </section>

      {/* ══ FORMULAIRE ══ */}
      <section id="formulaire" style={{ background: "#F0EBE2", padding: "7rem 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

          <AnimatePresence mode="wait">
            {submitted ? (
              /* ─ CONFIRMATION ─ */
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center", padding: "4rem 2rem" }}
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  style={{ width: "64px", height: "64px", borderRadius: "50%", border: "1.5px solid #B8924A", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 2.5rem", color: "#B8924A", fontSize: "24px" }}
                >
                  ✓
                </motion.div>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1, color: "#0D0D0D", marginBottom: "1.5rem" }}>
                  Demande<br /><em>envoyée.</em>
                </h2>
                <div style={{ width: "32px", height: "1px", background: "#B8924A", margin: "0 auto 2rem" }} />
                <p style={{ color: "rgba(13,13,13,0.58)", fontSize: "15px", fontWeight: 300, lineHeight: 1.8, maxWidth: "400px", margin: "0 auto 3rem" }}>
                  Merci pour votre intérêt. Notre équipe analysera votre demande et vous reviendra dans les <strong style={{ fontWeight: 500, color: "#0D0D0D" }}>24 heures ouvrables</strong> avec une proposition sur mesure.
                </p>
                <button
                  onClick={() => setLocation("/")}
                  style={{ background: "none", border: "1px solid rgba(13,13,13,0.2)", color: "rgba(13,13,13,0.65)", padding: "14px 36px", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "border-color 0.3s, color 0.3s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#B8924A"; (e.currentTarget as HTMLButtonElement).style.color = "#B8924A"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(13,13,13,0.2)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(13,13,13,0.65)"; }}
                >
                  Retour à l'accueil
                </button>
              </motion.div>
            ) : (
              /* ─ FORM LAYOUT ─ */
              <motion.div
                key="form"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "6rem", alignItems: "start" }}
              >
                {/* Left — réassurance */}
                <motion.div variants={fadeUp} style={{ position: "sticky", top: "7rem" }}>
                  <div style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2rem" }} />
                  <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1.25rem" }}>Demande de soumission</p>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 3vw, 2.8rem)", lineHeight: 1.1, color: "#0D0D0D", marginBottom: "1.5rem" }}>
                    Parlons de<br /><em>votre entreprise.</em>
                  </h2>
                  <p style={{ color: "rgba(13,13,13,0.58)", fontSize: "14px", fontWeight: 300, lineHeight: 1.8, marginBottom: "2.5rem" }}>
                    Remplissez le formulaire et nous vous recontactons dans les 24 heures ouvrables avec une proposition adaptée à votre réalité.
                  </p>

                  {/* Garanties */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                    {[
                      { icon: "◎", label: "Réponse sous 24h ouvrables" },
                      { icon: "◎", label: "Aucun engagement à la demande" },
                      { icon: "◎", label: "Soumission claire et détaillée" },
                      { icon: "◎", label: "Service local — Saint-Georges" },
                    ].map((g) => (
                      <div key={g.label} style={{ display: "flex", alignItems: "center", gap: "0.875rem", padding: "0.875rem 0", borderBottom: "1px solid rgba(13,13,13,0.08)" }}>
                        <span style={{ color: "#B8924A", fontSize: "12px", flexShrink: 0 }}>{g.icon}</span>
                        <span style={{ fontSize: "13px", fontWeight: 300, color: "rgba(13,13,13,0.65)" }}>{g.label}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid rgba(13,13,13,0.08)" }}>
                    <p style={{ fontSize: "11px", color: "rgba(13,13,13,0.4)", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>Questions ? Appelez-nous directement</p>
                    <a href="tel:4182277443" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 300, color: "#0D0D0D", textDecoration: "none" }}>
                      (418) 227-7443
                    </a>
                  </div>
                </motion.div>

                {/* Right — form */}
                <motion.form
                  variants={staggerFast}
                  onSubmit={handleSubmit}
                  style={{ background: "#FAF8F5", padding: "3rem", boxShadow: "0 2px 48px rgba(13,13,13,0.06)" }}
                >
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem 2.5rem", marginBottom: "2rem" }}>
                    {FIELDS.map((f) => (
                      <InputField key={f.id} field={f} value={values[f.id] || ""} onChange={set(f.id)} />
                    ))}
                  </div>

                  <div style={{ width: "100%", height: "1px", background: "rgba(13,13,13,0.07)", margin: "2.5rem 0" }} />

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
                    <p style={{ color: "rgba(13,13,13,0.35)", fontSize: "11px", letterSpacing: "0.05em" }}>
                      * Champs obligatoires
                    </p>
                    <button
                      type="submit"
                      disabled={!isValid || sending}
                      style={{
                        background: isValid ? "#B8924A" : "rgba(184,146,74,0.22)",
                        color: isValid ? "#ffffff" : "rgba(13,13,13,0.3)",
                        border: "none",
                        padding: "18px 44px",
                        fontSize: "11px",
                        letterSpacing: "0.32em",
                        textTransform: "uppercase",
                        fontWeight: 500,
                        cursor: isValid ? "pointer" : "not-allowed",
                        transition: "background 0.4s",
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        fontFamily: "'Inter', sans-serif",
                      }}
                      onMouseEnter={e => { if (isValid) (e.currentTarget as HTMLButtonElement).style.background = "#A07A38"; }}
                      onMouseLeave={e => { if (isValid) (e.currentTarget as HTMLButtonElement).style.background = "#B8924A"; }}
                    >
                      {sending ? (
                        <>
                          <span style={{ display: "inline-block", width: "14px", height: "14px", border: "1.5px solid rgba(255,255,255,0.35)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                          Envoi en cours…
                        </>
                      ) : (
                        <>Envoyer la demande <span style={{ fontSize: "17px", lineHeight: 1 }}>→</span></>
                      )}
                    </button>
                  </div>
                </motion.form>
              </motion.div>
            )}
          </AnimatePresence>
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
