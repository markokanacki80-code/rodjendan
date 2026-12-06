const cover = document.getElementById('cover');
const inside = document.getElementById('inside');
const spartaScreen = document.getElementById('sparta-screen');
const openButton = document.getElementById('open-card');
const spartaButton = document.getElementById('sparta');
const backButton = document.getElementById('back');

// Keep the requested wording exact and remove the extra caption from the last screen.
spartaButton.textContent = 'A za Spartu…';
document.querySelector('.sparta-caption')?.remove();

// Give every hajduk a distinct palette. The last hajduk's white turban replaces
// his cap, rather than sitting on top of an extra cap.
const folkArtStyles = document.createElement('style');
folkArtStyles.textContent = `
  .figure-left .coat { fill: #285d56; }
  .figure-left .vest { fill: #7a2932; }
  .figure-left .sash { fill: #d7b85c; }
  .figure-center .coat { fill: #35475b; }
  .figure-center .vest { fill: #7b3429; }
  .figure-center .sash { fill: #bd9b50; }
  .figure-right .coat { fill: #59402d; }
  .figure-right .vest { fill: #315746; }
  .figure-right .sash { fill: #a6222a; }
  .figure-blue .cap, .figure-blue .cap-band { display: none; }
  .figure-blue .turban { fill: #d8c69b; }

  .flag-hand svg { filter: drop-shadow(0 14px 12px rgba(32, 18, 12, .32)); }
  .hand-outline { fill: #e8c18f; stroke: #17120f; stroke-width: 11; stroke-linejoin: round; }
  .hand-lines { fill: none; stroke: rgba(57, 34, 24, .78); stroke-width: 6; stroke-linecap: round; }
`;
document.head.append(folkArtStyles);

// Add soft dimensional shading and natural crease/highlight details over the
// Serbian tricolour while keeping the hand silhouette and flag clearly visible.
const handSvg = document.querySelector('.flag-hand svg');
if (handSvg) {
  const defs = handSvg.querySelector('defs');
  if (defs && !handSvg.querySelector('#hand-shading')) {
    defs.insertAdjacentHTML('beforeend', `
      <linearGradient id="hand-shading" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#20120d" stop-opacity=".42" />
        <stop offset=".2" stop-color="#fff0cf" stop-opacity=".12" />
        <stop offset=".56" stop-color="#fff2d6" stop-opacity=".2" />
        <stop offset="1" stop-color="#1d100b" stop-opacity=".35" />
      </linearGradient>
      <linearGradient id="finger-highlight" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff4d8" stop-opacity=".55" />
        <stop offset=".5" stop-color="#fff4d8" stop-opacity="0" />
        <stop offset="1" stop-color="#4c2b1d" stop-opacity=".24" />
      </linearGradient>
    `);
    const shade = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    shade.setAttribute('x', '45');
    shade.setAttribute('y', '35');
    shade.setAttribute('width', '380');
    shade.setAttribute('height', '470');
    shade.setAttribute('fill', 'url(#hand-shading)');
    shade.setAttribute('clip-path', 'url(#handClip)');
    shade.setAttribute('pointer-events', 'none');
    handSvg.append(shade);

    const detail = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    detail.setAttribute('d', 'M218 162q20-9 42 0M219 174q19 7 39 0M175 230q18-10 34-7M177 240q15 5 29 0M302 221q17-9 31-4M300 232q15 5 28 0M127 354q15-9 29-8M129 365q13 4 25 0M213 394q17-7 32-2M211 405q16 5 31 0M294 389q14-7 26-3M293 400q12 4 24 0M154 448q19-12 37-6');
    detail.setAttribute('fill', 'none');
    detail.setAttribute('stroke', '#482c20');
    detail.setAttribute('stroke-opacity', '.62');
    detail.setAttribute('stroke-width', '5');
    detail.setAttribute('stroke-linecap', 'round');
    detail.setAttribute('pointer-events', 'none');
    handSvg.append(detail);

    const highlight = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    highlight.setAttribute('d', 'M207 60q8-30 27-34m-82 186q-18 10-18 32m152-10q10-14 20-15M119 378q0 37 25 55');
    highlight.setAttribute('fill', 'none');
    highlight.setAttribute('stroke', 'url(#finger-highlight)');
    highlight.setAttribute('stroke-width', '8');
    highlight.setAttribute('stroke-linecap', 'round');
    highlight.setAttribute('pointer-events', 'none');
    handSvg.append(highlight);
  }
}

function showSparta() {
  inside.hidden = true;
  spartaScreen.hidden = false;
  backButton.focus();
}

function showInside() {
  cover.hidden = true;
  spartaScreen.hidden = true;
  inside.hidden = false;
  spartaButton.focus();
}

function showCover() {
  inside.hidden = true;
  spartaScreen.hidden = true;
  cover.hidden = false;
  openButton.focus();
}

openButton.addEventListener('click', showInside);
spartaButton.addEventListener('click', showSparta);
backButton.addEventListener('click', showInside);
