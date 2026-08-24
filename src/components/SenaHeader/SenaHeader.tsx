import React from "react";
import { NavLink } from "react-router-dom";
import { Usuario } from "../../types";

interface HeaderProps {
  usuario: Usuario;
  onSalir: () => void;
  counts: {
    inventario: number;
    prestamos: number;
    ticketera: number;
  };
}

export const SenaHeader: React.FC<HeaderProps> = ({
  usuario,
  onSalir,
  counts,
}) => {
  return (
    <header className="sena-header">

      <div className="header-left">
        <span className="badge-sena">SENA SpaceHub</span>
        <span className="sub-text">
          Centro de Gestión de Mercados, Logística y TI
        </span>
      </div>

      <nav className="header-nav">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `nav-btn ${isActive ? "active-green" : ""}`
          }
        >
          📊 Dashboard
        </NavLink>

        <NavLink
          to="/inventario"
          className={({ isActive }) =>
            `nav-btn ${isActive ? "active-green" : ""}`
          }
        >
          📦 Inventario ({counts.inventario})
        </NavLink>

        <NavLink
          to="/prestamos"
          className={({ isActive }) =>
            `nav-btn ${isActive ? "active-green" : ""}`
          }
        >
          💾 Préstamos ({counts.prestamos})
        </NavLink>

        <NavLink
          to="/ticketera"
          className={({ isActive }) =>
            `nav-btn ${isActive ? "active-green" : ""}`
          }
        >
          🛠 Ticketera ({counts.ticketera})
        </NavLink>

      </nav>

      <div className="header-user">

        <span className="dot-online">🟢</span>

        <span className="user-name">
          {usuario.nombre}
        </span>

        <span className={`badge-role ${usuario.role}`}>
          {usuario.role === "admin"
            ? "Administrador"
            : "Aprendiz"}
        </span>

        <button
          className="btn-logout"
          onClick={onSalir}
        >
          Salir
        </button>

      </div>

    </header>
  );
};

export default SenaHeader;