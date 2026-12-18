const FAVORITES_KEY = "smart_service_favorites";

export const getFavoriteIds = () => {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    return [];
  }
};

const saveFavoriteIds = (ids) => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
};

export const addFavorite = (serviceId) => {
  if (!serviceId) return getFavoriteIds();
  const current = getFavoriteIds();
  if (current.includes(serviceId)) return current;
  const next = [serviceId, ...current];
  saveFavoriteIds(next);
  return next;
};

export const removeFavorite = (serviceId) => {
  const next = getFavoriteIds().filter((id) => id !== serviceId);
  saveFavoriteIds(next);
  return next;
};
