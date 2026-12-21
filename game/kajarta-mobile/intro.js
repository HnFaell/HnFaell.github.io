// intro Kajarta Mobile: sederhana ala Catur.io (CSS saja, ringan di HP). Ketuk = lewati.
(() => {
  if (new URLSearchParams(location.search).has('uji')) return;
  const el = document.createElement('div');
  // siluet kota: lapis belakang pucat, lapis depan gelap berjendela; angka acaknya tetap biar bentuknya sama tiap buka
  const acak = (i) => { const h = Math.sin(i * 12.9898) * 43758.5453; return h - Math.floor(h); };
  const deret = (benih, warna, dasar, naik, jendela) => { let x = 0, isi = '', i = benih;
    while (x < 1000) { const w = 42 + acak(i++) * 58, t = dasar + acak(i++) * naik, atap = acak(i++);
      let g = `<rect x="${x}" y="${400 - t}" width="${w}" height="${t}" fill="${warna}"/>`;
      if (atap > 0.72) g += `<path d="M${x} ${400 - t}l${w / 2} -26 ${w / 2} 26z" fill="${warna}"/>`;
      else if (atap > 0.5) g += `<rect x="${x + w / 2 - 2}" y="${372 - t}" width="4" height="28" fill="${warna}"/>`;
      if (jendela) for (let y = 414 - t; y < 385; y += 26) for (let k = x + 9; k < x + w - 14; k += 20) if (acak(i++) > 0.55) g += `<rect x="${k}" y="${y}" width="9" height="12" fill="#ffd27a"/>`;
      isi += `<g class="gedung" style="transform-origin:50% 400px;transform:scaleY(0)">${g}</g>`; x += w + 3; }
    return isi; };
  el.style.cssText = 'position:fixed;inset:0;z-index:50;background:linear-gradient(#1b2350 0%,#5a4a7a 45%,#e8846a 78%,#ffc87a 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4vh;cursor:pointer;overflow:hidden';
  el.innerHTML = `<svg class="kota" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;bottom:0;width:100%;height:72%">${deret(7, '#6d4f78', 120, 190, false)}${deret(311, '#141a36', 60, 150, true)}</svg>
  <div class="panggung" style="z-index:1;position:relative;width:min(48vw,44vh,280px);aspect-ratio:1">
    <div class="cincin" style="position:absolute;left:25%;top:25%;width:50%;height:50%;border-radius:50%;border:5px solid #fff;opacity:0"></div>
    <svg class="kait" viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;left:18%;top:18%;width:64%;height:64%;box-sizing:border-box;padding:6%;border-radius:50%;background:#f0a94a;border:5px solid #fff;opacity:0;box-shadow:0 14px 24px #000a">
      <g transform="rotate(40 24 24)"><circle cx="24" cy="42" r="3.5"/><path d="M24 38V9M9 25C9 14 15 10 24 10S39 14 39 25M5 22l4 5 6-3M43 22l-4 5-6-3M20 9l4-6 4 6"/></g></svg>
  </div>
  <h1 style="z-index:1;text-shadow:0 4px 18px #000c;margin:0;color:#fff;font:800 min(13vw,13vh,62px)/1.2 Poppins,system-ui,sans-serif;opacity:0">Kajarta<em style="font-style:normal;color:#f0a94a">.</em></h1>
  <small style="position:absolute;z-index:1;bottom:12px;color:#fff;text-shadow:0 1px 4px #000;font:600 12px system-ui">ketuk buat lewati</small>`;
  document.body.appendChild(el);
  let selesai = false;
  function tutup() {
    if (selesai) return; selesai = true;
    el.animate([{opacity: 1}, {opacity: 0}], {duration: 320, fill: 'forwards'}).onfinish = () => el.remove();
    parent.postMessage('intro-selesai', '*');
  }
  el.addEventListener('click', (e) => { e.stopPropagation(); tutup(); });
  function jalan() {
    if (selesai) return;
    if (window !== parent) parent.postMessage('intro-mulai', '*');
    el.querySelectorAll('.gedung').forEach((p, i, semua) => p.animate([{transform: 'scaleY(0)'}, {transform: 'scaleY(1)'}], {delay: (i % (semua.length / 2)) * 38, duration: 520, easing: 'cubic-bezier(.2,1.3,.4,1)', fill: 'forwards'}));
    el.querySelector('.kait').animate([{opacity: 0, transform: 'translate(-90%,90%) scale(.5)'}, {opacity: 1, transform: 'none'}], {delay: 900, duration: 420, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'forwards'});
    el.querySelector('.cincin').animate([{opacity: 0.9, transform: 'scale(.4)'}, {opacity: 0, transform: 'scale(2.6)'}], {delay: 1280, duration: 600, easing: 'ease-out'});
    el.querySelector('h1').animate([{opacity: 0, transform: 'translateY(24px)'}, {opacity: 1, transform: 'none'}], {delay: 1600, duration: 450, easing: 'ease-out', fill: 'forwards'});
    setTimeout(tutup, 3200);
  }
  // tunggu kota selesai dibangun supaya animasinya tidak patah
  const mulaiTunggu = performance.now();
  const tunggu = () => (function cek() { if (window.sinemaKajarta || !document.querySelector('script[src^="game"]') || performance.now() - mulaiTunggu > 15000) requestAnimationFrame(() => requestAnimationFrame(jalan)); else setTimeout(cek, 60); })();
  document.readyState === 'complete' ? tunggu() : addEventListener('load', tunggu);
})();
