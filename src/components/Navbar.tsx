"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSettings } from "@/context/SettingsContext";
import { useState } from "react";

export function Navbar() {
  const { toggleSidebar } = useSettings();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-parchment-50/90 backdrop-blur-md border-b border-gold-400/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-md">
              <span className="text-white font-amiri text-lg font-bold leading-none">ق</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-cormorant font-semibold text-lg text-ink-900 leading-tight tracking-wide">
                Al-Quran
              </p>
              <p className="text-xs text-ink-400 font-lato tracking-widest uppercase leading-none">
                The Noble Quran
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink href="/" active={pathname === "/"}>Surahs</NavLink>
            <NavLink href="/search" active={pathname === "/search"}>Search</NavLink>
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Search icon (mobile) */}
            <Link
              href="/search"
              className="md:hidden p-2 rounded-lg hover:bg-gold-400/10 transition-colors text-ink-700"
            >
              <SearchIcon />
            </Link>

            {/* Settings button */}
            <button
              onClick={toggleSidebar}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gold-400/10 transition-colors text-ink-700 border border-gold-400/20 hover:border-gold-400/50"
              aria-label="Open settings"
            >
              <SettingsIcon />
              <span className="hidden sm:inline text-sm font-lato font-medium">Settings</span>
            </button>

            {/* Mobile menu */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg hover:bg-gold-400/10 transition-colors text-ink-700"
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-gold-400/20 py-3 flex flex-col gap-1">
            <MobileNavLink href="/" onClick={() => setMenuOpen(false)}>📖 All Surahs</MobileNavLink>
            <MobileNavLink href="/search" onClick={() => setMenuOpen(false)}>🔍 Search Ayahs</MobileNavLink>
          </div>
        )}
      </div>
    </header>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 rounded-lg text-sm font-lato font-medium transition-all ${
        active
          ? "bg-gold-400/15 text-gold-600 border border-gold-400/30"
          : "text-ink-700 hover:bg-gold-400/10 hover:text-ink-900"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="px-4 py-2.5 rounded-lg text-sm font-lato font-medium text-ink-700 hover:bg-gold-400/10 transition-colors"
    >
      {children}
    </Link>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16M4 6h16M4 18h16"/>
    </svg>
  );
}
