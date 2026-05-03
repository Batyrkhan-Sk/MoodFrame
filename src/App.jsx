import React, { useState } from "react";
import { Film, Images, Sparkles } from "lucide-react";
import { MoodSelector } from "./components/MoodSelector";
import { GenerationPanel } from "./components/GenerationPanel";
import { ResultCard } from "./components/ResultCard";
import { Gallery } from "./components/Gallery";
import { useGeneration } from "./hooks/useGeneration";
import { useGallery } from "./hooks/useGallery";
import { TIMES, STYLES } from "./lib/constants";
import "./App.css";

export default function App() {
  const [moodBlend, setMoodBlend] = useState([]);
  const [time, setTime] = useState("Golden Hour");
  const [style, setStyle] = useState("Photorealistic");
  const [showGallery, setShowGallery] = useState(false);

  const gen = useGeneration();
  const { gallery, addToGallery, removeFromGallery } = useGallery();

  const addMood = (mood) => {
    if (moodBlend.length >= 3) return;
    setMoodBlend((prev) => [...prev, { ...mood, weight: 70 }]);
  };

  const removeMood = (id) => {
    setMoodBlend((prev) => prev.filter((m) => m.id !== id));
  };

  const updateWeight = (id, weight) => {
    setMoodBlend((prev) => prev.map((m) => (m.id === id ? { ...m, weight } : m)));
  };

  const handleGenerate = () => {
    gen.generate({ moodBlend, time, style });
  };

  const handleSave = () => {
    addToGallery({
      imageUrl: gen.imageUrl,
      prompt: gen.finalPrompt,
      moods: moodBlend,
      time,
      style,
    });
  };

  const handleReset = () => {
    gen.reset();
    setMoodBlend([]);
  };

  const isGenerating = gen.status === "generating";
  const isDone = gen.status === "done";
  const canGenerate = moodBlend.length > 0 && !isGenerating;

  return (
    <div className="app">
      <div className="grain" />

      <nav className="nav">
        <div className="nav-inner">
          <div className="logo">
            <Film size={16} color="#7C5CFC" />
            <span>MoodFrame</span>
          </div>
          <button
            className="nav-btn"
            onClick={() => setShowGallery(true)}
          >
            <Images size={15} />
            Gallery
            {gallery.length > 0 && (
              <span className="badge">{gallery.length}</span>
            )}
          </button>
        </div>
      </nav>

      <main className="main">
        <div className="container">

          <div className="hero">
            <p className="eyebrow">Emotion-driven AI Cinema</p>
            <h1 className="title">
              Mood<span className="accent">Frame</span>
            </h1>
            <p className="subtitle">
              Blend emotions. Generate cinema. No prompts needed.
            </p>
          </div>

          {!isGenerating && !isDone && (
            <>
              <section className="section">
                <div className="section-header">
                  <span className="section-label">Mood Board</span>
                  <span className="section-hint">
                    {moodBlend.length}/3 moods selected
                  </span>
                </div>
                <MoodSelector
                  moodBlend={moodBlend}
                  onAdd={addMood}
                  onRemove={removeMood}
                  onWeightChange={updateWeight}
                />
              </section>

              <div className="two-col">
                <section className="section">
                  <div className="section-header">
                    <span className="section-label">Time of Day</span>
                  </div>
                  <div className="pill-group">
                    {TIMES.map((t) => (
                      <button
                        key={t.id}
                        className={`pill ${time === t.label ? "pill-active" : ""}`}
                        onClick={() => setTime(t.label)}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </section>

                <section className="section">
                  <div className="section-header">
                    <span className="section-label">Visual Style</span>
                  </div>
                  <div className="pill-group">
                    {STYLES.map((s) => (
                      <button
                        key={s.id}
                        className={`pill ${style === s.label ? "pill-active" : ""}`}
                        onClick={() => setStyle(s.label)}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              <button
                className={`generate-btn ${canGenerate ? "active" : ""}`}
                onClick={handleGenerate}
                disabled={!canGenerate}
              >
                <Sparkles size={16} />
                {moodBlend.length === 0 ? "Select at least one mood" : "Generate Scene"}
              </button>

              {gen.status === "error" && (
                <div className="error-box">{gen.error}</div>
              )}
            </>
          )}

          {isGenerating && (
            <GenerationPanel
              steps={gen.steps}
              currentStep={gen.currentStep}
              livePrompt={gen.livePrompt}
              renderStatus={gen.renderStatus}
              status={gen.status}
            />
          )}

          {isDone && gen.imageUrl && (
            <ResultCard
              imageUrl={gen.imageUrl}
              prompt={gen.finalPrompt}
              moods={moodBlend}
              onSave={handleSave}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      {showGallery && (
        <Gallery
          gallery={gallery}
          onRemove={removeFromGallery}
          onClose={() => setShowGallery(false)}
        />
      )}
    </div>
  );
}
