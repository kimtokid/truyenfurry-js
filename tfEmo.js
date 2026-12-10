/* truyenfurry.blogspot.com — tfEmo.js */
(function(){
var D=null,CH=[],K='tfEmoV1',CSSD=false,RE=/:([a-z0-9_]{1,24}):/gi,HANG={},KHT=['Mọi người','Đồng','Bạc','Vàng','Bạch kim','Kim cương','Huyền thoại'];
var API='https://script.google.com/macros/s/AKfycbztf_0UGxp5DR9rt9MBSeaReNX6qdORzbW6ZTUfTcBW2hCud7G5c7ztvnVwcXIV5ukp/exec';
function sach(k){return String(k).toLowerCase().replace(/[^a-z0-9_]/g,'')}
function kh(k){return(D&&D[k]&&+D[k].k)||0}
function tai(cb){
if(D){if(cb)cb();return}
CH.push(cb);if(CH.length>1)return;
var c=null;try{c=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
if(c&&c.d&&Date.now()-c.t<36e5){D=c.d;xong();return}
(function lay(n){
if(!(window.firebase&&firebase.apps&&firebase.apps.length&&firebase.firestore)){if((n||0)<40)setTimeout(function(){lay((n||0)+1)},500);else{D=(c&&c.d)||{};xong()}return}
var db=firebase.firestore();
function full(ver,ds){ds=ds&&ds.length?ds:['ds'];Promise.all(ds.map(function(id){return db.collection('emote').doc(id).get()})).then(function(ss){D={};ss.forEach(function(s){var e=(s.exists&&s.data().e)||{};Object.keys(e).forEach(function(k){D[k]=e[k]})});luuLS(K,{t:Date.now(),v:ver||0,d:D});xong()}).catch(function(){D=(c&&c.d)||{};xong()})}
db.collection('emote').doc('ver').get().then(function(s){var ver=(s.exists&&+s.data().v)||0;if(c&&c.d&&ver&&c.v===ver){c.t=Date.now();D=c.d;luuLS(K,c);xong()}else full(ver,s.exists&&s.data().ds)}).catch(function(){full(0)});
})(0);
}
function luuLS(k,o){var s=JSON.stringify(o);try{localStorage.setItem(k,s)}catch(e){try{Object.keys(localStorage).forEach(function(x){if(x.indexOf('tfF:')===0)localStorage.removeItem(x)});localStorage.setItem(k,s)}catch(e2){}}}
function xong(){css();var c=CH;CH=[];c.forEach(function(f){try{if(f)f()}catch(e){}});ap(document)}
function css(){
if(CSSD)return;CSSD=true;var s='';
Object.keys(D).forEach(function(k){var e=D[k]||{},n=Math.max(1,+e.n||1),d=e.d||[],tong=0,i;
for(i=0;i<n;i++)tong+=Math.max(20,+d[i]||100);
var kf='',t=0;
for(i=0;i<n;i++){kf+=(t/tong*100).toFixed(3)+'%{background-position:'+(n>1?(i/(n-1)*100).toFixed(4):0)+'% 0}';t+=Math.max(20,+d[i]||100)}
kf+='100%{background-position:'+(n>1?100:0)+'% 0}';
var c='tfe-'+sach(k);
s+='.'+c+'{background-image:url("'+String(e.i||'').replace(/"/g,'')+'");background-size:'+(n*100)+'% 100%;'+(n>1?'animation:'+c+' '+tong+'ms step-end infinite':'')+'}@keyframes '+c+'{'+kf+'}';
});
var st=document.createElement('style');st.id='tfEmoCss';st.textContent=s;document.head.appendChild(st);
}
function veChu(sp){if(sp.parentNode)sp.parentNode.replaceChild(document.createTextNode(':'+sp.getAttribute('data-e')+':'),sp)}
function ap(goc){
if(!D)return;
[].forEach.call((goc||document).querySelectorAll('.tfemo[data-e]:not([data-ok])'),function(sp){
var k=sach(sp.getAttribute('data-e'));
if(!D[k]){veChu(sp);return}
var can=kh(k);
if(can>0){var it=sp.closest&&sp.closest('[data-u]'),u=it&&it.getAttribute('data-u');
if(!u){veChu(sp);return}
if(!(u in HANG)){sp.classList.add('cho');if(!sp._h)sp._h=setTimeout(function(){if(!sp.getAttribute('data-ok'))veChu(sp)},12000);return}
if(HANG[u]<can){veChu(sp);return}}
sp.classList.remove('cho');sp.classList.add('tfe-'+k);sp.setAttribute('data-ok','1');
});
}
window.tfEmoHang=function(u,t){if(!u)return;HANG[u]=+t||0;ap(document)};
window.tfEmo=function(h){
var s=String(h||'');if(!RE.test(s))return s;RE.lastIndex=0;
var chiEmo=s.replace(RE,'').replace(/<br>|\s/g,'')==='',dem=(s.match(RE)||[]).length;
var out=s.replace(RE,function(m,k){return'<span class="tfemo'+(chiEmo&&dem<=3?' to':'')+'" data-e="'+sach(k)+'" title=":'+sach(k)+':" role="img" aria-label="'+sach(k)+'"></span>'});
setTimeout(function(){tai(function(){ap(document)})},0);
return out;
};
window.tfEmoTai=tai;
var TOI=null;
function hangToi(cb){
var u=window.firebase&&firebase.auth&&firebase.auth().currentUser;if(!u){cb(0);return}
if(TOI&&TOI.u===u.uid&&Date.now()-TOI.t<6e5){cb(TOI.h);return}
try{var c=JSON.parse(localStorage.getItem('tfEmoH_'+u.uid)||'null');if(c&&Date.now()-c.t<6e5){TOI={u:u.uid,h:c.h,t:c.t};cb(c.h);return}}catch(e){}
fetch(API+'?f=hh&u='+encodeURIComponent(u.uid)).then(function(r){return r.json()}).then(function(o){var h=(o&&o[u.uid]&&+o[u.uid].t)||0;TOI={u:u.uid,h:h,t:Date.now()};try{localStorage.setItem('tfEmoH_'+u.uid,JSON.stringify({t:TOI.t,h:h}))}catch(e){}HANG[u.uid]=h;cb(h)}).catch(function(){cb(0)});
}
window.tfEmoGan=function(btn,ta){
if(!btn||!ta)return;
btn.addEventListener('click',function(ev){
ev.preventDefault();
var cu=document.getElementById('tfEmoPk');if(cu){cu.parentNode.removeChild(cu);return}
var pk=document.createElement('div');pk.id='tfEmoPk';pk.className='tfemo-pk';pk.innerHTML='<div class="tfemo-pk-tab"></div><div class="tfemo-pk-ls">Đang tải…</div>';
btn.parentNode.parentNode.appendChild(pk);
tai(function(){hangToi(function(h){
var ls=pk.querySelector('.tfemo-pk-ls'),tab=pk.querySelector('.tfemo-pk-tab'),ks=Object.keys(D).sort();
if(!ks.length){ls.textContent='Chưa có emote nào.';return}
var mo=ks.filter(function(k){return kh(k)<=h}),khoa=ks.filter(function(k){return kh(k)>h}).sort(function(a,b){return kh(a)-kh(b)||(a<b?-1:1)});
tab.innerHTML='<button type="button" data-g="mo">Đã mở khoá <small>'+mo.length+'</small></button>'+(khoa.length?'<button type="button" data-g="khoa" class="khoa">\uD83D\uDD12 Bị khoá <small>'+khoa.length+'</small></button>':'');
function ve(g){[].forEach.call(tab.children,function(b){b.classList.toggle('on',b.getAttribute('data-g')===g)});
if(g==='mo')ls.innerHTML=mo.length?mo.map(function(k){return'<button type="button" data-k="'+k+'" title=":'+k+':"><span class="tfemo to tfe-'+k+'" data-ok="1"></span></button>'}).join(''):'<div class="tfemo-pk-khoa">Chưa mở khoá emote nào.</div>';
else ls.innerHTML='<div class="tfemo-pk-khoa">Đạt huy hiệu thành tựu đủ rank để mở khoá các emote này.</div>'+khoa.map(function(k){var r=kh(k);return'<button type="button" class="bk" disabled title=":'+k+': - cần rank '+KHT[r]+'"><span class="tfemo to tfe-'+k+'" data-ok="1"></span><span class="tfemo-pk-rank r'+r+'">'+KHT[r]+'</span></button>'}).join('');
}
ve(mo.length||!khoa.length?'mo':'khoa');
tab.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-g]');if(b)ve(b.getAttribute('data-g'))});
ls.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-k]');if(!b||b.disabled)return;
var t=':'+b.getAttribute('data-k')+': ',a=ta.selectionStart||ta.value.length,z=ta.selectionEnd||a;
if(ta.value.length+t.length>(+ta.maxLength>0?+ta.maxLength:1000))return;
ta.value=ta.value.slice(0,a)+t+ta.value.slice(z);ta.focus();ta.selectionStart=ta.selectionEnd=a+t.length;
try{ta.dispatchEvent(new Event('input',{bubbles:true}))}catch(er){}
});
})});
setTimeout(function(){document.addEventListener('click',function dong(e){if(!pk.contains(e.target)&&e.target!==btn&&!btn.contains(e.target)){if(pk.parentNode)pk.parentNode.removeChild(pk);document.removeEventListener('click',dong)}})},0);
});
};
window.tfEmoXoaCache=function(){try{localStorage.removeItem(K)}catch(e){}};
})();
