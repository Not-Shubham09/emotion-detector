import { useState } from "react";
import WebcamCapture from "./components/WebcamCapture";
import MoodHistory from "./components/MoodHistory";

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 24 }}>
      <h1>Emotion Detector</h1>
      <WebcamCapture onResult={setResult} />
      {result && (
        <div style={{ fontSize: 48, textAlign: "center", margin: "16px 0" }}>
          {result.emoji}
          <p style={{ fontSize: 20 }}>{result.emotion} ({(result.score * 100).toFixed(1)}%)</p>
        </div>
      )}
      <h2>Mood History</h2>
      <MoodHistory />
    </div>
  );
}