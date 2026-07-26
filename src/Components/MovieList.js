// components/MovieList.js
import React from 'react';
import MovieCard from './Components/MovieCard';
import './App.css';

const MovieList = ({ movies }) => {
  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <p>Aucun film trouvé. Essayez de modifier vos filtres ou ajoutez un nouveau film !</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;