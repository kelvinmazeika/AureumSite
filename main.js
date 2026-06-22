const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
const heroText = document.getElementById('hero-text');
const container = document.getElementById('video-container');

canvas.style.cssText = 'width:100%;height:100%;display:block;';
container.appendChild(canvas);

const frameCount = 120;
const frames = [];
let imagesLoaded = 0;
let currentFrame = 0;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  const num = String(i).padStart(4, '0');
  img.src = `./assets/frames/frame${num}.jpg`;
  img.onload = () => {
    imagesLoaded++;
    if (imagesLoaded === frameCount) drawFrame(0);
  };
  frames.push(img);
}

function drawFrame(index) {
  const img = frames[index];
  if (!img || !img.complete) return;

  const canvasAspect = canvas.width / canvas.height;
  const imgAspect = img.naturalWidth / img.naturalHeight;

  let sw, sh, sx, sy;
  if (canvasAspect > imgAspect) {
    sw = img.naturalWidth;
    sh = sw / canvasAspect;
    sx = 0;
    sy = (img.naturalHeight - sh) / 2;
  } else {
    sh = img.naturalHeight;
    sw = sh * canvasAspect;
    sx = (img.naturalWidth - sw) / 2;
    sy = 0;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
}

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const scrollSpace = document.querySelector('.scroll-space').offsetHeight;
  const progress = Math.min(1, Math.max(0, scrollY / scrollSpace));
  const frameIndex = Math.floor(progress * (frameCount - 1));

  if (frameIndex !== currentFrame) {
    currentFrame = frameIndex;
    drawFrame(currentFrame);
  }

  // Some suavemente entre frame 50 e 70
  const textProgress = Math.min(1, Math.max(0, (frameIndex - 50) / 20));
  heroText.style.opacity = 1 - textProgress;
  heroText.style.display = frameIndex > 70 ? 'none' : 'block';

  const nearEnd = progress > 0.92;
  const productTop = document.querySelector('.product').getBoundingClientRect().top;

  if (nearEnd && productTop <= 0) {
    container.style.display = 'none';
    heroText.style.display = 'none';
  } else {
    container.style.display = 'block';
  }
});

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  drawFrame(currentFrame);
});