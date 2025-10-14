# 🏥 HealthAI - AI-Powered Symptom Checker

An intelligent symptom checker powered by machine learning that helps users identify possible health conditions based on their symptoms and provides location-based doctor recommendations.

![HealthAI](https://img.shields.io/badge/AI-Powered-blue) ![Accuracy](https://img.shields.io/badge/Accuracy-97%25-green) ![Diseases](https://img.shields.io/badge/Diseases-263-orange)

## 🌟 Features

### 🤖 AI-Powered Analysis
- **97% Accuracy**: Trained on 263 diseases from comprehensive medical database
- **TF-IDF Vectorization**: Advanced natural language processing
- **Real-time Predictions**: Instant health insights

### 📍 Location-Based Services
- **Automatic Location Detection**: Uses browser geolocation API
- **Find Nearby Doctors**: Google Maps integration
- **Privacy-Focused**: Session-only storage

### 💊 Comprehensive Health Information
- **Disease Identification**: Top 3 most likely conditions
- **Confidence Scores**: Percentage-based accuracy
- **First Aid Remedies**: Immediate guidance
- **Learn More**: Direct links to detailed information

### 📱 Responsive Design
- **Mobile-First**: Optimized for all devices
- **Touch-Friendly**: 44px minimum touch targets
- **Progressive Web App Ready**: Install on any device

## 🚀 Live Demo

**Frontend**: [https://your-project.vercel.app](https://your-project.vercel.app)  
**Backend API**: [https://healthai-backend.onrender.com](https://healthai-backend.onrender.com)

## 📸 Screenshots

### Home Page
Beautiful landing page with gradient design and feature highlights.

### Symptom Checker
Interactive chat interface with AI-powered analysis.

### Results Display
Clean, card-based layout with confidence scores and action buttons.

## 🛠️ Tech Stack

### Frontend
- **HTML5/CSS3**: Modern, semantic markup
- **JavaScript (ES6+)**: Vanilla JS, no frameworks
- **Font Awesome**: Icon library
- **Google Fonts**: Poppins typography

### Backend
- **Python 3.11**: Core language
- **Flask**: Web framework
- **Scikit-learn**: Machine learning
- **Pandas**: Data processing
- **TF-IDF Vectorizer**: Text analysis

### Deployment
- **Vercel**: Frontend hosting
- **Render**: Backend hosting
- **Git/GitHub**: Version control

## 📊 Model Performance

- **Training Dataset**: 263 diseases
- **Accuracy**: 97% (254/263 correct predictions)
- **Features**: TF-IDF vectorization with 1000+ medical terms
- **Response Time**: < 1 second

## 🏗️ Project Structure

```
Final_AI_predictor/
├── backend/
│   ├── app.py                 # Flask API
│   ├── requirements.txt       # Python dependencies
│   ├── Procfile              # Deployment config
│   └── chatbot_model/
│       ├── chatbot_vectorizer.pkl
│       └── chatbot_dataset.pkl
├── frontend/
│   ├── index.html            # Main HTML
│   ├── styles.css            # Styling
│   └── script.js             # Frontend logic
├── model_training/
│   ├── train_model.py        # Model training script
│   └── first_aid_300.csv     # Training dataset
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- pip
- Modern web browser

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/healthai-symptom-checker.git
cd healthai-symptom-checker
```

2. **Train the model**
```bash
cd model_training
python train_model.py
```

3. **Start the backend**
```bash
cd ../backend
pip install -r requirements.txt
python app.py
```

4. **Open the frontend**
```bash
cd ../frontend
# Open index.html in your browser
# Or use a local server:
python -m http.server 8000
```

5. **Access the application**
- Frontend: `http://localhost:8000`
- Backend API: `http://localhost:5000`

## 📖 Usage

### Basic Usage

1. **Navigate to Symptom Checker**
2. **Allow location access** (optional, for better doctor suggestions)
3. **Describe your symptoms** in natural language
4. **View results** with confidence scores
5. **Find doctors** nearby or learn more about conditions

### Example Queries

- "I have a headache and fever"
- "Stomach pain and nausea"
- "Cough and sore throat"
- "Dizziness and fatigue"

## 🔧 Configuration

### Update API URL

Edit `frontend/script.js`:

```javascript
const API_URL = 'https://your-backend-url.onrender.com/predict';
```

### Customize Dataset

1. Edit `model_training/first_aid_300.csv`
2. Add/modify diseases, symptoms, and remedies
3. Retrain model: `python train_model.py`
4. Redeploy backend

## 🌐 Deployment

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.

### Quick Deploy

**Backend (Render)**:
```bash
# Push to GitHub
git push origin main

# Deploy on Render
# - Connect GitHub repo
# - Root directory: backend
# - Start command: gunicorn app:app
```

**Frontend (Vercel)**:
```bash
# Deploy with Vercel CLI
npm i -g vercel
vercel --prod
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

**Important**: HealthAI is an educational project and should NOT be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult qualified healthcare professionals for medical concerns.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Medical dataset from comprehensive health resources
- Icons by Font Awesome
- Images from Unsplash
- Inspiration from modern healthcare applications

## 📞 Support

For support, email support@healthai.com or open an issue on GitHub.

---

**Made with ❤️ at GMIT, Davanagere**

⭐ Star this repo if you find it helpful!
