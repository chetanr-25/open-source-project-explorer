"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import useSavedProjects from '../hooks/useSavedProjects';

export default function Navbar() {
  const pathname = usePathname();
  const { savedIds } = useSavedProjects();
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('ospe_theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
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
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Saved', path: '/saved', badge: savedIds?.length || 0 },
  ];

  return (
    <nav className="bg-surface-app border-b border-border-app sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <Link href="/" className="font-mono text-sm font-bold tracking-tight text-text-primary hover:text-accent-app">
              [OSPE]
            </Link>
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`px-3 py-1.5 rounded-[6px] text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-border-app text-text-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-border-app/30'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {item.name}
                      {item.badge > 0 && (
                        <span className="font-mono bg-accent-bg text-accent-app px-1.5 py-0.2 rounded text-[10px] font-bold">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-[6px] text-text-secondary hover:text-text-primary hover:bg-border-app/30 text-xs font-mono"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? 'LIGHT_MODE' : 'DARK_MODE'}
            </button>

            {/* Mobile Nav */}
            <div className="md:hidden flex items-center gap-2">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`px-2.5 py-1 rounded-[6px] text-xs font-medium ${
                      isActive ? 'bg-border-app text-text-primary' : 'text-text-secondary'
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
