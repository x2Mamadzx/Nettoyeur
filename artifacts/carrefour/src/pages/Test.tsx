import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";

type Props = { dirty?: boolean; uid: string };

function Gentleman({ dirty = false, uid }: Props) {
  const bgId = `bg-${uid}`;
  const blurId = `blur-${uid}`;

  return (
    <svg viewBox="0 0 300 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
      <defs>
        <radialGradient id={bgId} cx="50%" cy="28%" r="72%">
          <stop offset="0%" stopColor={dirty ? "#E4DFD5" : "#EDEEF5"} />
          <stop offset="100%" stopColor={dirty ? "#CEC9BF" : "#D8DCE8"} />
        </radialGradient>
        {dirty && (
          <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.8" />
          </filter>
        )}
      </defs>

      <rect width="300" height="500" fill={`url(#${bgId})`} />
      <ellipse cx="150" cy="496" rx="78" ry="6" fill="rgba(0,0,0,0.13)" />

      {/* ── TROUSERS ── */}
      <path d="M108,383 L108,500 L148,500 L151,422 L154,500 L192,500 L192,383 Z" fill="#181826" />
      <line x1="128" y1="383" x2="128" y2="500" stroke="#1e1e30" strokeWidth="1.5" />
      <line x1="172" y1="383" x2="172" y2="500" stroke="#111120" strokeWidth="1.5" />

      {/* Belt */}
      <rect x="106" y="373" width="88" height="13" fill="#1c1c2c" rx="2" />
      <rect x="142" y="370" width="16" height="19" fill="#B8924A" rx="2" />
      <rect x="144" y="372" width="12" height="15" fill="none" stroke="#8A6B32" strokeWidth="1.5" rx="1" />

      {/* ── JACKET BODY ── */}
      <path d="M150,385 L38,385 L38,192 Q58,181 80,177 L112,173 Q131,181 148,196 Z" fill="#1D2134" />
      <path d="M150,385 L262,385 L262,192 Q242,181 220,177 L188,173 Q169,181 152,196 Z" fill="#22253E" />

      {/* ── LAPELS ── */}
      <path d="M148,196 Q127,185 107,177 L77,210 L96,233 Q120,222 142,245 L148,220 Z" fill="#282A46" />
      <path d="M152,196 Q173,185 193,177 L223,210 L204,233 Q180,222 158,245 L152,220 Z" fill="#252342" />
      <path d="M107,177 L77,210 L96,233" stroke="#181830" strokeWidth="1.2" fill="none" />
      <path d="M193,177 L223,210 L204,233" stroke="#181830" strokeWidth="1.2" fill="none" />

      {/* ── SHIRT ── */}
      <path d="M142,245 Q148,238 152,238 Q156,238 160,245 L164,352 Q150,360 136,352 Z" fill="#F5F2EC" />
      <path d="M123,200 L142,245 L152,228 Z" fill="#F5F2EC" />
      <path d="M177,200 L158,245 L148,228 Z" fill="#F0EDE6" />

      {/* ── TIE ── */}
      <g transform={dirty ? "rotate(-1.8, 150, 295)" : undefined}>
        <path d="M145,238 L155,238 L163,328 L150,346 L137,328 Z" fill="#B8924A" />
        <path d="M144,238 Q150,230 156,238 L154,250 L146,250 Z" fill="#9A7230" />
        {!dirty && (
          <>
            <line x1="149" y1="268" x2="154" y2="300" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <line x1="147" y1="285" x2="152" y2="317" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
          </>
        )}
      </g>

      {/* ── SLEEVES ── */}
      <path d="M38,192 L16,200 L20,358 L70,358 L72,192 Z" fill="#1D2134" />
      <path d="M262,192 L284,200 L280,358 L230,358 L228,192 Z" fill="#22253E" />
      <line x1="38" y1="192" x2="38" y2="358" stroke="#18182e" strokeWidth="1" />
      <line x1="262" y1="192" x2="262" y2="358" stroke="#1a1a2e" strokeWidth="1" />

      {/* Cuffs */}
      <rect x="18" y="347" width="52" height="19" rx="3" fill="#F5F2EC" />
      <line x1="44" y1="347" x2="44" y2="366" stroke="#DDD8D0" strokeWidth="0.8" />
      <rect x="230" y="347" width="52" height="19" rx="3" fill="#F5F2EC" />
      <line x1="256" y1="347" x2="256" y2="366" stroke="#DDD8D0" strokeWidth="0.8" />
      <circle cx="34" cy="357" r="3" fill="#C8C5BE" />
      <circle cx="54" cy="357" r="3" fill="#C8C5BE" />
      <circle cx="246" cy="357" r="3" fill="#C8C5BE" />
      <circle cx="266" cy="357" r="3" fill="#C8C5BE" />

      {/* ── POCKET + SQUARE ── */}
      <rect x="180" y="215" width="30" height="20" rx="2" fill="#181a2c" stroke="#282c40" strokeWidth="0.8" />
      {!dirty && (
        <path d="M183,215 Q187,204 191,207 Q195,203 199,207 Q203,204 207,215" fill="#B8924A" />
      )}

      {/* ── BUTTONS ── */}
      <circle cx="150" cy="272" r="6" fill="#15172a" stroke="#282a3e" strokeWidth="1.5" />
      <circle cx="150" cy="304" r="6" fill="#15172a" stroke="#282a3e" strokeWidth="1.5" />
      <circle cx="150" cy="336" r="6" fill="#15172a" stroke="#282a3e" strokeWidth="1.5" />
      <line x1="147" y1="272" x2="153" y2="272" stroke="#22243a" strokeWidth="1" />
      <line x1="147" y1="304" x2="153" y2="304" stroke="#22243a" strokeWidth="1" />
      <line x1="147" y1="336" x2="153" y2="336" stroke="#22243a" strokeWidth="1" />

      {/* Jacket stitching */}
      <path d="M80,210 L104,235" stroke="#282a3e" strokeWidth="0.9" fill="none" />
      <path d="M220,210 L196,235" stroke="#282a3e" strokeWidth="0.9" fill="none" />

      {/* ── NECK ── */}
      <path d="M134,165 Q150,157 166,165 L170,189 Q150,196 130,189 Z" fill="#D4926A" />

      {/* ── HEAD ── */}
      <ellipse cx="150" cy="100" rx="55" ry="65" fill="#D4926A" />

      {/* ── HAIR ── */}
      <path d="M95,84 Q97,30 150,26 Q203,30 205,84 Q200,46 150,44 Q100,46 95,84 Z" fill="#2C1A08" />
      <path d="M95,84 Q92,106 96,128 Q98,94 108,82 Z" fill="#2C1A08" />
      <path d="M205,84 Q208,106 204,128 Q202,94 192,82 Z" fill="#2C1A08" />

      {/* ── EARS ── */}
      <ellipse cx="95" cy="108" rx="11" ry="15" fill="#D4926A" />
      <ellipse cx="97" cy="108" rx="7" ry="11" fill="#BE8052" />
      <ellipse cx="205" cy="108" rx="11" ry="15" fill="#D4926A" />
      <ellipse cx="203" cy="108" rx="7" ry="11" fill="#BE8052" />

      {/* ── EYEBROWS ── */}
      <path d="M118,87 Q131,81 144,86" stroke="#2C1A08" strokeWidth="3.2" fill="none" strokeLinecap="round"
        transform={dirty ? "rotate(4,131,86)" : undefined} />
      <path d="M156,86 Q169,81 182,87" stroke="#2C1A08" strokeWidth="3.2" fill="none" strokeLinecap="round"
        transform={dirty ? "rotate(-4,169,86)" : undefined} />

      {/* ── EYES ── */}
      <ellipse cx="131" cy="102" rx="10.5" ry="8" fill="white" />
      <circle cx="131" cy="102" r="5.5" fill="#3C2510" />
      <circle cx="132.8" cy="100.5" r="2" fill="white" />
      <ellipse cx="169" cy="102" rx="10.5" ry="8" fill="white" />
      <circle cx="169" cy="102" r="5.5" fill="#3C2510" />
      <circle cx="170.8" cy="100.5" r="2" fill="white" />

      {/* ── NOSE ── */}
      <path d="M146,113 Q143,126 140,130 Q150,135 160,130 Q157,126 154,113" fill="#BE8052" opacity="0.55" />

      {/* ── MOUTH ── */}
      {dirty ? (
        <path d="M139,144 Q150,148 161,144" stroke="#2C1A08" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M135,141 Q150,158 165,141" stroke="#2C1A08" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      )}

      {/* ── DIRTY OVERLAYS ── */}
      {dirty && (
        <g>
          {/* Coffee stain — left lapel */}
          <ellipse cx="90" cy="219" rx="23" ry="17" fill="rgba(101,55,10,0.48)" filter={`url(#${blurId})`} />
          <ellipse cx="93" cy="223" rx="14" ry="10" fill="rgba(85,42,8,0.68)" />
          <ellipse cx="82" cy="213" rx="7" ry="5" fill="rgba(110,60,12,0.52)" filter={`url(#${blurId})`} />
          <ellipse cx="98" cy="231" rx="4" ry="3" fill="rgba(100,55,10,0.62)" />
          {/* Small drip below stain */}
          <ellipse cx="92" cy="239" rx="2.5" ry="4" fill="rgba(85,42,8,0.5)" />

          {/* Grease spot — right jacket panel */}
          <ellipse cx="214" cy="296" rx="10" ry="7.5" fill="rgba(80,60,30,0.42)" filter={`url(#${blurId})`} />
          <ellipse cx="217" cy="300" rx="5.5" ry="4.2" fill="rgba(70,50,20,0.62)" />

          {/* Food stain on shirt */}
          <ellipse cx="157" cy="280" rx="7.5" ry="5.5" fill="rgba(180,140,40,0.48)" filter={`url(#${blurId})`} />
          <ellipse cx="157" cy="281" rx="4.2" ry="3.2" fill="rgba(160,120,30,0.58)" />

          {/* Small spot near pocket */}
          <ellipse cx="200" cy="245" rx="4.5" ry="3.5" fill="rgba(120,70,20,0.68)" />

          {/* HOLE — left elbow */}
          <path d="M54,300 Q50,293 46,298 Q43,306 49,312 Q56,314 62,308 Q65,300 54,300 Z" fill="#0A0A18" />
          <path d="M54,300 Q50,293 46,298 Q43,306 49,312 Q56,314 62,308 Q65,300 54,300 Z"
            fill="none" stroke="#1a1a2c" strokeWidth="1.5" />
          <line x1="51" y1="294" x2="47" y2="288" stroke="#2e2a3e" strokeWidth="1.2" />
          <line x1="46" y1="300" x2="40" y2="298" stroke="#2e2a3e" strokeWidth="1.2" />
          <line x1="57" y1="314" x2="55" y2="320" stroke="#2e2a3e" strokeWidth="1.2" />
          <line x1="63" y1="307" x2="69" y2="308" stroke="#2e2a3e" strokeWidth="1.2" />

          {/* Small wear — right jacket body */}
          <path d="M238,268 Q235,262 232,265 Q229,270 233,274 Q239,274 238,268 Z" fill="#0A0A18" />

          {/* Wrinkle lines */}
          <path d="M76,255 Q89,267 86,283" stroke="#15152A" strokeWidth="1.5" fill="none" opacity="0.7" />
          <path d="M227,252 Q216,263 219,279" stroke="#181828" strokeWidth="1.5" fill="none" opacity="0.7" />
          <path d="M81,308 Q95,318 89,333" stroke="#15152A" strokeWidth="1.3" fill="none" opacity="0.55" />
          <path d="M220,298 Q225,312 217,323" stroke="#181828" strokeWidth="1.3" fill="none" opacity="0.55" />

          {/* Shoulder dust */}
          <ellipse cx="66" cy="196" rx="23" ry="10" fill="rgba(130,110,80,0.22)" filter={`url(#${blurId})`} />
          <ellipse cx="244" cy="194" rx="20" ry="8" fill="rgba(130,110,80,0.18)" filter={`url(#${blurId})`} />
        </g>
      )}
    </svg>
  );
}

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
    const onMove = (clientX: number) => { if (dragging.current) updatePos(clientX); };
    const onMouseMove = (e: MouseEvent) => onMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => { e.preventDefault(); onMove(e.touches[0].clientX); };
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

  const startDrag = () => { dragging.current = true; };

  return (
    <div style={{ minHeight: "100vh", background: "#FAF8F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "4rem 1.5rem 3rem" }}>

      {/* Back link */}
      <Link href="/">
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(13,13,13,0.35)", cursor: "pointer", display: "block", marginBottom: "2.5rem" }}>
          ← Retour à l'accueil
        </span>
      </Link>

      {/* Title */}
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,6vw,3.2rem)", fontWeight: 300, color: "#0D0D0D", textAlign: "center", marginBottom: "0.4rem" }}>
        La différence Carrefour
      </h1>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(13,13,13,0.42)", letterSpacing: "0.08em", textAlign: "center", marginBottom: "2.5rem" }}>
        Glissez le curseur pour révéler la transformation
      </p>

      {/* Slider container */}
      <div
        ref={containerRef}
        onMouseDown={(e) => { startDrag(); updatePos(e.clientX); }}
        onTouchStart={(e) => { startDrag(); updatePos(e.touches[0].clientX); }}
        style={{
          position: "relative",
          width: "min(340px, 90vw)",
          height: "min(566px, 150vw)",
          borderRadius: "12px",
          overflow: "hidden",
          cursor: "ew-resize",
          userSelect: "none",
          boxShadow: "0 20px 60px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.1)",
        }}
      >
        {/* APRÈS — base layer (full width) */}
        <div style={{ position: "absolute", inset: 0 }}>
          <Gentleman dirty={false} uid="after" />
        </div>

        {/* AVANT — clipped layer (left portion) */}
        <div style={{
          position: "absolute", inset: 0,
          clipPath: `polygon(0 0, ${pos}% 0, ${pos}% 100%, 0 100%)`,
        }}>
          <Gentleman dirty={true} uid="before" />
        </div>

        {/* Divider line */}
        <div style={{
          position: "absolute", top: 0, bottom: 0,
          left: `${pos}%`, transform: "translateX(-50%)",
          width: "2px",
          background: "rgba(255,255,255,0.92)",
          boxShadow: "0 0 12px rgba(0,0,0,0.3)",
          pointerEvents: "none",
        }} />

        {/* Drag handle */}
        <div
          onMouseDown={startDrag}
          onTouchStart={startDrag}
          style={{
            position: "absolute",
            top: "50%", left: `${pos}%`,
            transform: "translate(-50%, -50%)",
            width: "48px", height: "48px",
            borderRadius: "50%",
            background: "white",
            boxShadow: "0 2px 16px rgba(0,0,0,0.28)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "ew-resize",
            zIndex: 10,
            border: "1.5px solid rgba(184,146,74,0.3)",
          }}
        >
          <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
            <path d="M6 1L1 7L6 13" stroke="#B8924A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 1L21 7L16 13" stroke="#B8924A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* AVANT label */}
        {pos > 18 && (
          <div style={{
            position: "absolute", top: "14px", left: "14px",
            background: "rgba(13,13,13,0.52)", backdropFilter: "blur(6px)",
            color: "white", padding: "4px 13px", borderRadius: "20px",
            fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase",
            pointerEvents: "none",
          }}>AVANT</div>
        )}

        {/* APRÈS label */}
        {pos < 82 && (
          <div style={{
            position: "absolute", top: "14px", right: "14px",
            background: "rgba(184,146,74,0.9)",
            color: "white", padding: "4px 13px", borderRadius: "20px",
            fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase",
            pointerEvents: "none",
          }}>APRÈS</div>
        )}
      </div>

      {/* Caption */}
      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "1.1rem", fontStyle: "italic",
        color: "rgba(13,13,13,0.38)",
        textAlign: "center",
        marginTop: "2rem",
        maxWidth: "320px",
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
