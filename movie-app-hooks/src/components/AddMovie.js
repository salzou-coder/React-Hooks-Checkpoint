import React, { useState } from "react";

const AddMovie = ({ onAddMovie }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [trailerLink, setTrailerLink] = useState("");
  const [rating, setRating] = useState(3);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !posterURL.trim()) {
      alert("⚠️ Veuillez remplir tous les champs !");
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      posterURL: posterURL.trim(),
      rating: Number(rating),
      fullDescription: description.trim(),
      trailerLink: trailerLink.trim(),
    };

    onAddMovie(newMovie);

    setTitle("");
    setDescription("");
    setPosterURL("");
    setTrailerLink("");
    setRating(3);
    setShowForm(false);

    alert(`✅ "${newMovie.title}" a été ajouté avec succès !`);
  };

  return (
    <div className="add-movie-container">
      <button
        onClick={() => setShowForm(!showForm)}
        className="toggle-form-btn"
      >
        {showForm ? "❌ Fermer" : "➕ Ajouter un Film"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="add-movie-form">
          <h2>🎬 Ajouter un Nouveau Film</h2>

          <div className="form-group">
            <label htmlFor="title">Titre du film *</label>
            <input
              id="title"
              type="text"
              placeholder="Ex: Inception"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              placeholder="Décrivez brièvement le film..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="posterURL">URL de l'affiche *</label>
            <input
              id="posterURL"
              type="url"
              placeholder="https://example.com/poster.jpg"
              value={posterURL}
              onChange={(e) => setPosterURL(e.target.value)}
              required
            />
            {posterURL && (
              <div className="poster-preview">
                <img
                  src={posterURL}
                  alt="Aperçu"
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>
            )}
          </div>

          {/* Champ Trailer YouTube */}
          <div className="form-group">
            <label htmlFor="trailerLink">
              Lien Trailer YouTube (optionnel)
            </label>
            <input
              id="trailerLink"
              type="url"
              placeholder="https://www.youtube.com/embed/VIDEO_ID"
              value={trailerLink}
              onChange={(e) => setTrailerLink(e.target.value)}
            />
            <small style={{ color: "#999", fontSize: "0.85rem" }}>
              Format: https://www.youtube.com/embed/VIDEO_ID
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="rating">
              Note : {rating}/5 {"⭐".repeat(rating)}
            </label>
            <input
              id="rating"
              type="range"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            />
            <div className="slider-labels">
              <span>1⭐</span>
              <span>2⭐</span>
              <span>3⭐</span>
              <span>4⭐</span>
              <span>5⭐</span>
            </div>
          </div>

          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              ✅ Ajouter le Film
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="cancel-btn"
            >
              ❌ Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddMovie;
