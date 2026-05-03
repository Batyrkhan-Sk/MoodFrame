import React from "react";
import { Check, Loader } from "lucide-react";

export function GenerationPanel({ steps, currentStep, livePrompt, renderStatus, status }) {
  return (
    <div
      style={{
        padding: "24px",
        background: "#0A0A12",
        border: "1px solid #1E1E2E",
        borderRadius: 16,
        marginBottom: 24,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
        {steps.map((step, i) => {
          const isDone = i < currentStep;
          const isActive = i === currentStep && status === "generating";
          return (
            <div
              key={step}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: isDone || isActive ? 1 : 0.25,
                transition: "opacity 0.4s",
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  border: `1px solid ${isDone ? "#059669" : isActive ? "#7C5CFC" : "#1E1E2E"}`,
                  background: isDone ? "#059669" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.3s",
                }}
              >
                {isDone && <Check size={12} color="#fff" />}
                {isActive && (
                  <Loader
                    size={12}
                    color="#7C5CFC"
                    style={{ animation: "spin 1s linear infinite" }}
                  />
                )}
              </div>
              <span
                style={{
                  fontSize: 13,
                  fontFamily: "sans-serif",
                  color: isDone ? "#9CA3AF" : isActive ? "#E5E7EB" : "#374151",
                }}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>

      {livePrompt && (
        <div
          style={{
            padding: "14px 16px",
            background: "#060608",
            border: "1px solid #14142A",
            borderRadius: 10,
            marginBottom: renderStatus ? 16 : 0,
          }}
        >
          <p
            style={{
              fontSize: 11,
              letterSpacing: 3,
              color: "#4B5563",
              textTransform: "uppercase",
              marginBottom: 8,
              fontFamily: "sans-serif",
            }}
          >
            Generating Prompt
          </p>
          <p
            style={{
              fontSize: 13,
              color: "#9CA3AF",
              lineHeight: 1.7,
              margin: 0,
              fontFamily: "sans-serif",
            }}
          >
            {livePrompt}
            {status === "generating" && currentStep >= 2 && currentStep < 4 && (
              <span
                style={{
                  display: "inline-block",
                  width: 2,
                  height: 14,
                  background: "#7C5CFC",
                  marginLeft: 2,
                  verticalAlign: "middle",
                  animation: "blink 1s step-end infinite",
                }}
              />
            )}
          </p>
        </div>
      )}

      {renderStatus && (
        <p
          style={{
            fontSize: 12,
            color: "#4B5563",
            fontFamily: "sans-serif",
            marginTop: 12,
            marginBottom: 0,
          }}
        >
          {renderStatus}
        </p>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>
    </div>
  );
}
