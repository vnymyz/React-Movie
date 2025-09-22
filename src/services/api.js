// for the API
// bagus buat misahin file API
const API_KEY = "38a2c6f3c21b78ae8bf852ba3412236b";
const BASE_URL = "https://api.themoviedb.org/3";

// send request to an API
export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

// search
export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};
