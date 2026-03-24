function MovieCard({ movie }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "10px",
      margin: "10px",
      width: "200px",
      textAlign: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <img 
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"} 
        alt={movie.Title} 
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </div>
  );
}

export default MovieCard;