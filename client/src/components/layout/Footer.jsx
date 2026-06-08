export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/10 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center text-white/40 text-sm">
        &copy; {new Date().getFullYear()} Автосалон. Все права защищены.
      </div>
    </footer>
  );
}
