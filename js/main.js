/* --- Ambient Canvas Background --- */
(function() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, orbs = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const orbDefs = [
    { cx: 0.15, cy: 0.1,  r: 0.45, c1: 'rgba(168,123,81,0.12)', c2: 'transparent', dx: 0.00012, dy: 0.00007  },
    { cx: 0.85, cy: 0.25, r: 0.4,  c1: 'rgba(168,123,81,0.09)', c2: 'transparent', dx: -0.00009, dy: 0.00011 },
    { cx: 0.5,  cy: 0.85, r: 0.5,  c1: 'rgba(100,50,20,0.1)',   c2: 'transparent', dx: 0.00007, dy: -0.0001  },
    { cx: 0.7,  cy: 0.6,  r: 0.35, c1: 'rgba(74,59,50,0.14)', c2: 'transparent', dx: -0.00011, dy: -0.00006 },
  ];

  let t = 0;
  function draw() {
    t++;
    ctx.clearRect(0, 0, W, H);

    const base = ctx.createLinearGradient(0, 0, 0, H);
    base.addColorStop(0, '#0a0604');
    base.addColorStop(0.5, '#140a05');
    base.addColorStop(1, '#0a0604');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    orbDefs.forEach((o, i) => {
      const oscillate = Math.sin(t * 0.003 + i * 1.3);
      const cx = (o.cx + Math.sin(t * o.dx * 1000 + i) * 0.12) * W;
      const cy = (o.cy + Math.cos(t * o.dy * 1000 + i) * 0.1) * H;
      const r  = o.r * Math.min(W, H) * (1 + oscillate * 0.05);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, o.c1);
      grad.addColorStop(1, o.c2);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* --- Nav Scroll Behavior --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* --- Scroll Reveal Logic --- */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

/* --- Contact Form Submit Styling --- */
const contactSubmitBtn = document.querySelector('.contact-submit');
if (contactSubmitBtn) {
  contactSubmitBtn.addEventListener('click', function() {
    this.textContent = 'Message Received ✓';
    this.style.background = '#2a6e4e';
    this.style.color = '#fff';
    setTimeout(() => {
      this.textContent = 'Send Inquiry →';
      this.style.background = '';
      this.style.color = '';
    }, 3500);
  });
}