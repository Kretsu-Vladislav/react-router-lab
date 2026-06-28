import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="text-xl font-black text-indigo-600 tracking-wide">
          <Link to="/">REACT.LAB</Link>
        </div>
        <ul className="flex items-center space-x-8 font-medium text-slate-600">
          <li>
            <Link to="/" className="hover:text-indigo-600 transition-colors">Головна</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-indigo-600 transition-colors">Про нас</Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-indigo-600 transition-colors">Послуги</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-indigo-600 transition-colors">Контакти</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;