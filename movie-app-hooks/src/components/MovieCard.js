// MOVIECARD.JS - Composant pour afficher un film individuel
// Utilise des props pour recevoir les données du film
// Avec lien vers la page de détails

import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  // Fonction pour afficher les étoiles de notation
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? "star filled" : "star"}>
          ⭐
        </span>
      );
    }
    return stars;
  };

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        {/* Image du film */}
        <div className="movie-poster">
          <img src={movie.posterURL} alt={movie.title} />
          {/* Badge "Voir détails" au survol */}
          <div className="hover-overlay">
            <span className="view-details">👁️ Voir les détails</span>
          </div>
        </div>

        {/* Informations du film */}
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>

          {/* Notation avec étoiles */}
          <div className="movie-rating">
            {renderStars(movie.rating)}
            <span className="rating-number">({movie.rating}/5)</span>
          </div>

          {/* Description du film */}
          <p className="movie-description">{movie.description}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
