"use client";

import { useEffect, useState, useCallback } from "react";
import { Search, Bell, Menu, Sun, Moon } from "lucide-react";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onMenuClick: () => void;
}

export default function Navbar({
  searchQuery,
  onSearchChange,
  onMenuClick,
}: NavbarProps) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setDark(mq.matches);
    const handler = (e: MediaQueryListEvent) => setDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggleDark = useCallback(() => setDark((d) => !d), []);

  return (
    <header
      id="top-navbar"
      className="fixed top-0 right-0 z-30 flex items-center"
      style={{
        /*
         * On mobile: left=0 (full width).
         * On desktop: left=256px (sidebar width) so we don't overlap it.
         * We do this via a CSS custom property already defined in globals.css.
         */
        left: "0",
        height: "var(--navbar-height)",
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border-default)",
        paddingLeft: "1rem",
        paddingRight: "1.5rem",
      }}
    >
      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="lg:hidden flex-shrink-0 p-2 mr-2 rounded-lg transition-colors"
        style={{ color: "var(--text-secondary)" }}
        aria-label="Open navigation menu"
        id="sidebar-toggle"
      >
        <Menu size={20} />
      </button>

      {/* Desktop: push content past the 256px sidebar */}
      <div className="hidden lg:block flex-shrink-0" style={{ width: "var(--sidebar-width)" }} />

      {/* Search */}
      <div className="flex-1 min-w-0 max-w-md">
        <label htmlFor="task-search" className="sr-only">Search tasks</label>
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: "var(--text-muted)" }}
          />
          <input
            id="task-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks…"
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl transition-colors"
            style={{
              background: "var(--bg-elevated)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-default)",
            }}
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1 ml-auto pl-3">
        {/* Dark mode */}
        <button
          onClick={toggleDark}
          id="dark-mode-toggle"
          className="p-2 rounded-xl transition-colors"
          style={{ color: "var(--text-secondary)" }}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-xl transition-colors"
          style={{ color: "var(--text-secondary)" }}
          aria-label="View notifications"
          id="notifications-btn"
        >
          <Bell size={18} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500"
            style={{ boxShadow: "0 0 0 2px var(--bg-surface)" }}
          />
        </button>

        {/* Divider */}
        <div
          className="hidden sm:block w-px h-5 mx-1"
          style={{ background: "var(--border-default)" }}
        />

        {/* User */}
        <button
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl transition-colors"
          aria-label="User menu"
          id="user-menu-btn"
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
            style={{ background: "var(--brand-gradient)" }}
          >
            U
          </div>
          <div className="hidden sm:block text-left leading-tight">
            <p className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
              User
            </p>
            <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
              Member
            </p>
          </div>
        </button>
      </div>
    </header>
  );
}
