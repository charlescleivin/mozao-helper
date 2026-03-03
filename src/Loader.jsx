import { useEffect, useState } from "react";

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase]       = useState(0); // 0=loading 1=done 2=exit

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        const jump = p < 60 ? Math.random() * 6 + 2 : Math.random() * 3 + 1;
        return Math.min(100, p + jump);
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => setPhase(1), 300);
      setTimeout(() => setPhase(2), 1400);
      setTimeout(() => onFinish?.(), 1900);
    }
  }, [progress]);

  const messages = [
    "Acordando os mozões…",
    "Aquecendo as patinhas…",
    "Preparando as ronronadas…",
    "Carregando o amor…",
    "Quase lá, meu bem…",
  ];
  const msgIdx = Math.min(4, Math.floor(progress / 20));

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "var(--cream)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "var(--sans)",
      opacity: phase === 2 ? 0 : 1,
      transform: phase === 2 ? "scale(1.04)" : "scale(1)",
      transition: "opacity .6s ease, transform .6s ease",
      zIndex: 9999,
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Nunito:wght@300;400;500;600&display=swap');
        :root {
          --cream:   #FDF8F2;
          --peach:   #F5C5A3;
          --rose:    #E8A0A0;
          --gold:    #D4A867;
          --brown:   #8B6355;
          --text:    #5C4033;
          --muted:   #A68B7B;
          --serif:   'Playfair Display', Georgia, serif;
          --sans:    'Nunito', system-ui, sans-serif;
        }
        @keyframes spin     { to { transform: rotate(360deg); } }
        @keyframes spinRev  { to { transform: rotate(-360deg); } }
        @keyframes pulse    { 0%,100%{opacity:.5;transform:scale(.97)} 50%{opacity:1;transform:scale(1.03)} }
        @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes floatHeart { 0%{opacity:0;transform:translateY(0) scale(.5)} 60%{opacity:1} 100%{opacity:0;transform:translateY(-80px) scale(1.2)} }
        @keyframes fadeSlide { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer  { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes heartbeat { 0%,100%{transform:scale(1)} 14%{transform:scale(1.2)} 28%{transform:scale(1)} 42%{transform:scale(1.1)} 70%{transform:scale(1)} }
        @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:.3} }

        .ring-outer {
          animation: spin 3.5s linear infinite;
        }
        .ring-inner {
          animation: spinRev 2.2s linear infinite;
        }
        .cats-img {
          animation: float 4s ease-in-out infinite;
        }
        .cats-glow {
          animation: pulse 2.5s ease-in-out infinite;
        }
        .msg-text {
          animation: fadeSlide .4s ease both;
        }
        .heart-beat {
          animation: heartbeat 1.4s ease infinite;
        }
        .progress-fill {
          transition: width .15s ease;
        }
        .brand-shimmer {
          background: linear-gradient(90deg, var(--text) 0%, var(--gold) 40%, var(--rose) 60%, var(--text) 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      {/* Floating hearts bg */}
      {[...Array(8)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${10 + i * 12}%`,
          bottom: `${15 + (i % 3) * 10}%`,
          fontSize: 14 + (i % 3) * 8,
          opacity: 0,
          animation: `floatHeart ${2.5 + i * .4}s ease-in-out ${i * .35}s infinite`,
          pointerEvents: "none",
          userSelect: "none",
        }}>
          {["🩷","🐾","💛","🩶","🐱","🤍","🧡","💕"][i]}
        </div>
      ))}

      {/* Image container */}
      <div style={{ position: "relative", width: 280, height: 280, marginBottom: 36 }}>

        {/* Outer spinning ring */}
        <div className="ring-outer" style={{
          position: "absolute", inset: -14,
          borderRadius: "50%",
          background: "conic-gradient(from 0deg, transparent 0%, var(--peach) 20%, var(--rose) 40%, var(--gold) 60%, var(--peach) 80%, transparent 100%)",
          padding: 3,
        }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "var(--cream)" }} />
        </div>

        {/* Inner spinning ring (slower, reverse) */}
        <div className="ring-inner" style={{
          position: "absolute", inset: -6,
          borderRadius: "50%",
          background: "conic-gradient(from 180deg, transparent 0%, var(--gold) 25%, transparent 50%, var(--rose) 75%, transparent 100%)",
          padding: 2,
        }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "var(--cream)" }} />
        </div>

        {/* Glow layer */}
        <div className="cats-glow" style={{
          position: "absolute", inset: 0,
          borderRadius: "50%",
          boxShadow: "0 0 40px 12px rgba(232,160,160,.35), 0 0 80px 24px rgba(212,168,103,.15)",
        }} />

        {/* Photo */}
        <div className="cats-img" style={{
          position: "relative", width: "100%", height: "100%",
          borderRadius: "50%", overflow: "hidden",
          border: "4px solid var(--cream)",
          boxShadow: "0 12px 40px rgba(92,64,51,.18)",
        }}>
          <img src="/cats.jpg" alt="Mozões" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }} />
        </div>

        {/* Orbiting paw dot */}
        <div className="ring-outer" style={{
          position: "absolute", inset: -18,
          borderRadius: "50%",
          background: "transparent",
        }}>
          <div style={{
            position: "absolute", top: 0, left: "50%",
            transform: "translateX(-50%)",
            width: 18, height: 18,
            background: "var(--peach)",
            borderRadius: "50%",
            border: "2px solid var(--cream)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 9,
          }}>🐾</div>
        </div>

        {/* Done checkmark overlay */}
        {phase >= 1 && (
          <div style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background: "rgba(253,248,242,.88)",
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: "fadeSlide .4s ease",
            backdropFilter: "blur(2px)",
          }}>
            <div style={{ fontSize: 52, animation: "heartbeat 1s ease" }}>🐱💕</div>
          </div>
        )}
      </div>

      {/* Brand name */}
      <h1 className="brand-shimmer" style={{
        fontFamily: "var(--serif)",
        fontSize: 32,
        fontWeight: 500,
        letterSpacing: "-.01em",
        marginBottom: 4,
        lineHeight: 1,
      }}>
        Mozão Helper
      </h1>
      <div style={{
        fontFamily: "var(--sans)", fontSize: 13, color: "var(--rose)",
        letterSpacing: ".18em", textTransform: "uppercase", fontWeight: 600,
        marginBottom: 32,
      }}>
        s2 s2 s2
      </div>

      {/* Progress bar */}
      <div style={{ width: 240, marginBottom: 12 }}>
        <div style={{
          height: 3, background: "#EBD9CF", borderRadius: 999,
          overflow: "hidden",
        }}>
          <div className="progress-fill" style={{
            height: "100%",
            width: `${progress}%`,
            borderRadius: 999,
            background: "linear-gradient(90deg, var(--peach), var(--rose), var(--gold))",
          }} />
        </div>
      </div>

      {/* Status message */}
      <div className="msg-text" key={msgIdx} style={{
        fontFamily: "var(--sans)", fontSize: 12, color: "var(--muted)",
        letterSpacing: ".06em", display: "flex", alignItems: "center", gap: 6,
      }}>
        <span style={{ animation: "blink 1s ease infinite" }}>●</span>
        {phase >= 1 ? "Pronto, mozão! 🎉" : messages[msgIdx]}
        <span style={{ fontFamily: "var(--sans)", fontSize: 11, color: "#C8B4AB", marginLeft: 4 }}>
          {progress.toFixed(0)}%
        </span>
      </div>
    </div>
  );
}