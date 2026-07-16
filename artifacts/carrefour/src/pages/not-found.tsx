import { Link } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", background: "#FAF8F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "'Inter', sans-serif" }}>
      <Link href="/">
        <img src={logoImg} alt="Nettoyeur du Carrefour" style={{ height: "52px", width: "auto", objectFit: "contain", marginBottom: "3rem", cursor: "pointer", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.12))" }} />
      </Link>

      <div style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2rem" }} />

      <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.45em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
        Erreur
      </p>

      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(5rem, 15vw, 9rem)", fontWeight: 300, color: "#0D0D0D", lineHeight: 1, marginBottom: "1rem", letterSpacing: "-0.02em" }}>
        404
      </h1>

      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.25rem, 3vw, 1.75rem)", fontWeight: 400, color: "#0D0D0D", marginBottom: "0.75rem", textAlign: "center" }}>
        Cette page est introuvable.
      </p>

      <p style={{ fontSize: "0.875rem", color: "rgba(13,13,13,0.5)", marginBottom: "3rem", textAlign: "center", maxWidth: "380px", lineHeight: 1.6 }}>
        La page que vous cherchez n'existe pas ou a été déplacée.
      </p>

      <Link href="/">
        <button style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", padding: "0.875rem 2.5rem", background: "#0D0D0D", color: "#FAF8F5", border: "none", cursor: "pointer" }}>
          Retour à l'accueil
        </button>
      </Link>
    </div>
  );
}
