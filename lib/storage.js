const STORAGE_KEY = 'os_explorer_saved_projects';

export function getSavedIds() {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading saved IDs from localStorage', error);
    return [];
  }
}

export function saveId(id) {
  if (typeof window === 'undefined') return;
  try {
    const current = getSavedIds();
    if (!current.includes(id)) {
      const updated = [...current, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  } catch (error) {
    console.error('Error saving ID to localStorage', error);
  }
}

export function removeId(id) {
  if (typeof window === 'undefined') return;
  try {
    const current = getSavedIds();
    const updated = current.filter(savedId => savedId !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error removing ID from localStorage', error);
  }
}
