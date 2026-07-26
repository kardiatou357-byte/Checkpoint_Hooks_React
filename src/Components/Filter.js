// components/Filter.js
import React from 'react';
import './App.css';

const Filter = ({ filterTitle, filterRating, onTitleChange, onRatingChange }) => {
  return (
    <div className="filter-container">
      <div className="filter-group">
        <label htmlFor="title-filter">Titre :</label>
        <input
          id="title-filter"
          type="text"
          placeholder="Rechercher par titre..."
          value={filterTitle}
          onChange={(e) => onTitleChange(e.target.value)}
          className="filter-input"
        />
      </div>
      
      <div className="filter-group">
        <label htmlFor="rating-filter">Note minimum :</label>
        <input
          id="rating-filter"
          type="number"
          min="0"
          max="5"
          step="0.1"
          placeholder="Note min..."
          value={filterRating}
          onChange={(e) => onRatingChange(e.target.value)}
          className="filter-input"
        />
      </div>
    </div>
  );
};

export default Filter;