import { Outlet } from "react-router-dom";
import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import FloatingButtons from "../common/FloatingButtons";
import MobileMenu from "./MobileMenu";
import Overlay from "./Overlay";

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Header onMenuOpen={() => setMenuOpen(true)} />
      <main className="flex-1 pt-16 pb-8">
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
      <Overlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
