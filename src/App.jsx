import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- API Config ---
const API_URL = 'https://www.themealdb.com/api/json/v1/1/search.php';
const DEFAULT_SEARCH = 'Chicken'; // Use a default that has results

// --- Main App Component ---
function App() {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState(DEFAULT_SEARCH);
  const [loading, setLoading] = useState(false);

  // --- API Fetch Function ---
  const fetchImages = async (searchQuery) => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL, {
        params: { s: searchQuery }, // 's' is the search parameter for TheMealDB
      });
      // Set images to the 'meals' array, or an empty array if 'meals' is null
      setImages(response.data.meals || []);
    } catch (err) {
      console.error(err);
      setImages([]); // Clear images on error
    } finally {
      setLoading(false);
    }
  };

  // --- Initial Load Effect ---
  useEffect(() => {
    fetchImages(DEFAULT_SEARCH);
  }, []); // Empty array [] means this runs only once

  // --- Form Submit Handler ---
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchImages(query);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header and Search Form */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center mb-6"> Cafe Food</h1>
          <form onSubmit={handleFormSubmit} className="flex max-w-xl mx-auto">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a recipe..."
              className="w-full px-4 py-3 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-r-md disabled:bg-gray-400"
            >
              {loading ? '...' : 'Search'}
            </button>
          </form>
        </header>

        {/* Image Grid */}
        <main>
          {loading ? (
            <p className="text-center">Loading...</p>
          ) : images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {images.map((meal) => (
                <ImageCard key={meal.idMeal} image={meal} />
              ))}
            </div>
          ) : (
            <p className="text-center">No recipes found for "{query}".</p>
          )}
        </main>
      </div>
    </div>
  );
}

// --- Reusable Image Card Component ---
const ImageCard = ({ image }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={image.strMealThumb} // Image URL
        alt={image.strMeal}      // Alt text
        className="w-full h-60 object-cover"
      />
      <div className="p-4">
        <p className="font-semibold truncate">{image.strMeal}</p>
        <p className="text-sm text-gray-600">Category: {image.strCategory}</p>
      </div>
    </div>
  );
};

export default App;