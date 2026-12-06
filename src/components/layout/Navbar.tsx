
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Courses", path: "/courses" },
  { name: "Results", path: "/results" },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-edus-navy border-b border-white/10 shadow-lg shadow-black/10">

      <div className="site-container">

        <div className="h-[82px] flex items-center justify-between">

          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-[55px] h-[55px] rounded-full bg-white p-1">
              <img
                src="/images/edus-logo.webp"
                alt="eduS Education"
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            <div className="leading-tight">
              <h1 className="text-white text-[25px] font-extrabold tracking-tight">
                eduS
              </h1>
              <p className="text-edus-gold text-[9px] tracking-[2px] font-semibold mt-1">
                LEARN. GROW. ACHIEVE.
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-8">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-semibold transition-colors
                  after:absolute after:bottom-0 after:left-0 after:h-[2px]
                  after:bg-edus-gold after:transition-all
                  ${
                    isActive
                      ? "text-edus-gold after:w-full"
                      : "text-gray-300 hover:text-white after:w-0 hover:after:w-full"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </nav>

          {/* DESKTOP CTA */}
          <Link
            to="/courses"
            className="hidden lg:inline-flex items-center gap-3 bg-edus-gold text-edus-navy px-5 py-3 text-[11px] font-extrabold tracking-wide hover:bg-edus-goldLight transition-all"
          >
            EXPLORE COURSES
            <ArrowUpRight size={16} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2 hover:text-edus-gold transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="lg:hidden border-t border-white/10 py-5">

            <nav className="flex flex-col">

              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `px-4 py-4 text-sm font-semibold border-b border-white/5 transition-colors
                    ${
                      isActive
                        ? "text-edus-gold bg-white/5"
                        : "text-gray-300 hover:text-white"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <Link
                to="/courses"
                onClick={closeMenu}
                className="mt-5 mx-4 bg-edus-gold text-edus-navy py-4 flex items-center justify-center gap-2 font-bold text-xs"
              >
                EXPLORE COURSES
                <ArrowUpRight size={16} />
              </Link>

            </nav>

          </div>
        )}

      </div>

    </header>
  );
}
