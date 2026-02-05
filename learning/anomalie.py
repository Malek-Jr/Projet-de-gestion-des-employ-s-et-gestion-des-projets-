import pandas as pd
import mysql.connector
from sklearn.ensemble import IsolationForest
from flask import Flask, jsonify
from flask_cors import CORS 
app = Flask(__name__)
CORS(app)
def get_data():
    conn = mysql.connector.connect(host="localhost", user="root", password="", database="aaa")
    cursor = conn.cursor()
    cursor.execute("SELECT id, nbac, nbcom FROM activite")
    data = cursor.fetchall()
    conn.close()
    return pd.DataFrame(data, columns=["employe_id", "nombre_connexions", "nombre_commentaires"])

@app.route("/detect-anomalies", methods=["GET"])
def detect_anomalies():
    df = get_data()
    model = IsolationForest(contamination=0.2)  
    df["anomalie"] = model.fit_predict(df[["nombre_connexions", "nombre_commentaires"]])
    

    df["type_anomalie"] = df.apply(
    lambda row: "Anomalie de connexion (trop élevé)" if row["anomalie"] == -1 and row["nombre_connexions"] > df["nombre_connexions"].mean() else 
                "Anomalie de connexion (trop bas)" if row["anomalie"] == -1 and row["nombre_connexions"] < df["nombre_connexions"].mean() / 2 else 
                "Anomalie de commentaire (trop élevé)" if row["anomalie"] == -1 and row["nombre_commentaires"] > df["nombre_commentaires"].mean() else 
                "Anomalie de commentaire (trop bas)" if row["anomalie"] == -1 and row["nombre_commentaires"] < df["nombre_commentaires"].mean() / 2 else 
                "Aucune anomalie", 
    axis=1
)

    
    
    anomalies = df[df["anomalie"] == -1]
    
    
    return jsonify(anomalies[["employe_id", "nombre_connexions", "nombre_commentaires", "type_anomalie"]].to_dict(orient="records"))


if __name__ == "__main__":
    app.run(port=5001, debug=True)
