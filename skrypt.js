// Mgła wody spod lancy (dysza na zdjęciu: 48,2% szerokości, 70,2% wysokości). Chmury przesuwa CSS.
const C = document.getElementById("mgla"), g = C.getContext("2d"), o = document.createElement("canvas"); o.width = o.height = 128;
{ const q = o.getContext("2d"); for (let i = 0; i < 80; i++) { const a = Math.random() * 6.28, d = Math.pow(Math.random(), .7) * 46, x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d, s = 3 + Math.random() * 16, r = q.createRadialGradient(x, y, 0, x, y, s); r.addColorStop(0, "rgba(206,217,227," + (.03 + Math.random() * .07) + ")"); r.addColorStop(1, "rgba(206,217,227,0)"); q.fillStyle = r; q.fillRect(0, 0, 128, 128); } }
let b = [], ost = 0, widac = true;
const nowy = () => ({ k: Math.random() * 6.28, x: 516 + (Math.random() - .5) * 14, y: 1046 + Math.random() * 40, r: 8 + Math.random() * 12, vx: .25 - Math.random() * 2.1, vy: .1 + Math.random() * .75, z: 1, c: 2600 + Math.random() * 2600 });
function k(n) { const dt = Math.min(50, n - ost || 16), f = dt / 16.7; ost = n; if (widac) { if (b.length < 130) b.push(nowy()); g.clearRect(0, 0, 1080, 1440);
  b = b.filter(p => (p.z -= dt / p.c) > 0); for (const p of b) { p.x += p.vx * f; p.y += p.vy * f; p.vy *= .993; p.r += .5 * f; g.globalAlpha = Math.min(1, (1 - p.z) * 6) * p.z * .6; g.save(); g.translate(p.x, p.y); g.rotate(p.k); g.drawImage(o, -p.r, -p.r, p.r * 2, p.r * 2); g.restore(); } } requestAnimationFrame(k); }
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { for (let i = 0; i < 90; i++) { const p = nowy(), t = Math.random() * 180; p.x += p.vx * t; p.y += p.vy * t * .7; p.r += .42 * t; p.z = 1 - t / 220; b.push(p); } requestAnimationFrame(k); }
new IntersectionObserver(e => widac = e[0].isIntersecting).observe(C);

// Menu na telefonie
const menu = document.querySelector(".menu");
document.querySelector(".otworz").onclick = () => menu.showModal();
menu.addEventListener("click", e => { if (e.target.closest(".zamknij, nav a")) menu.close(); });
matchMedia("(min-width:761px)").addEventListener("change", e => e.matches && menu.open && menu.close());

// Bytom: im niżej przewiniesz, tym więcej czystej ściany. Na telefonie kadr jedzie za myciem.
const spokoj = matchMedia("(prefers-reduced-motion: reduce)").matches, myjka = document.querySelector(".myjka"), obraz = document.querySelector(".obraz");
if (!spokoj) {
  let czeka = false;
  const myj = () => {
    czeka = false; const r = myjka.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const q = Math.min(1, Math.max(0, (-r.top / (r.height - innerHeight) - .04) / .82)), p = 8 + q * 100;
    obraz.style.setProperty("--p", p + "%"); obraz.style.setProperty("--lo", Math.min(1, Math.max(0, (p - 12) / 10))); obraz.style.setProperty("--ro", Math.min(1, Math.max(0, (92 - p) / 10)));
    obraz.style.setProperty("--px", obraz.clientWidth < obraz.clientHeight * 1.1 ? 12 + q * 58 + "%" : "50%");
  };
  const zamow = () => { if (!czeka) { czeka = true; requestAnimationFrame(myj); } };
  addEventListener("scroll", zamow, { passive: true }); addEventListener("resize", zamow); myj();
}

// Film na pierwszym ekranie: pionowy na telefonie, poziomy na komputerze. Zanim ruszy, widać pierwszą klatkę.
const film = document.querySelector(".film video"), pion = matchMedia("(max-aspect-ratio: 4/5)");
if (!spokoj) {
  let naEkranie = true;
  const graj = () => naEkranie ? film.play().catch(() => {}) : film.pause();
  const wczytaj = () => { film.classList.remove("gra"); film.src = pion.matches ? film.dataset.tel : film.dataset.pc; graj(); };
  film.muted = true; film.addEventListener("playing", () => film.classList.add("gra"));
  pion.addEventListener("change", wczytaj); wczytaj();
  new IntersectionObserver(e => { naEkranie = e[0].isIntersecting; graj(); }).observe(film);
}

// Film z drona gra tylko wtedy, gdy go widać
const dron = document.querySelector(".dron");
if (spokoj) dron.controls = true;
else new IntersectionObserver(e => e[0].isIntersecting ? dron.play().catch(e => { if (e.name === "NotAllowedError") dron.controls = true; }) : dron.pause(), { threshold: .25 }).observe(dron);

// Na telefonie przycisk „Zadzwoń” zostaje na dole między pierwszym ekranem a kontaktem
const stale = document.querySelector(".stale"), zakryj = new Set();
const okno = new IntersectionObserver(l => { l.forEach(e => e.isIntersecting ? zakryj.add(e.target) : zakryj.delete(e.target)); stale.classList.toggle("wid", !zakryj.size); });
[document.querySelector(".hero"), document.querySelector(".kontakt"), document.querySelector("footer")].forEach(e => okno.observe(e));
