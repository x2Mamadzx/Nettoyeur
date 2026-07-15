import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

type Status = "Nouveau" | "Contacté" | "Qualifié" | "Non qualifié" | "Converti";

type Submission = {
  id: string;
  date: string;
  status: Status;
  entreprise: string;
  type: string;
  employes: string;
  frequence: string;
  contact: string;
  email: string;
  telephone: string;
  notes: string;
};

const STATUSES: Status[] = ["Nouveau", "Contacté", "Qualifié", "Non qualifié", "Converti"];

const STATUS_STYLE: Record<Status, { bg: string; text: string }> = {
  Nouveau:        { bg: "#B8924A", text: "#fff" },
  Contacté:       { bg: "#3A6EA8", text: "#fff" },
  Qualifié:       { bg: "#2D7A52", text: "#fff" },
  "Non qualifié": { bg: "#888888", text: "#fff" },
  Converti:       { bg: "#1F5C3A", text: "#fff" },
};

const TOKEN_KEY = "nc_admin_token";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return isMobile;
}

function StatusBadge({ status }: { status: Status }) {
  const s = STATUS_STYLE[status];
  return (
    <span style={{
      display: "inline-block",
      padding: "4px 10px",
      background: s.bg,
      color: s.text,
      fontSize: "9px",
      fontWeight: 700,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      fontFamily: "'Inter', sans-serif",
      whiteSpace: "nowrap",
      borderRadius: 0,
      lineHeight: "1.6",
    }}>
      {status}
    </span>
  );
}

