const cover = document.getElementById('cover');
const inside = document.getElementById('inside');
const openButton = document.getElementById('open-card');
const againButton = document.getElementById('again');

function showInside() {
  cover.hidden = true;
  inside.hidden = false;
  document.getElementById('inside').focus({ preventScroll: true });
}

function showCover() {
  inside.hidden = true;
  cover.hidden = false;
  openButton.focus();
}

openButton.addEventListener('click', showInside);
againButton.addEventListener('click', showCover);
