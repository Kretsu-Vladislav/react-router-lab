import React from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoutes from "./Routes";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-slate-50 min-h-screen font-sans antialiased">
        <Navbar />
        <main className="px-6 py-4">
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;