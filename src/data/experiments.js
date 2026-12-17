export const experiments = [
  { slug: 'tic-tac-toe', title: 'Tic Tac Toe', text: 'Two players on one board.', built: true },
  { slug: 'qr-generator', title: 'QR Code Generator', text: 'Turn a link or a note into a code you can download.', built: true },
  { slug: 'qr-scanner', title: 'QR Code Scanner', text: 'Read a code from an image or your camera.', built: true },
  { slug: 'rock-paper-scissors', title: 'Rock Paper Scissors', text: 'Play against a random opponent.', built: true },
  { slug: 'otp-input', title: 'OTP Input', text: 'Six boxes that handle typing, pasting and backspace.', built: true },
  { slug: 'captcha', title: 'CAPTCHA Generator', text: 'A distorted code to read and type back.', built: true },
  { slug: 'moviehub', title: 'MovieHub', text: 'Lives on my projects page.', built: false },
];

export const getExperiment = (slug) => experiments.find((e) => e.slug === slug);
