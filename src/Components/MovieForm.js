// components/MovieForm.js
import React, { useState } from 'react';
import './App.css';

const MovieForm = ({ onAddMovie, onCancel }) => {
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewMovie(prev => ({
      ...prev,
      [name]: value
    }));
    // Effacer l'erreur quand l'utilisateur corrige
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!newMovie.title.trim()) newErrors.title = 'Le titre est requis';
    if (!newMovie.description.trim()) newErrors.description = 'La description est requise';
    if (!newMovie.posterURL.trim()) newErrors.posterURL = 'L\'URL du poster est requise';
    if (!newMovie.rating || newMovie.rating < 0 || newMovie.rating > 5) {
      newErrors.rating = 'La note doit être entre 0 et 5';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAddMovie({
        ...newMovie,
        rating: parseFloat(newMovie.rating),
        id: Date.now()
      });
      setNewMovie({
        title: '',
        description: '',
        posterURL: '',
        rating: ''
      });
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Ajouter un nouveau film</h2>
        <form onSubmit={handleSubmit} className="movie-form">
          <div className="form-group">
            <label htmlFor="title">Titre *</label>
            <input
              id="title"
              name="title"
              type="text"
              value={newMovie.title}
              onChange={handleChange}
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
              onChange={handleChange}
              placeholder="Entrez la description du film"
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
              onChange={handleChange}
              placeholder="https://exemple.com/poster.jpg"
              className={errors.posterURL ? 'error' : ''}
            />
            {errors.posterURL && <span className="error-message">{errors.posterURL}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="rating">Note * (0-5)</label>
            <input
              id="rating"
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={newMovie.rating}
              onChange={handleChange}
              placeholder="4.5"
              className={errors.rating ? 'error' : ''}
            />
            {errors.rating && <span className="error-message">{errors.rating}</span>}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="btn-cancel">
              Annuler
            </button>
            <button type="submit" className="btn-submit">
              Ajouter le film
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MovieForm;