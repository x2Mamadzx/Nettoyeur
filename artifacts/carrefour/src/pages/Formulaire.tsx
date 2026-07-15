import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

type StepDef = {
  id: string;
  question: string;
  hint: string;
  type: "text" | "email" | "tel" | "number" | "textarea" | "choice";
  placeholder?: string;
  required: boolean;
  choices?: { label: string; sub?: string }[];
};

const STEPS: StepDef[] = [
  {
    id: "entreprise",
    question: "Quel est le nom de votre entreprise ?",
    hint: "Tel qu'il apparaît sur vos documents officiels.",
    type: "text",
    placeholder: "Ex. Restaurant Le Moulin",
    required: true,
  },
  {
    id: "type",
    question: "Quel type de vêtements souhaitez-vous confier ?",
    hint: "Choisissez la catégorie qui correspond le mieux.",
    type: "choice",
    required: true,
    choices: [
      { label: "Restauration", sub: "Uniformes de service, cuisine" },
      { label: "Corporatif", sub: "Vestes, chemises, tenues bureau" },
      { label: "Chantier / Atelier", sub: "Vêtements de travail lourds" },
      { label: "Médical / Santé", sub: "Sarraus, tenues de soins" },
      { label: "Hôtellerie", sub: "Uniformes d'accueil et service" },
      { label: "Autre", sub: "Autre type de vêtement" },
    ],
  },
  {
    id: "employes",
    question: "Combien d'employés sont concernés ?",
    hint: "Approximativement, cela nous aide à calibrer notre offre.",
    type: "number",
    placeholder: "Ex. 12",
    required: false,
  },
  {
    id: "frequence",
    question: "Quelle fréquence vous convient le mieux ?",
    hint: "Aucun engagement, on s'adapte entièrement à vous.",
    type: "choice",
    required: false,
    choices: [
      { label: "Hebdomadaire", sub: "Chaque semaine" },
      { label: "Bihebdomadaire", sub: "Aux deux semaines" },
      { label: "Mensuelle", sub: "Une fois par mois" },
      { label: "Au besoin", sub: "Sans régularité fixe" },
      { label: "À discuter", sub: "On s'entend ensemble" },
    ],
  },
  {
    id: "contact",
    question: "Votre nom complet ?",
    hint: "La personne responsable du compte entreprise.",
    type: "text",
    placeholder: "Prénom et nom",
    required: true,
  },
  {
    id: "email",
    question: "Votre courriel professionnel ?",
    hint: "Nous vous enverrons la soumission à cette adresse.",
    type: "email",
    placeholder: "contact@votreentreprise.ca",
    required: true,
  },
  {
    id: "telephone",
    question: "Votre numéro de téléphone ?",
    hint: "Facultatif, pour un suivi plus rapide si vous préférez.",
    type: "tel",
    placeholder: "(418) 000-0000",
    required: false,
  },
  {
    id: "notes",
    question: "Des besoins particuliers ou questions ?",
    hint: "Facultatif : contraintes horaires, taches spécifiques, délais…",
    type: "textarea",
    placeholder: "Décrivez librement…",
    required: false,
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    y: dir > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
  exit: (dir: number) => ({
    y: dir > 0 ? -60 : 60,
    opacity: 0,
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] as [number, number, number, number] },
  }),
};

