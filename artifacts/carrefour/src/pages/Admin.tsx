import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";

type Submission = {
  id: string;
  date: string;
  entreprise: string;
  type: string;
  employes: string;
  frequence: string;
  contact: string;
  email: string;
  telephone: string;
  notes: string;
};

const TOKEN_KEY = "nc_admin_token";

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

  function logout() {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setSubmissions([]);
  }

  function fmt(iso: string) {
    const d = new Date(iso);
    return d.toLocaleDateString("fr-CA", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  if (!token) {
    return (
      <div style={{ fontFamily: "'Inter', sans-serif", background: "#FAF8F5", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ width: "100%", maxWidth: "380px" }}>
          <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
            <div style={{ width: "28px", height: "1px", background: "#B8924A", margin: "0 auto 1.5rem" }} />
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "2rem", color: "#0D0D0D", margin: 0 }}>Accès privé</h1>
          </div>
          <form onSubmit={login} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Identifiant"
              autoComplete="username"
              style={{ width: "100%", padding: "12px 14px", border: "1px solid rgba(13,13,13,0.15)", background: "white", fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#0D0D0D", outline: "none", boxSizing: "border-box" }}
            />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Mot de passe"
              autoComplete="current-password"
              style={{ width: "100%", padding: "12px 14px", border: "1px solid rgba(13,13,13,0.15)", background: "white", fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#0D0D0D", outline: "none", boxSizing: "border-box" }}
            />
            {loginError && (
              <p style={{ color: "#c0392b", fontSize: "13px", margin: 0 }}>{loginError}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              style={{ padding: "13px", background: "#0D0D0D", color: "#fff", border: "none", fontSize: "13px", letterSpacing: "0.1em", cursor: "pointer", fontFamily: "'Inter', sans-serif", opacity: loading ? 0.6 : 1 }}
            >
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
            <a href="https://agmds.com" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "4px", padding: "6px 12px 6px 8px", textDecoration: "none", transition: "background 0.2s" }} onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")} onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}>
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
        {/* Stats */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" }}>
          <div style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", padding: "1.25rem 1.75rem", flex: "1", minWidth: "160px" }}>
            <p style={{ color: "rgba(13,13,13,0.45)", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 4px" }}>Total</p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 400, color: "#B8924A", margin: 0 }}>{submissions.length}</p>
          </div>
          {submissions[0] && (
            <div style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", padding: "1.25rem 1.75rem", flex: "2", minWidth: "200px" }}>
              <p style={{ color: "rgba(13,13,13,0.45)", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 4px" }}>Dernière soumission</p>
              <p style={{ fontSize: "14px", fontWeight: 500, color: "#0D0D0D", margin: 0 }}>{submissions[0].entreprise} <span style={{ fontWeight: 300, color: "rgba(13,13,13,0.5)" }}>— {fmt(submissions[0].date)}</span></p>
            </div>
          )}
        </div>

        {/* Table */}
        {fetching ? (
          <p style={{ color: "rgba(13,13,13,0.4)", fontSize: "14px" }}>Chargement…</p>
        ) : submissions.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "rgba(13,13,13,0.35)", fontSize: "14px" }}>Aucune soumission pour l'instant.</div>
        ) : (
          <div style={{ background: "white", border: "1px solid rgba(13,13,13,0.08)", overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid rgba(13,13,13,0.08)", background: "#F7F4EF" }}>
                    {["Date", "Entreprise", "Type", "Employés", "Fréquence", "Contact", "Courriel", "Téléphone", "Notes"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(13,13,13,0.45)", fontWeight: 500, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((s, i) => (
                    <tr
                      key={s.id}
                      onClick={() => setSelected(s)}
                      style={{ borderBottom: "1px solid rgba(13,13,13,0.05)", cursor: "pointer", background: i % 2 === 0 ? "white" : "#FDFBF9", transition: "background 0.15s" }}
                      onMouseEnter={e => (e.currentTarget.style.background = "#F7F3EC")}
                      onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? "white" : "#FDFBF9")}
                    >
                      <td style={{ padding: "12px 16px", color: "rgba(13,13,13,0.5)", whiteSpace: "nowrap" }}>{fmt(s.date)}</td>
                      <td style={{ padding: "12px 16px", fontWeight: 500, color: "#0D0D0D" }}>{s.entreprise}</td>
                      <td style={{ padding: "12px 16px", color: "rgba(13,13,13,0.7)" }}>{s.type}</td>
                      <td style={{ padding: "12px 16px", color: "rgba(13,13,13,0.6)", textAlign: "center" }}>{s.employes || "—"}</td>
                      <td style={{ padding: "12px 16px", color: "rgba(13,13,13,0.6)" }}>{s.frequence || "—"}</td>
                      <td style={{ padding: "12px 16px", color: "#0D0D0D" }}>{s.contact}</td>
                      <td style={{ padding: "12px 16px" }}><a href={`mailto:${s.email}`} style={{ color: "#B8924A", textDecoration: "none" }}>{s.email}</a></td>
                      <td style={{ padding: "12px 16px", color: "rgba(13,13,13,0.6)" }}>{s.telephone || "—"}</td>
                      <td style={{ padding: "12px 16px", color: "rgba(13,13,13,0.5)", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.notes || "—"}</td>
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
          <div onClick={e => e.stopPropagation()} style={{ background: "white", maxWidth: "560px", width: "100%", padding: "2.5rem", maxHeight: "80vh", overflowY: "auto" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.75rem" }}>
              <div>
                <p style={{ color: "rgba(13,13,13,0.4)", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 4px" }}>{fmt(selected.date)}</p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.6rem", color: "#0D0D0D", margin: 0 }}>{selected.entreprise}</h2>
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
              <div key={label} style={{ borderTop: "1px solid rgba(13,13,13,0.06)", padding: "0.875rem 0", display: "grid", gridTemplateColumns: "140px 1fr", gap: "1rem" }}>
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
