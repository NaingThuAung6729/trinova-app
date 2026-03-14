import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { NavLink } from "react-router-dom";
import logo from "../images/logo.webp";

type ThemeMode = "light" | "dark";

const navItems = [
  { label: "ABOUT", to: "/about" },
  { label: "SERVICES", to: "/services" },
  { label: "PORTFOLIO", to: "/portfolio" },
  { label: "CONTACT", to: "/contact" },
];

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  const savedTheme = localStorage.getItem("theme");
  return savedTheme === "dark" ? "dark" : "light";
}

const mobileMenuVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -12,
    height: 0,
  },
  visible: {
    opacity: 1,
    y: 0,
    height: "auto",
    transition: {
      duration: 0.28,
      ease: "easeInOut",
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    height: 0,
    transition: {
      duration: 0.22,
      ease: "easeInOut",
      when: "afterChildren",
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const mobileItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.22,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.16,
      ease: "easeIn",
    },
  },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <motion.header
      className="site-header sticky top-0 z-50"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <nav className="site-nav mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <motion.div whileHover={{ y: -1 }} transition={{ duration: 0.2 }}>
          <NavLink
            to="/"
            className="site-brand flex items-center gap-4"
            onClick={closeMenu}
          >
            <motion.img
              src={logo}
              alt="TriNova logo"
              className="site-brand__logo"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.2 }}
            />
            <div>
              <p className="site-brand__title">TRINOVA</p>
              <p className="site-brand__subtitle">Technologies</p>
            </div>
          </NavLink>
        </motion.div>

        <div className="site-menu hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `site-menu__link ${isActive ? "is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="site-actions hidden md:block">
          <button
            id="themeToggle"
            className="theme-switch"
            aria-label="Toggle theme"
            type="button"
            onClick={toggleTheme}
          >
            <span className="theme-switch__track">
              <span className="theme-switch__icon theme-switch__icon--sun">
                <i className="fa-solid fa-sun" />
              </span>
              <span className="theme-switch__icon theme-switch__icon--moon">
                <i className="fa-solid fa-moon" />
              </span>
              <span className="theme-switch__thumb" />
            </span>
          </button>
        </div>

        <button
          id="menuToggle"
          className={`menu-toggle inline-flex md:hidden ${
            menuOpen ? "is-active" : ""
          }`}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          type="button"
          onClick={toggleMenu}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobileMenu"
            className="mobile-menu md:hidden"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="mobile-menu__inner">
              {navItems.map((item) => (
                <motion.div key={item.to} variants={mobileItemVariants}>
                  <NavLink
                    to={item.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `mobile-menu__link ${isActive ? "is-active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}

              <motion.button
                id="themeToggleMobile"
                className="theme-switch theme-switch--mobile"
                aria-label="Toggle theme"
                type="button"
                onClick={toggleTheme}
                variants={mobileItemVariants}
              >
                <span className="theme-switch__track">
                  <span className="theme-switch__icon theme-switch__icon--sun">
                    <i className="fa-solid fa-sun" />
                  </span>
                  <span className="theme-switch__icon theme-switch__icon--moon">
                    <i className="fa-solid fa-moon" />
                  </span>
                  <span className="theme-switch__thumb" />
                </span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
