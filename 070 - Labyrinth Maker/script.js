document.querySelectorAll('input[type="range"]').forEach((input) => {
  const updateTrack = () => {
    const min = parseFloat(input.min) || 0;
    const max = parseFloat(input.max) || 100;
    const value = parseFloat(input.value);
    const ratio = Math.min(Math.max((value - min) / (max - min), 0), 1);
    const val = ratio * 100;

    input.style.backgroundImage = `linear-gradient(to right, var(--primary) 0%, var(--success) ${val}%,
    var(--surface) ${val}%, var(--surface) 100%)`;
  };
  input.addEventListener('input', updateTrack);
  updateTrack();
});
