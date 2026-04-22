from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from datetime import datetime
import base64, numpy as np, cv2
from model import detect_emotion

app = Flask(__name__)
CORS(app)

# Try connecting to MongoDB (safe fallback if not installed)
try:
    client = MongoClient("mongodb://localhost:27017/", serverSelectionTimeoutMS=2000)
    client.server_info()  # force connection test
    db = client["emotion_app"]
    logs = db["emotion_logs"]
    print("MongoDB connected ✅")
except:
    logs = None
    print("MongoDB not running ⚠️ - data will not be saved")

@app.route("/detect", methods=["POST"])
def detect():
    data = request.json.get("image", "")
    # Strip base64 header if present
    if "," in data:
        data = data.split(",")[1]

    img_bytes = base64.b64decode(data)
    np_arr = np.frombuffer(img_bytes, np.uint8)
    frame = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

    result = detect_emotion(frame)

    if result:
        if logs:
            logs.insert_one({
                "emotion": result["emotion"],
                "score": result["score"],
                "timestamp": datetime.utcnow()
            })
        return jsonify(result)
    return jsonify({"emotion": "no face detected", "score": 0})

@app.route("/history", methods=["GET"])
def history():
    if not logs:
        return jsonify([])
    records = list(logs.find({}, {"_id": 0}).sort("timestamp", -1).limit(50))
    for r in records:
        r["timestamp"] = r["timestamp"].isoformat()
    return jsonify(records)

if __name__ == "__main__":
    app.run(debug=True, port=5000)