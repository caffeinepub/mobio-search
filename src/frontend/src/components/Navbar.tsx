import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Smartphone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/track", label: "Track Phone" },
  { to: "/report", label: "Report Lost Phone" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, identity, isLoggingIn } = useInternetIdentity();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const isActive = (to: string) =>
    to === "/" ? currentPath === "/" : currentPath.startsWith(to);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "oklch(0.16 0.045 240)",
        boxShadow: "0 1px 12px oklch(0.05 0.04 240 / 0.8)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            data-ocid="nav.link"
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: "oklch(0.62 0.13 195)" }}
            >
              <Smartphone size={18} className="text-white" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Mobio<span style={{ color: "oklch(0.62 0.13 195)" }}>Search</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid="nav.link"
                className={`text-sm font-medium transition-colors relative pb-0.5 ${
                  isActive(link.to)
                    ? "text-white"
                    : "text-[oklch(0.72_0.04_240)] hover:text-white"
                }`}
              >
                {link.label}
                {isActive(link.to) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full"
                    style={{ background: "oklch(0.62 0.13 195)" }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {identity ? (
              <>
                <span className="text-xs text-[oklch(0.72_0.04_240)] truncate max-w-28">
                  {identity.getPrincipal().toString().slice(0, 8)}...
                </span>
                <button
                  type="button"
                  onClick={clear}
                  data-ocid="nav.secondary_button"
                  className="px-4 py-1.5 text-sm font-medium rounded-full border border-[oklch(0.72_0.04_240)] text-[oklch(0.85_0.03_240)] hover:border-white hover:text-white transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={login}
                  disabled={isLoggingIn}
                  data-ocid="nav.secondary_button"
                  className="px-4 py-1.5 text-sm font-medium rounded-full border border-[oklch(0.72_0.04_240)] text-[oklch(0.85_0.03_240)] hover:border-white hover:text-white transition-colors"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={login}
                  disabled={isLoggingIn}
                  data-ocid="nav.primary_button"
                  className="px-4 py-1.5 text-sm font-semibold rounded-full text-white transition-colors"
                  style={{ background: "oklch(0.62 0.13 195)" }}
                >
                  {isLoggingIn ? "Signing in..." : "Sign Up"}
                </button>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden text-white p-1.5"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: "oklch(0.14 0.04 240)" }}
          >
            <div className="px-4 pt-2 pb-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-ocid="nav.link"
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? "text-white font-semibold"
                      : "text-[oklch(0.72_0.04_240)] hover:text-white hover:bg-[oklch(0.2_0.04_240)]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 mt-2 pt-2 border-t border-[oklch(0.25_0.04_240)]">
                {identity ? (
                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      setMobileOpen(false);
                    }}
                    data-ocid="nav.secondary_button"
                    className="flex-1 py-2 text-sm font-medium rounded-lg border border-[oklch(0.72_0.04_240)] text-[oklch(0.85_0.03_240)] hover:border-white hover:text-white transition-colors"
                  >
                    Logout
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        login();
                        setMobileOpen(false);
                      }}
                      data-ocid="nav.secondary_button"
                      className="flex-1 py-2 text-sm font-medium rounded-lg border border-[oklch(0.72_0.04_240)] text-[oklch(0.85_0.03_240)] hover:border-white hover:text-white transition-colors"
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        login();
                        setMobileOpen(false);
                      }}
                      data-ocid="nav.primary_button"
                      className="flex-1 py-2 text-sm font-semibold rounded-lg text-white transition-colors"
                      style={{ background: "oklch(0.62 0.13 195)" }}
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
