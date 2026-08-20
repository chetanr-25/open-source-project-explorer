"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import useSavedProjects from '../hooks/useSavedProjects';

export default function Navbar() {
  const pathname = usePathname();
  const { savedIds } = useSavedProjects();
  const [theme, setTheme] = useState('dark');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('ospe_theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('ospe_theme', nextTheme);
    if (nextTheme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  };

  const navItems = [
    { name: 'Home',     path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Saved',    path: '/saved', badge: savedIds?.length || 0 },
  ];

  return (
    <nav
      className={`bg-surface-app sticky top-0 z-50 transition-all duration-200 ${
        scrolled ? 'border-b border-border-app shadow-[0_1px_0_0_var(--border)]' : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">

          {/* Logo + Nav */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="font-mono text-xs font-bold tracking-widest text-text-primary hover:text-accent-app transition-colors select-none"
            >
              [<span className="text-accent-app">OSPE</span>]
            </Link>

            <div className="hidden md:flex items-center">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`relative px-3 py-1 text-xs font-medium transition-colors group ${
                      isActive
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {/* Active underline */}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-px bg-accent-app rounded-full" />
                    )}
                    <span className="flex items-center gap-1.5">
                      {item.name}
                      {item.badge > 0 && (
                        <span className="font-mono bg-accent-bg text-accent-app border border-accent-app/20 px-1.5 py-px rounded text-[9px] font-bold tabular-nums leading-tight">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              title="Toggle theme"
              aria-label="Toggle theme"
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-border-app text-text-secondary hover:text-text-primary hover:border-text-muted text-[10px] font-mono tracking-wider transition-all"
            >
              {theme === 'dark' ? (
                <><span className="text-[11px]">○</span> LIGHT</>
              ) : (
                <><span className="text-[11px]">●</span> DARK</>
              )}
            </button>

            {/* Mobile: compact nav */}
            <div className="md:hidden flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`px-2.5 py-1 rounded-[4px] text-xs font-medium ${
                      isActive
                        ? 'bg-surface-2 text-text-primary'
                        : 'text-text-secondary'
                    }`}
                  >
                    {item.name}
                    {item.badge > 0 && ` (${item.badge})`}
                  </Link>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}
