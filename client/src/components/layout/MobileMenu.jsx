import { useState } from "react";
import { Link } from "react-router-dom";
import { X, Phone, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";
import Button from "../common/Button";

const categories = [
  { label: "Новые авто", to: "/catalog?condition=новая" },
  { label: "Авто в пути", to: "/catalog?status=in_transit" },
  { label: "Авто из Китая", to: "/catalog?country=Китай" },
  { label: "Авто из Кореи", to: "/catalog?country=Корея" },
  { label: "Авто из Японии", to: "/catalog?country=Япония" },
  { label: "Мотоциклы", to: "/catalog?type=moto" },
  { label: "Покупки клиентов", to: "/" },
];

export default function MobileMenu({ isOpen, onClose }) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed top-0 right-0 h-full w-80 bg-surface-light z-50 overflow-y-auto shadow-2xl"
        >
          <div className="p-4 flex justify-between items-center border-b border-white/10">
            <a
              href="tel:+79656792232"
              className="flex items-center gap-2 text-white/80"
            >
              <Phone size={16} /> 8 (965) 679-22-32
            </a>
            <button onClick={onClose} className="text-white/70">
              <X size={24} />
            </button>
          </div>

          <div className="p-4 border-b border-white/10">
            <p className="text-sm text-white/50 mb-2">Мы в социальных сетях:</p>
            <div className="flex gap-4">
              {["Telegram", "Dzen", "YouTube", "VK", "WhatsApp"].map((s) => (
                <span key={s} className="text-xs text-white/40">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 border-b border-white/10">
            {isAuthenticated ? (
              <Link
                to={user?.role === "customer" ? "/profile" : "/dashboard"}
                onClick={onClose}
              >
                <Button variant="secondary" size="md" className="w-full">
                  Личный кабинет
                </Button>
              </Link>
            ) : (
              <Link to="/login" onClick={onClose}>
                <Button variant="secondary" size="md" className="w-full">
                  Личный кабинет
                </Button>
              </Link>
            )}
          </div>

          <nav className="p-4">
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.label}>
                  <Link
                    to={cat.to}
                    onClick={onClose}
                    className="block px-3 py-2 rounded-md text-white/80 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <Link
                to="/about"
                onClick={onClose}
                className="flex items-center justify-between w-full px-3 py-2 text-white/80 hover:text-white"
              >
                О нас
              </Link>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-between w-full px-3 py-2 text-white/80 hover:text-white"
              >
                Полезные сервисы{" "}
                {servicesOpen ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>
              {servicesOpen && (
                <div className="pl-6 text-sm text-white/50 space-y-1 mt-1">
                  <p>Кредит</p>
                  <p>Trade-in</p>
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-white/10 pt-4 text-sm text-white/50 space-y-2">
              <div>
                <p className="font-semibold text-white/70">
                  Владивосток • закрыт
                </p>
                <p>8 (423) 205-41-30</p>
                <p>проспект Красного Знамени, 15А</p>
              </div>
              <div>
                <p className="font-semibold text-white/70">Москва • закрыт</p>
                <p>8 (495) ...</p>
              </div>
            </div>
          </nav>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
