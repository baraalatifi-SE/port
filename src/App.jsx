/* eslint-disable react-hooks/immutability */
import { useEffect, useState } from "react";
import Header from "./components/1-header/header";
import Hero from "./components/2-hero/hero";
import Main from "./components/3-Main/Main";
import Contact from "./components/4-contact/Contact";
import Footer from "./components/5-footer/footer";
function App() {
  const [showScroll, setshowScroll] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        setshowScroll(true);
      } else {
        setshowScroll(false);
      }
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const isLight = theme === "light";
    root.classList.toggle("light", isLight);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };
  return (
    <div id="up" className="container">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      {/* <div className="divider" /> */}
      <Hero />
      <div className="divider" />
      <Main />
      <div className="divider" />
      <Contact />
      <div className="divider" />
      <Footer />

      <div>
        <a
          style={{ opacity: showScroll ? 1 : 0, transition: "0.3" }}
          href="#up"
        >
          {" "}
          <button className="scroll2Top icon-arrow-circle-o-up"></button>
        </a>
      </div>
    </div>
  );
}

export default App;
