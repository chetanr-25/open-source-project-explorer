"use client";

import { useState, useEffect } from 'react';
import { getSavedIds, saveId, removeId } from '../lib/storage';

export default function useSavedProjects() {
  const [savedIds, setSavedIds] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    setSavedIds(getSavedIds());
  }, []);

  const isSaved = (id) => savedIds.includes(id);

  const toggleSaved = (id) => {
    if (isSaved(id)) {
      removeId(id);
      setSavedIds(prev => prev.filter(savedId => savedId !== id));
    } else {
      saveId(id);
      setSavedIds(prev => [...prev, id]);
    }
  };

  return {
    savedIds,
    isSaved,
    toggleSaved
  };
}
