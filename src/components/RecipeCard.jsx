import React from "react";
import { Clock, Leaf, Flame } from "lucide-react";

const RecipeCard = ({ recipe, onSelect }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-gray-800">{recipe.name}</h3>
          {recipe.isVegetarian && (
            <span
              className="bg-green-100 text-green-700 p-1 rounded-full"
              title="Vegetarian"
            >
              <Leaf size={16} />
            </span>
          )}
        </div>

        <p className="text-sm text-blue-600 font-medium uppercase tracking-wide mt-1">
          {recipe.cuisine}
        </p>

        <div className="flex items-center gap-4 mt-4 text-gray-600 text-sm">
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{recipe.prepTimeMinutes} mins</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame size={16} />
            <span className="capitalize">{recipe.difficulty}</span>
          </div>
        </div>

        <button
          onClick={() => onSelect(recipe)}
          className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition-colors"
        >
          View Recipe & AI Help
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
