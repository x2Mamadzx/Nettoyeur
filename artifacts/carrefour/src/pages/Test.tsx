import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import avantImg from "@assets/veston-avant.png";
import apresImg from "@assets/veston-apres.png";

export default function Test() {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos((x / rect.width) * 100);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => { if (dragging.current) updatePos(e.clientX); };
    const onTouchMove = (e: TouchEvent) => { e.preventDefault(); if (dragging.current) updatePos(e.touches[0].clientX); };
    const onUp = () => { dragging.current = false; };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#FAF8F5",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "4rem 1.5rem 3rem",
    }}>

      <Link href="/">
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "11px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(13,13,13,0.35)",
          cursor: "pointer",
          display: "block",
          marginBottom: "2.5rem",
        }}>
          ← Retour à l'accueil
        </span>
      </Link>

      <h1 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "clamp(2rem, 6vw, 3.2rem)",
        fontWeight: 300,
        color: "#0D0D0D",
        textAlign: "center",
        marginBottom: "0.4rem",
      }}>
        La différence Carrefour
      </h1>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "13px",
        color: "rgba(13,13,13,0.42)",
        letterSpacing: "0.08em",
        textAlign: "center",
        marginBottom: "2.5rem",
      }}>
        Glissez le curseur pour révéler la transformation
      </p>

      {/* ── SLIDER CONTAINER ── */}
      <div
        ref={containerRef}
        onMouseDown={(e) => { dragging.current = true; updatePos(e.clientX); }}
        onTouchStart={(e) => { dragging.current = true; updatePos(e.touches[0].clientX); }}
        style={{
          position: "relative",
          width: "min(400px, 90vw)",
          aspectRatio: "3 / 4",
          borderRadius: "14px",
          overflow: "hidden",
          cursor: "ew-resize",
          userSelect: "none",
          boxShadow: "0 24px 70px rgba(0,0,0,0.22), 0 4px 18px rgba(0,0,0,0.10)",
        }}
      >
        {/* APRÈS — base layer (full width) */}
        <img
          src={apresImg}
          alt="Après nettoyage"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
            pointerEvents: "none",
            draggable: false,
          } as React.CSSProperties}
        />

        {/* AVANT — clipped layer (left portion) */}
        <div style={{
          position: "absolute",
          inset: 0,
          clipPath: `polygon(0 0, ${pos}% 0, ${pos}% 100%, 0 100%)`,
        }}>
          <img
            src={avantImg}
            alt="Avant nettoyage"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              display: "block",
              pointerEvents: "none",
            } as React.CSSProperties}
          />
        </div>

        {/* Divider line */}
        <div style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${pos}%`,
          transform: "translateX(-50%)",
          width: "2px",
          background: "rgba(255,255,255,0.95)",
          boxShadow: "0 0 14px rgba(0,0,0,0.35)",
          pointerEvents: "none",
        }} />

        {/* Drag handle */}
        <div
          onMouseDown={(e) => { e.stopPropagation(); dragging.current = true; }}
          onTouchStart={(e) => { e.stopPropagation(); dragging.current = true; }}
          style={{
            position: "absolute",
            top: "50%",
            left: `${pos}%`,
            transform: "translate(-50%, -50%)",
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            background: "white",
            boxShadow: "0 2px 20px rgba(0,0,0,0.30)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "ew-resize",
            zIndex: 10,
            border: "1.5px solid rgba(184,146,74,0.35)",
          }}
        >
          <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
            <path d="M7 1L1 7L7 13" stroke="#B8924A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17 1L23 7L17 13" stroke="#B8924A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* AVANT label */}
        {pos > 16 && (
          <div style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            background: "rgba(13,13,13,0.55)",
            backdropFilter: "blur(6px)",
            color: "white",
            padding: "5px 14px",
            borderRadius: "20px",
            fontFamily: "'Inter', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            pointerEvents: "none",
          }}>AVANT</div>
        )}

        {/* APRÈS label */}
        {pos < 84 && (
          <div style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "rgba(184,146,74,0.92)",
            color: "white",
            padding: "5px 14px",
            borderRadius: "20px",
            fontFamily: "'Inter', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            pointerEvents: "none",
          }}>APRÈS</div>
        )}
      </div>

      {/* Caption */}
      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "1.15rem",
        fontStyle: "italic",
        color: "rgba(13,13,13,0.38)",
        textAlign: "center",
        marginTop: "2rem",
        maxWidth: "340px",
        lineHeight: 1.7,
      }}>
        « Confiez-nous vos vêtements les plus précieux. »
      </p>

      <a
        href="/soumission"
        style={{
          marginTop: "1.75rem",
          fontFamily: "'Inter', sans-serif",
          fontSize: "11px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "#B8924A",
          textDecoration: "none",
          borderBottom: "1px solid rgba(184,146,74,0.4)",
          paddingBottom: "2px",
        }}
      >
        Obtenir une soumission
      </a>
    </div>
  );
}
