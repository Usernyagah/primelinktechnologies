import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

interface Props {
  onSearch: (q: string) => void;
  query: string;
}

export const Navbar = ({ onSearch, query }: Props) => {
  const { count, setOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-accent/20 bg-surface/80 backdrop-blur-xl">
      <div className="container-px flex h-16 items-center gap-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src="/logo.png" alt="Prime Link Logo" className="h-10 w-10 object-cover rounded-md ring-1 ring-accent/30" />
          <span className="hidden sm:flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight">Prime Link</span>
            <span
              className="text-[10px] tracking-widest text-gold-400 uppercase"
              style={{ fontFamily: "'Orbitron', sans-serif", letterSpacing: "0.22em" }}
            >
              Technologies
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link to="/admin/login" className="text-accent/80 hover:text-accent transition-colors font-medium hidden">
            Admin
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <div className="hidden md:flex items-center gap-2 rounded-md border border-border bg-secondary/60 px-3 py-1.5 w-64 focus-within:border-accent transition-colors">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search products…"
              className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
              aria-label="Search products"
            />
          </div>
          <button
            onClick={() => setSearchOpen((v) => !v)}
            className="md:hidden grid h-9 w-9 place-items-center rounded-md hover:bg-secondary transition-colors"
            aria-label="Toggle search"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            onClick={() => setOpen(true)}
            className="relative grid h-9 w-9 place-items-center rounded-md hover:bg-secondary transition-colors"
            aria-label={`Cart with ${count} items`}
          >
            <ShoppingCart className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 grid h-4 min-w-4 px-1 place-items-center rounded-full accent-gradient text-[10px] font-semibold text-accent-foreground shadow-lg shadow-accent/20">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden grid h-9 w-9 place-items-center rounded-md hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="md:hidden border-t border-accent/20 px-5 py-3">
          <div className="flex items-center gap-2 rounded-md border border-border bg-secondary/60 px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search products…"
              className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
            />
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav className="lg:hidden border-t border-accent/20 px-5 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-accent transition-colors text-left w-full"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/admin/login"
            onClick={() => setMobileOpen(false)}
            className="rounded-md px-3 py-2 text-sm text-accent hover:bg-accent/10 transition-colors text-left w-full font-medium hidden"
          >
            Admin Login
          </Link>
        </nav>
      )}
    </header>
  );
};