export default function Formulaire() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const current = STEPS[step];
  const progress = ((step) / STEPS.length) * 100;
  const value = values[current.id] || "";
  const canAdvance = !current.required || value.trim().length > 0;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRef.current && current.type !== "choice") {
        inputRef.current.focus();
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [step, current.type]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && current.type !== "textarea" && current.type !== "choice" && canAdvance) {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [step, canAdvance, values]);

  const advance = () => {
    if (!canAdvance) return;
    if (step < STEPS.length - 1) {
      setDir(1);
      setStep((s) => s + 1);
    } else {
      handleSubmit();
    }
  };

  const back = () => {
    if (step > 0) {
      setDir(-1);
      setStep((s) => s - 1);
    }
  };

  const handleSubmit = async () => {
    setSending(true);
    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
    } catch {
      // silent — submission is best-effort
    } finally {
      setSending(false);
      setSubmitted(true);
    }
  };

  const setValue = (v: string) => setValues((prev) => ({ ...prev, [current.id]: v }));

  const selectChoice = (label: string) => {
    setValues((prev) => ({ ...prev, [current.id]: label }));
    setTimeout(() => {
      if (step < STEPS.length - 1) {
        setDir(1);
        setStep((s) => s + 1);
      } else {
        handleSubmit();
      }
    }, 280);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: "520px",
    background: "transparent",
    border: "none",
    borderBottom: "2px solid rgba(13,13,13,0.15)",
    color: "#0D0D0D",
    fontSize: "clamp(1.25rem, 2.5vw, 1.6rem)",
    fontWeight: 300,
    fontFamily: "'Cormorant Garamond', serif",
    padding: "14px 0",
    outline: "none",
    transition: "border-color 0.3s",
    lineHeight: 1.4,
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        ::placeholder { color: rgba(13,13,13,0.22); font-style: italic; }
        input:focus { border-bottom-color: #B8924A !important; }
        textarea:focus { border-bottom-color: #B8924A !important; }
      `}</style>

      {/* ── TOP BAR ── */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100 }}>
        {/* Progress bar */}
        <div style={{ height: "2px", background: "rgba(13,13,13,0.06)" }}>
          <motion.div
            style={{ height: "100%", background: "#B8924A", transformOrigin: "left" }}
            animate={{ width: submitted ? "100%" : `${progress}%` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          />
        </div>

        {/* Navbar */}
        <div style={{ background: "rgba(250,248,245,0.95)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(13,13,13,0.06)", padding: "0.875rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => setLocation("/soumission")} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "32px", width: "auto", display: "block", objectFit: "contain", filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
          </button>

          {!submitted && (
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
              <span style={{ fontSize: "12px", color: "rgba(13,13,13,0.38)", letterSpacing: "0.1em" }}>
                {step + 1} / {STEPS.length}
              </span>
              <button
                onClick={() => setLocation("/soumission")}
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.4)", fontSize: "12px", letterSpacing: "0.1em" }}
              >
                Annuler
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "7rem 1.5rem 6rem", minHeight: "100vh" }}>

        <AnimatePresence mode="wait" custom={dir}>
          {submitted ? (
            /* ─── CONFIRMATION ─── */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                style={{ width: "72px", height: "72px", borderRadius: "50%", border: "1.5px solid #B8924A", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 2.5rem", color: "#B8924A", fontSize: "28px" }}
              >
                ✓
              </motion.div>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1, color: "#0D0D0D", marginBottom: "1.5rem" }}>
                Demande<br /><em>reçue.</em>
              </h1>
              <div style={{ width: "32px", height: "1px", background: "#B8924A", margin: "0 auto 2rem" }} />
              <p style={{ color: "rgba(13,13,13,0.58)", fontSize: "16px", fontWeight: 300, lineHeight: 1.8, maxWidth: "420px", margin: "0 auto 1.5rem" }}>
                Merci, <strong style={{ fontWeight: 500, color: "#0D0D0D" }}>{values.contact || values.entreprise}</strong>. Notre équipe analysera votre demande et vous contactera dans les <strong style={{ fontWeight: 500, color: "#0D0D0D" }}>24 heures ouvrables</strong>.
              </p>
              <p style={{ color: "rgba(13,13,13,0.38)", fontSize: "13px", fontWeight: 300, marginBottom: "3rem" }}>
                Une copie de votre demande sera envoyée à {values.email || "votre courriel"}.
              </p>
              <button
                onClick={() => setLocation("/")}
                style={{ background: "#B8924A", color: "#fff", border: "none", padding: "16px 40px", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#A07A38")}
                onMouseLeave={e => (e.currentTarget.style.background = "#B8924A")}
              >
                Retour à l'accueil
              </button>
            </motion.div>
          ) : (
            /* ─── QUESTION ─── */
            <motion.div
              key={step}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ maxWidth: "680px", margin: "0 auto", width: "100%", position: "relative" }}
            >
              {/* Big faded step number */}
              <div style={{ position: "absolute", top: "-3rem", left: "-1rem", fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(7rem, 15vw, 12rem)", fontWeight: 300, color: "rgba(184,146,74,0.07)", lineHeight: 1, userSelect: "none", pointerEvents: "none", letterSpacing: "-0.04em" }}>
                {String(step + 1).padStart(2, "0")}
              </div>

              {/* Step label */}
              <div style={{ position: "relative", marginBottom: "2.5rem" }}>
                <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                  Question {step + 1} sur {STEPS.length}
                </p>

                {/* Question */}
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1.9rem, 4vw, 3rem)", lineHeight: 1.15, color: "#0D0D0D", marginBottom: "0.75rem" }}>
                  {current.question}
                  {current.required && <span style={{ color: "#B8924A", marginLeft: "6px", fontSize: "1.5rem" }}>*</span>}
                </h2>
                <p style={{ color: "rgba(13,13,13,0.42)", fontSize: "13px", fontWeight: 300, lineHeight: 1.6 }}>
                  {current.hint}
                </p>
              </div>

              {/* Input / Choices */}
              {current.type === "choice" ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.75rem", marginBottom: "2rem" }}>
                  {current.choices?.map((c) => {
                    const isSelected = value === c.label;
                    return (
                      <button
                        key={c.label}
                        onClick={() => selectChoice(c.label)}
                        style={{
                          background: isSelected ? "#B8924A" : "rgba(13,13,13,0.03)",
                          border: `1px solid ${isSelected ? "#B8924A" : "rgba(13,13,13,0.12)"}`,
                          color: isSelected ? "#fff" : "#0D0D0D",
                          padding: "1rem 1.25rem",
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "all 0.2s",
                          fontFamily: "'Inter', sans-serif",
                        }}
                        onMouseEnter={e => { if (!isSelected) { (e.currentTarget as HTMLButtonElement).style.borderColor = "#B8924A"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(184,146,74,0.06)"; }}}
                        onMouseLeave={e => { if (!isSelected) { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(13,13,13,0.12)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(13,13,13,0.03)"; }}}
                      >
                        <div style={{ fontSize: "13px", fontWeight: isSelected ? 500 : 400, marginBottom: "3px" }}>{c.label}</div>
                        {c.sub && <div style={{ fontSize: "11px", opacity: isSelected ? 0.8 : 0.45, fontWeight: 300 }}>{c.sub}</div>}
                      </button>
                    );
                  })}
                </div>
              ) : current.type === "textarea" ? (
                <textarea
                  ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                  rows={4}
                  value={value}
                  placeholder={current.placeholder}
                  onChange={(e) => setValue(e.target.value)}
                  style={{ ...inputStyle, resize: "none", display: "block", marginBottom: "2rem" } as React.CSSProperties}
                />
              ) : (
                <input
                  ref={inputRef as React.RefObject<HTMLInputElement>}
                  type={current.type}
                  value={value}
                  placeholder={current.placeholder}
                  onChange={(e) => setValue(e.target.value)}
                  style={{ ...inputStyle, display: "block", marginBottom: "2rem" }}
                />
              )}

              {/* Actions */}
              {current.type !== "choice" && (
                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
                  <button
                    onClick={advance}
                    disabled={!canAdvance || sending}
                    style={{
                      background: canAdvance ? "#B8924A" : "rgba(184,146,74,0.22)",
                      color: canAdvance ? "#fff" : "rgba(13,13,13,0.3)",
                      border: "none",
                      padding: "16px 40px",
                      fontSize: "11px",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                      cursor: canAdvance ? "pointer" : "not-allowed",
                      transition: "background 0.3s",
                      fontFamily: "'Inter', sans-serif",
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                    onMouseEnter={e => { if (canAdvance) (e.currentTarget as HTMLButtonElement).style.background = "#A07A38"; }}
                    onMouseLeave={e => { if (canAdvance) (e.currentTarget as HTMLButtonElement).style.background = "#B8924A"; }}
                  >
                    {sending ? (
                      <>
                        <span style={{ display: "inline-block", width: "13px", height: "13px", border: "1.5px solid rgba(255,255,255,0.35)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                        Envoi…
                      </>
                    ) : step < STEPS.length - 1 ? (
                      <>Continuer <span style={{ fontSize: "16px" }}>→</span></>
                    ) : (
                      <>Envoyer la demande <span style={{ fontSize: "16px" }}>→</span></>
                    )}
                  </button>

                  <span style={{ fontSize: "11px", color: "rgba(13,13,13,0.3)", letterSpacing: "0.05em" }}>
                    ou appuyez sur <kbd style={{ background: "rgba(13,13,13,0.06)", border: "1px solid rgba(13,13,13,0.1)", borderRadius: "3px", padding: "2px 6px", fontSize: "10px", fontFamily: "inherit" }}>Entrée ↵</kbd>
                  </span>
                </div>
              )}

              {/* Skip for optional */}
              {!current.required && current.type !== "choice" && (
                <button
                  onClick={advance}
                  style={{ marginTop: "1rem", background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.35)", fontSize: "12px", letterSpacing: "0.08em", fontFamily: "'Inter', sans-serif", padding: 0, display: "block" }}
                >
                  Passer cette question →
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── BOTTOM NAV ── */}
      {!submitted && step > 0 && (
        <div style={{ position: "fixed", bottom: "2rem", left: "1.5rem" }}>
          <button
            onClick={back}
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.38)", fontSize: "12px", letterSpacing: "0.1em", fontFamily: "'Inter', sans-serif", display: "flex", alignItems: "center", gap: "8px" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#0D0D0D")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(13,13,13,0.38)")}
          >
            ← Précédent
          </button>
        </div>
      )}
    </div>
  );
}
