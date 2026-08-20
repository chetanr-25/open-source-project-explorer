"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import useSavedProjects from '../hooks/useSavedProjects';

export default function Navbar() {
  const pathname = usePathname();
  const { savedIds } = useSavedProjects();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Saved', path: '/saved', badge: savedIds?.length || 0 },
  ];

  return (
    <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              OS Explorer
            </Link>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                {navItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                      }`}
                    >
                      <span className="relative">
                        {item.name}
                        {item.badge > 0 && (
                          <span className="absolute -top-2 -right-6 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-teal-100 bg-teal-600 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="md:hidden">
            {/* Simple mobile nav links */}
            <div className="flex space-x-2">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      isActive ? 'bg-slate-900 text-white' : 'text-slate-300'
                    }`}
                  >
                    {item.name} {item.badge > 0 ? `(${item.badge})` : ''}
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
