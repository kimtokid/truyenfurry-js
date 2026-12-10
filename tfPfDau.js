/* truyenfurry.blogspot.com — tfPfDau.js */
(function(){
var OK={mada:1,duonghan:1,samset:1,matsao:1,loctim:1,chemdo:1};
function glow(id,sd){return'<filter id="'+id+'" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="'+(sd||2.4)+'" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'}
function khung(a,b,c,f){
return'<linearGradient id="'+f+'l" x1="0" x2="1"><stop offset="0" stop-color="'+a+'"/><stop offset=".5" stop-color="'+c+'"/><stop offset="1" stop-color="'+a+'"/></linearGradient>'+
'<path d="M10 100 V76 Q10 64 22 64 H338 Q350 64 350 76 V100" fill="none" stroke="#0b0b14" stroke-width="9" stroke-linecap="round"/>'+
'<path d="M10 100 V76 Q10 64 22 64 H338 Q350 64 350 76 V100" fill="none" stroke="url(#'+f+'l)" stroke-width="4" stroke-linecap="round" filter="url(#'+f+'g)"/>'+
'<rect x="40" y="58" width="280" height="12" rx="6" fill="#0b0b14" stroke="'+b+'" stroke-width="1.5"/>'}
var KANA='アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
var VE={
mada:function(){var h='',i,j;for(i=0;i<13;i++){var x=30+i*25,n=2+((i*7)%4);h+='<g class="d-cot" style="animation-delay:-'+(i*.37).toFixed(2)+'s">';for(j=0;j<n;j++)h+='<text x="'+x+'" y="'+(54-j*13)+'" opacity="'+(1-j*.22).toFixed(2)+'">'+KANA.charAt((i*5+j*11)%KANA.length)+'</text>';h+='</g>'}
return'<defs>'+glow('mdg')+'</defs>'+khung('#7f1d1d','#ef4444','#fca5a5','md')+'<g class="d-kana" fill="#ff3b3b" font-size="12" font-weight="700" text-anchor="middle" filter="url(#mdg)">'+h+'</g>'+
'<g class="d-tam" filter="url(#mdg)"><polygon points="180,22 204,40 196,66 164,66 156,40" fill="#1a0507" stroke="#ef4444" stroke-width="2.5"/><text x="180" y="54" fill="#fecaca" font-size="20" font-weight="800" text-anchor="middle">ア</text></g>'+
'<rect class="d-quet" x="12" y="20" width="336" height="3" fill="#fca5a5" opacity=".5"/>'},
duonghan:function(){var h='',i;for(i=-6;i<=6;i++){if(!i)continue;var bx=180+i*22,tx=180+i*27,ty=58-(44-Math.abs(i)*5);h+='<polygon class="d-luoi" style="animation-delay:'+(Math.abs(i)*.12).toFixed(2)+'s" points="'+(bx-5)+',62 '+(bx+5)+',62 '+tx+','+ty+'" fill="url(#dhb)"/>'}
return'<defs>'+glow('dhg',2.8)+'<linearGradient id="dhb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7f1d1d"/><stop offset=".6" stop-color="#f43f5e"/><stop offset="1" stop-color="#fff1f2"/></linearGradient></defs>'+khung('#881337','#f43f5e','#fda4af','dh')+
'<g filter="url(#dhg)">'+h+'</g><g class="d-xoay" filter="url(#dhg)"><circle cx="180" cy="40" r="24" fill="#16030a" stroke="#f43f5e" stroke-width="3" stroke-dasharray="10 6"/><circle cx="180" cy="40" r="16" fill="none" stroke="#c026d3" stroke-width="2.5" stroke-dasharray="4 5"/></g><circle class="d-tim" cx="180" cy="40" r="7" fill="#fff1f2" filter="url(#dhg)"/>'},
samset:function(){
var H=[26,38,30,46,36,52,40,32,44,28,22],W=332/H.length,may=function(k){var p='M14 74',x=14;for(var i=0;i<H.length;i++){var h=H[(i+k)%H.length];x+=W;p+=' A'+(W*.5+.4).toFixed(1)+' '+h+' 0 0 1 '+x.toFixed(1)+' '+(72-(i%2)*4)}return p+' L346 80 L14 80 Z'};
var set=function(d,x,y,dl){return'<path class="d-set" style="animation-delay:'+dl+'s" d="M'+x+' '+y+d+'" fill="none" stroke="#eef2ff" stroke-width="2.4" stroke-linejoin="bevel" stroke-linecap="round" filter="url(#ssg)"/>'};
return'<defs>'+glow('ssg',2.6)+'<filter id="ssb" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="5"/></filter><mask id="ssk" maskUnits="userSpaceOnUse" x="0" y="-40" width="360" height="160"><path d="'+may(2)+'" fill="#fff" filter="url(#ssb)"/></mask></defs>'+
'<g mask="url(#ssk)"><image class="d-anh" href="https://lh3.googleusercontent.com/d/1Fv44M3R0dLXtfANuQaiJLxi0mZSu1puC" x="-40" y="-262" width="440" height="782" preserveAspectRatio="xMidYMid slice"/></g>'+
set(' l7 -12 l-6 -2 l9 -16 l-5 -1 l8 -13',100,46,.15)+set(' l-6 -11 l5 -1 l-7 -15 l4 0 l-5 -12',262,44,1.75);
},
matsao:function(){var sao=function(x,y,s,d){return'<path class="d-sao" style="animation-delay:'+d+'s;transform-origin:'+x+'px '+y+'px" d="M'+x+' '+(y-s)+' Q'+(x+s*.18)+' '+(y-s*.18)+' '+(x+s)+' '+y+' Q'+(x+s*.18)+' '+(y+s*.18)+' '+x+' '+(y+s)+' Q'+(x-s*.18)+' '+(y+s*.18)+' '+(x-s)+' '+y+' Q'+(x-s*.18)+' '+(y-s*.18)+' '+x+' '+(y-s)+'Z" fill="#fff"/>'};
return'<defs>'+glow('msg',3)+'</defs>'+khung('#831843','#ec4899','#fbcfe8','ms')+
'<path class="d-chem" d="M18 62 L44 40 L52 50 L84 28 L92 42 L128 20 L140 36 L170 14 L182 32 L214 12 L226 30 L262 18 L270 34 L306 26 L314 42 L342 36" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="miter" filter="url(#msg)"/>'+
'<path d="M18 62 L44 40 L52 50 L84 28 L92 42 L128 20 L140 36 L170 14 L182 32 L214 12 L226 30 L262 18 L270 34 L306 26 L314 42 L342 36" fill="none" stroke="#ec4899" stroke-width="2" opacity=".9"/>'+
'<g filter="url(#msg)"><circle cx="126" cy="44" r="11" fill="#db2777"/><circle cx="234" cy="40" r="11" fill="#db2777"/>'+sao(126,44,12,0)+sao(234,40,12,.7)+sao(70,20,5,1.1)+sao(296,14,6,.4)+sao(180,6,4,1.6)+'</g>'},
loctim:function(){var P=[[14,80],[24,46],[34,66],[50,20],[62,60],[80,34],[94,62],[114,8],[128,58],[148,30],[162,62],[180,2],[196,58],[214,26],[228,62],[248,10],[262,58],[280,32],[294,62],[312,18],[326,60],[340,40],[346,80]],d='M'+P[0].join(' ');for(var i=1;i<P.length;i++){var a=P[i-1],c=P[i];d+=' Q'+((a[0]+c[0])/2+(i%2?-4:4))+' '+Math.min(a[1],c[1])+' '+c[0]+' '+c[1]}d+=' Z';var tan='';[[40,70,0],[96,64,.6],[150,70,1.2],[204,66,.3],[258,70,.9],[312,66,1.5],[124,60,1.8],[232,62,2.1]].forEach(function(q){tan+='<circle class="d-tan" style="animation-delay:'+q[2]+'s" cx="'+q[0]+'" cy="'+q[1]+'" r="2.2" fill="#f5d0fe"/>'});return'<defs>'+glow('ltg',2.6)+'<filter id="ltb" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="3.5"/></filter><mask id="ltk" maskUnits="userSpaceOnUse" x="0" y="-40" width="360" height="160"><path class="d-lua" d="'+d+'" fill="#fff" filter="url(#ltb)"/></mask></defs><g mask="url(#ltk)"><image class="d-anh" href="https://lh3.googleusercontent.com/d/1qTMmF2RtFyHCBoMgTCEB3kH7OTvQCEwf=rw" x="-20" y="-300" width="400" height="720" preserveAspectRatio="xMidYMid slice"/></g><g filter="url(#ltg)">'+tan+'</g>'},
chemdo:function(){var d='M4 86',x;for(x=4;x<=356;x+=16){d+=' Q'+(x+8)+' '+(x%32?80:92)+' '+(x+16)+' 86'}var tl='';for(var i=0;i<26;i++){var sx=8+i*13.5,sy=78-(i*37%22),L=8+(i*53%14);tl+='<path class="d-tl" style="animation-delay:'+((i*0.37)%1.4).toFixed(2)+'s" d="M'+sx.toFixed(1)+' '+sy+' l'+(L*0.45).toFixed(1)+' -'+L+'" stroke="'+(i%3?'#fb923c':'#fde68a')+'" stroke-width="'+(i%4?1.6:2.4)+'" stroke-linecap="round"/>'}var hoa='';[[46,6,0],[118,14,1.6],[196,4,.8],[262,16,2.6],[318,8,3.4],[160,22,3.9]].forEach(function(p){hoa+='<g transform="translate('+p[0]+' '+p[1]+')"><path class="d-ad" style="animation-delay:'+p[2]+'s" d="M0 -5.5 C2.6 -6.2 5.6 -2.6 3.2 1.2 C2 3.4 0.8 4.6 0 5.6 C-0.8 4.6 -2 3.4 -3.2 1.2 C-5.6 -2.6 -2.6 -6.2 0 -5.5 Z M0 -5.5 L0 -3.4" fill="#f9a8d4" stroke="#fbcfe8" stroke-width=".6"/></g>'});return'<defs>'+glow('cdg2',3)+'<linearGradient id="cdd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dc2626"/><stop offset=".5" stop-color="#f97316"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs><g filter="url(#cdg2)"><path class="d-dai" d="'+d+'" fill="none" stroke="url(#cdd)" stroke-width="5" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#fde68a" stroke-width="1.4" stroke-linecap="round" opacity=".9"/>'+tl+'</g><g filter="url(#cdg2)">'+hoa+'</g>'}
};
window.tfPfDauSvg=function(k){return VE[k]?'<svg viewBox="0 0 360 104" preserveAspectRatio="xMidYMax meet">'+VE[k]()+'</svg>':''};
var TAT=false;
function gan(){
if(TAT){[].forEach.call(document.querySelectorAll('.pf-dau'),function(x){x.parentNode.classList.remove('co-dau');x.remove()});return}
var v=document.querySelector('#tfNd .tfnv.ndc'),L=document.querySelector('.pf-lop');if(!v||!L)return;
var bat=/\btt6\b/.test(v.className)&&!/\btat6\b/.test(v.className),m=v.className.match(/\bkn-([a-z]+)\b/),k=bat?(m&&OK[m[1]]?m[1]:'mada'):'';
var cu=L.querySelector(':scope>.pf-dau');
if(!k){if(cu)cu.remove();L.classList.remove('co-dau');return}
if(cu&&cu.getAttribute('data-k')===k)return;
if(cu)cu.remove();
var d=document.createElement('div');d.className='pf-dau dau-'+k;d.setAttribute('data-k',k);d.setAttribute('aria-hidden','true');
d.innerHTML='<svg viewBox="0 0 360 104" preserveAspectRatio="xMidYMax meet">'+VE[k]()+'</svg>';
L.appendChild(d);L.classList.add('co-dau');
}
var hen=0;/\/p\/nguoi-dang/.test(location.pathname)&&new MutationObserver(function(){var nv=document.querySelector('#tfNd .tfnv');if(nv&&!nv.__dau){nv.__dau=1;try{gan()}catch(e){}}clearTimeout(hen);hen=setTimeout(gan,200)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});setTimeout(gan,500);
})();
