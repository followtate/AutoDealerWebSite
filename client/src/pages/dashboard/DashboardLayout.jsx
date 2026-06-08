import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import {
  LayoutDashboard,
  Car,
  Users,
  Store,
  BarChart3,
  ScrollText,
  LogOut,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Обзор", icon: LayoutDashboard },
  {
    to: "/dashboard/cars",
    label: "Автомобили",
    icon: Car,
    roles: ["manager", "admin"],
  },
  {
    to: "/dashboard/customers",
    label: "Покупатели",
    icon: Users,
    roles: ["manager", "admin"],
  },
  {
    to: "/dashboard/dealerships",
    label: "Магазины",
    icon: Store,
    roles: ["admin"],
  },
  {
    to: "/dashboard/reports",
    label: "Отчёты",
    icon: BarChart3,
    roles: ["manager", "admin"],
  },
  {
    to: "/dashboard/audit",
    label: "Аудит",
    icon: ScrollText,
    roles: ["admin"],
  },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="flex min-h-screen pt-16">
      <aside className="w-64 bg-surface border-r border-white/10 p-4 hidden md:block">
        <div className="text-sm text-white/50 mb-6">
          {user?.fullName} ({user?.role})
        </div>
        <nav>
          <ul className="space-y-1">
            {navItems.map((item) => {
              if (item.roles && !item.roles.includes(user?.role)) return null;
              const isActive = location.pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm ${
                      isActive
                        ? "bg-accent/20 text-accent"
                        : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <button
                onClick={logout}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-white/70 hover:bg-white/5 hover:text-white w-full"
              >
                <LogOut size={18} />
                Выйти
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
