let video = document.getElementById("video");
let canvas = document.getElementById("canvas");
let result = document.getElementById("result");

let stream = null;

// 🎥 Start Camera
function startCamera() {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(function(s) {
            stream = s;
            video.srcObject = stream;
        })
        .catch(function(err) {
            alert("Camera access denied!");
            console.log(err);
        });
}

// 🛑 Stop Camera
function stopCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
}

// 🤖 Detect Emotion
function detectEmotion() {
    let context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    let imageData = canvas.toDataURL("image/jpeg");

    result.innerText = "Detecting... ⏳";

    fetch("/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ image: imageData })
    })
    .then(response => response.json())
    .then(data => {
        result.innerText = "Result: " + data.emotion;
        
    })
    .catch(error => {
        result.innerText = "Error detecting emotion ❌";
        console.log(error);
    });
}
let interval;

function startRealTime() {
    startCamera();

    interval = setInterval(() => {
        detectEmotion();
    }, 1000);
}

function stopRealTime() {
    clearInterval(interval);
    stopCamera();
}
// Image upload
function uploadImage() {
    let file = document.getElementById("imageUpload").files[0];
    let reader = new FileReader();

    reader.onload = function () {
        // 🔥 show image
        let img = document.getElementById("previewImage");
        img.src = reader.result;
        img.style.display = "block";

        fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ image: reader.result })
        })
        .then(res => res.json())
        .then(data => {
            result.innerText = "Result: " + data.emotion;
        });
    };

    reader.readAsDataURL(file);
}
// Remove Image
function removeImage() {
    let img = document.getElementById("previewImage");
    let input = document.getElementById("imageUpload");

    img.src = "";
    img.style.display = "none";

    input.value = ""; // reset file input

    result.innerText = "Result: Waiting...";
}

// Video Upload
function uploadVideo() {
    let file = document.getElementById("videoUpload").files[0];

    // 🔥 show video
    let video = document.getElementById("previewVideo");
    video.src = URL.createObjectURL(file);
    video.style.display = "block";

    let formData = new FormData();
    formData.append("video", file);

    fetch("/video_predict", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        result.innerText = "Result: " + data.emotion;
    });
    result.innerText = "Processing video... ⏳";
}

//Remove Video
function removeVideo() {
    let video = document.getElementById("previewVideo");
    let input = document.getElementById("videoUpload");

    video.src = "";
    video.style.display = "none";

    input.value = ""; // reset input

    result.innerText = "Result: Waiting...";
}