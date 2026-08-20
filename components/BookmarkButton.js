"use client";

import useSavedProjects from '../hooks/useSavedProjects';

export default function BookmarkButton({ id }) {
  const { isSaved, toggleSaved } = useSavedProjects();
  const saved = isSaved(id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(id);
  };

  return (
    <button
      onClick={handleClick}
      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border ${
        saved
          ? 'bg-teal-600 border-teal-500 text-white hover:bg-teal-700'
          : 'bg-transparent border-slate-600 text-slate-300 hover:border-teal-400 hover:text-teal-400'
      }`}
    >
      {saved ? 'Saved ✓' : 'Save'}
    </button>
  );
}
