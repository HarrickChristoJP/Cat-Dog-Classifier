import os
import io
import numpy as np
from PIL import Image
from flask import Flask, request, jsonify, render_template
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense

app = Flask(__name__)

# Rebuild the model structure to bypass h5 configuration loading bug in TF 2.x
def build_model():
    model = Sequential()
    model.add(Conv2D(32, (3, 3), input_shape=(64, 64, 3), activation='relu'))
    model.add(MaxPooling2D(pool_size=(2, 2), strides=2))
    model.add(Conv2D(32, (3, 3), activation='relu'))
    model.add(MaxPooling2D(pool_size=(2, 2), strides=2))
    model.add(Flatten())
    model.add(Dense(units=128, activation='relu'))
    model.add(Dense(units=1, activation='sigmoid'))
    
    # Load pre-trained weights
    weights_path = os.path.join(os.path.dirname(__file__), 'resources', 'dogcat_model_bak.h5')
    if os.path.exists(weights_path):
        model.load_weights(weights_path)
        print("Successfully loaded model weights.")
    else:
        raise FileNotFoundError(f"Model weights not found at {weights_path}")
    return model

# Global model instance
model = None
try:
    model = build_model()
except Exception as e:
    print(f"Error loading model: {e}")

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if model is None:
        return jsonify({'error': 'Classifier model is not loaded. Check server logs.'}), 500
        
    if 'image' not in request.files:
        return jsonify({'error': 'No image file uploaded.'}), 400
        
    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'No file selected.'}), 400
        
    try:
        image_bytes = file.read()
        
        # Preprocess
        img = Image.open(io.BytesIO(image_bytes)).convert('RGB')
        img_resized = img.resize((64, 64))
        img_array = np.array(img_resized, dtype=np.float32) / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        
        # Predict
        prediction = model.predict(img_array, batch_size=None, steps=1)
        raw_prob = float(prediction[0, 0])
        
        if raw_prob > 0.5:
            label = 'Dog'
            confidence = raw_prob
        else:
            label = 'Cat'
            confidence = 1.0 - raw_prob
            
        return jsonify({
            'success': True,
            'label': label,
            'confidence': confidence,
            'raw_probability': raw_prob
        })
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Run the Flask app on localhost, port 5000
    app.run(host='127.0.0.1', port=5000, debug=True)
