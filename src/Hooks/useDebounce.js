/* =========================
   Custom Debounce Function
========================= */

export function useDebounce(fn, delay) {
  let timer;

  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}