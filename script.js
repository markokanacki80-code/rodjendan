const cover=document.getElementById('cover');
const inside=document.getElementById('inside');
const spartaScreen=document.getElementById('sparta-screen');
const openButton=document.getElementById('open-card');
const spartaButton=document.getElementById('sparta');
const backButton=document.getElementById('back');

function showSparta(){inside.hidden=true;spartaScreen.hidden=false;spartaScreen.focus({preventScroll:true});}
function showInside(){cover.hidden=true;spartaScreen.hidden=true;inside.hidden=false;inside.focus({preventScroll:true});}
function showCover(){inside.hidden=true;spartaScreen.hidden=true;cover.hidden=false;openButton.focus();}

openButton.addEventListener('click',showInside);
spartaButton.addEventListener('click',showSparta);
backButton.addEventListener('click',showInside);
