import React, { useState } from "react";

const RecipeList = ({ recipes, selectedIngredients }) => {
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [ratings, setRatings] = useState({});

  const saveRecipe = (recipeId) => {
    if (!savedRecipes.includes(recipeId)) {
      setSavedRecipes([...savedRecipes, recipeId]);
    }
  };

  const rateRecipe = (recipeId, rating) => {
    setRatings({ ...ratings, [recipeId]: rating });
  };

  const calculateMatchPercentage = (recipe) => {
    if (selectedIngredients.length === 0) return 0;

    const matchingIngredients = recipe.ingredients.filter((recipeIngredient) =>
      selectedIngredients.some((selectedIngredient) =>
        recipeIngredient.name
          .toLowerCase()
          .includes(selectedIngredient.toLowerCase())
      )
    ).length;

    return Math.round((matchingIngredients / selectedIngredients.length) * 100);
  };

  if (recipes.length === 0) {
    return (
      <div className="no-recipes">
        <h2>No recipes found</h2>
        <p>Try adding more ingredients or adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="recipe-list">
      <div className="recipe-list-header">
        <h2>Recommended Recipes ({recipes.length})</h2>
        {selectedIngredients.length > 0 && (
          <p>Based on your ingredients: {selectedIngredients.join(", ")}</p>
        )}
      </div>

      <div className="recipes-grid">
        {recipes.map((recipe) => {
          const matchPercentage = calculateMatchPercentage(recipe);
          const isSaved = savedRecipes.includes(recipe.id);
          const rating = ratings[recipe.id] || 0;

          return (
            <div key={recipe.id} className="recipe-card">
              <div className="recipe-card-header">
                <h3 className="recipe-title">{recipe.name}</h3>
                <div className="recipe-meta">
                  <span className="cuisine-tag">{recipe.cuisine}</span>
                  <span className="difficulty-tag">{recipe.difficulty}</span>
                  <span className="time-tag">{recipe.cookingTime} min</span>
                </div>
              </div>

              {selectedIngredients.length > 0 && (
                <div className="match-indicator">
                  <div className="match-bar">
                    <div
                      className="match-fill"
                      style={{ width: `${matchPercentage}%` }}
                    ></div>
                  </div>
                  <span className="match-text">
                    {matchPercentage}% match with your ingredients
                  </span>
                </div>
              )}

              <div className="recipe-details">
                <div className="ingredients-section">
                  <h4>Ingredients:</h4>
                  <ul>
                    {recipe.ingredients.map((ingredient, index) => (
                      <li
                        key={index}
                        className={
                          selectedIngredients.some((selected) =>
                            ingredient.name
                              .toLowerCase()
                              .includes(selected.toLowerCase())
                          )
                            ? "ingredient-match"
                            : ""
                        }
                      >
                        {ingredient.amount} {ingredient.unit} {ingredient.name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="instructions-section">
                  <h4>Instructions:</h4>
                  <ol>
                    {recipe.instructions.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="nutritional-info">
                  <h4>Nutrition (per serving):</h4>
                  <div className="nutrition-grid">
                    <span>Calories: {recipe.nutritionalInfo.calories}</span>
                    <span>Protein: {recipe.nutritionalInfo.protein}g</span>
                    <span>Carbs: {recipe.nutritionalInfo.carbs}g</span>
                    <span>Fat: {recipe.nutritionalInfo.fat}g</span>
                  </div>
                </div>

                <div className="dietary-tags">
                  {recipe.dietary.map((tag) => (
                    <span key={tag} className="dietary-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="recipe-actions">
                <button
                  onClick={() => saveRecipe(recipe.id)}
                  className={`save-btn ${isSaved ? "saved" : ""}`}
                >
                  {isSaved ? "Saved" : "Save Recipe"}
                </button>

                <div className="rating-section">
                  <span>Rate: </span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => rateRecipe(recipe.id, star)}
                      className={`star-btn ${star <= rating ? "active" : ""}`}
                    >
                      {star}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecipeList;
