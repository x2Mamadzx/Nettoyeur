import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Deposer from "@/pages/Deposer";
import Services from "@/pages/Services";
import Soumission from "@/pages/Soumission";
import Formulaire from "@/pages/Formulaire";
import ServiceDetail from "@/pages/ServiceDetail";
import Admin from "@/pages/Admin";
import PolitiqueConfidentialite from "@/pages/PolitiqueConfidentialite";
import Test from "@/pages/Test";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function PrivacyLink() {
  const [location] = useLocation();
  if (location.startsWith("/admin")) return null;
  return (
    <div style={{
      background: "#EDE8DF",
      padding: "10px 32px",
      display: "flex",
      justifyContent: "center",
    }}>
      <a
        href="/politique-de-confidentialite"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "10px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(13,13,13,0.28)",
          textDecoration: "none",
          transition: "color 0.2s",
        }}
        onMouseEnter={e => (e.currentTarget.style.color = "#B8924A")}
        onMouseLeave={e => (e.currentTarget.style.color = "rgba(13,13,13,0.28)")}
      >
        Politique de confidentialité
      </a>
    </div>
  );
}

function MdsCredit() {
  const [location] = useLocation();
  if (location.startsWith("/admin")) return null;
  return (
    <a
      href="https://agmds.com"
      target="_blank"
      rel="noopener noreferrer"
      title="MDS Marketing"
      style={{
        background: "#FAF8F5",
        padding: "10px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        textDecoration: "none",
        opacity: 0.85,
        transition: "opacity 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
      onMouseLeave={e => (e.currentTarget.style.opacity = "0.85")}
    >
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "10px",
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "rgba(13,13,13,0.2)",
      }}>
        Agence
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "10px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#0D0D0D",
        }}>
          Propulsé par
        </span>
        <img
          src="/mds-marketing-logo.jpg"
          alt="MDS Marketing"
          style={{ height: "28px", width: "auto", display: "block" }}
        />
      </span>
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "10px",
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "rgba(13,13,13,0.2)",
      }}>
        Marketing
      </span>
    </a>
  );
}

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
    <div style={{ position: "relative" }}>
      {/* Cream veil — fades away to reveal the new page */}
      <AnimatePresence>
        <motion.div
          key={location + "-veil"}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position: "fixed",
            inset: 0,
            background: "#FAF8F5",
            zIndex: 150,
            pointerEvents: "none",
          }}
        />
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={location}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
        >
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/deposer" component={Deposer} />
            <Route path="/services" component={Services} />
            <Route path="/services/:slug" component={ServiceDetail} />
            <Route path="/soumission" component={Soumission} />
            <Route path="/formulaire" component={Formulaire} />
            <Route path="/admin" component={Admin} />
            <Route path="/politique-de-confidentialite" component={PolitiqueConfidentialite} />
            <Route path="/test" component={Test} />
            <Route component={NotFound} />
          </Switch>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <ScrollToTop />
          <AnimatedRoutes />
          <PrivacyLink />
          <MdsCredit />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
