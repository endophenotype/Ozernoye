import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "О хозяйстве", path: "/about" },
  { label: "Охота", path: "/hunting" },
  { label: "Цены", path: "/prices" },
  { label: "С/Х Продукция", path: "/products" },
  { label: "Контакты", path: "/contacts" },
  { label: "Проживание", path: "/accommodation" },
  { label: "Фото", path: "/gallery" },
  { label: "Аренда", path: "/rental" },
  { label: "Кафе/питание", path: "/cafe" },
  { label: "Вакансии", path: "/vacancies" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-luxury py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Озерное"
            className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <div className="hidden sm:block"></div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-primary/10 ${
                location.pathname === link.path
                  ? scrolled
                    ? "text-accent font-semibold"
                    : "text-accent font-semibold"
                  : scrolled
                    ? "text-foreground"
                    : "text-primary-foreground/90"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contacts">
            <Button
              variant={scrolled ? "hero" : "heroOutline"}
              size="sm"
              className="hidden md:inline-flex"
            >
              Забронировать
            </Button>
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menu"
          >
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-foreground" : "bg-primary-foreground"
              } ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-foreground" : "bg-primary-foreground"
              } ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-foreground" : "bg-primary-foreground"
              } ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-card/98 backdrop-blur-lg border-t border-border px-4 py-4 flex flex-col gap-1 animate-slide-down">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? `bg-primary/10 ${scrolled ? "text-accent" : "text-white drop-shadow-[0_0_4px_rgba(0,0,0,0.9)]"}`
                  : scrolled
                    ? "text-foreground hover:bg-muted"
                    : "text-white drop-shadow-[0_0_4px_rgba(0,0,0,0.9)] hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contacts" className="mt-2">
            <Button variant="hero" className="w-full">
              Забронировать
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
