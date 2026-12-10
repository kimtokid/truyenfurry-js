/* truyenfurry.blogspot.com — tfPfx.js */
window.tfPfCanh={};
(function(){
var G={mada:['1dnfwNiE7C8GnYDs6TRlH8AAvWFCK2sl5','mada'],duonghan:['1stbS1EWpraHuennBDoFpklIH8jzlFkfv','ham'],samset:['1Fv44M3R0dLXtfANuQaiJLxi0mZSu1puC','sam'],matsao:['1QUbg31LAAxs1STaBpOYBAiyT5valxijl','mat'],loctim:['1qTMmF2RtFyHCBoMgTCEB3kH7OTvQCEwf=rw','tim'],chemdo:['1E44ruOnPfgn91GIzDsdGRvGisyx_zRd1=rw','chem']};
function src(k){return'https://lh3.googleusercontent.com/d/'+G[k][0]}
function anh(k){var g=G[k];if(!g)return'';return'<div class="pf-gw doc">'+(g[1]==='mada'?'<i class="pf-gif pf-mada" style="background-image:url('+src(k)+')"></i>':'<img class="pf-gif pf-'+g[1]+'" alt="" src="'+src(k)+'">')+'</div>'}
window.tfPfAnh=anh;
Object.keys(G).forEach(function(k){window.tfPfCanh[k]=function(){return anh(k)}});
var n=0,t=setInterval(function(){var v=document.querySelector('#tfNd .tfnv');var k=v&&(v.className.match(/\bkn-([a-z]+)/)||[])[1];if(k&&G[k]){new Image().src=src(k);clearInterval(t)}if(++n>40)clearInterval(t)},250);
})();
(function(){
var P={bacuc:['#34d399','#22d3ee','#a78bfa','sao'],hoanghon:['#fb923c','#f43f5e','#fde68a','nang'],anhdao:['#f9a8d4','#f472b6','#fff1f7','canh'],daiduong:['#38bdf8','#0ea5e9','#99f6e4','bot'],thienha:['#a78bfa','#6366f1','#f0abfc','sao'],khoi:['#e2e8f0','#94a3b8','#cbd5e1','khoi'],neon:['#22d3ee','#f472b6','#a3e635','sao'],vanbai:['#f87171','#ef4444','#fde68a','sao'],trangxanh:['#93c5fd','#3b82f6','#e0f2fe','sao'],sakura:['#f9a8d4','#f472b6','#fff1f7','canh'],mada:['#ef4444','#b91c1c','#fca5a5','sao'],duonghan:['#f43f5e','#a855f7','#fda4af','sao'],samset:['#818cf8','#3b82f6','#c4b5fd','sao'],matsao:['#ec4899','#a855f7','#fbcfe8','sao'],loctim:['#a855f7','#7c3aed','#e9d5ff','sao'],chemdo:['#ef4444','#f97316','#fecaca','sao']};
function r(a,b){return a+Math.random()*(b-a)}
function canh(k){return''}
function host(){var nd=document.getElementById('tfNd');if(!nd||!nd.parentNode)return null;var h=nd.parentNode;if(getComputedStyle(h).position==='static')h.style.position='relative';return h}
function lop(){var h=host();if(!h)return null;var w=h.querySelector(':scope>.pf-lop');if(!w){w=document.createElement('div');w.className='pf-lop';w.setAttribute('aria-hidden','true');h.appendChild(w);requestAnimationFrame(dat)}return w}
function dat(){var W=document.querySelector('.pf-lop');if(!W)return;var L=document.querySelector('#tfNd .tfnv.ndc>.ndc-l');if(!L||!W.firstChild){W.style.display='none';W.__k=''}else{var a=L.getBoundingClientRect(),b=W.parentNode.getBoundingClientRect(),k=[(a.left-b.left).toFixed(1),(a.top-b.top).toFixed(1),a.width.toFixed(1),a.height.toFixed(1)].join(',');if(W.__k!==k){W.__k=k;W.style.display='';var z=W.parentNode.currentCSSZoom||parseFloat(getComputedStyle(document.documentElement).zoom)||1;W.style.left=((a.left-b.left)/z).toFixed(1)+'px';W.style.top=((a.top-b.top)/z).toFixed(1)+'px';W.style.width=(a.width/z).toFixed(1)+'px';W.style.height=(a.height/z).toFixed(1)+'px';W.style.borderRadius=getComputedStyle(L).borderTopLeftRadius}}requestAnimationFrame(dat)}
function chay(L,k){var o=L.querySelector(':scope>.pf-o');if(o)o.remove();o=document.createElement('div');o.className='pf-o pf-'+k;var c=P[k]||P.bacuc;o.style.cssText='--c1:'+c[0]+';--c2:'+c[1]+';--c3:'+c[2];o.innerHTML=(window.tfPfCanh&&tfPfCanh[k]?tfPfCanh[k]():canh(k));L.appendChild(o);setTimeout(function(){o.remove()},4400)}
function dung(){var v=document.querySelector('#tfNd .tfnv.ndc'),L=v&&v.querySelector(':scope>.ndc-l');if(!L)return;
var bat=/\btt6\b/.test(v.className)&&!/\btat6\b/.test(v.className),m=v.className.match(/\bkn-([a-z]+)\b/),k=m&&{mada:1,duonghan:1,samset:1,matsao:1,loctim:1,chemdo:1}[m[1]]?m[1]:'mada';
var cu=L.getAttribute('data-pf')||'';var moi=bat?k:'';if(cu===moi)return;L.setAttribute('data-pf',moi);
var W=lop();if(!W)return;var cr=null;L.classList.toggle('pf-co',!!moi);v.classList.toggle('pf-bat',!!moi);if(!moi){W.innerHTML='';W.removeAttribute('data-pf');return}
var c=P[k]||P.bacuc;L.style.setProperty('--c1',c[0]);L.style.setProperty('--c2',c[1]);L.style.setProperty('--c3',c[2]);
W.style.setProperty('--c1',c[0]);W.style.setProperty('--c2',c[1]);W.style.setProperty('--c3',c[2]);if(W.getAttribute('data-pf')!==moi){[].forEach.call(W.querySelectorAll('.pf-crown'),function(x){x.remove()});cr=document.createElement('div');cr.className='pf-crown';cr.innerHTML='<svg viewBox="0 0 200 40" preserveAspectRatio="none"><defs><linearGradient id="pfg" x1="0" x2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".5" stop-color="'+c[2]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><path d="M0 34 Q100 -4 200 34" stroke="url(#pfg)" stroke-width="3" fill="none"/><path d="M14 30 Q100 4 186 30" stroke="url(#pfg)" stroke-width="1.2" fill="none" opacity=".6"/></svg><b class="s1">✦</b><b class="s2">✦</b><b class="s3">✦</b>';W.insertBefore(cr,W.firstChild);W.setAttribute('data-pf',moi)}
if(!window.__pfDa&&!matchMedia('(prefers-reduced-motion: reduce)').matches){window.__pfDa=1;chay(W,k)}
var cv=L.querySelector('#ndCover'),lan=0;if(cv&&!cv.__pf){cv.__pf=1;cv.addEventListener('mouseenter',function(){var t=Date.now();if(t-lan<5000)return;lan=t;var kk=L.getAttribute('data-pf');if(kk)chay(W,kk)})}}
var hen=0;/\/p\/nguoi-dang/.test(location.pathname)&&new MutationObserver(function(){clearTimeout(hen);hen=setTimeout(dung,200)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
setTimeout(dung,400);
})();
