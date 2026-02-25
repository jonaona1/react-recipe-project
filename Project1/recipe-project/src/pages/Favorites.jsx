import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RecipeCard from '../components/RecipeCard';

const Favorites = () => {
    const { favorites, toggleFavorite, isFavorite } = useFavorites();

    return (
        <div className="pt-24 bg-white min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 max-w-7xl mx-auto px-6 pb-16">
                <h2 className="text-2xl font-bold mb-4">Your Favorite Recipes</h2>

                {favorites.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {favorites.map((recipe) => (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                isFavorite={isFavorite(recipe.id)}
                                toggleFavorite={toggleFavorite}
                            />
                        ))}
                    </div>
                ) : (
                    <p>No favorites yet.</p>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default Favorites;
