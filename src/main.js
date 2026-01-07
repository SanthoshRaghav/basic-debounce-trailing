const fetchData = (query) => {
  if (!query) return;
  console.log('Fetching -->', query);
};

const debounce = (fn, delay) => {
  let timerId = null;

  return (...args) => {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn(...args);
      timerId = null;
    }, delay);
  };
};

function init() {
  const debounceFn = debounce(fetchData, 2000);
  const input = document.getElementById('search');
  input.addEventListener('input', (e) => debounceFn(e.target.value));
}

init();
