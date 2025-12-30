import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FashionPage from './pages/FashionPage';
import SignInPage from './pages/SignInPage';
import './App.css';

const App = () => {
  return (
    <Routes>
      {/* Home Page */}
      <Route path="/" element={<HomePage />} />
         <Route path="/signin" element={<SignInPage />} />

      {/* Fashion Category Page */}
      <Route path="/fashion" element={<FashionPage />} />
    </Routes>
  );
};

export default App;
