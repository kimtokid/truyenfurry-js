/* truyenfurry.blogspot.com — tfRecent.js */
(function start(){
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);return;}
if(!document.body.classList.contains('home'))return;
var SO_TRUYEN=window.innerWidth>=1700?14:12;
var blog1=document.getElementById('Blog1');
if(!blog1||!document.getElementById('main')||document.getElementById('tf-recent'))return;
function skeleton(n){
var one='<div class="tfr-card"><div class="tfr-cover tfr-sk"></div>'+
'<div class="tfr-sk tfr-line"></div><div class="tfr-sk tfr-line short"></div>'+
'<div class="tfr-sk tfr-line ch"></div><div class="tfr-sk tfr-line ch"></div></div>';
return new Array(n+1).join(one);
}
var box=document.createElement('section');
box.id='tf-recent';
box.innerHTML='<div class="tfr-head"><div class="tfr-title">Cập nhật gần đây</div>'+
'<a class="tfr-all" href="/search/label/Series">Xem tất cả \u203a</a></div>'+
'<div class="tfr-grid">'+skeleton((window.matchMedia&&(matchMedia('(max-width: 767px)').matches||matchMedia('(min-width: 1201px) and (max-width: 1599px)').matches))?6:8) +'</div>';
var mainSec=document.getElementById('main');
var grid0=mainSec&&mainSec.parentElement;
if(grid0&&!document.getElementById('tf-chap-row')){
var row=document.createElement('div');
row.id='tf-chap-row';
grid0.insertBefore(row,grid0.firstChild);
row.appendChild(blog1);
}
mainSec.insertBefore(box,mainSec.firstChild);
function fixChapterNames(){
[].forEach.call(blog1.querySelectorAll('.carousel__item a.ch'),function(a){
var t=(a.closest('.carousel__item').querySelector('a[title]')||{}).title||'';
var m=t.match(/Ch(?:ương|apter)\s*([\d.]+)\s*$/i);
if(m&&a.textContent!=='Chương '+m[1])a.textContent='Chương '+m[1];
});
}
function sharpImages(){
[].forEach.call(blog1.querySelectorAll('.carousel__item > a:first-of-type img'),function(i){
var s=i.getAttribute('src')||'';
var n=s.replace(/\/(?:s|w)\d+[^\/]*\/([^\/]*)$/,'/w320-h448-c-rw/$1').replace(/=(?:s|w)\d+[^\/=]*$/,'=w320-h448-c-rw');
if(n!==s&&s.indexOf('w320-h448-c-rw')<0)i.setAttribute('src',n);
});
}
var SO_CHUONG=30;
function limitChapters(){
var list=blog1.querySelector('.carousel__content');
if(!list)return;
var items=list.querySelectorAll('.carousel__item');
for(var i=items.length-1;i>=SO_CHUONG;i--)items[i].remove();
var n=Math.min(items.length,SO_CHUONG);
var link=blog1.querySelector('.carousel a.link');
if(link){
var tn=[].filter.call(link.childNodes,function(x){return x.nodeType===3&&/\d/.test(x.nodeValue);})[0];
var txt='\n'+n+' Chương Mới\n';
if(tn&&tn.nodeValue!==txt)tn.nodeValue=txt;
}
}
function fixCarousel(){limitChapters();fixChapterNames();sharpImages();}
fixCarousel();setTimeout(fixCarousel,1500);
if(window.MutationObserver){
var busy=false;
new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){fixCarousel();busy=false;},200);})
.observe(blog1,{childList:true,subtree:true});
}
var grid=box.querySelector('.tfr-grid');var daVe=false;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function base(name){return name.replace(/\s*VOL\.?\s*\d+\s*$/i,'').trim();}
function vol(name){var m=name.match(/VOL\.?\s*(\d+)\s*$/i);return m?parseInt(m[1],10):null;}
function link(e){var l=(e.link||[]).filter(function(x){return x.rel==='alternate';})[0];return l?l.href:'#';}
function labels(e){return(e.category||[]).map(function(c){return c.term;});}
function cover(e){
var t=e.media$thumbnail&&e.media$thumbnail.url;
if(!t)return'';
return t.replace(/\/s\d+(-c)?\//,'/w300-h400-c/').replace(/=s\d+(-c)?$/,'=w300-h400-c');
}
function ago(d){
var s=(Date.now()-new Date(d).getTime())/1000;
if(s<3600)return Math.max(1,Math.floor(s/60))+' phút';
if(s<86400)return Math.floor(s/3600)+' giờ';
if(s<2592000)return Math.floor(s/86400)+' ngày';
if(s<31536000)return Math.floor(s/2592000)+' tháng';
return Math.floor(s/31536000)+' năm';
}
function feed(path){var pre=window.__tfPre&&window.__tfPre[path];if(pre){delete window.__tfPre[path];return pre.catch(function(){return fetch(path).then(function(r){return r.json();});}).then(function(j){return j.feed.entry||[];});}return fetch(path).then(function(r){return r.json();}).then(function(j){return j.feed.entry||[];});}
var CACHE_KEY='tfRecent_v4_'+SO_TRUYEN,cached=null;
try{cached=JSON.parse(localStorage.getItem(CACHE_KEY)||'null');}catch(e){}
if(cached&&cached.g&&cached.g.length&&Date.now()-cached.t<3600000){render(cached.g);var tuCache=true; window.__tfrThem=function(){if(window.__tfrThem.d)return;window.__tfrThem.d=1;tai();};}
function chap(start){return feed('/feeds/posts/summary/-/Ch%C6%B0%C6%A1ng?alt=json&max-results=150&start-index='+start);}
function tai(){Promise.all([feed('/feeds/posts/summary/-/Series?alt=json&max-results=150'),chap(1),chap(151).catch(function(){return[]}),chap(301).catch(function(){return[]})]).then(function(res){
var seriesEntries=res[0],first=res[1];
var series={},seriesByBase={};
seriesEntries.forEach(function(e){
var name=e.title.$t.trim();
var info={name:name,url:link(e),img:cover(e),labels:labels(e)};
series[name]=info;
var b=base(name);
if(!seriesByBase[b]||(vol(name)||0)>(vol(seriesByBase[b].name)||0))seriesByBase[b]=info;
});
var groups=[],byKey={};
function add(entries){
entries.forEach(function(e){
var lb=labels(e);
var sname=lb.filter(function(l){return series[l];})[0];
if(!sname)return;
var key=sname;
var g=byKey[key];
if(!g){
if(groups.length>=80)return;
g=byKey[key]={key:key,info:series[sname],cover:seriesByBase[key]||series[sname],chs:[]};
groups.push(g);
}
if(g.chs.length<8){
var m=e.title.$t.match(/Ch(?:ương|apter)?\.?\s*([\d.]+)/i);
var v=null;
var txt=(v?'Vol '+v+' \u00b7 ':'')+(m?'Ch. '+m[1]:(e.title.$t.replace(sname,'').trim()||e.title.$t));
g.chs.push({txt:txt,url:link(e),t:e.published.$t});
}
});
}
add(first);add(res[2]||[]);add(res[3]||[]);
function du(){var a=0,b=0;groups.forEach(function(g){if(g.cover.labels.concat(g.info.labels).indexOf('LN')>-1)a++;else b++;});return a>=SO_TRUYEN&&b>=SO_TRUYEN;}
if(du()||!first.length)return{g:groups,du:1};
var step=first.length,K0=3,CAN=8;
function themTrang(k){if(groups.length>=CAN||k>5||step<150)return Promise.resolve(k);return chap(1+k*step).then(function(p){add(p);render(groups);return p.length<step?99:themTrang(k+1)}).catch(function(){return k})}
window.__tfrThem=function(){if(window.__tfrThem.d)return;window.__tfrThem.d=1;var more=[];for(var k=K0;k<K0+5;k++)more.push(chap(1+k*step).catch(function(){return[];}));Promise.all(more).then(function(pages){pages.forEach(add);render(groups);try{localStorage.setItem(CACHE_KEY,JSON.stringify({t:Date.now(),g:groups}))}catch(e){}})};
if(groups.length)render(groups);return themTrang(3).then(function(k){K0=k;return{g:groups,du:0,k:k};});
}).then(function(r){
render(r.g);
if(tuCache&&window.__tfrThem&&!window.__tfrThem.d){window.__tfrThem();}if(r.du||r.k>1)try{localStorage.setItem(CACHE_KEY,JSON.stringify({t:Date.now(),g:r.g}));}catch(e){}
}).catch(function(){if(!tuCache)box.remove();});}
if(!tuCache)tai();
function tfChKey(t){var m=/ch(?:\u01b0\u01a1ng|apter|\.)\s*(\d+(?:[.,]\d+)?)/i.exec(String(t));if(!m)return null;var n=parseFloat(m[1].replace(',','.'));var p=/(?:ph\u1ea7n|part)\s*(\d+)/i.exec(t);if(p)n+=(+p[1])/1000;return n}
function tfSortCh(arr,title){var ks=arr.map(function(x){return tfChKey(title(x))});var r=arr.map(function(x,i){var k=ks[i];if(k==null){var j=i+1;while(j<arr.length&&ks[j]==null)j++;k=(j<arr.length?ks[j]:0)+0.0005}return{x:x,k:k,i:i}});r.sort(function(a,b){return b.k-a.k||a.i-b.i});return r.map(function(o){return o.x})}
function render(groups){
if(!groups.length){box.remove();return;}
if(window.__tfrGiu&&groups.length<window.__tfrGiu)return;window.__tfrGiu=groups.length;setTimeout(function(){var on=document.querySelector('#tf-recent button[data-l].on');if(on&&on.getAttribute('data-l')!=='tat')on.click()},0);
grid.classList.toggle('tfr-in',!daVe);daVe=true;window.__tfrN=window.__tfrFit?window.__tfrFit():((matchMedia('(max-width: 767px)').matches||matchMedia('(min-width: 1201px) and (max-width: 1599px)').matches)?6:8);
grid.innerHTML=groups.map(function(g,idx){
g.chs=tfSortCh(g.chs,function(c){return c.txt}).slice(0,2);
var lb=g.cover.labels.concat(g.info.labels);
var STT=['Đang Update','Hoàn Thành','Trì Hoãn','Sắp ra mắt'],stt=STT.filter(function(x){return lb.indexOf(x)>-1})[0]||'';var stb=stt?'<span class="tfr-st s'+STT.indexOf(stt)+'">'+stt+'</span>':'';
var nsfw=lb.indexOf('NSFW')>-1;
var type=lb.indexOf('LN')>-1?'<span class="tfr-badge ln">LN</span>':(lb.indexOf('Furry')>-1?'<span class="tfr-badge">Furry</span>':'');
return'<div class="tfr-card'+(idx>=window.__tfrN?' tfr-an':'')+'" style="animation-delay:'+(idx*40)+'ms">'+
'<a class="tfr-cover tfr-sk'+(nsfw?' tfr-nsfw':'')+'" href="'+esc(g.info.url)+'" title="'+esc(g.key)+'">'+
(g.cover.img?'<img loading="lazy" onload="this.className=\'ok\';this.parentNode.classList.remove(\'tfr-sk\')" onerror="this.className=\'ok\'" src="'+esc(g.cover.img)+'" alt="'+esc(g.key)+'"/>':'')+type+stb+
(nsfw?'<span class="tfr-badge n18">18+</span>':'')+
'</a>'+
'<a class="tfr-name" href="'+esc(g.info.url)+'">'+esc(g.key)+'</a>'+
g.chs.map(function(c){return'<a class="tfr-ch" href="'+esc(c.url)+'"><span>'+esc(c.txt)+'</span><span>'+ago(c.t)+'</span></a>';}).join('')+
'</div>';
}).join('');
}
})();
