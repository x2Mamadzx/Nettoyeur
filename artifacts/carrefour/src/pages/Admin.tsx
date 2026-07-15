import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";

type Status = "Nouveau" | "Contacté" | "Qualifié" | "Non qualifié" | "Perdu" | "Converti";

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

const STATUSES: Status[] = ["Nouveau", "Contacté", "Qualifié", "Non qualifié", "Perdu", "Converti"];

const STATUS_ORDER: Record<Status, number> = {
  Nouveau: 0, Contacté: 1, Qualifié: 2, "Non qualifié": 3, Perdu: 4, Converti: 5,
};

const STATUS_STYLE: Record<Status, { bg: string; text: string; border: string }> = {
  Nouveau:        { bg: "rgba(184,146,74,0.08)",  text: "#B8924A",  border: "#B8924A" },
  Contacté:       { bg: "rgba(74,126,184,0.08)",  text: "#3A6EA8",  border: "#3A6EA8" },
  Qualifié:       { bg: "rgba(58,140,92,0.08)",   text: "#2D7A52",  border: "#2D7A52" },
  "Non qualifié": { bg: "rgba(130,130,130,0.08)", text: "#777777",  border: "#999999" },
  Perdu:          { bg: "rgba(184,74,74,0.08)",   text: "#B84A4A",  border: "#B84A4A" },
  Converti:       { bg: "rgba(45,90,61,0.1)",     text: "#1F5C3A",  border: "#1F5C3A" },
};

const TOKEN_KEY = "nc_admin_token";

function StatusBadge({ status }: { status: Status }) {
  const s = STATUS_STYLE[status];
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 9px",
      background: s.bg,
      border: `1px solid ${s.border}`,
      color: s.text,
      fontSize: "9px",
      fontWeight: 600,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      fontFamily: "'Inter', sans-serif",
      whiteSpace: "nowrap",
      borderRadius: 0,
    }}>
      {status}
    </span>
  );
}

