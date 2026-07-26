import React, { useState } from 'react';

const AddMovie = ({ onAddMovie }) => {
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 0
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.posterURL) return alert('Veuillez remplir au moins le titre et l\'image !');
    
    onAddMovie(newMovie);
    setNewMovie({ title: '', description: '', posterURL: '', rating: 0 }); // Réinitialiser
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>Ajouter un nouveau film</h3>
      <input 
        type="text" 
        placeholder="Titre" 
        value={newMovie.title} 
        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })} 
        required 
      />
      <input 
        type="text" 
        placeholder="URL de l'image (poster)" 
        value={newMovie.posterURL} 
        onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })} 
        required 
      />
      <input 
        type="number" 
        min="0" 
        max="10" 
        placeholder="Note (0-10)" 
        value={newMovie.rating} 
        onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })} 
        required 
      />
      <textarea 
        placeholder="Description" 
        value={newMovie.description} 
        onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })} 
      />
      <button type="submit">Ajouter le film</button>
    </form>
  );
};

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', margin: '20px auto', padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }
};

export default AddMovie;