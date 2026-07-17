# 😊 Facial Emotion Detection using Deep Learning

![Python](https://img.shields.io/badge/Python-3.10-blue?style=for-the-badge&logo=python)
![Flask](https://img.shields.io/badge/Flask-Web_App-black?style=for-the-badge&logo=flask)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.15-orange?style=for-the-badge&logo=tensorflow)
![OpenCV](https://img.shields.io/badge/OpenCV-Computer_Vision-green?style=for-the-badge&logo=opencv)

---

## 📌 Overview

This project is a Deep Learning based Facial Emotion Detection web application developed using **TensorFlow, Keras, OpenCV, and Flask**. It detects human emotions from images and videos by first detecting faces using OpenCV Haar Cascade and then classifying emotions using a trained Convolutional Neural Network (CNN).

---
## Dataset

The project uses the FER2013 dataset for training.

Due to GitHub file size limitations, the dataset is not included in this repository.

---

## ✨ Features

- 😊 Detects 7 Human Emotions
- 📷 Image Upload Emotion Detection
- 🎥 Video Upload Emotion Detection
- 👤 Face Detection using OpenCV Haar Cascade
- 🧠 Deep Learning based CNN Model
- 🌐 Flask Web Application
- ⚡ Fast and Simple User Interface

---

## 😀 Supported Emotions

- Angry 😠
- Disgust 🤢
- Fear 😨
- Happy 😀
- Sad 😢
- Surprise 😲
- Neutral 😐

---

## 🛠 Tech Stack

- Python
- Flask
- TensorFlow
- Keras
- OpenCV
- NumPy
- HTML
- CSS
- JavaScript

---

## 📂 Project Structure

```text
Facial-Emotion-Detection/
│
├── images/
│   ├── home.png
│   ├── image_prediction.png
│   └── video_prediction.png
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── app.py
├── emotion_detection.ipynb
├── emotion_model.keras
├── fer2013.csv
├── requirements.txt
├── README.md
└── .gitignore
```

---

## 🚀 How to Run

Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_LINK>
```

Go to project directory

```bash
cd Facial-Emotion-Detection
```

Activate environment

```bash
conda activate emotion
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run the application

```bash
python app.py
```

Open your browser

```
http://127.0.0.1:8000
```

---

## 📸 Screenshots

### 🏠 Home Page

![Home](images/home.png)

### 😊 Image Emotion Detection

![Image](images/image_prediction.png)

### 🎥 Video Emotion Detection

![Video](images/video_prediction.png)

---

## 🔮 Future Improvements

- Real-time Webcam Emotion Detection
- Better CNN Architecture
- Higher Prediction Accuracy
- Emotion Probability Scores
- Cloud Deployment

---

## 👨‍💻 Author

**Mayank Shrivastava**

- GitHub: https://github.com/mynkshrvstv72
- LinkedIn: https://www.linkedin.com/in/mayank-shrivastava-52b792418/

⭐ If you found this project useful, consider giving it a star.