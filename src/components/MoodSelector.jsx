import React from "react";
import { Plus, X } from "lucide-react";
import { MOODS } from "../lib/constants";

export function MoodSelector({ moodBlend, onAdd, onRemove, onWeightChange }) {
  const selectedIds = moodBlend.map((m) => m.id);

  return (
    <div>
      {moodBlend.length > 0 && (
        <div style={{ marginBottom: 24, display: "flex", flexDirection: "column", gap: 12 }}>
          {moodBlend.map((mood) => (
            <div
              key={mood.id}
              style={{
                padding: "12px 16px",
                background: mood.bg,
                border: `1px solid ${mood.color}40`,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: mood.color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 13,
                  color: mood.color,
                  fontFamily: "var(--font-sans, sans-serif)",
                  minWidth: 90,
                  fontWeight: 500,
                }}
              >
                {mood.label}
              </span>
              <input
                type="range"
                min="10"
                max="100"
                value={mood.weight}
                onChange={(e) => onWeightChange(mood.id, Number(e.target.value))}
                style={{ flex: 1, accentColor: mood.color }}
              />
              <span
                style={{
                  fontSize: 12,
                  color: "#6B7280",
                  fontFamily: "sans-serif",
                  minWidth: 36,
                  textAlign: "right",
                }}
              >
                {mood.weight}%
              </span>
              <button
                onClick={() => onRemove(mood.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#4B5563",
                  padding: 4,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {moodBlend.length < 3 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 8,
          }}
        >
          {MOODS.map((mood) => {
            const isSelected = selectedIds.includes(mood.id);
            return (
              <button
                key={mood.id}
                onClick={() => !isSelected && onAdd(mood)}
                disabled={isSelected}
                style={{
                  padding: "10px 6px",
                  background: isSelected ? mood.bg : "#0D0D14",
                  border: `1px solid ${isSelected ? mood.color + "60" : "#1E1E2E"}`,
                  borderRadius: 10,
                  color: isSelected ? mood.color : "#4B5563",
                  cursor: isSelected ? "default" : "pointer",
                  fontSize: 12,
                  fontFamily: "sans-serif",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  transition: "all 0.15s",
                  opacity: isSelected ? 0.5 : 1,
                }}
              >
                <Plus size={12} style={{ opacity: isSelected ? 0 : 1 }} />
                {mood.label}
              </button>
            );
          })}
        </div>
      )}

      {moodBlend.length >= 3 && (
        <p
          style={{
            fontSize: 12,
            color: "#4B5563",
            fontFamily: "sans-serif",
            textAlign: "center",
            marginTop: 8,
          }}
        >
          Maximum 3 moods - remove one to add another
        </p>
      )}
    </div>
  );
}
