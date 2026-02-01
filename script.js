function startParty() {
  confetti({
    particleCount: 250,
    spread: 120,
    startVelocity: 45,
    scalar: 1.2,
    origin: { y: 0.6 }
  });

  setTimeout(() => {
    confetti({
      particleCount: 200,
      spread: 160,
      origin: { x: 0.2 }
    });
    confetti({
      particleCount: 200,
      spread: 160,
      origin: { x: 0.8 }
    });
  }, 600);
}
