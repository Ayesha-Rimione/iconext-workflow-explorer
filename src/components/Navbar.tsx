import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X, ArrowRight, Sun, Moon } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { BrandLogo } from "@/src/components/BrandLogo";
import { useTheme } from "@/src/context/ThemeContext";

export type NavTarget = "overview" | "products" | "explorer" | "about";

interface NavbarProps {
  currentPath: string;
  onNavigate: (target: NavTarget) => void;
  onOpenExplorer: () => void;
}

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="relative inline-flex items-center p-0.5 rounded-[5px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shrink-0"
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={theme === "light"}
        aria-label="Switch to Light Mode"
        title="Light Mode"
        className={`relative z-10 inline-flex items-center gap-1.5 h-8 px-2.5 text-[11px] font-medium rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
          theme === "light"
            ? "text-[#242321]"
            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        }`}
      >
        {theme === "light" && (
          <motion.span
            layoutId={prefersReduced ? undefined : "theme-toggle-pill"}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="absolute inset-0 rounded-[4px] bg-[#FFFFFF] border border-[#E7E2D9] shadow-xs -z-10"
          />
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`sun-${theme === "light"}`}
            initial={prefersReduced ? false : { rotate: -35, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.18 }}
            className="inline-flex"
          >
            <Sun
              className={`w-3.5 h-3.5 ${
                theme === "light" ? "text-[#FF8500]" : "text-current"
              }`}
            />
          </motion.span>
        </AnimatePresence>
        <span className="hidden lg:inline">Light</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={theme === "dark"}
        aria-label="Switch to Dark Mode"
        title="Dark Mode"
        className={`relative z-10 inline-flex items-center gap-1.5 h-8 px-2.5 text-[11px] font-medium rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
          theme === "dark"
            ? "text-[#F3FFF7]"
            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        }`}
      >
        {theme === "dark" && (
          <motion.span
            layoutId={prefersReduced ? undefined : "theme-toggle-pill"}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="absolute inset-0 rounded-[4px] bg-[#111111] border border-[#292929] -z-10"
          />
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`moon-${theme === "dark"}`}
            initial={prefersReduced ? false : { rotate: 35, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.18 }}
            className="inline-flex"
          >
            <Moon
              className={`w-3.5 h-3.5 ${
                theme === "dark" ? "text-[#FF8500]" : "text-current"
              }`}
            />
          </motion.span>
        </AnimatePresence>
        <span className="hidden lg:inline">Dark</span>
      </button>
    </div>
  );
};

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenExplorer,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: NavTarget; label: string; active: boolean }[] = [
    { id: "overview", label: "Overview", active: currentPath === "/" },
    { id: "products", label: "Products", active: currentPath === "/products" },
    {
      id: "explorer",
      label: "Workflow Explorer",
      active: currentPath.startsWith("/workflows/"),
    },
    { id: "about", label: "About ICONEXT", active: false },
  ];

  const handleNavClick = (id: NavTarget) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 theme-surface bg-[var(--bg-primary)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Official ICONEXT Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("overview");
          }}
          aria-label="ICONEXT Home"
          className="inline-flex items-center shrink-0 rounded-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220]"
        >
          <BrandLogo variant="navbar" />
        </a>

        {/* Zone 2: Minimal Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-xs font-medium text-[var(--text-muted)]"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b ${
                item.active
                  ? "text-[var(--text-primary)] border-[#F58220]"
                  : "border-transparent hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Compact Theme Toggle + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <ThemeSwitcher />

          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              setMobileOpen(false);
              onOpenExplorer();
            }}
            className="hidden sm:inline-flex text-xs"
          >
            <span>Explore Workflows</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[#FF8500] cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="block w-full text-left py-2.5 text-xs font-medium text-[var(--text-primary)] hover:text-[#FF8500] border-b border-[var(--border-subtle)] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <Button
              size="md"
              variant="primary"
              onClick={() => {
                setMobileOpen(false);
                onOpenExplorer();
              }}
              className="w-full"
            >
              Explore Workflows
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
