## 🧠 Brain Tumor Detection using CNN

A deep learning project that leverages Convolutional Neural Networks (CNN) to classify brain MRI scans into tumor and no tumor categories. The project aims to demonstrate the power of AI in healthcare by providing a simple, interactive, and educational medical application.

## 👤Author 
# Arpita N Sheelvanth

## 🚀 Features

✅ Image preprocessing (resizing, normalization, augmentation)

✅ CNN model for brain tumor classification

✅ Grad-CAM visualization to highlight tumor regions

✅ Interactive web app (upload MRI image → get prediction + confidence score)

✅ Dashboard with training/validation accuracy and loss plots

✅ Downloadable prediction reports

## 🧩 Tech Stack

# Python

# TensorFlow / Keras

# NumPy, Pandas, Matplotlib

# OpenCV for image preprocessing

# Flask / FastAPI for backend

# HTML / CSS / JavaScript / React (optional) for frontend

## 📂 Dataset

The model is trained on MRI Brain Tumor datasets (publicly available on Kaggle).

Brain MRI Dataset – Kaggle
 (insert actual link if you used one)

## ⚙️ Installation & Usage
# Clone the repository
git clone https://github.com/<your-username>/brain-tumor-cnn.git
cd brain-tumor-cnn

# Create virtual environment
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run training (optional)
python train.py

# Run the web app
python app.py


 # Then open http://127.0.0.1:5000/ in your browser.

## 📊 Results & Visualizations

Model Accuracy: ~XX% (replace with your results)

Example Grad-CAM heatmap highlighting tumor region:



## 🧑‍⚕️ Disclaimer

This project is for educational purposes only. It is not a substitute for professional medical diagnosis. Always consult a certified medical professional for real-world healthcare decisions.

## 🙌 Acknowledgments

Kaggle datasets & open-source contributors

TensorFlow/Keras community

Healthcare AI research papers for reference
