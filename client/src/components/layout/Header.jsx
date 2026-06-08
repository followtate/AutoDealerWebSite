import { Link, useNavigate } from "react-router-dom";
import { Menu, Phone } from "lucide-react";
import Button from "../common/Button";
import { useAuth } from "../../hooks/useAuth";

export default function Header({ onMenuOpen }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleCabinetClick = () => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (user?.role === "customer") {
      navigate("/profile");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center gap-4">
          <Link to="/">
            <img src="/images/logo.svg" alt="Логотип" className="h-10 w-10" />
          </Link>
          <a
            href="tel:+79656792232"
            className="hidden sm:flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm"
          >
            <Phone size={16} />
            <span>8 (965) 679-22-32</span>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => navigate("/request")}
          >
            ОСТАВИТЬ ЗАЯВКУ
          </Button>
          {isAuthenticated && (
            <Button variant="ghost" size="sm" onClick={logout}>
              Выйти
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={handleCabinetClick}>
            ЛИЧНЫЙ КАБИНЕТ
          </Button>
          <button
            onClick={onMenuOpen}
            className="p-2 rounded-md text-white/80 hover:text-white"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
