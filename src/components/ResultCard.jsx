import React, { useState } from "react";
import { Download, BookmarkPlus, RotateCcw } from "lucide-react";

export function ResultCard({ imageUrl, prompt, moods, onSave, onReset }) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = imageUrl;
    a.download = `moodframe-${Date.now()}.jpg`;
    a.target = "_blank";
    a.click();
  };

  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
        <img
          src={imageUrl}
          alt="Generated cinematic scene"
          style={{ width: "100%", display: "block", aspectRatio: "16/9", objectFit: "cover" }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 12,
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
          }}
        >
          {moods.map((mood) => (
            <span
              key={mood.id}
              style={{
                padding: "4px 10px",
                background: `${mood.color}30`,
                border: `1px solid ${mood.color}60`,
                borderRadius: 20,
                fontSize: 11,
                fontFamily: "sans-serif",
                color: mood.color,
                backdropFilter: "blur(8px)",
              }}
            >
              {mood.label}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: "14px 16px",
          background: "#0A0A12",
          border: "1px solid #1E1E2E",
          borderRadius: 10,
          marginBottom: 16,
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
          Scene Prompt
        </p>
        <p style={{ fontSize: 13, color: "#9CA3AF", lineHeight: 1.7, margin: 0, fontFamily: "sans-serif" }}>
          {prompt}
        </p>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={handleSave}
          style={{
            flex: 1,
            padding: "12px",
            background: saved ? "#059669" : "#111118",
            border: `1px solid ${saved ? "#059669" : "#1E1E2E"}`,
            borderRadius: 10,
            color: saved ? "#fff" : "#9CA3AF",
            cursor: "pointer",
            fontSize: 13,
            fontFamily: "sans-serif",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            transition: "all 0.2s",
          }}
        >
          <BookmarkPlus size={15} />
          {saved ? "Saved" : "Save to Gallery"}
        </button>

        <button
          onClick={handleDownload}
          style={{
            padding: "12px 16px",
            background: "#111118",
            border: "1px solid #1E1E2E",
            borderRadius: 10,
            color: "#9CA3AF",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
            fontFamily: "sans-serif",
          }}
        >
          <Download size={15} />
        </button>

        <button
          onClick={onReset}
          style={{
            padding: "12px 16px",
            background: "#111118",
            border: "1px solid #1E1E2E",
            borderRadius: 10,
            color: "#9CA3AF",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
            fontFamily: "sans-serif",
          }}
        >
          <RotateCcw size={15} />
        </button>
      </div>
    </div>
  );
}
