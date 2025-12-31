// HOME.JS - Page d'accueil avec la liste des films
// Contient tous les composants (filtres, ajout, liste)

import React from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";

const Home = ({
  movies,
  filteredMovies,
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter,
  handleAddMovie,
}) => {
  return (
    <div>
      {/* Statistiques */}
      <div className="stats">
        <div className="stat-card">
          <span className="stat-number">{movies.length}</span>
          <span className="stat-label">Films au total</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{filteredMovies.length}</span>
          <span className="stat-label">Films affichés</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">
            {movies.length > 0
              ? (
                  movies.reduce((sum, m) => sum + m.rating, 0) / movies.length
                ).toFixed(1)
              : 0}
            ⭐
          </span>
          <span className="stat-label">Note moyenne</span>
        </div>
      </div>

      {/* Composant pour ajouter un film */}
      <AddMovie onAddMovie={handleAddMovie} />

      {/* Composant de filtrage */}
      <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
      />

      {/* Liste des films filtrés */}
      <MovieList movies={filteredMovies} />
    </div>
  );
};

export default Home;
