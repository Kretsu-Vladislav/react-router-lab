import React from "react";

const ServicesPage = () => {
  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-sm border border-slate-100">
      {/* Заголовок розділу */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-3">Наші послуги</h1>
        <p className="text-slate-500 text-lg">
          Ми пропонуємо повний цикл розробки цифрових продуктів — від ідеї до робочого коду.
        </p>
      </div>

      {/* Сітка з послугами */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Послуга 1 */}
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between transition-all hover:bg-slate-100/70">
          <div>
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-2xl mb-4 font-bold">
              💻
            </div>
            <h3 className="font-extrabold text-slate-800 text-xl mb-2">Веб-розробка (React SPA)</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Створення швидких односторінкових додатків (SPA) з використанням React та сучасних стейт-менеджерів. 
              Ідеально підходить для адмін-панелей, кастомних сервісів та CRM-систем.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-200/60 flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>⏱️ Термін: від 14 днів</span>
            <span className="text-indigo-600 font-semibold bg-indigo-50 px-2.5 py-1 rounded-md">від $800</span>
          </div>
        </div>

        {/* Послуга 2 */}
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between transition-all hover:bg-slate-100/70">
          <div>
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center text-2xl mb-4 font-bold">
              📱
            </div>
            <h3 className="font-extrabold text-slate-800 text-xl mb-2">Адаптивна верстка</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Якісна посадка інтерфейсів за допомогою Tailwind CSS. Ваш сайт буде бездоганно 
              відображатися на будь-яких пристроях — від старих смартфонів до 4K моніторів.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-200/60 flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>⏱️ Термін: від 5 днів</span>
            <span className="text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-md">від $300</span>
          </div>
        </div>

        {/* Послуга 3 */}
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between transition-all hover:bg-slate-100/70">
          <div>
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center text-2xl mb-4 font-bold">
              🎨
            </div>
            <h3 className="font-extrabold text-slate-800 text-xl mb-2">UI/UX Проєктування</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Розробка унікальної візуальної концепції, побудова користувацьких сценаріїв (User Flow) 
              та створення інтерактивних клікабельних прототипів у Figma.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-200/60 flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>⏱️ Термін: від 7 днів</span>
            <span className="text-amber-600 font-semibold bg-amber-50 px-2.5 py-1 rounded-md">від $400</span>
          </div>
        </div>

        {/* Послуга 4 */}
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between transition-all hover:bg-slate-100/70">
          <div>
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center text-2xl mb-4 font-bold">
              ⚙️
            </div>
            <h3 className="font-extrabold text-slate-800 text-xl mb-2">Інтеграція з API та Бд</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Налаштування взаємодії клієнтської частини з сервером, підключення REST API, 
              налаштування автентифікації користувачів та робота з базами даних SQL.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-200/60 flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>⏱️ Термін: від 10 днів</span>
            <span className="text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-md">від $500</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServicesPage;