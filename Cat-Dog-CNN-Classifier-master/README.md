# 🐾 Classify.AI - Dog & Cat CNN Classifier

### 📚 Student & Assignment Details
* **Student Name:** Harrick Christo JP
* **Register Number:** 312324243074
* **Roll Number:** 24AD339
* **Assignment Title:** ML Assignment 1

---

[![TensorFlow 2.x](https://img.shields.io/badge/TensorFlow-2.x-orange.svg?style=flat-square&logo=tensorflow)](https://tensorflow.org)
[![Flask](https://img.shields.io/badge/Flask-3.x-black.svg?style=flat-square&logo=flask)](https://flask.palletsprojects.com/)
[![Pillow](https://img.shields.io/badge/Pillow-12.0-blue.svg?style=flat-square)](https://python-pillow.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-purple.svg?style=flat-square)](LICENSE)

**Classify.AI** is a premium, interactive web-based interface and Convolutional Neural Network (CNN) classifier built to detect and distinguish between images of dogs and cats. The application features a stunning glassmorphic UI, drag-and-drop workflow, and visual neural network scanning animations.

---

## 🚀 Key Features

*   **Deep Learning Inference:** Leverages a pre-trained CNN model achieving **97.56%** validation accuracy.
*   **Modern Web UI:** Visually gorgeous glassmorphic dashboard styled with responsive dark design variables, glowing radial background blobs, and CSS micro-animations.
*   **Visual Scanning Feed:** A horizontal laser scanner overlay sweeps across uploaded images while model inference runs.
*   **Interactive Metrics:** Displays prediction results, confidence meters, active activation layer steps, and smart AI descriptor insights.
*   **Robust Backend:** Integrated with a local Flask REST service that automatically processes target images (converting to RGB, resizing to 64x64, normalizing tensor values).

---

## 🧠 Model Architecture

The classifier runs a custom deep sequential network built with TensorFlow Keras:

| Layer (Type) | Output Shape | Details / Kernel | Activation |
|---|---|---|---|
| **Conv2D (L1)** | `(None, 62, 62, 32)` | 32 filters, 3x3 kernel | ReLU |
| **MaxPooling22 (L1)** | `(None, 31, 31, 32)` | 2x2 pool, 2 stride | - |
| **Conv2D (L2)** | `(None, 29, 29, 32)` | 32 filters, 3x3 kernel| ReLU |
| **MaxPooling2D (L2)** | `(None, 14, 14, 32)` | 2x2 pool, 2 stride | - |
| **Flatten** | `(None, 6272)` | Reshape multi-dim tensor | - |
| **Dense (FC)** | `(None, 128)` | Fully Connected unit | ReLU |
| **Dense (Out)** | `(None, 1)` | Sigmoid classifier | Sigmoid |

*   **Total parameters:** 813,217 (all trainable)
*   **Optimizer:** Adam (`lr=0.001`)
*   **Loss Function:** Binary Crossentropy

---

## 📈 Performance Summary

The model was trained on Kaggle's *Dogs vs Cats* dataset (25,000 samples) with extensive data augmentation (shearing, random zoom, horizontal flips).

*   **Training Accuracy:** `99.96%`
*   **Validation Accuracy:** `97.56%`
*   **Training Loss:** `0.002454`
*   **Validation Loss:** `0.102678`

---

## 🛠️ Setup & Running Locally

Follow these quick commands to spin up the web interface:

### 1. Requirements
Ensure you are running **Python 3.10** with the required libraries. If not installed, you can add them via:
```bash
pip install tensorflow flask pillow numpy
```

### 2. Launch the Application
Run the Flask server script:
```bash
python app.py
```
*(If your system uses a Python launcher, run `py -3.10 app.py`)*

### 3. Open the Interface
Navigate to the local address in your web browser:
```
http://127.0.0.1:5000/
```

---

## 📂 Repository Structure

```
├── app.py                         # Flask API backend server
├── DogVsCat Classifier.ipynb      # Original Jupyter training notebook
├── README.md                      # Project documentation
├── templates/
│   └── index.html                 # Stunning HTML client page
├── static/
│   ├── css/
│   │   └── style.css              # Custom styled stylesheets (glassmorphism)
│   └── js/
│       └── main.js                # Client logic (API calls, animations)
└── resources/
    ├── dogcat_model_bak.h5        # Saved CNN model weights
    └── images/                    # Visual assets and performance plots
```
