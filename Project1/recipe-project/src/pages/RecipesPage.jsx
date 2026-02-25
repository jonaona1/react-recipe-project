import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useFavorites } from '../context/FavoritesContext';

const RecipesPage = () => {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('q');

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);


    const { toggleFavorite, isFavorite } = useFavorites();

    useEffect(() => {
        const apiURL = query
            ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(query)}`
            : 'https://dummyjson.com/recipes?limit=30';

        setLoading(true);
        fetch(apiURL)
            .then((res) => res.json())
            .then((data) => setRecipes(data.recipes || []))
            .catch((err) => {
                console.error(err);
                setRecipes([]);
            })
            .finally(() => setLoading(false));
    }, [query]);

    return (
        <div className="pt-24 bg-white text-black min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 max-w-7xl mx-auto px-6 pb-16">
                <h2 className="text-2xl font-bold mb-4">
                    {query ? `Results for "${query}"` : 'Recipe Ideas'}
                </h2>

                {loading ? (
                    <p>Loading...</p>
                ) : recipes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
                        {recipes.map((recipe) => (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                isFavorite={isFavorite(recipe.id)}
                                toggleFavorite={toggleFavorite}
                            />
                        ))}
                    </div>
                ) : (
                    <p>No recipes found.</p>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default RecipesPage;
