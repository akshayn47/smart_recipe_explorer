import React from "react";

const RecipeFilters = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="bg-gray-50 p-6 rounded-xl mb-8 flex flex-wrap gap-4 items-end">
      <div className="flex-1 min-w-[200px]">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Search Recipes
        </label>
        <input
          name="search"
          type="text"
          placeholder="e.g. Pasta, Paneer..."
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Cuisine
        </label>
        <select
          name="cuisine"
          onChange={handleChange}
          className="p-2 border border-gray-300 rounded-md"
        >
          <option value="">All Cuisines</option>
          <option value="Indian">Indian</option>
          <option value="Italian">Italian</option>
          <option value="Mexican">Mexican</option>
        </select>
      </div>

      <div className="flex items-center gap-2 pb-3">
        <input
          id="veg"
          name="isVegetarian"
          type="checkbox"
          className="h-4 w-4 text-indigo-600"
          onChange={handleChange}
        />
        <label htmlFor="veg" className="text-sm font-medium text-gray-700">
          Vegetarian Only
        </label>
      </div>
    </div>
  );
};

export default RecipeFilters;