function Dropdown<T extends string>({
  trigger, options, current, onSelect, renderOption,
}: {
  trigger: React.ReactNode;
  options: readonly T[];
  current: T;
  onSelect: (v: T) => void;
  renderOption?: (v: T, active: boolean) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button onClick={e => { e.stopPropagation(); setOpen(o => !o); }}
        style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: "5px" }}>
        {trigger}
        <span style={{ color: "rgba(13,13,13,0.35)", fontSize: "9px", lineHeight: 1 }}>▾</span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, zIndex: 200, background: "white", border: "1px solid rgba(13,13,13,0.1)", minWidth: "160px", boxShadow: "0 8px 28px rgba(13,13,13,0.14)" }}>
          {options.map(opt => (
            <button key={opt} onClick={e => { e.stopPropagation(); onSelect(opt); setOpen(false); }}
              style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 14px", background: opt === current ? "#F7F3EC" : "white", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "12px", letterSpacing: "0.06em", color: "#0D0D0D", fontWeight: opt === current ? 600 : 400 }}
              onMouseEnter={e => { if (opt !== current) (e.currentTarget as HTMLButtonElement).style.background = "#FDFBF9"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = opt === current ? "#F7F3EC" : "white"; }}>
              {renderOption ? renderOption(opt, opt === current) : opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── NoteEditor ─── */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getSR = (): (new () => any) | undefined =>
  (typeof window !== "undefined" && ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)) || undefined;

function MicIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="1" width="6" height="12" rx="3" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function NoteEditor({ noteText, onSave }: { noteText: string; onSave: (n: string) => Promise<void> }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(noteText);
  const [saving, setSaving] = useState(false);
  const [listening, setListening] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { if (!editing) setDraft(noteText); }, [noteText, editing]);
  useEffect(() => { if (editing) taRef.current?.focus(); }, [editing]);

  function startVoice() {
    const SR = getSR();
    if (!SR) { alert("Reconnaissance vocale non disponible sur ce navigateur."); return; }
    if (!editing) setEditing(true);
    setListening(true);
    const rec = new SR();
    rec.lang = "fr-CA";
    rec.continuous = false;
    rec.interimResults = false;
    rec.onresult = (e: any) => {
      const t: string = e.results[0][0].transcript;
      setDraft((p: string) => p ? p + " " + t : t);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  }

  async function save() {
    setSaving(true);
    await onSave(draft.trim());
    setSaving(false);
    setEditing(false);
  }

  return (
    <div style={{ background: "#FDFBF7", border: "1px solid rgba(184,146,74,0.18)", borderLeft: "3px solid #B8924A", borderRadius: "6px", padding: "1rem", marginBottom: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: editing || noteText ? "0.625rem" : 0 }}>
        <span style={{ fontSize: "9px", color: "#B8924A", textTransform: "uppercase", letterSpacing: "0.22em", fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
          Notes internes
        </span>
        {!editing && (
          <div style={{ display: "flex", gap: "6px" }}>
            <button onClick={startVoice} title={listening ? "À l'écoute…" : "Dicter une note"}
              style={{ display: "flex", alignItems: "center", gap: "4px", background: listening ? "rgba(184,146,74,0.12)" : "none", border: "1px solid rgba(184,146,74,0.28)", color: listening ? "#B8924A" : "rgba(13,13,13,0.45)", borderRadius: "4px", padding: "5px 9px", cursor: "pointer", fontSize: "10px", fontFamily: "'Inter', sans-serif", transition: "all 0.15s" }}>
              <MicIcon />
              {listening && <span style={{ color: "#B8924A", fontWeight: 600 }}>…</span>}
            </button>
            <button onClick={() => setEditing(true)} title="Modifier la note"
              style={{ display: "flex", alignItems: "center", background: "none", border: "1px solid rgba(13,13,13,0.12)", color: "rgba(13,13,13,0.4)", borderRadius: "4px", padding: "5px 9px", cursor: "pointer", transition: "all 0.15s" }}>
              <PencilIcon />
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <>
          <textarea ref={taRef} value={draft} onChange={e => setDraft(e.target.value)} rows={4}
            placeholder="Ajouter une note…"
            style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", border: "1px solid rgba(13,13,13,0.12)", background: "white", fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#0D0D0D", lineHeight: 1.6, resize: "vertical", outline: "none", borderRadius: "4px" }} />
          <div style={{ display: "flex", gap: "8px", marginTop: "8px", alignItems: "center" }}>
            <button onClick={startVoice} disabled={listening}
              style={{ display: "flex", alignItems: "center", gap: "5px", padding: "7px 12px", background: listening ? "rgba(184,146,74,0.1)" : "rgba(13,13,13,0.04)", border: "1px solid rgba(13,13,13,0.1)", color: listening ? "#B8924A" : "rgba(13,13,13,0.55)", borderRadius: "4px", cursor: listening ? "default" : "pointer", fontSize: "11px", fontFamily: "'Inter', sans-serif", transition: "all 0.15s" }}>
              <MicIcon />
              {listening ? "À l'écoute…" : "Dicter"}
            </button>
            <div style={{ flex: 1 }} />
            <button onClick={() => { setEditing(false); setDraft(noteText); }}
              style={{ padding: "7px 14px", background: "none", border: "1px solid rgba(13,13,13,0.12)", color: "rgba(13,13,13,0.45)", borderRadius: "4px", cursor: "pointer", fontSize: "11px", fontFamily: "'Inter', sans-serif" }}>
              Annuler
            </button>
            <button onClick={save} disabled={saving}
              style={{ padding: "7px 18px", background: "#0D0D0D", color: "white", border: "none", borderRadius: "4px", cursor: saving ? "default" : "pointer", fontSize: "11px", fontFamily: "'Inter', sans-serif", letterSpacing: "0.05em", opacity: saving ? 0.7 : 1, transition: "opacity 0.15s" }}>
              {saving ? "…" : "Sauvegarder"}
            </button>
          </div>
        </>
      ) : (
        <p style={{ fontSize: "13px", color: noteText ? "#0D0D0D" : "rgba(13,13,13,0.3)", margin: 0, lineHeight: 1.6, fontFamily: "'Inter', sans-serif", fontStyle: noteText ? "normal" : "italic", cursor: "text" }}
          onClick={() => setEditing(true)}>
          {noteText || "Aucune note — touchez ✏ ou 🎤 pour ajouter."}
        </p>
      )}
    </div>
  );
}

function StatusDropdown({ current, onSelect }: { current: Status; onSelect: (s: Status) => void }) {
  return (
    <Dropdown
      trigger={<StatusBadge status={current} />}
      options={STATUSES}
      current={current}
      onSelect={onSelect}
      renderOption={(s, active) => (
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ display: "inline-block", width: "8px", height: "8px", background: STATUS_STYLE[s].bg, flexShrink: 0 }} />
          <span style={{ color: active ? STATUS_STYLE[s].bg : "#0D0D0D" }}>{s}</span>
        </span>
      )}
    />
  );
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const isMobile = useIsMobile();
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY));
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [fetching, setFetching] = useState(false);
  const [selected, setSelected] = useState<Submission | null>(null);
  const [activeTab, setActiveTab] = useState<Status>("Nouveau");
  const [sheetDragY, setSheetDragY] = useState(0);
  const [sheetSnapping, setSheetSnapping] = useState(false);
  const dragStartY = useRef(0);

  useEffect(() => {
    if (token) loadSubmissions(token);
  }, [token]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error ?? "Erreur");
      } else {
        sessionStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);
      }
    } catch {
      setLoginError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  }

  async function loadSubmissions(t: string) {
    setFetching(true);
    try {
      const res = await fetch("/api/admin/submissions", {
        headers: { Authorization: `Bearer ${t}` },
      });
      if (res.status === 401) {
        sessionStorage.removeItem(TOKEN_KEY);
        setToken(null);
        return;
      }
      const data = await res.json();
      setSubmissions(data);
    } catch {
      // silent
    } finally {
      setFetching(false);
    }
  }

  async function updateStatus(id: string, status: Status) {
    if (!token) return;
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
    try {
      await fetch(`/api/admin/submissions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
    } catch { /* silent */ }
  }

  async function deleteSubmission(id: string) {
    if (!token) return;
    if (!window.confirm("Supprimer ce lead définitivement ?")) return;
    setSubmissions(prev => prev.filter(s => s.id !== id));
    setSelected(null);
    try {
      await fetch(`/api/admin/submissions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch { /* silent */ }
  }

  async function updateNote(id: string, notes: string) {
    if (!token) return;
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, notes } : s));
    setSelected(prev => prev ? { ...prev, notes } : null);
    try {
      await fetch(`/api/admin/submissions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ notes }),
      });
    } catch { /* silent */ }
  }

  function logout() {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setSubmissions([]);
  }

  function fmt(iso: string) {
    const d = new Date(iso);
    return d.toLocaleDateString("fr-CA", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  /* ─── LOGIN ─── */
  if (!token) {
    return (
      <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "1.25rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(13,13,13,0.07)" }}>
          <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "46px", width: "auto", objectFit: "contain", filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} />
          <a href="https://agmds.com" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", opacity: 0.7, transition: "opacity 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "0.7")}>
            <span style={{ fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(13,13,13,0.4)", fontFamily: "'Inter', sans-serif" }}>Propulsé par</span>
            <img src="/mds-marketing-logo.jpg" alt="MDS Marketing" style={{ height: "22px", width: "auto" }} />
          </a>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <div style={{ width: "100%", maxWidth: "360px" }}>
            <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
              <div style={{ width: "28px", height: "1px", background: "#B8924A", margin: "0 auto 1.25rem" }} />
              <p style={{ color: "#B8924A", fontSize: "9px", letterSpacing: "0.35em", textTransform: "uppercase", margin: "0 0 8px", fontFamily: "'Inter', sans-serif" }}>Nettoyeur du Carrefour</p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "2.2rem", color: "#0D0D0D", margin: "0 0 4px" }}>Accès Admin</h1>
              <p style={{ color: "rgba(13,13,13,0.3)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, fontFamily: "'Inter', sans-serif" }}>Espace réservé</p>
            </div>
            <form onSubmit={login} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Identifiant" autoComplete="username"
                style={{ width: "100%", padding: "13px 16px", border: "1px solid rgba(13,13,13,0.15)", background: "white", fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#0D0D0D", outline: "none", boxSizing: "border-box" }} />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe" autoComplete="current-password"
                style={{ width: "100%", padding: "13px 16px", border: "1px solid rgba(13,13,13,0.15)", background: "white", fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#0D0D0D", outline: "none", boxSizing: "border-box" }} />
              {loginError && <p style={{ color: "#c0392b", fontSize: "12px", margin: 0 }}>{loginError}</p>}
              <button type="submit" disabled={loading}
                style={{ padding: "14px", background: "#0D0D0D", color: "#fff", border: "none", fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Inter', sans-serif", opacity: loading ? 0.6 : 1, marginTop: "4px" }}>
                {loading ? "…" : "Connexion"}
              </button>
            </form>
            <button onClick={() => setLocation("/")} style={{ marginTop: "1.75rem", display: "block", background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.3)", fontSize: "11px", fontFamily: "'Inter', sans-serif", width: "100%", textAlign: "center", letterSpacing: "0.1em" }}>
              ← Retour au site
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ─── MOBILE CRM ─── */
  if (isMobile) {
    const tabCards = submissions
      .filter(s => (s.status ?? "Nouveau") === activeTab)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const col = STATUS_STYLE[activeTab];

    return (
      <div style={{ fontFamily: "'Inter', sans-serif", background: "#F4F1EC", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

        {/* ── Top Header ── */}
        <div style={{ background: "#FAF8F5", padding: "0.875rem 1.25rem 0.75rem", borderBottom: "1px solid rgba(13,13,13,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <p style={{ color: "#B8924A", fontSize: "8px", letterSpacing: "0.35em", textTransform: "uppercase", margin: "0 0 1px", fontFamily: "'Inter', sans-serif" }}>Nettoyeur du Carrefour</p>
            <h1 style={{ color: "#0D0D0D", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.4rem", margin: 0, lineHeight: 1 }}>CRM</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <a href="https://agmds.com" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "5px", textDecoration: "none", opacity: 0.55 }}>
              <img src="/mds-marketing-logo.jpg" alt="MDS" style={{ height: "20px", width: "auto", objectFit: "contain" }} />
            </a>
            <button onClick={logout}
              style={{ background: "none", border: "1px solid rgba(13,13,13,0.15)", color: "rgba(13,13,13,0.55)", padding: "7px 13px", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
              Déconnexion
            </button>
          </div>
        </div>

        {/* ── Stats strip ── */}
        <div style={{ background: "#FAF8F5", padding: "0.75rem 1rem 0.875rem", borderBottom: "1px solid rgba(13,13,13,0.06)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
            <div style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", borderRadius: "6px", padding: "10px 8px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.4rem", fontWeight: 600, color: "#B8924A", lineHeight: 1 }}>{submissions.length}</div>
              <div style={{ fontSize: "8px", color: "rgba(13,13,13,0.4)", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", marginTop: "3px" }}>Total</div>
            </div>
            {STATUSES.map(s => {
              const count = submissions.filter(x => (x.status ?? "Nouveau") === s).length;
              return (
                <div key={s} style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", borderTop: `2px solid ${STATUS_STYLE[s].bg}`, borderRadius: "4px", padding: "10px 8px", textAlign: "center", cursor: "pointer" }}
                  onClick={() => setActiveTab(s)}
                >
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.4rem", fontWeight: 600, color: "#0D0D0D", lineHeight: 1 }}>{count}</div>
                  <div style={{ fontSize: "8px", color: STATUS_STYLE[s].bg, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", marginTop: "3px", fontWeight: 700 }}>{s.split(" ")[0]}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Tab bar ── */}
        <div style={{ background: "white", borderBottom: "1px solid rgba(13,13,13,0.08)", display: "flex", flexShrink: 0 }}>
          {STATUSES.map(s => {
            const count = submissions.filter(x => (x.status ?? "Nouveau") === s).length;
            const active = s === activeTab;
            return (
              <button key={s} onClick={() => setActiveTab(s)}
                style={{ flex: 1, minWidth: 0, padding: "11px 4px", background: "none", border: "none", borderBottom: active ? `3px solid ${STATUS_STYLE[s].bg}` : "3px solid transparent", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "9px", fontWeight: active ? 700 : 400, color: active ? STATUS_STYLE[s].bg : "rgba(13,13,13,0.4)", letterSpacing: "0.05em", textTransform: "uppercase", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", transition: "color 0.15s" }}>
                <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%", textAlign: "center" }}>{s}</span>
                {count > 0 && (
                  <span style={{ background: active ? STATUS_STYLE[s].bg : "rgba(13,13,13,0.1)", color: active ? "white" : "rgba(13,13,13,0.45)", borderRadius: "8px", fontSize: "8px", fontWeight: 700, padding: "0px 5px", lineHeight: "1.7" }}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Card list ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1rem", paddingBottom: "2rem" }}>
          {fetching && tabCards.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem 1rem", color: "rgba(13,13,13,0.3)", fontSize: "12px", fontFamily: "'Inter', sans-serif" }}>Chargement…</div>
          )}
          {!fetching && tabCards.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.75rem", opacity: 0.3 }}>◎</div>
              <p style={{ color: "rgba(13,13,13,0.3)", fontSize: "12px", fontFamily: "'Inter', sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>Aucun lead ici</p>
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {tabCards.map(s => (
              <div key={s.id} onClick={() => setSelected(s)}
                style={{ background: "white", borderRadius: "8px", borderLeft: `4px solid ${col.bg}`, padding: "1rem 1.125rem", boxShadow: "0 1px 6px rgba(13,13,13,0.07)", cursor: "pointer", transition: "box-shadow 0.15s, transform 0.1s", WebkitTapHighlightColor: "transparent" }}
                onTouchStart={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(0.985)"; }}
                onTouchEnd={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"; }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "6px" }}>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", fontWeight: 500, color: "#0D0D0D", margin: 0, lineHeight: 1.2 }}>{s.entreprise}</p>
                  <span style={{ fontSize: "10px", color: "rgba(13,13,13,0.3)", fontFamily: "'Inter', sans-serif", flexShrink: 0, marginLeft: "8px", marginTop: "2px" }}>
                    {new Date(s.date).toLocaleDateString("fr-CA", { month: "short", day: "numeric" })}
                  </span>
                </div>
                {s.type && <p style={{ fontSize: "10px", color: col.bg, margin: "0 0 5px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>{s.type}</p>}
                <p style={{ fontSize: "12px", color: "rgba(13,13,13,0.6)", margin: 0, fontFamily: "'Inter', sans-serif" }}>{s.contact}</p>
                {s.telephone && (
                  <p style={{ fontSize: "12px", color: "rgba(13,13,13,0.4)", margin: "3px 0 0", fontFamily: "'Inter', sans-serif" }}>{s.telephone}</p>
                )}
                <div style={{ marginTop: "10px", display: "flex", gap: "6px" }}>
                  {s.telephone && (
                    <a href={`tel:${s.telephone}`} onClick={e => e.stopPropagation()}
                      style={{ flex: 2, padding: "9px 0", background: "#B8924A", color: "white", textDecoration: "none", textAlign: "center", fontSize: "11px", letterSpacing: "0.1em", fontFamily: "'Inter', sans-serif", fontWeight: 600, borderRadius: "4px" }}>
                      📞 Appeler
                    </a>
                  )}
                  <a href={`mailto:${s.email}`} onClick={e => e.stopPropagation()}
                    style={{ flex: 1, padding: "9px 0", background: "#F0EBE2", color: "#0D0D0D", textDecoration: "none", textAlign: "center", fontSize: "11px", letterSpacing: "0.08em", fontFamily: "'Inter', sans-serif", borderRadius: "4px" }}>
                    ✉
                  </a>
                  <button onClick={e => { e.stopPropagation(); setSelected(s); }}
                    style={{ flex: 1, padding: "9px 0", background: "#F7F4F0", color: "rgba(13,13,13,0.55)", border: "none", fontSize: "11px", fontFamily: "'Inter', sans-serif", cursor: "pointer", borderRadius: "4px" }}>
                    ···
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom sheet detail ── */}
        {selected && (
          <>
            <div onClick={() => setSelected(null)}
              style={{ position: "fixed", inset: 0, background: "rgba(13,13,13,0.55)", zIndex: 100, backdropFilter: "blur(2px)" }} />
            <div
              style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 101, background: "white", borderTopLeftRadius: "20px", borderTopRightRadius: "20px", maxHeight: "88vh", overflowY: "auto", overscrollBehavior: "contain", boxShadow: "0 -8px 40px rgba(13,13,13,0.2)", transform: `translateY(${sheetDragY}px)`, transition: sheetSnapping ? "transform 0.25s cubic-bezier(0.32,0,0.67,0)" : "none" }}
            >
              {/* Handle — large touch zone to swipe-dismiss */}
              <div
                style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "14px 0 14px", cursor: "grab", touchAction: "none", userSelect: "none", WebkitUserSelect: "none" }}
                onTouchStart={e => {
                  dragStartY.current = e.touches[0].clientY;
                  setSheetSnapping(false);
                  setSheetDragY(0);
                }}
                onTouchMove={e => {
                  const dy = e.touches[0].clientY - dragStartY.current;
                  if (dy > 0) setSheetDragY(dy);
                }}
                onTouchEnd={() => {
                  if (sheetDragY > 90) {
                    setSheetSnapping(true);
                    setSheetDragY(600);
                    setTimeout(() => { setSelected(null); setSheetDragY(0); setSheetSnapping(false); }, 260);
                  } else {
                    setSheetSnapping(true);
                    setSheetDragY(0);
                    setTimeout(() => setSheetSnapping(false), 260);
                  }
                }}
              >
                <div style={{ width: "44px", height: "4px", background: "rgba(13,13,13,0.15)", borderRadius: "2px" }} />
                <div style={{ marginTop: "10px", fontSize: "9px", color: "rgba(13,13,13,0.2)", letterSpacing: "0.15em", fontFamily: "'Inter', sans-serif", textTransform: "uppercase", userSelect: "none" }}>glisser pour fermer</div>
              </div>

              <div style={{ padding: "0.875rem 1.5rem 2rem" }}>
                {/* Sheet header */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1rem" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ color: "rgba(13,13,13,0.4)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 4px", fontFamily: "'Inter', sans-serif" }}>{fmt(selected.date)}</p>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.5rem", color: "#0D0D0D", margin: "0 0 10px", lineHeight: 1.2 }}>{selected.entreprise}</h2>
                  </div>
                  <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "22px", color: "rgba(13,13,13,0.3)", lineHeight: 1, padding: "4px 0 4px 12px", flexShrink: 0 }}>×</button>
                </div>

                {/* Status pills */}
                <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "4px", marginBottom: "1.25rem" }}>
                  {STATUSES.map(s => {
                    const active = (selected.status ?? "Nouveau") === s;
                    return (
                      <button key={s} onClick={() => updateStatus(selected.id, s)}
                        style={{ flexShrink: 0, padding: "7px 14px", background: active ? STATUS_STYLE[s].bg : "rgba(13,13,13,0.05)", color: active ? "white" : "rgba(13,13,13,0.5)", border: active ? "none" : "1px solid rgba(13,13,13,0.1)", borderRadius: "20px", fontSize: "10px", fontWeight: active ? 700 : 400, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "all 0.15s" }}>
                        {s}
                      </button>
                    );
                  })}
                </div>

                {/* Info rows */}
                <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(13,13,13,0.07)", marginBottom: "1.25rem" }}>
                  {[
                    ["Type de vêtements", selected.type || "—"],
                    ["Nombre d'employés", selected.employes || "—"],
                    ["Fréquence souhaitée", selected.frequence || "—"],
                    ["Contact", selected.contact],
                    ["Courriel", selected.email],
                    ["Téléphone", selected.telephone || "—"],
                  ].map(([label, val], i) => (
                    <div key={label} style={{ padding: "0.75rem 1rem", background: i % 2 === 0 ? "white" : "#FAFAF9", borderBottom: "1px solid rgba(13,13,13,0.05)" }}>
                      <p style={{ fontSize: "9px", color: "rgba(13,13,13,0.4)", textTransform: "uppercase", letterSpacing: "0.15em", margin: "0 0 3px", fontFamily: "'Inter', sans-serif" }}>{label}</p>
                      <p style={{ fontSize: "14px", color: "#0D0D0D", margin: 0, lineHeight: 1.5, fontFamily: "'Inter', sans-serif" }}>{val}</p>
                    </div>
                  ))}
                </div>

                {/* Note editor */}
                <NoteEditor key={selected.id} noteText={selected.notes ?? ""} onSave={notes => updateNote(selected.id, notes)} />

                {/* CTA buttons */}
                <div style={{ display: "flex", gap: "10px", marginBottom: "0.75rem" }}>
                  {selected.telephone && (
                    <a href={`tel:${selected.telephone}`}
                      style={{ flex: 2, padding: "15px", background: "#B8924A", color: "white", textDecoration: "none", textAlign: "center", fontSize: "13px", letterSpacing: "0.1em", fontFamily: "'Inter', sans-serif", fontWeight: 600, borderRadius: "6px" }}>
                      📞 Appeler
                    </a>
                  )}
                  <a href={`mailto:${selected.email}`}
                    style={{ flex: 1, padding: "15px", background: "#F0EBE2", color: "#0D0D0D", textDecoration: "none", textAlign: "center", fontSize: "13px", letterSpacing: "0.08em", fontFamily: "'Inter', sans-serif", borderRadius: "6px" }}>
                    ✉ Courriel
                  </a>
                </div>

                {/* Delete */}
                {(selected.status === "Converti" || selected.status === "Non qualifié") && (
                  <button onClick={() => deleteSubmission(selected.id)}
                    style={{ width: "100%", padding: "13px", background: "none", border: "1px solid rgba(180,50,50,0.25)", color: "rgba(180,50,50,0.7)", fontSize: "12px", letterSpacing: "0.1em", cursor: "pointer", fontFamily: "'Inter', sans-serif", borderRadius: "6px", transition: "all 0.15s" }}>
                    Supprimer ce lead
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  /* ─── DESKTOP CRM (Kanban) ─── */
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: "#0D0D0D", padding: "1rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div>
            <p style={{ color: "#B8924A", fontSize: "9px", letterSpacing: "0.35em", textTransform: "uppercase", margin: "0 0 2px", fontFamily: "'Inter', sans-serif" }}>Nettoyeur du Carrefour</p>
            <h1 style={{ color: "white", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.75rem", margin: "0 0 4px", lineHeight: 1 }}>CRM</h1>
            <a href="https://agmds.com" target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "4px", padding: "6px 12px 6px 8px", textDecoration: "none", transition: "background 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}>
              <img src="/mds-marketing-logo.jpg" alt="MDS Marketing" style={{ height: "38px", width: "auto", objectFit: "contain", borderRadius: "3px" }} />
              <div>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "8.5px", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 2px", fontFamily: "'Inter', sans-serif" }}>Propulsé par</p>
                <p style={{ color: "white", fontSize: "13px", fontWeight: 600, letterSpacing: "0.05em", margin: 0, fontFamily: "'Inter', sans-serif" }}>MDS Marketing</p>
              </div>
            </a>
          </div>
        </div>
        <button onClick={logout} style={{ background: "none", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)", padding: "8px 16px", fontSize: "12px", cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
          Déconnexion
        </button>
      </div>

      {/* Pipeline board */}
      <div style={{ padding: "1.5rem 2rem", overflowX: "auto" }}>
        {/* Stats bar */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "1.75rem", flexWrap: "wrap" }}>
          <div style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", padding: "14px 20px", display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(13,13,13,0.4)", fontFamily: "'Inter', sans-serif" }}>Total</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.6rem", fontWeight: 600, color: "#B8924A", lineHeight: 1 }}>{submissions.length}</span>
          </div>
          {STATUSES.map(s => {
            const count = submissions.filter(x => (x.status ?? "Nouveau") === s).length;
            return (
              <div key={s} style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", borderTop: `3px solid ${STATUS_STYLE[s].bg}`, padding: "14px 20px", display: "flex", flexDirection: "column", gap: "2px", minWidth: "90px" }}>
                <span style={{ fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", color: STATUS_STYLE[s].bg, fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>{s}</span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.6rem", fontWeight: 600, color: "#0D0D0D", lineHeight: 1 }}>{count}</span>
              </div>
            );
          })}
          {fetching && <span style={{ fontSize: "12px", color: "rgba(13,13,13,0.4)", alignSelf: "center" }}>Chargement…</span>}
        </div>

        {/* Kanban columns */}
        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", minWidth: "max-content" }}>
          {STATUSES.map((status, colIdx) => {
            const cards = submissions
              .filter(s => (s.status ?? "Nouveau") === status)
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            const nextStatus = STATUSES[colIdx + 1];
            const prevStatus = STATUSES[colIdx - 1];
            const col = STATUS_STYLE[status];
            return (
              <div key={status} style={{ width: "210px", flexShrink: 0 }}>
                <div style={{ borderTop: `3px solid ${col.bg}`, background: "white", border: `1px solid rgba(13,13,13,0.08)`, borderTopColor: col.bg, borderTopWidth: "3px", padding: "12px 14px", marginBottom: "8px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: col.bg, fontFamily: "'Inter', sans-serif" }}>{status}</span>
                  <span style={{ background: col.bg, color: "white", fontSize: "10px", fontWeight: 700, padding: "2px 7px", fontFamily: "'Inter', sans-serif", minWidth: "20px", textAlign: "center" }}>{cards.length}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {cards.map(s => (
                    <div key={s.id}
                      onClick={() => setSelected(s)}
                      style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", borderLeft: `3px solid ${col.bg}`, padding: "14px", cursor: "pointer", transition: "box-shadow 0.15s" }}
                      onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(13,13,13,0.1)")}
                      onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}
                    >
                      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 500, color: "#0D0D0D", margin: "0 0 4px", lineHeight: 1.3 }}>{s.entreprise}</p>
                      <p style={{ fontSize: "10px", color: "rgba(13,13,13,0.45)", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'Inter', sans-serif" }}>{s.type}</p>
                      <p style={{ fontSize: "11px", color: "rgba(13,13,13,0.6)", margin: "0 0 2px", fontFamily: "'Inter', sans-serif" }}>{s.contact}</p>
                      {s.telephone && <p style={{ fontSize: "11px", color: "rgba(13,13,13,0.45)", margin: "0 0 8px", fontFamily: "'Inter', sans-serif" }}>{s.telephone}</p>}
                      <div style={{ marginTop: "8px", paddingTop: "8px", borderTop: "1px solid rgba(13,13,13,0.06)" }}>
                        <span style={{ fontSize: "9px", color: "rgba(13,13,13,0.3)", fontFamily: "'Inter', sans-serif", display: "block", marginBottom: "6px" }}>
                          {new Date(s.date).toLocaleDateString("fr-CA", { month: "short", day: "numeric" })}
                        </span>
                        <div style={{ display: "flex", gap: "5px" }}>
                          {prevStatus && (
                            <button
                              onClick={e => { e.stopPropagation(); updateStatus(s.id, prevStatus); }}
                              title={`← ${prevStatus}`}
                              style={{ flex: 1, background: "none", border: "1px solid rgba(13,13,13,0.15)", color: "rgba(13,13,13,0.45)", fontSize: "9px", cursor: "pointer", padding: "3px 0", fontFamily: "'Inter', sans-serif", lineHeight: "1.6" }}
                              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(13,13,13,0.4)"; (e.currentTarget as HTMLButtonElement).style.color = "#0D0D0D"; }}
                              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(13,13,13,0.15)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(13,13,13,0.45)"; }}
                            >
                              ←
                            </button>
                          )}
                          {nextStatus && (
                            <button
                              onClick={e => { e.stopPropagation(); updateStatus(s.id, nextStatus); }}
                              title={`${nextStatus} →`}
                              style={{ flex: nextStatus ? 3 : 1, background: col.bg, border: `1px solid ${col.bg}`, color: "white", fontSize: "9px", cursor: "pointer", padding: "3px 6px", fontFamily: "'Inter', sans-serif", letterSpacing: "0.06em", lineHeight: "1.6", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.85"; }}
                              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
                            >
                              {nextStatus} →
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {cards.length === 0 && (
                    <div style={{ border: "1px dashed rgba(13,13,13,0.12)", padding: "20px", textAlign: "center" }}>
                      <span style={{ fontSize: "10px", color: "rgba(13,13,13,0.25)", fontFamily: "'Inter', sans-serif", letterSpacing: "0.1em" }}>vide</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop Detail modal */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(13,13,13,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "white", maxWidth: "580px", width: "100%", padding: "2.5rem", maxHeight: "85vh", overflowY: "auto" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <div>
                <p style={{ color: "rgba(13,13,13,0.4)", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 4px" }}>{fmt(selected.date)}</p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.6rem", color: "#0D0D0D", margin: "0 0 10px" }}>{selected.entreprise}</h2>
                <StatusDropdown current={selected.status ?? "Nouveau"} onSelect={st => updateStatus(selected.id, st)} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {(selected.status === "Converti" || selected.status === "Non qualifié") && (
                  <button
                    onClick={() => deleteSubmission(selected.id)}
                    style={{ background: "none", border: "1px solid rgba(180,50,50,0.35)", color: "rgba(180,50,50,0.7)", fontSize: "10px", letterSpacing: "0.1em", cursor: "pointer", padding: "5px 12px", fontFamily: "'Inter', sans-serif", transition: "all 0.15s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(180,50,50,0.07)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(180,50,50,0.6)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "none"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(180,50,50,0.35)"; }}
                  >
                    Supprimer
                  </button>
                )}
                <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: "rgba(13,13,13,0.3)", lineHeight: 1 }}>×</button>
              </div>
            </div>
            {[
              ["Type de vêtements", selected.type || "—"],
              ["Nombre d'employés", selected.employes || "—"],
              ["Fréquence souhaitée", selected.frequence || "—"],
              ["Contact", selected.contact],
              ["Courriel", selected.email],
              ["Téléphone", selected.telephone || "—"],
            ].map(([label, val]) => (
              <div key={label} style={{ borderTop: "1px solid rgba(13,13,13,0.06)", padding: "0.875rem 0", display: "grid", gridTemplateColumns: "150px 1fr", gap: "1rem" }}>
                <span style={{ fontSize: "11px", color: "rgba(13,13,13,0.4)", textTransform: "uppercase", letterSpacing: "0.15em", paddingTop: "1px" }}>{label}</span>
                <span style={{ fontSize: "14px", color: "#0D0D0D", lineHeight: 1.5 }}>{val}</span>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(13,13,13,0.06)", paddingTop: "1.25rem", marginTop: "0.25rem" }}>
              <NoteEditor key={selected.id} noteText={selected.notes ?? ""} onSave={notes => updateNote(selected.id, notes)} />
            </div>
            <div style={{ marginTop: "1.75rem", display: "flex", gap: "0.75rem" }}>
              {selected.telephone && (
                <a href={`tel:${selected.telephone}`} style={{ flex: 2, padding: "13px", background: "#B8924A", color: "white", textDecoration: "none", textAlign: "center", fontSize: "12px", letterSpacing: "0.12em", fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                  📞 Appeler
                </a>
              )}
              <a href={`mailto:${selected.email}`} style={{ flex: 1, padding: "13px", background: "#F0EBE2", color: "#0D0D0D", textDecoration: "none", textAlign: "center", fontSize: "12px", letterSpacing: "0.1em", fontFamily: "'Inter', sans-serif" }}>
                Courriel
              </a>
            </div>
            {(selected.status === "Converti" || selected.status === "Non qualifié") && (
              <div style={{ marginTop: "0.75rem" }}>
                <button
                  onClick={() => deleteSubmission(selected.id)}
                  style={{ width: "100%", padding: "10px", background: "none", border: "1px solid rgba(180,50,50,0.3)", color: "rgba(180,50,50,0.7)", fontSize: "11px", letterSpacing: "0.12em", cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "all 0.15s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(180,50,50,0.06)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(180,50,50,0.6)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "none"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(180,50,50,0.3)"; }}
                >
                  Supprimer ce lead
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
