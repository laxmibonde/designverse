import { useState } from "react";
import { T, ROOM_TYPES, DESIGN_STYLES } from "../utils/constants.js";
import GlowButton from "../components/ui/GlowButton.jsx";

const CHIP = (label, active, onClick) => (
  <div
    key={label}
    onClick={onClick}
    style={{
      padding: "12px 16px",
      border: `1px solid ${active ? T.accent : T.border}`,
      borderRadius: 12,
      cursor: "pointer",
      textAlign: "center",
      fontSize: 13,
      fontWeight: 600,
      transition: "all 0.15s",
      color: T.text,
      background: active ? T.accent + "22" : T.card,
    }}
  >
    {label}
  </div>
);

export default function Onboarding({ onDone, onNavigate }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    name: "",
    houseName: "",
    roomType: "Living Room",
    style: "Modern",
    purpose: "design",
  });
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const steps = [
    {
      title: "Let's get to know you 👋",
      subtitle: "Personalise your design experience.",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <input
            type="text"
            placeholder="Your first name…"
            value={data.name}
            onChange={(e) => set("name", e.target.value)}
          />
          <input
            type="text"
            placeholder="Give your home a name (e.g. 'The Loft')…"
            value={data.houseName}
            onChange={(e) => set("houseName", e.target.value)}
          />
        </div>
      ),
      canNext: data.name.trim().length > 0,
    },
    {
      title: "What room are you designing?",
      subtitle: "We'll tailor suggestions to your space.",
      content: (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
        >
          {ROOM_TYPES.map((r) =>
            CHIP(r, data.roomType === r, () => set("roomType", r)),
          )}
        </div>
      ),
      canNext: true,
    },
    {
      title: "Pick your style",
      subtitle: "AI suggestions will match your aesthetic.",
      content: (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
        >
          {DESIGN_STYLES.map((s) =>
            CHIP(s, data.style === s, () => set("style", s)),
          )}
        </div>
      ),
      canNext: true,
    },
    {
      title: "What's your main goal?",
      subtitle: "This helps us prioritise what matters most.",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { id: "design", label: "🎨 Design a beautiful room layout" },
            { id: "product", label: "🛒 Test furniture before buying" },
            { id: "both", label: "✨ Both!" },
          ].map((o) =>
            CHIP(o.label, data.purpose === o.id, () => set("purpose", o.id)),
          )}
        </div>
      ),
      canNext: true,
    },
  ];

  const current = steps[step];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "inherit",
        color: T.text,
        padding: 20,
      }}
    >
      <div
        style={{
          width: 500,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 24,
          padding: 48,
          animation: "fadeIn 0.3s ease",
        }}
      >
        {/* Progress */}
        <div style={{ display: "flex", gap: 8, marginBottom: 36 }}>
          {steps.map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                background: i <= step ? T.accent : T.border,
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>

        <p
          style={{
            fontSize: 12,
            color: T.muted,
            fontWeight: 700,
            letterSpacing: "0.08em",
            marginBottom: 8,
          }}
        >
          STEP {step + 1} OF {steps.length}
        </p>
        <h2
          style={{
            fontSize: 26,
            fontWeight: 800,
            marginBottom: 6,
            letterSpacing: "-0.02em",
          }}
        >
          {current.title}
        </h2>
        <p style={{ color: T.muted, fontSize: 14, marginBottom: 28 }}>
          {current.subtitle}
        </p>

        {current.content}

        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 36,
            justifyContent: "flex-end",
          }}
        >
          {step > 0 && (
            <GlowButton variant="ghost" onClick={() => setStep((s) => s - 1)}>
              ← Back
            </GlowButton>
          )}
          {step < steps.length - 1 ? (
            <GlowButton
              onClick={() => current.canNext && setStep((s) => s + 1)}
              disabled={!current.canNext}
            >
              Continue →
            </GlowButton>
          ) : (
            <GlowButton variant="gold" onClick={() => onDone(data)}>
              🎨 Start Designing!
            </GlowButton>
          )}
        </div>
      </div>
    </div>
  );
}
