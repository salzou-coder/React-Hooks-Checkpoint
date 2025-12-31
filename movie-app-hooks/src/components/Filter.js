import React from "react";

const Filter = ({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter,
}) => {
  const handleReset = () => {
    setTitleFilter("");
    setRatingFilter(0);
  };

  return (
    <div className="filter-container">
      <h2>🔍 Filtrer les Films</h2>

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="title-filter">
            <span className="filter-icon">🎬</span>
            Rechercher par titre
          </label>
          <input
            id="title-filter"
            type="text"
            placeholder="Ex: Inception, Avengers..."
            value={titleFilter}
            onChange={(e) => setTitleFilter(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="rating-filter">
            <span className="filter-icon">⭐</span>
            Note minimum : {ratingFilter > 0 ? `${ratingFilter}/5` : "Toutes"}
          </label>
          <input
            id="rating-filter"
            type="range"
            min="0"
            max="5"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(Number(e.target.value))}
            className="filter-slider"
          />
          <div className="slider-labels">
            <span>0</span>
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>
        </div>

        <button onClick={handleReset} className="reset-btn">
          🔄 Réinitialiser les filtres
        </button>
      </div>
    </div>
  );
};

export default Filter;
