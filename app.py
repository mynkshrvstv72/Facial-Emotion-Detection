from flask import Flask, render_template, request, jsonify
import numpy as np
import cv2
import base64
from tensorflow.keras.models import load_model

app = Flask(__name__)

# Emotion labels
emotion_labels = [
    "Angry","Disgust","Fear",
    "Happy","Sad","Surprise","Neutral"
]

# Face detection
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

# Lazy load model (IMPORTANT for crash fix)
model = None

def get_model():
    global model
    if model is None:
        model = load_model("emotion_model.keras", compile=False)
    return model

# Home route
@app.route('/')
def home():
    return render_template("index.html")

# Prediction route
@app.route('/predict', methods=['POST'])
def predict():
    try:
        model = get_model()

        data = request.json['image']

        image_data = base64.b64decode(data.split(',')[1])
        np_arr = np.frombuffer(image_data, np.uint8)
        img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        faces = face_cascade.detectMultiScale(gray,1.3,5)

        result = "No Face Detected"

        for (x,y,w,h) in faces:
            roi = gray[y:y+h, x:x+w]
            roi = cv2.resize(roi,(48,48))
            roi = roi / 255.0
            roi = roi.reshape(1,48,48,1)

            model = get_model()
            prediction = model.predict(roi, verbose=0)
            result = emotion_labels[np.argmax(prediction)]
            break

        return jsonify({"emotion": result})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"emotion": "Error"})

#Video Prediction
@app.route('/video_predict', methods=['POST'])
def video_predict():
    try:
        print("🔥 VIDEO API HIT")

        file = request.files['video']
        file.save("temp.mp4")

        cap = cv2.VideoCapture("temp.mp4")

        if not cap.isOpened():
            print("❌ Video open nahi hua")
            return jsonify({"emotion": "Error"})

        result = "No Face"
        frame_count = 0

        model = get_model()

        while True:
            ret, frame = cap.read()
            if not ret:
                break

            if frame is None:
                continue

            frame_count += 1

            if frame_count % 5 != 0:
                continue

            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            faces = face_cascade.detectMultiScale(gray,1.3,5)

            print("Faces:", len(faces))

            for (x,y,w,h) in faces:
                roi = gray[y:y+h, x:x+w]
                roi = cv2.resize(roi,(48,48))
                roi = roi / 255.0
                roi = roi.reshape(1,48,48,1)

                prediction = model.predict(roi, verbose=0)
                result = emotion_labels[np.argmax(prediction)]

                print("Emotion:", result)
                break

        cap.release()

        return jsonify({"emotion": result})

    except Exception as e:
        print("❌ ERROR:", e)
        return jsonify({"emotion": "Error"})
if __name__ == '__main__':
    app.run(host="0.0.0.0", port=8000, debug=True)