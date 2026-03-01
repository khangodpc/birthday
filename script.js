document.getElementById('magic-btn').addEventListener('click', function () {
  // 1. Show the letter
  const letter = document.getElementById('letter-card');
  letter.classList.remove('hidden');

  // 2. Hide the button
  this.style.display = 'none';

  // 3. High-Quality Heart Explosion
  const duration = 3 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    // Left side explosion
    confetti({
      particleCount: 2,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff4d6d', '#ffb3c1', '#ff8fa3'],
      shapes: ['circle'],
    });
    // Right side explosion
    confetti({
      particleCount: 2,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff4d6d', '#ffb3c1', '#ff8fa3'],
      shapes: ['circle'],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  // One big center heart burst
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff4d6d', '#ffffff'],
  });
  const music = document.getElementById('birthday-music');

  // This function starts the music
  function startMusic() {
    music.play();
    // We remove the listeners so it doesn't try to restart every time she taps
    document.removeEventListener('click', startMusic);
    document.removeEventListener('touchstart', startMusic);
  }

  // These look for the very first tap on her phone screen
  document.addEventListener('click', startMusic);
  document.addEventListener('touchstart', startMusic);

  // The rest of your button code
  document.getElementById('magic-btn').addEventListener('click', function () {
    const letter = document.getElementById('letter-card');
    letter.classList.remove('hidden');
    this.style.display = 'none';

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ffffff'],
    });
  });
});
