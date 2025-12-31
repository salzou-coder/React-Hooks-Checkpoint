// MOVIEDESCRIPTION.JS - Page de détails d'un film
// Affiche la description complète et le trailer YouTube

import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const MovieDescription = ({ movies }) => {
  // Hook useParams pour récupérer l'ID du film depuis l'URL
  const { id } = useParams();

  // Hook useNavigate pour la navigation programmatique
  const navigate = useNavigate();

  // Trouver le film correspondant à l'ID
  const movie = movies.find((m) => m.id === parseInt(id));

  // Si le film n'existe pas, afficher un message
  if (!movie) {
    return (
      <div className="movie-not-found">
        <h1>🎬 Film non trouvé</h1>
        <p>Le film que vous recherchez n'existe pas.</p>
        <button onClick={() => navigate("/")} className="back-button">
          ← Retour à l'accueil
        </button>
      </div>
    );
  }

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
    <div className="movie-description-page">
      {/* Bouton Retour fixe en haut */}
      <button onClick={() => navigate("/")} className="back-button-fixed">
        ← Retour
      </button>

      {/* Container principal */}
      <div className="movie-details-container">
        {/* Section Poster et Informations */}
        <div className="movie-header">
          <div className="movie-poster-large">
            <img src={movie.posterURL} alt={movie.title} />
          </div>

          <div className="movie-info-section">
            <h1 className="movie-title-large">{movie.title}</h1>

            <div className="movie-rating-large">
              {renderStars(movie.rating)}
              <span className="rating-text">{movie.rating}/5</span>
            </div>

            <div className="movie-meta">
              <span className="meta-tag">🎭 Drame</span>
              <span className="meta-tag">🎬 Classique</span>
              <span className="meta-tag">⏱️ 2h 30min</span>
            </div>
          </div>
        </div>

        {/* Section Description Complète */}
        <div className="description-section">
          <h2>📖 Synopsis</h2>
          <p className="full-description">
            {movie.fullDescription || movie.description}
          </p>
        </div>

        {/* Section Trailer YouTube */}
        {movie.trailerLink && (
          <div className="trailer-section">
            <h2>🎥 Bande-annonce</h2>
            <div className="video-container">
              <iframe
                src={movie.trailerLink}
                title={`${movie.title} Trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}

        {/* Bouton Retour en bas */}
        <div className="bottom-actions">
          <button onClick={() => navigate("/")} className="back-button-large">
            ← Retour à la liste des films
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDescription;
