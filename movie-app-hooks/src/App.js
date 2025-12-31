// APP.JS - Composant principal avec React Router
// Gère le routing entre la page d'accueil et les pages de détails

import React, { useState, useMemo } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import MovieDescription from "./components/MovieDescription";

function App() {
  // ========================================
  // HOOK useState : Gestion des états
  // ========================================

  // État pour stocker tous les films (avec trailers et descriptions complètes)
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description:
        "Un voleur qui s'introduit dans les rêves des gens pour voler leurs secrets doit accomplir l'impossible : implanter une idée.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
      rating: 5,
      fullDescription:
        "Dom Cobb est un voleur expérimenté dans l'art périlleux de l'extraction : sa spécialité consiste à s'approprier les secrets les plus précieux d'un individu, enfouis au plus profond de son subconscient, pendant qu'il rêve et que son esprit est particulièrement vulnérable. Très recherché pour ses talents dans l'univers trouble de l'espionnage industriel, Cobb est aussi devenu un fugitif traqué dans le monde entier qui a perdu tout ce qui lui est cher. Une ultime mission pourrait lui permettre de retrouver sa vie d'avant – à condition qu'il puisse accomplir l'impossible : l'inception.",
      trailerLink: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      id: 2,
      title: "The Dark Knight",
      description:
        "Batman affronte le Joker, un criminel génial et anarchiste qui veut plonger Gotham City dans le chaos.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
      rating: 5,
      fullDescription:
        "Dans ce nouveau volet, Batman augmente les mises dans sa guerre contre le crime. Avec l'appui du lieutenant de police Jim Gordon et du nouveau procureur Harvey Dent, Batman vise à éradiquer le crime organisé qui pullule dans la ville. Leur association est très efficace, mais elle sera bientôt bouleversée par le chaos déclenché par un criminel extraordinaire que les citoyens de Gotham connaîtront bientôt sous le nom de Joker.",
      trailerLink: "https://www.youtube.com/embed/EXeTwQWrcwY",
    },
    {
      id: 3,
      title: "Interstellar",
      description:
        "Une équipe d'explorateurs voyage à travers un trou de ver dans l'espace pour assurer la survie de l'humanité.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
      rating: 5,
      fullDescription:
        "Dans un futur proche, la Terre est devenue hostile et l'humanité est menacée d'extinction. Un groupe d'explorateurs, mené par l'ancien pilote de la NASA Cooper, est envoyé au-delà de notre galaxie à travers un trou de ver pour découvrir si l'humanité a un avenir parmi les étoiles.",
      trailerLink: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
    {
      id: 4,
      title: "The Matrix",
      description:
        "Un programmeur découvre la vérité troublante sur sa réalité et son rôle dans la guerre contre ses contrôleurs.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
      rating: 5,
      fullDescription:
        "Thomas A. Anderson est un programmeur pour une importante compagnie de logiciels. Mais sous le pseudo de Neo, il est également un hacker recherché par les autorités. Un jour, il est contacté par Morpheus qui lui révèle que le monde dans lequel il vit n'est qu'une simulation informatique créée par des machines.",
      trailerLink: "https://www.youtube.com/embed/vKQi3bBA1y8",
    },
    {
      id: 5,
      title: "Pulp Fiction",
      description:
        "Les vies de deux tueurs à gages, un boxeur, un gangster et sa femme s'entrecroisent dans quatre histoires de violence.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
      rating: 4,
      fullDescription:
        "L'odyssée sanglante et burlesque de petits malfrats dans la jungle de Hollywood. Vincent Vega et Jules Winnfield sont des tueurs à gages dont la mission est de récupérer une mallette. Ces histoires s'entrecroisent dans une narration non linéaire emblématique.",
      trailerLink: "https://www.youtube.com/embed/s7EdQ4FqbhY",
    },
    {
      id: 6,
      title: "Forrest Gump",
      description:
        "L'histoire de Forrest Gump, un homme simple avec un grand cœur qui traverse les événements majeurs de l'histoire américaine.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
      rating: 5,
      fullDescription:
        "Forrest Gump, assis sur un banc, raconte sa vie extraordinaire. Champion de football, héros de guerre, champion de ping-pong, marathonien, il a croisé les plus grandes personnalités américaines de la seconde moitié du XXe siècle.",
      trailerLink: "https://www.youtube.com/embed/bLvqoHBptjg",
    },
  ]);

  // États pour les filtres
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // ========================================
  // HOOK useMemo : Optimisation du filtrage
  // ========================================

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesTitle = movie.title
        .toLowerCase()
        .includes(titleFilter.toLowerCase());
      const matchesRating = movie.rating >= ratingFilter;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleFilter, ratingFilter]);

  // ========================================
  // Fonction pour ajouter un nouveau film
  // ========================================

  const handleAddMovie = (newMovie) => {
    // Ajouter fullDescription et trailerLink par défaut
    const movieWithDefaults = {
      ...newMovie,
      fullDescription: newMovie.description,
      trailerLink: newMovie.trailerLink || "",
    };
    setMovies([...movies, movieWithDefaults]);
  };

  // ========================================
  // Rendu du composant avec React Router
  // ========================================

  return (
    <Router>
      <div className="App">
        {/* En-tête de l'application */}
        <header className="app-header">
          <h1>🎬 Ma Collection de Films</h1>
          <p className="subtitle">Gérez et découvrez vos films préférés</p>
        </header>

        {/* Configuration des routes */}
        <Routes>
          {/* Route pour la page d'accueil */}
          <Route
            path="/"
            element={
              <Home
                movies={movies}
                filteredMovies={filteredMovies}
                titleFilter={titleFilter}
                setTitleFilter={setTitleFilter}
                ratingFilter={ratingFilter}
                setRatingFilter={setRatingFilter}
                handleAddMovie={handleAddMovie}
              />
            }
          />

          {/* Route pour la page de détails d'un film */}
          <Route
            path="/movie/:id"
            element={<MovieDescription movies={movies} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
