// Interior-proven slider: native range drag (js-on disables tap zones); zones remain zero-JS fallback.
document.querySelectorAll('.ba').forEach(function(ba){ba.classList.add('js-on');
var range=ba.querySelector('input[type=range]');
function sync(v){ba.style.setProperty('--pos',v+'%');var z=ba.querySelectorAll('.z-in'),i=Math.max(0,Math.min(9,Math.round((v-5)/10)));if(z[i])z[i].checked=true;}
if(range){range.addEventListener('input',function(){sync(+range.value)});range.addEventListener('change',function(){sync(+range.value)});}
ba.querySelectorAll('.z-in').forEach(function(r){r.addEventListener('change',function(){ba.style.removeProperty('--pos');if(range)range.value=parseInt(getComputedStyle(ba).getPropertyValue('--pos'))||55;});});});
document.querySelectorAll('nav.main a').forEach(function(a){a.addEventListener('click',function(){var m=document.querySelector('.menu-toggle');if(m)m.checked=false;});});
