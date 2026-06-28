import React from "react";

const ContactPage = () => {
  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-sm border border-slate-100">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-4">Контакти</h1>
      <p className="text-slate-600 text-lg mb-4">Зв'яжіться з нами для співпраці:</p>
      <ul className="space-y-2 text-slate-700 font-medium">
        <li>📧 Email: <span className="text-indigo-600">info@example.com</span></li>
        <li>📞 Телефон: <span className="text-indigo-600">+380 (99) 123-4567</span></li>
        <li>📍 Локація: <span className="text-indigo-600">Київ, Україна</span></li>
      </ul>
    </div>
  );
};

export default ContactPage;