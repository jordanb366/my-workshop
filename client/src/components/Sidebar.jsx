import { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { UserContext } from "../context/UserContext";

export function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading } = useContext(UserContext);

  const navItems = [
    { label: "Dashboard", path: "/", icon: "📊" },
    { label: "Projects", path: "/projects", icon: "📁" },
    { label: "Tasks", path: "/tasks", icon: "✓" },
    { label: "Idea Vault", path: "/ideas", icon: "💡" },
    { label: "Achievements", path: "/achievements", icon: "🏆" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile menu button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-bg-surface border border-border-light rounded-lg p-2 text-text-primary hover:bg-bg-primary transition-colors"
        >
          <span className="text-xl">☰</span>
        </button>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-bg-primary border-r border-border-light flex flex-col z-40 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo/Branding */}
        <div className="p-6 border-b border-border-light">
          <h1 className="text-2xl font-bold text-accent-default">
            My Workshop
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            Personal Productivity
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? "bg-accent-default text-white"
                  : "text-text-primary hover:bg-bg-surface active:bg-accent-default active:text-white"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Footer - User Status */}
        <div className="p-4 border-t border-border-light">
          <div className="bg-bg-surface rounded-lg p-4">
            <p className="text-text-secondary text-xs font-medium">STATUS</p>
            {loading ? (
              <p className="text-text-secondary text-sm mt-2">Loading...</p>
            ) : user ? (
              <>
                <p className="text-text-primary font-semibold mt-2">
                  Level {user.level}
                </p>
                <div className="mt-3 bg-border-light rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-accent-default h-full transition-all"
                    style={{
                      width: `${Math.min(100, (user.totalXP / (user.level * 100 + 100)) * 100)}%`,
                    }}
                  />
                </div>
                <p className="text-text-secondary text-xs mt-2">
                  {user.totalXP.toLocaleString()} XP
                </p>
              </>
            ) : (
              <p className="text-text-secondary text-sm mt-2">No data</p>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
