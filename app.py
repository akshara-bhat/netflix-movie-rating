from flask import Flask, jsonify, request
from flask_cors import CORS
from scraper import search_film, get_film_rating, get_tv_rating

app = Flask(__name__)

CORS(app)
@app.route("/film")
def get_film():
    title = request.args.get("title")
    if not title:
        return jsonify({"error": "no title provided"}), 400
    
    rating = get_film_rating(title)
    if not rating:
        return jsonify({"error": "film not found"}), 404
    
    return jsonify(rating)

@app.route("/tv")
def get_tv():
    title = request.args.get("title")
    if not title:
        return jsonify({"error": "no title provided"}), 400
    
    rating = get_tv_rating(title)
    if not rating:
        return jsonify({"error": "show not found"}), 404
    
    return jsonify(rating)

if __name__ == "__main__":
    app.run(debug=True)

