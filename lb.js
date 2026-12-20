/* visor ampliado compartido: botones .map[data-n] sobre window.ALL */
{
document.body.insertAdjacentHTML('beforeend',`<div id="lb" role="dialog" aria-modal="true" aria-label="Mapa ampliado"><div class="bar"><button id="prev" aria-label="Anterior">‹</button><span id="lbt"></span><span><button id="next" aria-label="Siguiente">›</button><button id="close" aria-label="Cerrar">×</button></span></div><div class="stage" id="stage"><img id="lbi" alt=""></div></div>`);
const all=window.ALL;
const lb=document.getElementById('lb'),img=document.getElementById('lbi'),t=document.getElementById('lbt');
let cur=0,last=null;
const show=n=>{cur=(n+all.length)%all.length;const m=all[cur];img.src=`${m[0]}.jpg`;img.alt=m[1];t.textContent=m[1];lb.classList.remove('zoom')};
document.addEventListener('click',e=>{const b=e.target.closest('button.map');if(b){last=b;show(+b.dataset.n);lb.classList.add('on');document.getElementById('close').focus()}});
const close=()=>{lb.classList.remove('on');last&&last.focus()};
document.getElementById('close').onclick=close;
document.getElementById('prev').onclick=()=>show(cur-1);
document.getElementById('next').onclick=()=>show(cur+1);
img.onclick=()=>lb.classList.toggle('zoom');
document.getElementById('stage').onclick=e=>{if(e.target.id==='stage')close()};
document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
}
