// Replays the heart animation on click, tap, keyboard or mouse hover.
const play = heart => {
  heart.classList.remove('is-animating');
  // Force a reflow so removing and re-adding the class restarts the animation.
  void heart.offsetWidth;
  heart.classList.add('is-animating');
};

for (const heart of document.querySelectorAll('.heart')) {
  heart.addEventListener('click', () => play(heart));

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    heart.addEventListener('mouseenter', () => play(heart));
  }

  heart.addEventListener('animationend', event => {
    if (event.target === heart && !event.pseudoElement) {
      heart.classList.remove('is-animating');
    }
  });
}
