import { NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <h3 className="logo">STARK</h3>

      <nav className="nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "navLink active" : "navLink"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/matches"
          className={({ isActive }) =>
            isActive ? "navLink active" : "navLink"
          }
        >
          Matches
        </NavLink>
      </nav>
    </header>
  );
}
