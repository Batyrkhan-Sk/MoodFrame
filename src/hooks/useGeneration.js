import { useState } from "react";
import { generateCinematicPrompt, generateImage } from "../lib/api";
import { GENERATION_STEPS } from "../lib/constants";

export function useGeneration() {
  const [status, setStatus] = useState("idle");
  const [currentStep, setCurrentStep] = useState(0);
  const [livePrompt, setLivePrompt] = useState("");
  const [renderStatus, setRenderStatus] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [finalPrompt, setFinalPrompt] = useState("");
  const [error, setError] = useState("");

  const reset = () => {
    setStatus("idle");
    setCurrentStep(0);
    setLivePrompt("");
    setRenderStatus("");
    setImageUrl(null);
    setFinalPrompt("");
    setError("");
  };

  const generate = async ({ moodBlend, time, style }) => {
    reset();
    setStatus("generating");

    try {
      setCurrentStep(0);
      await new Promise((r) => setTimeout(r, 600));
      setCurrentStep(1);
      await new Promise((r) => setTimeout(r, 600));
      setCurrentStep(2);

      const prompt = await generateCinematicPrompt(
        moodBlend,
        time,
        style,
        (partial) => setLivePrompt(partial)
      );
      setFinalPrompt(prompt);

      setCurrentStep(3);
      await new Promise((r) => setTimeout(r, 800));

      setCurrentStep(4);
      const url = await generateImage(prompt, setRenderStatus);
      setImageUrl(url);
      setStatus("done");
    } catch (e) {
      setError(e.message || "Something went wrong. Check your API keys.");
      setStatus("error");
    }
  };

  return {
    status,
    currentStep,
    livePrompt,
    renderStatus,
    imageUrl,
    finalPrompt,
    error,
    generate,
    reset,
    steps: GENERATION_STEPS,
  };
}
