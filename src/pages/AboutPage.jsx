import React from "react";

const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-sm border border-slate-100">
      {/* Головний заголовок */}
      <h1 className="text-4xl font-extrabold text-slate-800 mb-4">Про нас</h1>
      
      <p className="text-slate-600 text-lg leading-relaxed mb-8">
        Ми — команда розробників-ентузіастів, які створюють сучасні, швидкі та зручні веб-додатки. 
        Цей проєкт є практичним втіленням концепції <strong>Single Page Application (SPA)</strong>. 
        Завдяки клієнтській маршрутизації користувачі можуть миттєво переходити між розділами сайту 
        без набридливого перезавантаження сторінок та очікування.
      </p>

      <hr className="border-slate-100 mb-8" />

      {/* Блок: Наші цінності / Принципи */}
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Наші ключові принципи</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-5 bg-indigo-50/50 rounded-xl border border-indigo-100/50">
          <div className="text-2xl mb-2">⚡</div>
          <h3 className="font-bold text-indigo-950 mb-1">Швидкість</h3>
          <p className="text-slate-600 text-sm">Миттєва реакція на дії користувача завдяки React Router.</p>
        </div>
        <div className="p-5 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
          <div className="text-2xl mb-2">🎨</div>
          <h3 className="font-bold text-emerald-950 mb-1">Чистий дизайн</h3>
          <p className="text-slate-600 text-sm">Сучасний інтерфейс, побудований на утилітах Tailwind CSS.</p>
        </div>
        <div className="p-5 bg-amber-50/50 rounded-xl border border-amber-100/50">
          <div className="text-2xl mb-2">🧩</div>
          <h3 className="font-bold text-amber-950 mb-1">Модульність</h3>
          <p className="text-slate-600 text-sm">Код розділений на незалежні компоненти, які легко перевикористовувати.</p>
        </div>
      </div>

      {/* Блок: Технологічний стек */}
      <h2 className="text-2xl font-bold text-slate-800 mb-3">Технології, які ми використовуємо</h2>
      <p className="text-slate-600 mb-4">Цей додаток зібрано за допомогою передових інструментів фронтенд-розробки:</p>
      <div className="flex flex-wrap gap-2">
        <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-mono text-sm font-semibold border border-slate-200/60">React 18</span>
        <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-mono text-sm font-semibold border border-slate-200/60">React Router v6</span>
        <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-mono text-sm font-semibold border border-slate-200/60">Tailwind CSS v3</span>
        <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-mono text-sm font-semibold border border-slate-200/60">Git & GitHub</span>
      </div>
    </div>
  );
};

export default AboutPage;
export { AboutPage };