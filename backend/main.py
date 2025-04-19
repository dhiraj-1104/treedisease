from asyncio import log
from fastapi import FastAPI, File,UploadFile,Form
import uvicorn
import numpy as np
from io import BytesIO
from PIL import Image
import tensorflow as tf
import io
from groq import Groq
from fastapi.middleware.cors import CORSMiddleware



app = FastAPI()

import tensorflow as tf
print(tf.__version__)

# Allow your frontend origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080"],  # your React/Vite/Next frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

groq = Groq(api_key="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")



SPECIES_MODEL = tf.keras.models.load_model(r"D:\Website Project\Tree Identification\saved_model\Species Prediction\uptreeidentification.keras")

DISEASE_MODEL = tf.keras.models.load_model(r"D:\Website Project\Tree Identification\saved_model\Disease Prediction\trained_model.h5")
print(SPECIES_MODEL.input_shape)
print(DISEASE_MODEL.input_shape)

species_class_names = [
    "amla", "asopalav", "babul", "bamboo", "banyan", "bili", "cactus", "champa",
    "coconut", "garmalo", "gulmohor", "gunda", "jamun", "kanchan", "kesudo", 
    "khajur", "mango", "motichanoti", "neem", "nilgiri", "pilikaren", "pipal", 
    "saptaparni", "shirish", "simlo", "sitafal", "sonmahor", "sugarcane", "vad"
]


disease_class_names = ['Apple___Apple_scab', 'Apple___Black_rot', 'Apple___Cedar_apple_rust', 'Apple___healthy',
                    'Blueberry___healthy', 'Cherry_(including_sour)___Powdery_mildew', 
                    'Cherry_(including_sour)___healthy', 'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot', 
                    'Corn_(maize)___Common_rust_', 'Corn_(maize)___Northern_Leaf_Blight', 'Corn_(maize)___healthy', 
                    'Grape___Black_rot', 'Grape___Esca_(Black_Measles)', 'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)', 
                    'Grape___healthy', 'Orange___Haunglongbing_(Citrus_greening)', 'Peach___Bacterial_spot',
                    'Peach___healthy', 'Pepper,_bell___Bacterial_spot', 'Pepper,_bell___healthy', 
                    'Potato___Early_blight', 'Potato___Late_blight', 'Potato___healthy', 
                    'Raspberry___healthy', 'Soybean___healthy', 'Squash___Powdery_mildew', 
                    'Strawberry___Leaf_scorch', 'Strawberry___healthy', 'Tomato___Bacterial_spot', 
                    'Tomato___Early_blight', 'Tomato___Late_blight', 'Tomato___Leaf_Mold', 
                    'Tomato___Septoria_leaf_spot', 'Tomato___Spider_mites Two-spotted_spider_mite', 
                    'Tomato___Target_Spot', 'Tomato___Tomato_Yellow_Leaf_Curl_Virus', 'Tomato___Tomato_mosaic_virus',
                      'Tomato___healthy']

@app.get("/ping")
async def ping():
    return "Hello, How are you"

def read_file_as_image(data)-> np.ndarray:
    image = np.array(Image.open(BytesIO(data)))
    return image

@app.post("/predict/species")
async def predict(file: UploadFile = File(...)):
    # Read and decode image
    image = Image.open(BytesIO(await file.read())).convert("RGB")

    # 🔧 Resize to match model input: 256x256
    image = image.resize((256, 256))

 

    # 🔧 Add batch dimension: (1, 256, 256, 3)
    image_batch = np.expand_dims(image, axis=0)

    # Predict
    predictions = SPECIES_MODEL.predict(image_batch)

    # Get class name + confidence
    predicted_class = species_class_names[np.argmax(predictions[0])]
    confidence = np.max(predictions[0])

    response = fetch_species_info(predicted_class)

    # Step 1: Extract the content safely
    content = response.choices[0].message.content

    # Splitting and parsing
    lines = content.strip().split('\n')

    # Breaking prevention and fertilization into list items
    charateristices_text = lines[2].split('. ', 1)[1]

    return {
        "class": predicted_class,
        "confidence": float(confidence),
        "Scientific Name" : lines[0].split('. ', 1)[1],
        "Description": lines[1].split('. ', 1)[1],
        "Charateristics": to_bullet_list(charateristices_text),
        "Origin": lines[3].split('. ',1)[1],
        "Uses" : lines[4].split('. ',1)[1]

    }



