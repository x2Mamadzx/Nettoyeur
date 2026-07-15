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

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function MdsCredit() {
  const [location] = useLocation();
  if (location.startsWith("/admin")) return null;
  return (
    <div style={{
      background: "#0D0D0D",
      padding: "10px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
    }}>
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "10px",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.35)",
      }}>
        Propulsé par
      </span>
      <a
        href="https://agmds.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: "flex", alignItems: "center", opacity: 0.7, transition: "opacity 0.2s" }}
        onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={e => (e.currentTarget.style.opacity = "0.7")}
        title="MDS Marketing"
      >
        <img
          src="/mds-marketing-logo.jpg"
          alt="MDS Marketing"
          style={{ height: "22px", width: "auto", display: "block", filter: "brightness(0) invert(1)" }}
        />
      </a>
    </div>
  );
}

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/deposer" component={Deposer} />
          <Route path="/services" component={Services} />
          <Route path="/services/:slug" component={ServiceDetail} />
          <Route path="/soumission" component={Soumission} />
          <Route path="/formulaire" component={Formulaire} />
          <Route path="/admin" component={Admin} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <ScrollToTop />
          <AnimatedRoutes />
          <MdsCredit />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
