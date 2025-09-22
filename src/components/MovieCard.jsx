import "../css/MovieCard.css";

// buat nampilin list movie dan bisa klik favorite
function MovieCard({ movie }) {
  // making an event on favorite button
  function onFavoriteClick() {
    alert("Clicked");
  }
  // kenapa kita pake class ? karena dalam javascript dia itu reserved word atau kata perintah.
  // sehingga agar tidak terjadi konflik kita pake classname
  //   disini ceritanya kita buat component movie card
  return (
    <div className="movie-card">
      {/* showing image */}
      <div className="movie-poster">
        {/* kalau mau data yang berubah2 pake {} kalau enggak "" */}
        <img src={movie.url} alt={movie.title} />
        {/* favorite button */}
        <div className="movie-overlay">
          <button className="favorite-btn" onClick={onFavoriteClick}>
            ♥
          </button>
        </div>
      </div>
      {/* information about the movie */}
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date}</p>
      </div>
    </div>
  );
}

export default MovieCard;
