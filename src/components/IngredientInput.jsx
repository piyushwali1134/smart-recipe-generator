import React, { useState } from "react";
import {
  dietaryOptions,
  difficultyOptions,
  cuisineOptions,
} from "../data/recipes";

const IngredientInput = ({
  selectedIngredients,
  setSelectedIngredients,
  filters,
  setFilters,
}) => {
  const [ingredientInput, setIngredientInput] = useState("");

  const commonIngredients = [
    "egg",
    "milk",
    "flour",
    "sugar",
    "salt",
    "pepper",
    "oil",
    "butter",
    "chicken",
    "Mutton",
    "fish",
    "rice",
    "pasta",
    "tomato",
    "onion",
    "garlic",
    "carrot",
    "potato",
    "bell pepper",
    "broccoli",
    "spinach",
    "cheese",
    "lemon",
    "honey",
    "yogurt",
    "bread",
    "avocado",
    "mushroom",
    "beans",
  ];

  const addIngredient = (ingredient) => {
    if (ingredient && !selectedIngredients.includes(ingredient)) {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
    setIngredientInput("");
  };

  const removeIngredient = (ingredientToRemove) => {
    setSelectedIngredients(
      selectedIngredients.filter(
        (ingredient) => ingredient !== ingredientToRemove
      )
    );
  };

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter((item) => item !== value)
        : [...prev[filterType], value],
    }));
  };

  return (
    <div className="ingredient-section">
      <div className="ingredient-input-container">
        <h2>What ingredients do you have?</h2>

        <div className="input-group">
          <input
            type="text"
            value={ingredientInput}
            onChange={(e) => setIngredientInput(e.target.value)}
            placeholder="Type an ingredient (e.g., chicken, tomato...)"
            onKeyPress={(e) =>
              e.key === "Enter" && addIngredient(ingredientInput)
            }
            className="ingredient-input"
          />
          <button
            onClick={() => addIngredient(ingredientInput)}
            className="add-button"
          >
            Add
          </button>
        </div>

        <div className="selected-ingredients">
          {selectedIngredients.map((ingredient) => (
            <span key={ingredient} className="ingredient-tag">
              {ingredient}
              <button onClick={() => removeIngredient(ingredient)}>×</button>
            </span>
          ))}
        </div>

        <div className="common-ingredients">
          <p>Common ingredients:</p>
          <div className="common-ingredients-list">
            {commonIngredients.map((ingredient) => (
              <button
                key={ingredient}
                onClick={() => addIngredient(ingredient)}
                className="common-ingredient-btn"
              >
                {ingredient}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="filters-section">
        <h3>Filters & Preferences</h3>

        <div className="filter-group">
          <label>Cooking Time: Up to {filters.maxCookingTime} minutes</label>
          <input
            type="range"
            min="5"
            max="120"
            value={filters.maxCookingTime}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                maxCookingTime: parseInt(e.target.value),
              }))
            }
            className="time-slider"
          />
        </div>

        <div className="filter-group">
          <label>Dietary Preferences</label>
          <div className="checkbox-group">
            {dietaryOptions.map((option) => (
              <label key={option} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.dietary.includes(option)}
                  onChange={() => handleFilterChange("dietary", option)}
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Difficulty Level</label>
          <div className="checkbox-group">
            {difficultyOptions.map((option) => (
              <label key={option} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.difficulty.includes(option)}
                  onChange={() => handleFilterChange("difficulty", option)}
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Cuisine Type</label>
          <div className="checkbox-group">
            {cuisineOptions.map((option) => (
              <label key={option} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.cuisine.includes(option)}
                  onChange={() => handleFilterChange("cuisine", option)}
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientInput;
