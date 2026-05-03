import { useState, useEffect } from "react";

const STORAGE_KEY = "moodframe_gallery";

export function useGallery() {
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setGallery(JSON.parse(stored));
    } catch {}
  }, []);

  const addToGallery = (item) => {
    const entry = {
      id: Date.now(),
      imageUrl: item.imageUrl,
      prompt: item.prompt,
      moods: item.moods,
      time: item.time,
      style: item.style,
      createdAt: new Date().toISOString(),
    };
    setGallery((prev) => {
      const updated = [entry, ...prev].slice(0, 24);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const removeFromGallery = (id) => {
    setGallery((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  return { gallery, addToGallery, removeFromGallery };
}
