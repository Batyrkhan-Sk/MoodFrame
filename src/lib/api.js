const ANTHROPIC_KEY = process.env.REACT_APP_ANTHROPIC_KEY;
const REPLICATE_KEY = process.env.REACT_APP_REPLICATE_KEY;

export async function generateCinematicPrompt(moodBlend, time, style, onToken) {
  const blendDescription = moodBlend
    .map((m) => `${m.label} (${m.weight}%)`)
    .join(", ");

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 300,
      stream: true,
      messages: [
        {
          role: "user",
          content: `You are a world-class cinematographer. Convert this emotional blend into one rich cinematic image prompt.

Mood blend: ${blendDescription}
Time of day: ${time}
Visual style: ${style}

Rules:
- Return ONLY the image prompt, nothing else
- Be specific about camera angle, lens, lighting, atmosphere, color grade
- 2-3 sentences max
- Evocative and visual, not abstract
- No people unless essential`,
        },
      ],
    }),
  });

  let fullText = "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value);
    const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));
    for (const line of lines) {
      try {
        const json = JSON.parse(line.slice(6));
        if (json.type === "content_block_delta" && json.delta?.text) {
          fullText += json.delta.text;
          onToken(fullText);
        }
      } catch {}
    }
  }

  return fullText;
}

export async function generateImage(prompt, onStatus) {
  onStatus("Sending to render pipeline...");

  const response = await fetch(
    "https://api.replicate.com/v1/deployments/replicate/fast-flux/predictions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${REPLICATE_KEY}`,
      },
      body: JSON.stringify({
        input: { prompt, num_outputs: 1, aspect_ratio: "16:9" },
      }),
    }
  );

  const prediction = await response.json();
  const id = prediction.id;

  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    onStatus(`Rendering frame ${i + 1}...`);
    const poll = await fetch(`https://api.replicate.com/v1/predictions/${id}`, {
      headers: { Authorization: `Bearer ${REPLICATE_KEY}` },
    });
    const result = await poll.json();
    if (result.status === "succeeded") return result.output[0];
    if (result.status === "failed") throw new Error("Render failed");
  }

  throw new Error("Render timed out");
}
