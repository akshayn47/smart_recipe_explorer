import React, { useState, useEffect } from "react";
import axios from "axios";
import RecipeCard from "./components/RecipeCard";
import RecipeFilters from "./components/RecipeFilters";
import AIModal from "./components/AIModal";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    cuisine: "",
    isVegetarian: false,
  });

  useEffect(() => {
    const fetchRecipes = async () => {
      const { search, cuisine, isVegetarian } = filters;
      const res = await axios.get("http://localhost:5000/api/recipes", {
        params: { search, cuisine, isVegetarian },
      });
      setRecipes(res.data);
    };
    fetchRecipes();
  }, [filters]);

  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-10 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight">
          ChefAI Explorer
        </h1>
        <p className="text-gray-500 mt-2">
          Discover recipes powered by intelligent AI explanations.
        </p>
      </header>

      <RecipeFilters filters={filters} setFilters={setFilters} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onSelect={setSelectedRecipe}
          />
        ))}
      </div>

      {selectedRecipe && (
        <AIModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
}

export default App;