@app.post("/predict/disease")
async def predict_disease(file: UploadFile = File(...)):
    contents = await file.read()
    image = Image.open(io.BytesIO(contents)).convert("RGB")

    # Resize and normalize
    image = image.resize((128, 128))
    input_arr = tf.keras.preprocessing.image.img_to_array(image)
    input_arr = input_arr / 255.0  # ✅ Normalize
    input_arr = np.expand_dims(input_arr, axis=0)  # Shape: (1, 128, 128, 3)

    # Predict
    predictions = DISEASE_MODEL.predict(input_arr)
    print(predictions)
    predicted_index = int(np.argmax(predictions))
    disease = disease_class_names[predicted_index]
    fetch_disease_info
    response = fetch_disease_info(disease=disease)

    # Step 1: Extract the content safely
    content = response.choices[0].message.content

    # Splitting and parsing
    lines = content.strip().split('\n')

    # Breaking prevention and fertilization into list items
    prevention_text = lines[2].split('. ', 1)[1]
    fertilization_text = lines[3].split('. ', 1)[1]



    return {
        "disease": disease,
        "confidence": float(np.max(predictions)),
        "Scientific Name" : lines[0].split('. ', 1)[1],
        "Description": lines[1].split('. ', 1)[1],
        "Prevention Methods" : to_bullet_list(prevention_text),
        "Fertilization Tips" : to_bullet_list(fertilization_text),
    }

def fetch_disease_info(disease):
    try:
        response = groq.chat.completions.create(
            messages=[{"role": "user", "content": f"Give the information on the plant disease {disease} in the given form:\n1.Scientific Name:\n2.Information of disease like (Late blight is a devastating disease that affects tomatoes and potatoes. It spreads rapidly in cool, wet conditions and can destroy crops within days.)\n3.Prevention Methods \n4.Fertilization Tips\nDon't provide header"}],
            model="llama-3.3-70b-versatile"
        )
        return response
    except Exception as e:
        print(f"Error fetching from Groq AI: {e}")
        return "No relevant AI-generated context found."
    
def fetch_species_info(species):
    try:
        response = groq.chat.completions.create(
            messages=[{"role": "user", "content": f"Give the information on the plant species {species} in the given form:\n1.Scientific Name:\n2.Information of species like (The Red Maple is one of the most common and widespread deciduous trees of eastern and central North America. It grows to a medium to large size, and its leaves turn a brilliant red in autumn.)\n3.Characteristics \n4.Origin like (Native to eastern North America) \n5. Uses like (Red Maple is used for furniture, flooring, musical instruments, and as an ornamental landscape tree. Its sap can be used to produce maple syrup, though sugar maple is preferred.)\nDon't provide header"}],
            model="llama-3.3-70b-versatile"
        )
        return response
    except Exception as e:
        print(f"Error fetching from Groq AI: {e}")
        return "No relevant AI-generated context found."
    

# Helper function to split into list by sentence
def to_bullet_list(text):
    sentences = text.split('. ')
    return [s.strip('.') for s in sentences if s]



@app.post('/chartbot')
def chart(ques: str = Form(...)):
    try:
        response = groq.chat.completions.create(
            messages=[{"role":"user","content":f"Give the short answer for the following question :{ques}"}],model="llama-3.3-70b-versatile"
        )
        return response.choices[0].message.content
    except Exception as e:
        print(f"Error fetching from Groq AI: {e}")
        return "No relevant AI-generated context found."

if __name__ == "__main__":
    uvicorn.run(app,host="localhost",port=8000)