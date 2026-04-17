# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import pickle
# import pandas as pd
# from sklearn.metrics.pairwise import cosine_similarity
# import os

# app = Flask(__name__)
# CORS(app)

# # Load the model and dataset
# MODEL_PATH = os.path.join(os.path.dirname(__file__), 'chatbot_model/chatbot_vectorizer.pkl')
# DATASET_PATH = os.path.join(os.path.dirname(__file__), 'chatbot_model/chatbot_dataset.pkl')

# # If files don't exist in chatbot_model directory, try the root directory
# if not os.path.exists(MODEL_PATH) or not os.path.exists(DATASET_PATH):
#     MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'chatbot_vectorizer.pkl')
#     DATASET_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'chatbot_dataset.pkl')

# print(f"📂 Loading model from: {MODEL_PATH}")
# print(f"📂 Loading dataset from: {DATASET_PATH}")

# with open(MODEL_PATH, 'rb') as f:
#     vectorizer = pickle.load(f)
# with open(DATASET_PATH, 'rb') as f:
#     df = pickle.load(f)

# X = vectorizer.transform(df['combined'])

# print(f"✅ Model loaded successfully!")
# print(f"📊 Dataset contains {len(df)} diseases")
# print(f"🔬 Vectorizer vocabulary size: {len(vectorizer.vocabulary_)}")
# print(f"🚀 Backend ready to serve predictions!\n")

# @app.route('/predict', methods=['POST'])
# def predict():
#     try:
#         data = request.json
#         query = data.get('symptoms', '')
#         top_k = int(data.get('top_k', 3))
        
#         if not query:
#             return jsonify({'error': 'No symptoms provided'}), 400
            
#         query_vec = vectorizer.transform([query])
#         similarities = cosine_similarity(query_vec, X).flatten()
#         top_indices = similarities.argsort()[-top_k:][::-1]
        
#         responses = []
#         max_sim = similarities[top_indices[0]] if top_indices.size > 0 else 1.0
        
#         for rank, idx in enumerate(top_indices, start=1):
#             confidence = (similarities[idx] / max_sim) * 100
#             responses.append({
#                 'rank': rank,
#                 'disease': df.iloc[idx]["Disease"],
#                 'remedy': df.iloc[idx]["Remedies"],
#                 'symptoms': df.iloc[idx]["Symptoms"],
#                 'confidence': round(confidence, 1)
#             })
            
#         return jsonify({
#             'status': 'success',
#             'results': responses,
#             'best_score': float(max_sim)
#         })
        
#     except Exception as e:
#         return jsonify({'status': 'error', 'message': str(e)}), 500

# @app.route('/health', methods=['GET'])
# def health_check():
#     return jsonify({'status': 'ok'})

# if __name__ == '__main__':
#     app.run(debug=True, port=5000)









from flask import Flask, request, jsonify, render_template, send_from_directory
from flask_cors import CORS
import pickle
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity
import os

# Point Flask to the frontend folder
app = Flask(__name__, template_folder='../frontend', static_folder='../frontend')
CORS(app)

# ---------------- Model Loading ----------------
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'chatbot_model/chatbot_vectorizer.pkl')
DATASET_PATH = os.path.join(os.path.dirname(__file__), 'chatbot_model/chatbot_dataset.pkl')

# fallback if files are not found
if not os.path.exists(MODEL_PATH) or not os.path.exists(DATASET_PATH):
    MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'chatbot_vectorizer.pkl')
    DATASET_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'chatbot_dataset.pkl')

print(f"📂 Loading model from: {MODEL_PATH}")
print(f"📂 Loading dataset from: {DATASET_PATH}")

with open(MODEL_PATH, 'rb') as f:
    vectorizer = pickle.load(f)
with open(DATASET_PATH, 'rb') as f:
    df = pickle.load(f)

X = vectorizer.transform(df['combined'])

print(f"✅ Model loaded successfully!")
print(f"📊 Dataset contains {len(df)} diseases")
print(f"🔬 Vectorizer vocabulary size: {len(vectorizer.vocabulary_)}")
print(f"🚀 Backend ready to serve predictions!\n")

# ---------------- Frontend Routes ----------------
@app.route('/')
def home():
    return render_template('index.html')

# Serve all static files (CSS, JS, assets)
@app.route('/static/<path:path>')
def static_files(path):
    return send_from_directory('../frontend', path)

# ---------------- API Routes ----------------
@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        query = data.get('symptoms', '')
        top_k = int(data.get('top_k', 3))
        
        if not query:
            return jsonify({'error': 'No symptoms provided'}), 400
            
        query_vec = vectorizer.transform([query])
        similarities = cosine_similarity(query_vec, X).flatten()
        top_indices = similarities.argsort()[-top_k:][::-1]
        
        responses = []
        max_sim = similarities[top_indices[0]] if top_indices.size > 0 else 1.0
        
        for rank, idx in enumerate(top_indices, start=1):
            confidence = (similarities[idx] / max_sim) * 100
            responses.append({
                'rank': rank,
                'disease': df.iloc[idx]["Disease"],
                'remedy': df.iloc[idx]["Remedies"],
                'symptoms': df.iloc[idx]["Symptoms"],
                'confidence': round(confidence, 1)
            })
            
        return jsonify({
            'status': 'success',
            'results': responses,
            'best_score': float(max_sim)
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
