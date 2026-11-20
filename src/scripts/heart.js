// Plays the heart animation on click, tap, keyboard or mouse hover.
const DURATION = 1000; // matches the heart animation in _heart.scss

const play = heart => {
  clearTimeout(heart.timer);
  heart.classList.remove('is-animating');
  // Force a reflow so removing and re-adding the class restarts the animation.
  void heart.offsetWidth;
  heart.classList.add('is-animating');
  // A timer rather than animationend: with reduced motion no animation runs at all.
  heart.timer = setTimeout(() => heart.classList.remove('is-animating'), DURATION);
};

for (const heart of document.querySelectorAll('.heart')) {
  // A click always replays the burst.
  heart.addEventListener('click', () => play(heart));

  // Hover only starts it; moving the mouse back in mid-burst does not cut it short.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    heart.addEventListener('mouseenter', () => {
      if (!heart.classList.contains('is-animating')) play(heart);
    });
  }
}
