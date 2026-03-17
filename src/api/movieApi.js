import axios from "axios";

// Using USER provided TMDB API credentials
const TMDB_KEY = "c817d129cf16b7cc69dc6c9c8a79b2ea"; 
const TMDB_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjODE3ZDEyOWNmMTZiN2NjNjlkYzZjOWM4YTc5YjJlYSIsIm5iZiI6MTc3MzM5ODIzNS40MDUsInN1YiI6IjY5YjNlOGRiN2JmZWJmZmI4MzY3MjdhYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ZRm3c9rt1VahU4NlPFrNgLUQHzB9DzC7ZWP-Dr9cBzM";
const BASE_URL = "https://api.themoviedb.org/3";

const movieAPI = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${TMDB_TOKEN}`,
    accept: 'application/json',
  }
});

export const searchMovies = async (query) => {
  if (!query) return [];
  try {
    const response = await movieAPI.get("/search/movie", {
      params: { query },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error searching movies:", error);
    return [];
  }
};

export const getMovieDetails = async (movieId) => {
  try {
    const response = await movieAPI.get(`/movie/${movieId}`, {
      params: { append_to_response: "credits" },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};

export const getImageUrl = (path, size = "w500") => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
