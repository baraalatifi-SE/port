/* eslint-disable no-constant-binary-expression */
import { useState } from "react";
import "./header.css";

export default function Header({ theme = "dark", onToggleTheme = () => {} }) {
  const [showMenu, setShowMenu] = useState(false); // state for show mudel or munue
  return (
    <header className="flex">
      {/* ========================button for responsive menu ======================== */}
      <button
        className="icon-menu flex"
        onClick={() => setShowMenu(true)}
      ></button>{" "}
      {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠button for responsive menu ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}
      {/* ========================this div for design only ======================== */}
      <div />
      {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠this div for design only ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}
      {/* ===============================nav bar ================================== */}
      <nav>
        <ul className="flex">
          <li>
            <a href="#home">About</a>
          </li>
          <li>
            <a href="#about">Articles</a>
          </li>
          <li>
            <a href="#services">Projects</a>
          </li>
          <li>
            <a href="#services">Speaking</a>
          </li>
          <li>
            <a href="#services">Contact</a>
          </li>
        </ul>
      </nav>
      {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠nav bar ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}
      {/* ===============================button light mode ================================== */}
      <button
        className="mood flex"
        onClick={onToggleTheme}
        aria-label="Toggle color theme"
      >
        <span
          className={theme === "light" ? "icon-sun" : "icon-moon-o"}
          aria-hidden="true"
        ></span>
      </button>
      {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠button light mode ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}
      {/* ========================for show mode responsive menu ======================== */}
      {showMenu && (
        <div className="fixed">
          <ul className="model">
            <li>
              <button
                className="icon-cross"
                onClick={() => setShowMenu(false)}
              />
            </li>
            <li>
              <a href="#home">About</a>
            </li>
            <li>
              <a href="#about">Articles</a>
            </li>
            <li>
              <a href="#services">Projects</a>
            </li>
            <li>
              <a href="#services">Speaking</a>
            </li>
            <li>
              <a href="#services">Uses</a>
            </li>
          </ul>
        </div>
      )}
      {/* ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠for show mode responsive menu ≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠ */}
    </header>
  );
}
