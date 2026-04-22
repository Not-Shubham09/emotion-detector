import { useRef, useCallback } from "react";
import { detectEmotion } from "../api/emotionApi";

const EMOJI_MAP = {
  happy: "😄", sad: "😢", angry: "😠",
  surprise: "😲", fear: "😨", disgust: "🤢", neutral: "😐"
};

export default function WebcamCapture({ onResult }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  const capture = useCallback(async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const base64 = canvas.toDataURL("image/jpeg");

    try {
      const { data } = await detectEmotion(base64);
      onResult({ ...data, emoji: EMOJI_MAP[data.emotion] || "🤔" });
    } catch (err) {
      console.error(err);
    }
  }, [onResult]);

  return (
    <div>
      <video ref={videoRef} autoPlay style={{ width: "100%", borderRadius: 12 }} />
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <button onClick={startCamera}>Start Camera</button>
      <button onClick={capture}>Detect Emotion</button>
    </div>
  );
}