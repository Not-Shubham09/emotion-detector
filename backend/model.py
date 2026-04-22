from fer import FER

detector = FER(mtcnn=True)  # mtcnn=True gives better face detection accuracy

def detect_emotion(frame):
    results = detector.detect_emotions(frame)
    if not results:
        return None
    # Pick the face with highest dominant emotion score
    best = results[0]
    emotions = best["emotions"]
    dominant = max(emotions, key=emotions.get)
    return {
        "emotion": dominant,
        "score": round(emotions[dominant], 3),
        "all_emotions": emotions
    }