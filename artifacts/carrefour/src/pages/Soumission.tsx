import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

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
    borderBottom: `1px solid ${focused ? "#B8924A" : "rgba(255,255,255,0.18)"}`,
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 300,
    fontFamily: "'Inter', sans-serif",
    padding: "12px 0",
    outline: "none",
    transition: "border-color 0.3s",
    resize: "none" as const,
    lineHeight: 1.6,
  };

  return (
    <motion.div variants={fadeUp} style={{ gridColumn: field.half ? "span 1" : "span 2", display: "flex", flexDirection: "column", gap: "6px" }}>
      <label style={{ fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: focused ? "#B8924A" : "rgba(255,255,255,0.45)", transition: "color 0.3s" }}>
        {field.label}{field.required && <span style={{ color: "#B8924A", marginLeft: "4px" }}>*</span>}
      </label>
      {field.tag === "select" ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{ ...base, appearance: "none", cursor: "pointer" }}
        >
          <option value="" style={{ background: "#1a1a1a", color: "#888" }}>Sélectionner…</option>
          {field.options?.map((o) => (
            <option key={o} value={o} style={{ background: "#1a1a1a", color: "#fff" }}>{o}</option>
          ))}
        </select>
      ) : field.tag === "textarea" ? (
        <textarea
          rows={4}
          value={value}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{ ...base }}
        />
      ) : (
        <input
          type={field.type || "text"}
          value={value}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{ ...base }}
        />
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
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1200);
  };

  const isValid = ["entreprise", "contact", "email", "type"].every((id) => values[id]?.trim());

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#0D0D0D", minHeight: "100vh" }}>

      {/* NAVBAR */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, transition: "background 0.4s", background: isScrolled ? "rgba(13,13,13,0.98)" : "rgba(13,13,13,0.85)", backdropFilter: "blur(12px)", borderBottom: isScrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => setLocation("/")} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ background: "white", borderRadius: "4px", padding: "6px 10px" }}>
              <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "28px", width: "auto", display: "block", objectFit: "contain" }} />
            </div>
          </button>
          <button onClick={() => setLocation("/")} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.45)", fontSize: "13px", display: "flex", alignItems: "center", gap: "8px" }}>
            <span>←</span> Retour
          </button>
        </div>
      </header>

      {/* HERO */}
      <div style={{ paddingTop: "7rem", paddingBottom: "3rem", maxWidth: "900px", margin: "0 auto", padding: "7rem 1.5rem 3rem" }}>
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeUp} style={{ width: "28px", height: "1px", background: "#B8924A", marginBottom: "2rem" }} />
          <motion.p variants={fadeUp} style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>
            Pour les entreprises
          </motion.p>
          <motion.h1 variants={fadeUp} style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 0.97, color: "#ffffff", marginBottom: "1.5rem" }}>
            Demande de<br /><em>soumission</em>
          </motion.h1>
          <motion.p variants={fadeUp} style={{ color: "rgba(255,255,255,0.52)", fontSize: "15px", fontWeight: 300, lineHeight: 1.75, maxWidth: "480px" }}>
            Remplissez ce formulaire et nous vous recontacterons dans les 24 heures ouvrables avec une proposition adaptée à votre volume et vos besoins.
          </motion.p>
        </motion.div>
      </div>

      {/* FORM / CONFIRMATION */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 1.5rem 8rem" }}>
        <div style={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "3.5rem" }} />

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ textAlign: "center", padding: "5rem 0" }}
            >
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "1px solid #B8924A", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 2rem", fontSize: "20px", color: "#B8924A" }}>✓</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "1rem" }}>
                Demande envoyée.
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", fontWeight: 300, lineHeight: 1.75, maxWidth: "380px", margin: "0 auto 3rem" }}>
                Merci pour votre intérêt. Notre équipe analysera votre demande et vous contactera dans les 24 heures ouvrables.
              </p>
              <button onClick={() => setLocation("/")} style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)", padding: "12px 32px", fontSize: "12px", letterSpacing: "0.25em", textTransform: "uppercase", cursor: "pointer" }}>
                Retour à l'accueil
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem 3rem" }}>
                {FIELDS.map((f) => (
                  <InputField key={f.id} field={f} value={values[f.id] || ""} onChange={set(f.id)} />
                ))}
              </div>

              {/* Separateur */}
              <div style={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.07)", margin: "3.5rem 0" }} />

              <motion.div variants={fadeUp} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
                <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px", letterSpacing: "0.05em" }}>
                  * Champs obligatoires
                </p>
                <button
                  type="submit"
                  disabled={!isValid || sending}
                  style={{
                    background: isValid ? "#B8924A" : "rgba(184,146,74,0.25)",
                    color: isValid ? "#ffffff" : "rgba(255,255,255,0.3)",
                    border: "none",
                    padding: "16px 40px",
                    fontSize: "12px",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    cursor: isValid ? "pointer" : "not-allowed",
                    transition: "background 0.4s, color 0.4s",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {sending ? (
                    <>
                      <span style={{ display: "inline-block", width: "14px", height: "14px", border: "1.5px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                      Envoi en cours…
                    </>
                  ) : (
                    <>Envoyer la demande <span style={{ fontSize: "16px", lineHeight: 1 }}>→</span></>
                  )}
                </button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Spinner CSS */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

    </div>
  );
}
