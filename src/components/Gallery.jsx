import React, { useState } from "react";
import { Trash2, X } from "lucide-react";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function GalleryItem({ item, onRemove }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{ position: "relative", borderRadius: 10, overflow: "hidden", aspectRatio: "16/9" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={item.imageUrl}
        alt="Generated scene"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, #000000CC 0%, transparent 50%)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.2s",
          padding: 10,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 6 }}>
          {item.moods.map((m) => (
            <span
              key={m.id}
              style={{
                fontSize: 10,
                padding: "2px 7px",
                background: `${m.color}40`,
                border: `1px solid ${m.color}60`,
                borderRadius: 20,
                color: m.color,
                fontFamily: "sans-serif",
              }}
            >
              {m.label}
            </span>
          ))}
        </div>
        <p style={{ fontSize: 10, color: "#9CA3AF", margin: 0, fontFamily: "sans-serif" }}>
          {formatDate(item.createdAt)}
        </p>
      </div>

      {hovered && (
        <button
          onClick={() => onRemove(item.id)}
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            background: "#00000080",
            border: "none",
            borderRadius: 6,
            padding: 6,
            cursor: "pointer",
            color: "#fff",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Trash2 size={12} />
        </button>
      )}
    </div>
  );
}

export function Gallery({ gallery, onRemove, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#050508",
        zIndex: 100,
        overflowY: "auto",
        padding: "32px 24px",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 32,
          }}
        >
          <div>
            <p style={{ fontSize: 11, letterSpacing: 4, color: "#4B5563", textTransform: "uppercase", margin: 0, fontFamily: "sans-serif" }}>
              Your Frames
            </p>
            <h2 style={{ fontSize: 28, fontWeight: 400, margin: "4px 0 0", fontFamily: "Georgia, serif", color: "#E5E7EB" }}>
              Gallery
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#111118",
              border: "1px solid #1E1E2E",
              borderRadius: 10,
              padding: "10px 14px",
              color: "#9CA3AF",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              fontFamily: "sans-serif",
            }}
          >
            <X size={15} /> Close
          </button>
        </div>

        {gallery.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ color: "#374151", fontFamily: "sans-serif", fontSize: 15 }}>
              No frames yet. Generate your first scene.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 12,
            }}
          >
            {gallery.map((item) => (
              <GalleryItem key={item.id} item={item} onRemove={onRemove} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
