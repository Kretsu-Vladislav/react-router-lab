import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-sm border border-slate-100 text-center">
      <h1 className="text-6xl font-black text-rose-500 mb-2">404</h1>
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Сторінку не знайдено</h2>
      <p className="text-slate-500 mb-6">На жаль, такої адреси не існує або вона була перенесена.</p>
      <Link to="/" className="inline-block bg-slate-800 hover:bg-slate-950 text-white font-semibold py-2.5 px-5 rounded-xl text-sm transition-colors">
        Повернутися на головну
      </Link>
    </div>
  );
};

export default NotFoundPage;