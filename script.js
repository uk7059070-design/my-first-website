const overlay = document.getElementById('overlay');
const overlayImage = document.getElementById('overlay-image');
const closeOverlay = document.getElementById('close-overlay');

document.querySelectorAll('.project-image').forEach(img => {
  img.addEventListener('click', () => {
    overlay.style.display = 'flex';
    overlayImage.src = img.src;
  });
});

closeOverlay.addEventListener('click', () => {
  overlay.style.display = 'none';
});

overlay.addEventListener('click', (e) => {
  if(e.target === overlay) overlay.style.display = 'none';
});
