import React from 'react';
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home.jsx';
import RecipesPage from './pages/RecipesPage';
import Favorites from './pages/Favorites';
function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<RecipesPage />} />
            <Route path="/favorites" element={<Favorites/>}/>
        </Routes>
    );
}

export default App;