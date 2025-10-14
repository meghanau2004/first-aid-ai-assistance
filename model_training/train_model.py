import pandas as pd
import pickle
import os
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def create_sample_dataset():
    """Create a sample dataset if the CSV file is not found"""
    data = {
        'Disease': [
            'Common Cold',
            'Headache',
            'Stomach Ache',
            'Fever',
            'Sore Throat'
        ],
        'Symptoms': [
            'runny nose, sneezing, congestion, mild cough',
            'pain in head, sensitivity to light, tension',
            'abdominal pain, bloating, nausea',
            'high body temperature, chills, sweating',
            'pain when swallowing, scratchy throat, hoarseness'
        ],
        'Remedies': [
            'Rest, drink fluids, use saline nasal spray',
            'Rest in a dark room, apply cold compress, take pain relievers',
            'Drink clear fluids, eat bland foods, avoid dairy',
            'Stay hydrated, take fever reducers, get plenty of rest',
            'Gargle with warm salt water, drink warm liquids, use throat lozenges'
        ]
    }
    return pd.DataFrame(data)

def train_model():
    # Try to load dataset, fall back to sample data if not found
    script_dir = os.path.dirname(os.path.abspath(__file__))
    DATA_PATH = os.path.join(script_dir, "first_aid_300.csv")
    
    try:
        df = pd.read_csv(DATA_PATH)
        print(f"✅ Loaded dataset from {DATA_PATH}")
        print(f"📊 Dataset contains {len(df)} diseases")
    except FileNotFoundError:
        print("⚠️  Dataset file not found. Using sample dataset instead.")
        df = create_sample_dataset()
        # Save the sample dataset for future use
        df.to_csv(DATA_PATH, index=False)
        print(f"💾 Created sample dataset at {DATA_PATH}")

    # Combine disease + symptoms into one text column
    df['combined'] = df['Disease'] + " " + df['Symptoms']

    # Train Vectorizer
    vectorizer = TfidfVectorizer(stop_words='english')
    X = vectorizer.fit_transform(df['combined'])

    # Create output directory if it doesn't exist
    backend_dir = os.path.join(os.path.dirname(script_dir), 'backend', 'chatbot_model')
    os.makedirs(backend_dir, exist_ok=True)

    # Save model and dataset
    vectorizer_path = os.path.join(backend_dir, 'chatbot_vectorizer.pkl')
    dataset_path = os.path.join(backend_dir, 'chatbot_dataset.pkl')
    
    with open(vectorizer_path, "wb") as f:
        pickle.dump(vectorizer, f)
    with open(dataset_path, "wb") as f:
        pickle.dump(df, f)

    print(f"✅ Model saved to: {vectorizer_path}")
    print(f"✅ Dataset saved to: {dataset_path}")
    print(f"✅ Training complete!")

def evaluate_accuracy():
    # Load the trained model and dataset
    script_dir = os.path.dirname(os.path.abspath(__file__))
    backend_dir = os.path.join(os.path.dirname(script_dir), 'backend', 'chatbot_model')
    
    vectorizer_path = os.path.join(backend_dir, 'chatbot_vectorizer.pkl')
    dataset_path = os.path.join(backend_dir, 'chatbot_dataset.pkl')
    
    with open(vectorizer_path, "rb") as f:
        vectorizer = pickle.load(f)
    with open(dataset_path, "rb") as f:
        df = pickle.load(f)

    X = vectorizer.transform(df['combined'])
    
    def predict(symptoms, top_k=1):
        query_vec = vectorizer.transform([symptoms])
        similarities = cosine_similarity(query_vec, X).flatten()
        top_indices = similarities.argsort()[-top_k:][::-1]
        return df.iloc[top_indices[0]]["Disease"]

    # Evaluate accuracy
    correct = 0
    total = len(df)

    for _, row in df.iterrows():
        symptoms = row["Symptoms"]
        true_disease = row["Disease"]
        predicted_disease = predict(symptoms)
        
        if predicted_disease.lower() == true_disease.lower():
            correct += 1

    accuracy = correct / total
    print(f"\n✅ Model Accuracy: {accuracy:.2f} ({correct}/{total})")
    return accuracy

if __name__ == "__main__":
    train_model()
    evaluate_accuracy()
