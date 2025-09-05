import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Simulador from "./components/Simulador";

export default function App(){
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="content">
        <header className="topbar">
          <div className="search-wrap">
            <div className="search-input-wrap">
              <svg className="icon-search" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                <path fill="currentColor" d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path>
                <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.2" fill="none"></circle>
              </svg>
              <input className="search-input" placeholder="Buscar" />
            </div>
            <button className="btn-gold search-btn">Buscar</button>
          </div>
        </header>

        <main className="main-panel">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/simulador" element={<Simulador />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
