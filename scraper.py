import requests

API_KEY = "11054cda5b2cfa140fb5371633f2667f"
BASE_URL = "https://api.themoviedb.org/3"

def search_film(title):
    url = f"{BASE_URL}/search/movie"
    params = {
        "api_key": API_KEY,
        "query": title
    }
    response = requests.get(url, params=params)
    data = response.json()

    if not data["results"]:
        return None
    
    return data["results"][0]

def get_film_rating(title):
    film = search_film(title)
    if not film:
        return None
    
    return {
        "title": film["title"],
        "year": film["release_date"][:4],
        "rating": film["vote_average"],
        "vote_count": film["vote_count"],
        "tmdb_id": film["id"]
    }

def get_tv_rating(title):
    url = f"{BASE_URL}/search/tv"
    params = {
        "api_key": API_KEY,
        "query": title
    }
    response = requests.get(url, params=params)
    data = response.json()

    if not data["results"]:
        return None
    
    show = data["results"][0]
    return {
        "title": show["name"],
        "year": show["first_air_date"][:4],
        "rating": show["vote_average"],
        "vote_count": show["vote_count"],
        "tmdb_id": show["id"]
    }

