// APP.JS - Composant principal de l'application
// Utilise les Hooks useState et useMemo pour gérer l'état et optimiser les performances

import React, { useState, useMemo } from "react";
import "./App.css";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";

function App() {
  // ========================================
  // HOOK useState : Gestion des états
  // ========================================

  // État pour stocker tous les films
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description:
        "Un voleur qui s'introduit dans les rêves des gens pour voler leurs secrets doit accomplir l'impossible : implanter une idée.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
      rating: 5,
    },
    {
      id: 2,
      title: "The Dark Knight",
      description:
        "Batman affronte le Joker, un criminel génial et anarchiste qui veut plonger Gotham City dans le chaos.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
      rating: 5,
    },
    {
      id: 3,
      title: "Interstellar",
      description:
        "Une équipe d'explorateurs voyage à travers un trou de ver dans l'espace pour assurer la survie de l'humanité.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
      rating: 5,
    },
    {
      id: 4,
      title: "The Matrix",
      description:
        "Un programmeur découvre la vérité troublante sur sa réalité et son rôle dans la guerre contre ses contrôleurs.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
      rating: 5,
    },
    {
      id: 5,
      title: "Pulp Fiction",
      description:
        "Les vies de deux tueurs à gages, un boxeur, un gangster et sa femme s'entrecroisent dans quatre histoires de violence.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
      rating: 4,
    },
    {
      id: 6,
      title: "Forrest Gump",
      description:
        "L'histoire de Forrest Gump, un homme simple avec un grand cœur qui traverse les événements majeurs de l'histoire américaine.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
      rating: 5,
    },
  ]);

  // États pour les filtres
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // ========================================
  // HOOK useMemo : Optimisation du filtrage
  // ========================================

  // Le filtrage est recalculé uniquement si movies, titleFilter ou ratingFilter changent
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      // Filtre par titre (insensible à la casse)
      const matchesTitle = movie.title
        .toLowerCase()
        .includes(titleFilter.toLowerCase());

      // Filtre par note (supérieur ou égal)
      const matchesRating = movie.rating >= ratingFilter;

      // Le film doit correspondre aux deux critères
      return matchesTitle && matchesRating;
    });
  }, [movies, titleFilter, ratingFilter]);

  // ========================================
  // Fonction pour ajouter un nouveau film
  // ========================================

  const handleAddMovie = (newMovie) => {
    // Ajoute le nouveau film à la liste existante
    setMovies([...movies, newMovie]);
  };

  // ========================================
  // Rendu du composant
  // ========================================

  return (
    <div className="App">
      {/* En-tête de l'application */}
      <header className="app-header">
        <h1>🎬 Ma Collection de Films</h1>
        <p className="subtitle">Gérez et découvrez vos films préférés</p>
      </header>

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
}

export default App;
