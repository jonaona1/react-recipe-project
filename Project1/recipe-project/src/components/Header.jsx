import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => (
    <header className="bg-black text-white w-full fixed top-0 z-10 py-4 px-6">
        <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">🍽 Tasty Recipes</h1>
            <nav className="space-x-6">
                <Link to="/" className="hover:underline">Home</Link>
                <Link to="/recipes" className="hover:underline">All Recipes</Link>
                <Link to="/favorites" className="hover:underline">Favorites</Link> {/* Optional route */}
            </nav>
        </div>
    </header>
);

export default Header;