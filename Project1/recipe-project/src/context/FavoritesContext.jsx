import React, { createContext, useContext, useState } from 'react';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (recipe) => {
        console.log('Toggling favorite:', recipe);
        setFavorites((prev) => {
            if (prev.some(fav => fav.id === recipe.id)) {
                return prev.filter(fav => fav.id !== recipe.id);
            } else {

                return [...prev, recipe];
            }
        });
    };

    const isFavorite = (id) => favorites.some(fav => fav.id === id);

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => useContext(FavoritesContext);
