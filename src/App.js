import React, { useState, useEffect } from 'react';
import './App.css';

// ============================================
// COMPOSANT MOVIE CARD
// ============================================
const MovieCard = ({ movie, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const getRatingColor = (rating) => {
    if (rating >= 8) return '#48bb78';
    if (rating >= 6) return '#ed8936';
    return '#fc8181';
  };

  const getStars = (rating) => {
    const fullStars = Math.floor(rating / 2);
    const halfStar = rating % 2 >= 1;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    return (
      <>
        {'★'.repeat(fullStars)}
        {halfStar && '½'}
        {'☆'.repeat(emptyStars)}
      </>
    );
  };

  return (
    <div 
      className={`movie-card ${isHovered ? 'hovered' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="movie-card-poster">
        <img src={movie.posterURL} alt={movie.title} />
        <div className="movie-card-overlay">
          <button 
            className={`like-btn ${isLiked ? 'liked' : ''}`}
            onClick={() => setIsLiked(!isLiked)}
          >
            {isLiked ? '❤️' : '🤍'}
          </button>
          <div className="quick-rating">
            <span className="rating-big">{movie.rating}</span>
            <span className="rating-max">/10</span>
          </div>
        </div>
      </div>
      
      <div className="movie-card-content">
        <h3 className="movie-card-title">{movie.title}</h3>
        <div className="movie-card-rating">
          <span className="stars" style={{ color: getRatingColor(movie.rating) }}>
            {getStars(movie.rating)}
          </span>
          <span className="rating-number" style={{ color: getRatingColor(movie.rating) }}>
            {movie.rating.toFixed(1)}
          </span>
        </div>
        <p className="movie-card-description">{movie.description}</p>
        <div className="movie-card-footer">
          <span className="movie-badge">💻 Tech</span>
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPOSANT MOVIE LIST
// ============================================
const MovieList = ({ movies }) => {
  return (
    <div className="movie-grid">
      {movies.map((movie, index) => (
        <MovieCard 
          key={movie.id || index} 
          movie={movie} 
          index={index}
        />
      ))}
    </div>
  );
};

// ============================================
// COMPOSANT FILTER
// ============================================
const Filter = ({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter, resetFilters }) => {
  const handleRatingChange = (e) => {
    const value = parseFloat(e.target.value);
    setRatingFilter(isNaN(value) ? 0 : value);
  };

  return (
    <div className="filter-container">
      <div className="filter-group">
        <label htmlFor="title-filter">
          <span className="filter-icon">🔍</span> Rechercher
        </label>
        <input
          id="title-filter"
          type="text"
          placeholder="Titre du film..."
          value={titleFilter}
          onChange={(e) => setTitleFilter(e.target.value)}
          className="filter-input"
        />
      </div>
      
      <div className="filter-group">
        <label htmlFor="rating-filter">
          <span className="filter-icon">⭐</span> Note minimum
        </label>
        <div className="rating-input-wrapper">
          <input
            id="rating-filter"
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={ratingFilter}
            onChange={handleRatingChange}
            className="rating-slider"
          />
          <span className="rating-value">{ratingFilter.toFixed(1)}</span>
        </div>
      </div>

      <button onClick={resetFilters} className="btn-reset">
        <span className="reset-icon">⟳</span> Réinitialiser
      </button>
    </div>
  );
};

// ============================================
// COMPOSANT ADD MOVIE
// ============================================
const AddMovie = ({ onAddMovie }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMovie(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!newMovie.title.trim()) newErrors.title = 'Le titre est requis';
    if (!newMovie.description.trim()) newErrors.description = 'La description est requise';
    if (!newMovie.posterURL.trim()) newErrors.posterURL = "L'URL du poster est requise";
    if (!newMovie.rating || newMovie.rating < 0 || newMovie.rating > 10) {
      newErrors.rating = 'La note doit être entre 0 et 10';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        onAddMovie({
          ...newMovie,
          rating: parseFloat(newMovie.rating)
        });
        setNewMovie({
          title: '',
          description: '',
          posterURL: '',
          rating: ''
        });
        setIsSubmitting(false);
        setIsModalOpen(false);
      }, 500);
    }
  };

  return (
    <>
      <button 
        className="btn-add-movie" 
        onClick={() => setIsModalOpen(true)}
      >
        <span className="plus-icon">+</span> Ajouter un film
      </button>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>🎬 Ajouter un nouveau film</h2>
              <button 
                className="modal-close" 
                onClick={() => setIsModalOpen(false)}
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="movie-form">
              <div className="form-group">
                <label htmlFor="title">Titre *</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={newMovie.title}
                  onChange={handleInputChange}
                  placeholder="Entrez le titre du film"
                  className={errors.title ? 'error' : ''}
                />
                {errors.title && <span className="error-message">{errors.title}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={newMovie.description}
                  onChange={handleInputChange}
                  placeholder="Décrivez le film..."
                  className={errors.description ? 'error' : ''}
                  rows="3"
                />
                {errors.description && <span className="error-message">{errors.description}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="posterURL">URL du poster *</label>
                <input
                  id="posterURL"
                  name="posterURL"
                  type="url"
                  value={newMovie.posterURL}
                  onChange={handleInputChange}
                  placeholder="https://exemple.com/poster.jpg"
                  className={errors.posterURL ? 'error' : ''}
                />
                {errors.posterURL && <span className="error-message">{errors.posterURL}</span>}
                {newMovie.posterURL && !errors.posterURL && (
                  <div className="poster-preview">
                    <img src={newMovie.posterURL} alt="Aperçu du poster" />
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="rating">Note * (0-10)</label>
                <input
                  id="rating"
                  name="rating"
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  value={newMovie.rating}
                  onChange={handleInputChange}
                  placeholder="8.5"
                  className={errors.rating ? 'error' : ''}
                />
                {errors.rating && <span className="error-message">{errors.rating}</span>}
              </div>

              <button 
                type="submit" 
                className="btn-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Ajout en cours...' : 'Ajouter le film'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

// ============================================
// COMPOSANT PRINCIPAL APP
// ============================================
const App = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: 'The Social Network',
      description: "L'histoire de la création de Facebook par Mark Zuckerberg, un génie de l'informatique qui a révolutionné les réseaux sociaux.",
      posterURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5DtsLU8ckkkN0Y_tqwZOlycs7gcbAJvVeQ8oCrxrdrg&s=10',
      rating: 7.7
    },
    {
      id: 2,
      title: 'Steve Jobs',
      description: "Le parcours du co-fondateur d'Apple, un visionnaire de la technologie qui a changé le monde avec ses innovations.",
      posterURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgFBmKg56KV0jchgZfcnFOoXjBMqqtGaTbsk_GFNNi3g&s=10',
      rating: 7.2
    },
    {
      id: 3,
      title: 'The Imitation Game',
      description: "L'histoire d'Alan Turing, le génie de l'informatique qui a décrypté le code Enigma pendant la Seconde Guerre mondiale.",
      posterURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYfU_FuMrzUJkmjvhuiaNo6SchMGqVEfDTlq-gg3OXeg&s=10',
      rating: 8.0
    },
    {
      id: 4,
      title: 'Tron: Legacy',
      description: 'Un hacker est transporté dans le monde numérique où il doit se battre pour sa survie dans un univers informatique.',
      posterURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSGBBE40o1OYE1sCv3hvWj5iN2HH43W-hZSQCbq_bq3Q&s=10',
      rating: 6.8
    },
    {
      id: 5,
      title: 'The Matrix',
      description: "Un hacker découvre que la réalité n'est qu'une simulation informatique créée par des machines.",
      posterURL: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg',
      rating: 8.7
    },
    {
      id: 6,
      title: 'Hackers',
      description: "Un groupe de jeunes hackers est accusé d'un crime qu'ils n'ont pas commis et doit prouver leur innocence.",
      posterURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3_wgxSojyKkvKfEqbA-XVuHTUhOplsRHJa_SBw1F3bg&s=10',
      rating: 6.3
    },
    {
      id: 7,
      title: 'Pirates of Silicon Valley',
      description: "L'histoire de la rivalité entre Steve Jobs et Bill Gates, les pères de l'informatique moderne.",
      posterURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjJoZhpgY5GJRjjVhXAyQhqeD1kQUuNfrQ83cthLvh7w&s=10',
      rating: 7.3
    },
    {
      id: 8,
      title: 'War Games',
      description: 'Un jeune hacker accède par erreur à un système de défense nucléaire et déclenche une crise mondiale.',
      posterURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2CKfzCEoMVws5DAME0JqIvZ5NuQ4iDZkkCgioPZAW7Q&s=10',
      rating: 7.1
    }
  ]);

  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [filteredMovies, setFilteredMovies] = useState(movies);

  const handleAddMovie = (newMovie) => {
    const movieWithId = {
      ...newMovie,
      id: Date.now()
    };
    setMovies([movieWithId, ...movies]);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const filtered = movies.filter((movie) => {
        const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
        const matchesRating = movie.rating >= ratingFilter;
        return matchesTitle && matchesRating;
      });
      setFilteredMovies(filtered);
    }, 300);

    return () => clearTimeout(timer);
  }, [movies, titleFilter, ratingFilter]);

  const resetFilters = () => {
    setTitleFilter('');
    setRatingFilter(0);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>💻 CinéTech</h1>
        <p>Les meilleurs films sur l'informatique et la technologie</p>
        <div className="header-stats">
          <span className="badge">{movies.length} films</span>
          <span className="badge">{filteredMovies.length} affichés</span>
        </div>
      </header>

      <div className="controls-section">
        <Filter 
          titleFilter={titleFilter} 
          setTitleFilter={setTitleFilter} 
          ratingFilter={ratingFilter} 
          setRatingFilter={setRatingFilter} 
          resetFilters={resetFilters}
        />
        <AddMovie onAddMovie={handleAddMovie} />
      </div>

      <hr className="divider" />

      {filteredMovies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h2>Aucun film trouvé</h2>
          <p>Essayez de modifier vos filtres ou ajoutez un nouveau film à la collection !</p>
        </div>
      ) : (
        <MovieList movies={filteredMovies} />
      )}
    </div>
  );
};

export default App;