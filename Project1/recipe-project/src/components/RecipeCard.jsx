import React, { useState, useRef, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const RecipeCard = ({ recipe, toggleFavorite, isFavorite }) => {
    const [showDetails, setShowDetails] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        if (showDetails && cardRef.current) {
            cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [showDetails]);

    const handleCardClick = () => {
        setShowDetails(prev => !prev);
    };

    return (
        <div
            ref={cardRef}
            className="bg-white shadow-md rounded overflow-hidden mb-6 cursor-pointer"
            onClick={handleCardClick}
        >
            <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-48 object-cover"
            />
            <div className="p-4 flex justify-between items-center">
                <div>
                    <h3 className="font-semibold text-lg">{recipe.name}</h3>
                    <p className="text-sm text-gray-600">{recipe.cuisine}</p>
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log("Toggling recipe:", recipe);
                        toggleFavorite(recipe);
                    }}
                >
                    {isFavorite ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
                </button>
            </div>

            {showDetails && (
                <div className="p-4 border-t transition-all duration-300 ease-in-out">
                    <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
                    <p className="mt-2"><strong>Instructions:</strong> {recipe.instructions}</p>
                </div>
            )}
        </div>
    );
};

export default RecipeCard;