export const STORAGE_KEYS = {
  cards: "medzapisMedCards"
};

export function loadFromStorage(key, fallback) {
  const raw = localStorage.getItem(key);
  if (raw === null) {
    return fallback;
  }
  return JSON.parse(raw);
}

export function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}