import React from "react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Início", icon: "home" },
  { to: "/buscar", label: "Buscar", icon: "search" },
  { to: "/favoritos", label: "Favoritos", icon: "heart" },
  { to: "/anunciar", label: "Anunciar", icon: "plus" },
  { to: "/conta", label: "Conta", icon: "user" },
  { to: "/simulador", label: "Simular", icon: "calc" },
];

function Icon({ name }: { name?: string }){
  switch(name){
    case "home": return (<svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5z"/></svg>);
    case "search": return (<svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M21 21l-4.35-4.35"/><circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.2"/></svg>);
    case "heart": return (<svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-7-4.35-9-7.25C-0.33 8.5 4.5 4 7.5 6.5L12 10l4.5-3.5C19.5 4 24.33 8.5 21 13.75 19 16.65 12 21 12 21z"/></svg>);
    case "plus": return (<svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z"/></svg>);
    case "user": return (<svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z"/></svg>);
    case "calc": return (<svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M7 2h10v20H7zM9 4v2h6V4zM9 8h2v2H9zM13 8h2v2h-2zM9 12h2v2H9zM13 12h2v2h-2z"/></svg>);
    default: return null;
  }
}

export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="brand">AngoCasa</div>
      <nav className="nav">
        {items.map(it => (
          <NavLink key={it.to} to={it.to} end className={({isActive}) => `nav-item ${isActive?'active':''}`}>
            <span className="nav-icon"><Icon name={it.icon} /></span>
            <span className="nav-label">{it.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <button className="ghost">Configurações</button>
        <button className="ghost">Sair</button>
      </div>
    </aside>
  );
}
