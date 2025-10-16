import React, { useState } from "react";
import Header from "./components/Header";
import IngredientInput from "./components/IngredientInput";
import RecipeList from "./components/RecipeList";
import { recipes } from "./data/recipes";

function App() {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [filters, setFilters] = useState({
    dietary: [],
    maxCookingTime: 60,
    difficulty: [],
    cuisine: [],
  });

  const filteredRecipes = recipes.filter((recipe) => {
    // Filter by ingredients
    const hasIngredients =
      selectedIngredients.length === 0 ||
      selectedIngredients.some((ingredient) =>
        recipe.ingredients.some((recipeIngredient) =>
          recipeIngredient.name.toLowerCase().includes(ingredient.toLowerCase())
        )
      );

    // Filter by dietary preferences
    const matchesDietary =
      filters.dietary.length === 0 ||
      filters.dietary.every((pref) => recipe.dietary.includes(pref));

    // Filter by cooking time
    const matchesCookingTime = recipe.cookingTime <= filters.maxCookingTime;

    // Filter by difficulty
    const matchesDifficulty =
      filters.difficulty.length === 0 ||
      filters.difficulty.includes(recipe.difficulty);

    // Filter by cuisine
    const matchesCuisine =
      filters.cuisine.length === 0 || filters.cuisine.includes(recipe.cuisine);

    return (
      hasIngredients &&
      matchesDietary &&
      matchesCookingTime &&
      matchesDifficulty &&
      matchesCuisine
    );
  });

  return (
    <div className="app">
      <Header />
      <div className="container">
        <IngredientInput
          selectedIngredients={selectedIngredients}
          setSelectedIngredients={setSelectedIngredients}
          filters={filters}
          setFilters={setFilters}
        />
        <RecipeList
          recipes={filteredRecipes}
          selectedIngredients={selectedIngredients}
        />
      </div>
    </div>
  );
}

export default App;
