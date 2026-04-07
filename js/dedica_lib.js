// Particles
const container = document.getElementById('particles');
for (let i = 0; i < 25; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 4 + 1;
  p.style.cssText = `
    width:${size}px;height:${size}px;
    left:${Math.random()*100}%;
    animation-duration:${Math.random()*20+15}s;
    animation-delay:${Math.random()*20}s;
  `;
  container.appendChild(p);
}

// Progress bar
window.addEventListener('scroll', () => {
  const doc = document.documentElement;
  const scrolled = doc.scrollTop;
  const total = doc.scrollHeight - doc.clientHeight;
  document.getElementById('progress-bar').style.width = (scrolled/total*100)+'%';
  
  // Active nav links
  const links = document.querySelectorAll('#sidebar a');
  links.forEach(l => {
    const target = document.querySelector(l.getAttribute('href'));
    if (target) {
      const rect = target.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom > 0) {
        links.forEach(x => x.classList.remove('active'));
        l.classList.add('active');
      }
    }
  });
});

function toggleNav() {
  document.getElementById('sidebar').classList.toggle('open');
}

// Close nav on link click
document.querySelectorAll('#sidebar a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });
});