function StatusDropdown({ current, onSelect }: { current: Status; onSelect: (s: Status) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={e => { e.stopPropagation(); setOpen(o => !o); }}
        style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: "5px" }}
      >
        <StatusBadge status={current} />
        <span style={{ color: "rgba(13,13,13,0.3)", fontSize: "9px" }}>▾</span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, zIndex: 50, background: "white", border: "1px solid rgba(13,13,13,0.1)", minWidth: "140px", boxShadow: "0 8px 24px rgba(13,13,13,0.12)" }}>
          {STATUSES.map(s => (
            <button
              key={s}
              onClick={e => { e.stopPropagation(); onSelect(s); setOpen(false); }}
              style={{
                display: "block", width: "100%", textAlign: "left", padding: "9px 14px",
                background: s === current ? "#F7F3EC" : "white",
                border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif",
                fontSize: "11px", letterSpacing: "0.1em",
                color: STATUS_STYLE[s].text,
                fontWeight: s === current ? 600 : 400,
              }}
              onMouseEnter={e => { if (s !== current) (e.currentTarget as HTMLButtonElement).style.background = "#FDFBF9"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = s === current ? "#F7F3EC" : "white"; }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY));
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [fetching, setFetching] = useState(false);
  const [selected, setSelected] = useState<Submission | null>(null);
  const [filter, setFilter] = useState<Status | "Tous">("Tous");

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
    } catch {
      // silent
    }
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

  const sorted = [...submissions].sort((a, b) => {
    const so = STATUS_ORDER[a.status ?? "Nouveau"] - STATUS_ORDER[b.status ?? "Nouveau"];
    if (so !== 0) return so;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const filtered = filter === "Tous" ? sorted : sorted.filter(s => s.status === filter);

  const counts: Record<string, number> = { Tous: submissions.length };
  for (const s of STATUSES) counts[s] = submissions.filter(x => x.status === s).length;

  if (!token) {
    return (
      <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ width: "100%", maxWidth: "380px" }}>
          <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
            <div style={{ width: "28px", height: "1px", background: "#B8924A", margin: "0 auto 1.5rem" }} />
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "2rem", color: "#0D0D0D", margin: 0 }}>Accès privé</h1>
          </div>
          <form onSubmit={login} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Identifiant" autoComplete="username"
              style={{ width: "100%", padding: "12px 14px", border: "1px solid rgba(13,13,13,0.15)", background: "white", fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#0D0D0D", outline: "none", boxSizing: "border-box" }} />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe" autoComplete="current-password"
              style={{ width: "100%", padding: "12px 14px", border: "1px solid rgba(13,13,13,0.15)", background: "white", fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#0D0D0D", outline: "none", boxSizing: "border-box" }} />
            {loginError && <p style={{ color: "#c0392b", fontSize: "13px", margin: 0 }}>{loginError}</p>}
            <button type="submit" disabled={loading}
              style={{ padding: "13px", background: "#0D0D0D", color: "#fff", border: "none", fontSize: "13px", letterSpacing: "0.1em", cursor: "pointer", fontFamily: "'Inter', sans-serif", opacity: loading ? 0.6 : 1 }}>
              {loading ? "…" : "Connexion"}
            </button>
          </form>
          <button onClick={() => setLocation("/")} style={{ marginTop: "2rem", display: "block", background: "none", border: "none", cursor: "pointer", color: "rgba(13,13,13,0.35)", fontSize: "12px", fontFamily: "'Inter', sans-serif", width: "100%", textAlign: "center" }}>
            ← Retour
          </button>
        </div>
      </div>
    );
  }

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

      <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Stats row */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" }}>
          <div style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", padding: "1.25rem 1.75rem", minWidth: "120px" }}>
            <p style={{ color: "rgba(13,13,13,0.45)", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 4px" }}>Total</p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 400, color: "#B8924A", margin: 0 }}>{submissions.length}</p>
          </div>
          {STATUSES.slice(0, 3).map(s => (
            <div key={s} style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", padding: "1.25rem 1.75rem", minWidth: "100px", flex: 1 }}>
              <p style={{ color: "rgba(13,13,13,0.45)", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 4px" }}>{s}</p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 400, color: STATUS_STYLE[s].text, margin: 0 }}>{counts[s] ?? 0}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: "0", marginBottom: "1.5rem", flexWrap: "wrap", borderBottom: "1px solid rgba(13,13,13,0.08)" }}>
          {(["Tous", ...STATUSES] as const).map(tab => {
            const active = filter === tab;
            return (
              <button key={tab} onClick={() => setFilter(tab as Status | "Tous")}
                style={{
                  padding: "10px 16px",
                  background: "none",
                  border: "none",
                  borderBottom: active ? "2px solid #B8924A" : "2px solid transparent",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: active ? "#B8924A" : "rgba(13,13,13,0.45)",
                  fontWeight: active ? 600 : 400,
                  whiteSpace: "nowrap",
                  marginBottom: "-1px",
                  transition: "color 0.15s",
                }}>
                {tab} {counts[tab] !== undefined && counts[tab] > 0 ? <span style={{ opacity: 0.6, fontSize: "10px" }}>({counts[tab]})</span> : ""}
              </button>
            );
          })}
        </div>

        {/* Table */}
        {fetching ? (
          <p style={{ color: "rgba(13,13,13,0.4)", fontSize: "14px" }}>Chargement…</p>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "rgba(13,13,13,0.35)", fontSize: "14px" }}>Aucune soumission dans cette catégorie.</div>
        ) : (
          <div style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid rgba(13,13,13,0.08)", background: "#F7F4EF" }}>
                    {["Statut", "Date", "Entreprise", "Type", "Contact", "Courriel", "Téléphone", "Notes"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(13,13,13,0.45)", fontWeight: 500, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr key={s.id}
                      style={{ borderBottom: "1px solid rgba(13,13,13,0.05)", background: i % 2 === 0 ? "white" : "#FDFBF9", transition: "background 0.15s" }}
                      onMouseEnter={e => (e.currentTarget.style.background = "#F7F3EC")}
                      onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? "white" : "#FDFBF9")}
                    >
                      <td style={{ padding: "11px 16px" }} onClick={e => e.stopPropagation()}>
                        <StatusDropdown current={s.status ?? "Nouveau"} onSelect={st => updateStatus(s.id, st)} />
                      </td>
                      <td style={{ padding: "11px 16px", color: "rgba(13,13,13,0.5)", whiteSpace: "nowrap", cursor: "pointer" }} onClick={() => setSelected(s)}>{fmt(s.date)}</td>
                      <td style={{ padding: "11px 16px", fontWeight: 500, color: "#0D0D0D", cursor: "pointer" }} onClick={() => setSelected(s)}>{s.entreprise}</td>
                      <td style={{ padding: "11px 16px", color: "rgba(13,13,13,0.7)", cursor: "pointer" }} onClick={() => setSelected(s)}>{s.type}</td>
                      <td style={{ padding: "11px 16px", color: "#0D0D0D", cursor: "pointer" }} onClick={() => setSelected(s)}>{s.contact}</td>
                      <td style={{ padding: "11px 16px", cursor: "pointer" }} onClick={() => setSelected(s)}>
                        <a href={`mailto:${s.email}`} onClick={e => e.stopPropagation()} style={{ color: "#B8924A", textDecoration: "none" }}>{s.email}</a>
                      </td>
                      <td style={{ padding: "11px 16px", color: "rgba(13,13,13,0.6)", cursor: "pointer" }} onClick={() => setSelected(s)}>{s.telephone || "—"}</td>
                      <td style={{ padding: "11px 16px", color: "rgba(13,13,13,0.5)", maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" }} onClick={() => setSelected(s)}>{s.notes || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(13,13,13,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "white", maxWidth: "580px", width: "100%", padding: "2.5rem", maxHeight: "85vh", overflowY: "auto" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <div>
                <p style={{ color: "rgba(13,13,13,0.4)", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 4px" }}>{fmt(selected.date)}</p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.6rem", color: "#0D0D0D", margin: "0 0 10px" }}>{selected.entreprise}</h2>
                <StatusDropdown current={selected.status ?? "Nouveau"} onSelect={st => updateStatus(selected.id, st)} />
              </div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: "rgba(13,13,13,0.3)", lineHeight: 1 }}>×</button>
            </div>
            {[
              ["Type de vêtements", selected.type],
              ["Nombre d'employés", selected.employes || "—"],
              ["Fréquence souhaitée", selected.frequence || "—"],
              ["Contact", selected.contact],
              ["Courriel", selected.email],
              ["Téléphone", selected.telephone || "—"],
              ["Notes", selected.notes || "—"],
            ].map(([label, val]) => (
              <div key={label} style={{ borderTop: "1px solid rgba(13,13,13,0.06)", padding: "0.875rem 0", display: "grid", gridTemplateColumns: "150px 1fr", gap: "1rem" }}>
                <span style={{ fontSize: "11px", color: "rgba(13,13,13,0.4)", textTransform: "uppercase", letterSpacing: "0.15em", paddingTop: "1px" }}>{label}</span>
                <span style={{ fontSize: "14px", color: "#0D0D0D", lineHeight: 1.5 }}>{val}</span>
              </div>
            ))}
            <div style={{ marginTop: "1.75rem", display: "flex", gap: "0.75rem" }}>
              <a href={`mailto:${selected.email}`} style={{ flex: 1, padding: "11px", background: "#0D0D0D", color: "white", textDecoration: "none", textAlign: "center", fontSize: "12px", letterSpacing: "0.1em" }}>
                Répondre par courriel
              </a>
              {selected.telephone && (
                <a href={`tel:${selected.telephone}`} style={{ flex: 1, padding: "11px", background: "#F0EBE2", color: "#0D0D0D", textDecoration: "none", textAlign: "center", fontSize: "12px", letterSpacing: "0.1em" }}>
                  Appeler
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
