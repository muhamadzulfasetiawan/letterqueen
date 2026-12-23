(() => {
  const $ = s => document.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = calm ? 'auto' : 'smooth';
  document.documentElement.classList.add('js');

  const sky = $('#sky');
  for (let n = 0; n < 48; n++) {
    const i = document.createElement('i'), heart = n >= 40;
    i.className = heart ? 'heart' : 'star';
    i.textContent = heart ? '♡' : (n % 3 ? '·' : '✦');
    i.style.left = Math.random() * 96 + '%';
    if (!heart) i.style.top = Math.random() * 96 + '%';
    i.style.fontSize = (10 + Math.random() * 12) + 'px';
    i.style.animationDelay = -Math.random() * (heart ? 16 : 3) + 's';
    sky.appendChild(i);
  }

  const seen = 'IntersectionObserver' in window && new IntersectionObserver(list => {
    list.filter(e => e.isIntersecting).forEach((e, k) => {
      e.target.style.transitionDelay = k * .18 + 's';
      e.target.classList.add('show');
      seen.unobserve(e.target);
    });
  }, { threshold: .05 });

  function reveal(screen) {
    screen.querySelectorAll('.fade').forEach(el => {
      el.classList.remove('show');
      void el.offsetWidth;
      seen ? seen.observe(el) : el.classList.add('show');
    });
  }

  function go(id) {
    const next = document.getElementById(id);
    const again = next.classList.contains('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s === next));
    document.body.classList.toggle('night', id === 'night');
    window.scrollTo({ top: 0, behavior: again ? behavior : 'auto' });
    reveal(next);
    next.querySelector('h1, h2').focus({ preventScroll: true });
  }

  const songs = ['assets/lagu1.mp3', 'assets/lagu2.mp3'].map(src => {
    const a = new Audio(src);
    a.loop = true;
    a.onplay = () => { if (a === song) music.textContent = '♫ Pause'; };
    a.onpause = () => { if (a === song) music.textContent = '♫ Play'; };
    return a;
  });
  let song = songs[0];
  const music = document.createElement('button');
  music.className = 'btn';
  music.hidden = true;
  music.style.cssText = 'position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:5';
  document.body.appendChild(music);
  music.onclick = () => song.paused ? song.play().catch(() => {}) : song.pause();

  function playSong(n) {
    if (song !== songs[n]) {
      song.pause();
      song = songs[n];
      song.currentTime = 0;
    }
    music.hidden = false;
    music.textContent = song.paused ? '♫ Play' : '♫ Pause';
    song.play().catch(() => {});
  }

  let opening = false;
  function openLetter() {
    if (opening) return;
    opening = true;
    playSong(0);
    $('#envelope').classList.add('opened');
    setTimeout(() => go('letter'), calm ? 200 : 2100);
  }

  $('#envelope').addEventListener('click', openLetter);
  $('#open').addEventListener('click', openLetter);
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
    playSong(b.dataset.go === 'night' ? 1 : 0);
    go(b.dataset.go);
  }));
  reveal($('#opening'));
})();
