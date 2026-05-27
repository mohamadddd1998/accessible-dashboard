import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

type NavLink = {
  label: string;
  href: string;
};

const links: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Orders", href: "/orders" },
  { label: "Contact", href: "/contact" },
  { label: "Login", href: "/login" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<any>(null);

  const currentPath = "/products";

  // بستن منو با Esc
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // بستن منو با کلیک در خارج از آن
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a
          href="/"
          className="text-2xl font-bold text-white transition hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-1"
        >
          Shop<span className="text-indigo-500">.</span>
        </a>

        

        <ul className="flex items-center gap-2">
          {links.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    rounded-lg px-4 py-2 text-sm font-medium transition duration-200
                    focus:outline-none focus:ring-2 focus:ring-indigo-500
                    ${
                      isActive
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }
                  `}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}

          <li className="relative ml-4" ref={menuRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-haspopup="true"
              className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Account
              <svg
                className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
              <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-xl border border-white/10 bg-slate-900 p-1 shadow-2xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200">
                <a
                  href="/profile"
                  className="block rounded-lg px-4 py-2 text-sm text-slate-300 hover:bg-indigo-600 hover:text-white transition"
                >
                  Profile
                </a>
                <a
                  href="/settings"
                  className="block rounded-lg px-4 py-2 text-sm text-slate-300 hover:bg-indigo-600 hover:text-white transition"
                >
                  Settings
                </a>
                <div className="my-1 h-px bg-white/10" />
                <button className="w-full text-left block rounded-lg px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition">
                  Logout
                </button>
              </div>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
