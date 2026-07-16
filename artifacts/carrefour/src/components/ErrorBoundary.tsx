import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "100vh", background: "#FAF8F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "'Inter', sans-serif" }}>
          <div style={{ width: "32px", height: "1px", background: "#B8924A", marginBottom: "2rem" }} />
          <p style={{ color: "#B8924A", fontSize: "10px", letterSpacing: "0.45em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
            Nettoyeur du Carrefour
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.75rem, 5vw, 2.5rem)", fontWeight: 300, color: "#0D0D0D", marginBottom: "1rem", textAlign: "center" }}>
            Une erreur inattendue s'est produite.
          </h1>
          <p style={{ fontSize: "0.875rem", color: "rgba(13,13,13,0.5)", marginBottom: "3rem", textAlign: "center", maxWidth: "380px", lineHeight: 1.6 }}>
            Veuillez actualiser la page. Si le problème persiste, contactez-nous au <a href="tel:4182283433" style={{ color: "#B8924A", textDecoration: "none" }}>418&nbsp;228-3433</a>.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", padding: "0.875rem 2.5rem", background: "#0D0D0D", color: "#FAF8F5", border: "none", cursor: "pointer" }}
          >
            Actualiser la page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
