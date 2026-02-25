import React, { useState, useEffect, useMemo, useRef } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RecipeCard from "../components/RecipeCard";
import { useFavorites } from "../context/FavoritesContext";

function Home() {
    const [searchTerm, setSearchTerm] = useState("");
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef(null);

    const { toggleFavorite, isFavorite } = useFavorites();

    // Fetch default recipes on initial page load
    useEffect(() => {
        setLoading(true);
        fetch("https://dummyjson.com/recipes?limit=10") // Fetch 10 default recipes
            .then((res) => res.json())
            .then((data) => {
                setRecipes(data.recipes || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching default recipes:", error);
                setLoading(false);
            });
    }, []); // Empty dependency array → runs once on mount

    const handleSearch = () => {
        if (!searchTerm.trim()) return;

        setLoading(true);
        fetch(`https://dummyjson.com/recipes/search?q=${encodeURIComponent(searchTerm)}`)
            .then((res) => res.json())
            .then((data) => {
                setRecipes(data.recipes || []);
                setLoading(false);
                inputRef.current?.blur();
            });
    };

    const sortedRecipes = useMemo(() => {
        return [...recipes].sort((a, b) => a.name.localeCompare(b.name));
    }, [recipes]);

    return (
        <div className="bg-white text-black min-h-screen pt-20 pb-16 px-4 flex flex-col items-center">
            <Header />

            <main className="w-full max-w-2xl">
                <h1 className="text-3xl font-bold mb-4 text-center">Tasty Recipes</h1>

                <div className="flex items-center gap-2 mb-6">
                    <input
                        ref={inputRef}
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search for recipes..."
                        className="flex-grow border border-gray-300 px-4 py-2 rounded"
                    />
                    <button
                        onClick={handleSearch}
                        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                    >
                        Search
                    </button>
                </div>

                {loading && <p className="text-center text-gray-500">Loading...</p>}

                <div className="grid gap-4">
                    {sortedRecipes.length > 0 ? (
                        sortedRecipes.map((recipe) => (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                isFavorite={isFavorite(recipe.id)}
                                toggleFavorite={toggleFavorite}
                            />
                        ))
                    ) : (
                        <p className="text-center text-gray-500">No recipes to show</p>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Home;
