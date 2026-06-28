import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-sm border border-slate-100 text-center">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-4">Головна сторінка</h1>
      <p className="text-slate-600 text-lg">Ласкаво просимо до нашого багатосторінкового додатку на React!</p>
      
      {/* Перетворюємо div на повноцінне посилання, що веде на сторінку "Про нас" */}
      <Link 
        to="/about" 
        className="mt-6 inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-md shadow-indigo-100 transition-colors cursor-pointer"
      >
        Дізнатися більше ➡️
      </Link>
    </div>
  );
};

export default HomePage;