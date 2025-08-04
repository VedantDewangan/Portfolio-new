import { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import v_logo from "../../assets/v_logo.png";

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState("Home");
  const [translateX, SetTranslateX] = useState(350);

  useEffect(() => {
  const handleScroll = () => {
    const sections = [
      "Home",
      "AboutMe",
      "Skills",
      "Projects",
      "Experience",
      "ContactMe",
    ];

    let current = "Home";
    for (let id of sections) {
      const section = document.getElementById(id);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          current = id;
        }
      }
    }

    setActiveSection(current);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <>

    {/* Laptop view navbar */}
      <div className="navbar">
        {/* left side me logo */}
        <div>
          <a href="#Home">
            <img src={logo} alt="vedant logo" />
          </a>
        </div>
        {/* right side me options */}
        <ul>
          {[
            "Home",
            "AboutMe",
            "Skills",
            "Projects",
            "Experience",
            "ContactMe",
          ].map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                className={activeSection === section ? "active" : ""}
              >
                {section.replace(/([A-Z])/g, " $1").trim()}
              </a>
            </li>
          ))}
        </ul>
      </div>


    {/* mobile view hamburger */}
      <div className="side-navbar">
        {/* left small logo */}
        <a href="#Home">
          <img src={v_logo} alt="vedant logo" />
        </a>
        {/* hamburger */}
        <span
          className="material-symbols-outlined"
          style={{ fontSize: "2.6em" }}
          onClick={() => {
            SetTranslateX((prev) => (prev === 0 ? 350 : 0));
          }}
        >
          menu
        </span>
      </div>


    {/* inside mobile view hamburger */}
      <div
        className="main-side-menu"
        style={{
          transform: `translateX(${translateX}px)`,
        }}
      >
        <div className="close-but-side-navbar">
          {/* close button */}
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "2.6em" }}
            onClick={() => {
              SetTranslateX((prev) => (prev === 0 ? 350 : 0));
            }}
          >
            close
          </span>
        </div>
        <ul>
          <li><a href="#Home">Home</a></li>
          <li><a href="#AboutMe">About Me</a></li>
          <li><a href="#Skills">Skills</a></li>
          <li><a href="#Projects">Projects</a></li>
          <li><a href="#Experience">Experience</a></li>
          <li><a href="#ContactMe">Contact Me</a></li>
        </ul>
      </div>
    </>
  );
};
