/* truyenfurry.blogspot.com — tfAvSync.js */
(function(){
var API='https://script.google.com/macros/s/AKfycbztf_0UGxp5DR9rt9MBSeaReNX6qdORzbW6ZTUfTcBW2hCud7G5c7ztvnVwcXIV5ukp/exec',MEM={},CHO={},HANG={u:[],k:[]},hen=0;
function lay(loai,id){var key=loai+':'+id;if(key in MEM)return Promise.resolve(MEM[key]);
try{var c=JSON.parse(localStorage.getItem('tfHH_'+key)||'null');if(c&&Date.now()-c.t<6e5){MEM[key]=c.h;return Promise.resolve(c.h)}}catch(e){}
if(!CHO[key])CHO[key]=new Promise(function(ok){HANG[loai].push({id:id,ok:ok});clearTimeout(hen);hen=setTimeout(gui,80)});return CHO[key]}
function gui(){['u','k'].forEach(function(loai){var ds=HANG[loai];HANG[loai]=[];for(var i=0;i<ds.length;i+=50)(function(p){var ids=p.map(function(x){return x.id});fetch(API+'?f='+(loai==='u'?'hh&u=':'hhk&k=')+ids.join(',')).then(function(r){return r.json()}).then(function(o){p.forEach(function(x){var h=(o&&o[x.id])||0;MEM[loai+':'+x.id]=h;try{localStorage.setItem('tfHH_'+loai+':'+x.id,JSON.stringify({t:Date.now(),h:h}))}catch(e){}x.ok(h)})}).catch(function(){p.forEach(function(x){x.ok(0)})})})(ds.slice(i,i+50))})}
window.tfHHLay=lay;
function phu(img,cls){var p=img.parentNode;if(getComputedStyle(p).position==='static')p.style.position='relative';if(cls==='tfdeco-img'&&getComputedStyle(p).overflow!=='visible')p.style.overflow='visible';var ov=p.querySelector(':scope>.'+cls);if(!ov){ov=document.createElement('span');ov.className=cls;p.appendChild(ov)}ov.style.cssText='position:absolute;pointer-events:none;border-radius:50%;z-index:3;overflow:visible;left:'+img.offsetLeft+'px;top:'+img.offsetTop+'px;width:'+img.offsetWidth+'px;height:'+img.offsetHeight+'px';return ov}
window.tfAvTrangTri=function(el,h,uid){if(!el||!h)return;var u=uid||h.u;
if(h.tt&&window.tfDecoGan){var t=el.tagName==='IMG'?phu(el,'tfdeco-img'):el;if(!t.querySelector(':scope>.tfdeco'))tfDecoGan(t,h.tt)}
if(h.avd&&u&&window.tfAvDongLay&&window.tfAvDongDat){tfAvDongLay(u,+h.avd>1?+h.avd:0).then(function(d){if(!d)return;var im=el.tagName==='IMG'?el:el.querySelector(':scope>img');tfAvDongDat(im&&im.offsetWidth?im:el,d,'s'+u)})}};
function khoa(href){var m=/nguoi-dang\.html[?#](?:k=)?([0-9a-f]{16})/.exec(href||'');return m&&m[1]}
function can(el,h){return h&&((h.tt&&!el.querySelector(':scope>.tfdeco,:scope>.tfdeco-img'))||(h.avd&&!el.querySelector(':scope>.tfavd,:scope>.tfavd-img')))}
function gan(el,k){lay('k',k).then(function(h){if(el.isConnected&&can(el,h))tfAvTrangTri(el,h)})}
function quet(){
[].forEach.call(document.querySelectorAll('a[href*="nguoi-dang.html"]'),function(a){var k=khoa(a.getAttribute('href'));if(!k)return;var av=a.querySelector('.av,.tfc-av,.nd-av');if(av)gan(av,k)});
var ca=document.getElementById('tfcAv'),nl=document.getElementById('tfcNl'),k2=nl&&khoa(nl.getAttribute('href'));if(ca&&k2)gan(ca,k2);
if(k2&&!NHAN){NHAN=1;lay('k',k2).then(nhanChuong).catch(function(){})}
if(TOI)[].forEach.call(document.querySelectorAll('#blForm .bl-av'),function(el){lay('u',TOI).then(function(h){if(el.isConnected&&can(el,h))tfAvTrangTri(el,h,TOI)})});
}
var TOI='';
var NHAN=0;
function nhanChuong(h){if(!h||!h.nc||document.getElementById('tfNhan'))return;var tb=document.getElementById('tfBody'),host=tb&&tb.parentNode;if(!host||!host.parentNode){host=document.querySelector('.tfc-end');}if(!host||!host.parentNode)return;var d=document.createElement('div');d.id='tfNhan';d.setAttribute('style','margin:0 0 18px;padding:12px 14px;border-radius:12px;border-left:3px solid #f5c542;background:rgba(245,197,66,.08);font-size:15px;line-height:1.55');var b=document.createElement('b');b.setAttribute('style','display:block;font-size:12px;color:#f5c542;margin-bottom:4px;letter-spacing:.3px');b.textContent='Lời nhắn từ '+(h.ten||'nhà dịch');var p=document.createElement('div');p.textContent=h.nc;d.appendChild(b);d.appendChild(p);host.parentNode.insertBefore(d,host)}
var hq=0;function henQuet(){clearTimeout(hq);hq=setTimeout(quet,300)}
function bat(){try{var bay=Date.now();Object.keys(localStorage).forEach(function(x){if(x.indexOf('tfF:')!==0)return;var m=/^\{"t":(\d+)/.exec((localStorage.getItem(x)||'').slice(0,40));if(!m||bay-(+m[1])>432e5)localStorage.removeItem(x)})}catch(e){}quet();try{new MutationObserver(henQuet).observe(document.body,{childList:true,subtree:true})}catch(e){}
(function cho(n){if(window.firebase&&firebase.apps&&firebase.apps.length&&firebase.auth){firebase.auth().onAuthStateChanged(function(u){TOI=u?u.uid:'';if(!u)return;henQuet();lay('u',u.uid).then(function(h){if(!h||!h.tt)return;var f=function(){var im=document.getElementById('ppdata');if(im&&im.offsetWidth)tfAvTrangTri(im,{tt:h.tt},u.uid)};f();setTimeout(f,1500);setTimeout(f,4000)})})}else if(n<40)setTimeout(function(){cho(n+1)},400)})(0)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bat);else bat();
})();
