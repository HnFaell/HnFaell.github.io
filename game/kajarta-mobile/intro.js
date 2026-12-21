// intro Kajarta: adegan 3D dari game-nya sendiri (lihat sinemaKajarta di game.ts) + judul. Klik = lewati.
(() => {
  if (new URLSearchParams(location.search).has('uji')) return;
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;inset:0;z-index:50;cursor:pointer;overflow:hidden';
  el.innerHTML = `<div class="tirai" style="position:absolute;inset:0;background:#10142e"></div>
  <div style="position:absolute;left:0;right:0;top:0;height:9vh;background:#000"></div><div style="position:absolute;left:0;right:0;bottom:0;height:9vh;background:#000"></div>
  <h1 style="position:absolute;left:0;right:0;top:13vh;margin:0;text-align:center;font:900 min(14vw,17vh,150px)/1 Poppins,system-ui,sans-serif;letter-spacing:.04em;color:#fff6e2;perspective:700px">${[...'KAJARTA'].map((h) => `<span style="display:inline-block;opacity:0;text-shadow:0 1px 0 #e9c48a,0 2px 0 #dcae6e,0 3px 0 #c99356,0 4px 0 #b47c44,0 5px 0 #9c6836,0 6px 0 #83562c,0 7px 0 #6b4524,0 8px 0 #54361c,0 18px 30px #000a">${h}</span>`).join('')}</h1>
  <small style="position:absolute;bottom:3vh;left:0;right:0;text-align:center;color:#fff;font:600 13px system-ui">ketuk buat lewati</small>`;
  document.body.appendChild(el);
  const huruf = [...el.querySelectorAll('h1 span')], tirai = el.querySelector('.tirai');
  let selesai = false, adegan = null;
  function tutup() {
    if (selesai) return; selesai = true;
    const kilat = el.animate([{background: 'transparent'}, {background: '#fff6e2'}], {duration: 180, fill: 'forwards'});
    kilat.onfinish = () => { adegan?.selesai(); el.replaceChildren(); el.animate([{opacity: 1}, {opacity: 0}], {duration: 380, fill: 'forwards'}).onfinish = () => el.remove(); };
    parent.postMessage('intro-selesai', '*');
  }
  el.addEventListener('click', (e) => { e.stopPropagation(); tutup(); });
  function jalan() {
    if (selesai) return;
    if (window !== parent) parent.postMessage('intro-mulai', '*');
    adegan?.mulai();
    tirai.animate([{opacity: 1}, {opacity: adegan ? 0 : 1}], {duration: 450, fill: 'forwards'});
    huruf.forEach((h, i) => h.animate([{opacity: 0, transform: 'translateZ(420px) rotateX(-80deg)'}, {opacity: 1, transform: 'none'}], {delay: (adegan ? 2700 : 200) + i * 70, duration: 460, easing: 'cubic-bezier(.2,.9,.3,1.25)', fill: 'both'}));
    setTimeout(tutup, adegan ? 4900 : 2200);
  }
  // tunggu kota selesai dibangun (di HP game tidak dimuat: cukup judulnya)
  function tunggu() {
    const hp = !document.querySelector('script[src="game.js"]'), mulaiTunggu = performance.now();
    (function cek() { adegan = window.sinemaKajarta || null;
      if (adegan || hp || performance.now() - mulaiTunggu > 15000) requestAnimationFrame(() => requestAnimationFrame(jalan)); else setTimeout(cek, 60); })();
  }
  document.readyState === 'complete' ? tunggu() : addEventListener('load', tunggu);
})();
