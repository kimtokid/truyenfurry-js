/* truyenfurry.blogspot.com — tfBoCuc.js */
(function tfBoCuc(){
var PGQ=tinhPGQ(); function tinhPGQ(){if(window.matchMedia&&matchMedia('(max-width: 767px)').matches)return 6;var g=document.querySelector('#tfQL .tfq-g'),w;if(g&&g.clientWidth)w=g.clientWidth;else{var vw=innerWidth,sd=vw>=768?Math.min(480,Math.max(300,vw*0.24))+16:0,s=document.getElementById('tfQL');w=(s&&s.clientWidth?s.clientWidth:vw-48-sd)-38}var n=window.__tfCot?window.__tfCot(w):Math.max(3,Math.min(12,Math.floor((w+12)/202)+1));window.__tfqN=n;return n*2}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rank(){var pp=document.getElementById('PopularPosts2');if(!pp||pp.querySelector('.tf-rank'))return;
function to(u,w,h){return String(u||'').replace(/\/(s|w)\d+[^\/]*\/([^\/]+)$/,'/w'+w+'-h'+h+'-c-rw/$2').replace(/=(s|w)\d+[^\/=]*$/,'=w'+w+'-h'+h+'-c-rw')}
function lay(id){var el=document.getElementById(id);if(!el)return[];var it=[].map.call(el.querySelectorAll('article'),function(a){var l=a.querySelector('a[href]'),im=a.querySelector('img');if(!l)return null;return{h:l.href,t:l.getAttribute('title')||(im&&im.alt)||l.textContent.trim(),s:im?(im.currentSrc||im.src||im.getAttribute('data-src')||''):''}}).filter(Boolean);if(id!=='PopularPosts2')el.style.display='none';return it.slice(0,9)}
var NH=[['all','Đọc nhiều nhất',lay('PopularPosts2')],['tuan','Tuần',lay('PopularPosts3')],['thang','Tháng',lay('PopularPosts4')]].filter(function(x){return x[2].length>=3});if(!NH.length)return;
function ve(it){var pod='<div class="pod">'+[1,0,2].filter(function(i){return it[i]}).map(function(i){var x=it[i];return'<a class="p p'+(i+1)+'" href="'+esc(x.h)+'" title="'+esc(x.t)+'"><span class="cv">'+(x.s?'<img src="'+esc(to(x.s,240,320))+'" alt="">':'')+'<span class="md">'+(i+1)+'</span></span><span class="t">'+esc(x.t)+'</span></a>'}).join('')+'</div>';
return pod+'<ol>'+it.slice(3).map(function(x,k){return'<li><a href="'+esc(x.h)+'" title="'+esc(x.t)+'"><span class="bn">'+(k+4)+'</span>'+(x.s?'<img src="'+esc(to(x.s,100,136))+'" alt="" loading="lazy">':'')+'<span class="t">'+esc(x.t)+'</span></a></li>'}).join('')+'</ol>'}
var cur='all';try{cur=localStorage.getItem('tfRankKh')||'all'}catch(e){}if(!NH.some(function(x){return x[0]===cur}))cur=NH[0][0];
var d=document.createElement('div');d.className='tf-rank tfB';d.innerHTML='<div class="tf-rank-h"><b>Xếp hạng</b></div>'+(NH.length>1?'<div class="tfB-tab">'+NH.map(function(x){return'<button type="button" data-k="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>':'')+'<div class="tfB-nd"></div>';
function chon(k){cur=k;var x=NH.filter(function(y){return y[0]===k})[0]||NH[0];d.querySelector('.tfB-nd').innerHTML=ve(x[2]);[].forEach.call(d.querySelectorAll('.tfB-tab button'),function(b){b.classList.toggle('on',b.getAttribute('data-k')===x[0])});try{localStorage.setItem('tfRankKh',x[0])}catch(e){}}
d.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('.tfB-tab button');if(b)chon(b.getAttribute('data-k'))});
pp.insertBefore(d,pp.firstChild);pp.classList.add('tf-rank-on');chon(cur);
var sb=document.getElementById('sidebar'),up=sb&&sb.querySelector('.tf-up');if(up)sb.appendChild(up)}
function tabs(n){var tr=document.getElementById('tf-recent');if(!tr)return;var hd=tr.querySelector('.tfr-head');if(!hd){if((n||0)<40)setTimeout(function(){tabs((n||0)+1)},250);return}
var ti=hd.querySelector('.tfr-title');if(ti)ti.textContent='Mới cập nhật';if(ti&&!hd.querySelector('.tfr-upd'))ti.insertAdjacentHTML('afterend','<span class="tfr-upd" style="font-size:11px;opacity:.6;margin-left:8px;font-weight:400;text-transform:none;letter-spacing:0">Làm mới mỗi giờ</span>');if(tr.querySelector('.tfr-tabs'))return;
var L='tat',w=document.createElement('div');w.className='tfr-tabs';w.innerHTML='<button type="button" data-l="tat" class="on">Tất cả</button><button type="button" data-l="tranh">Truyện tranh</button><button type="button" data-l="ln">Light novel</button>';hd.parentNode.insertBefore(w,hd.nextSibling);var all=hd.querySelector('.tfr-all');if(all){all.textContent='Xem tất cả';all.insertAdjacentHTML('beforeend','<span aria-hidden="true">→</span>');w.appendChild(all)}
function loc(){var g=tr.querySelector('.tfr-grid');if(!g)return;var con=0;[].forEach.call(g.querySelectorAll('.tfr-card'),function(c){var ln=!!c.querySelector('.tfr-badge.ln');var an=L==='ln'?!ln:L==='tranh'?ln:false;if(!an&&con>=(window.__tfrN||12))an=true;c.classList.toggle('tfr-an',an);if(!an)con++});var tb=g.querySelector('.tfr-trong');if(!con&&g.querySelector('.tfr-card')){if(!tb){tb=document.createElement('div');tb.className='tfr-trong';tb.textContent='Chưa có truyện nào trong mục này gần đây.';g.appendChild(tb)}}else if(tb)tb.remove()}
w.addEventListener('pointerover',function(e){if(window.__tfrThem&&e.target.closest&&e.target.closest('button[data-l="tranh"],button[data-l="ln"]'))window.__tfrThem()});w.addEventListener('click',function(e){var b=e.target.closest('button[data-l]');if(!b)return;L=b.getAttribute('data-l');if(L!=='tat'&&window.__tfrThem)window.__tfrThem();[].forEach.call(w.children,function(x){x.classList.toggle('on',x===b)});loc()});
var g=tr.querySelector('.tfr-grid');if(g&&window.MutationObserver)new MutationObserver(function(ms){if(ms.some(function(m){return[].some.call(m.addedNodes,function(x){return x.classList&&x.classList.contains('tfr-card')})}))loc()}).observe(g,{childList:true})}
function boLoc(){var tr=document.getElementById('tf-recent');if(!tr||document.getElementById('tfQL'))return;
var box=document.createElement('section');box.id='tfQL';box.className='tfq2';
box.innerHTML='<div class="tfq-h tfr-head"><div class="tfr-title">Tìm truyện theo bộ lọc</div><div class="tfq-hr"><button type="button" class="tfq-rs" hidden>Bỏ chọn</button><a class="tfq-adv" href="/p/loc-truyen.html">Bộ lọc nâng cao →</a></div></div><div class="tfq-b"><div class="tfq-wait">Đang tải bộ lọc...</div></div>';
tr.parentNode.insertBefore(box,tr.nextSibling);
var url='/feeds/posts/summary/-/Series?alt=json&max-results=150';var pr=window.tfFeedC?tfFeedC(url,6e5):fetch(url).then(function(r){return r.json()});
function cover(u){u=String(u||'');return u.replace(/\/s\d+[^\/]*\/([^\/]+)$/,'/w300-h420-c-rw/$1').replace(/=s\d+[^\/=]*$/,'=w300-h420-c-rw')}
pr.then(function(j){var es=(j.feed&&j.feed.entry)||[];if(!es.length){box.remove();return}
var NHOM=[
{k:'loai',t:'Loại',hoac:1,it:[['Furry','Furry'],['LN','Light Novel'],['Bear','Bear'],['Chubby','Chubby'],['Bara','Bara/Muscle'],['Yaoi','Yaoi'],['WN','Web Novel'],['Manga','Manga'],['Manhwa','Manhwa'],['Manhua','Manhua']]},
{k:'xx',t:'Xuất xứ',hoac:1,it:[['Trung Quốc','Trung Quốc'],['Nhật Bản','Nhật Bản'],['Nước khác','Nước khác']]},
{k:'tt',t:'Trạng thái',hoac:1,it:[['Đang Update','Đang Update'],['Hoàn Thành','Hoàn Thành'],['Trì Hoãn','Trì Hoãn'],['Sắp ra mắt','Sắp ra mắt']]}
];
var BO={'Series':1,'VN':1,'New':1,'Lên sóng':1,'NSFW':1,'Hoàn thành':1,'Tạm ngưng':1,'Đang tiến hành':1};NHOM.forEach(function(g){g.it.forEach(function(x){BO[x[0]]=1})});
var dem={},DS=es.map(function(e){var L=(e.category||[]).map(function(c){return c.term}),ten=e.title.$t;L.forEach(function(x){dem[x]=(dem[x]||0)+1});
var link=(e.link.filter(function(l){return l.rel==='alternate'})[0]||{}).href;
var tt=['Hoàn Thành','Đang Update','Trì Hoãn','Sắp ra mắt'].filter(function(x){return L.indexOf(x)>-1})[0]||'';
var loai=['LN','WN','Bear','Chubby','Bara','Yaoi','Manga','Manhwa','Manhua','Furry'].filter(function(x){return L.indexOf(x)>-1})[0]||'';
return{ten:ten,link:link,L:L,tt:tt,loai:loai,nsfw:L.indexOf('NSFW')>-1,anh:cover(e.media$thumbnail&&e.media$thumbnail.url),t:new Date((e.updated||e.published).$t).getTime()}});
var TEN={};DS.forEach(function(d){TEN[d.ten]=1});
var TL=Object.keys(dem).filter(function(x){return!BO[x]&&!TEN[x]&&!/^[A-Z#]$/.test(x)&&!/^\d/.test(x)&&!/^Ch(ương|apter)/i.test(x)}).sort(function(a,b){return dem[b]-dem[a]}).map(function(x){return[x,x]});
NHOM.push({k:'tl',t:'Thể loại',it:TL});
DS.sort(function(a,b){return b.t-a.t});
var sel={loai:{},xx:{},tt:{},tl:{}},moTL=false,hien=PGQ,TTC={'Đang Update':'s0','Hoàn Thành':'s1','Trì Hoãn':'s2','Sắp ra mắt':'s3'};
window.__tfqRe=function(){var nP=tinhPGQ();if(nP!==PGQ){var tr=Math.max(1,Math.round(hien/PGQ));PGQ=nP;hien=tr*PGQ;ve()}};
function khop(d){return NHOM.every(function(g){var v=Object.keys(sel[g.k]);if(!v.length)return true;return g.hoac?v.some(function(x){return d.L.indexOf(x)>-1}):v.every(function(x){return d.L.indexOf(x)>-1})})}
function chip(g,x,i){var n=dem[x[0]]||0;if(!n)return'';var on=sel[g.k][x[0]]?' on':'';var an=g.k==='tl'&&i>=12&&!moTL&&!on?' an':'';return'<button type="button" class="tfq-c'+on+an+'" data-k="'+g.k+'" data-v="'+esc(x[0])+'">'+(g.k==='tt'?'<i class="d '+TTC[x[0]]+'"></i>':'')+esc(x[1])+'<small>'+n+'</small></button>'}
function card(d){var st=TTC[d.tt]||'';return'<a class="tfq-card'+(d.nsfw?' nsfw':'')+'" href="'+esc(d.link)+'" title="'+esc(d.ten)+'"><span class="tfq-cv">'+(d.anh?'<img src="'+esc(d.anh)+'" alt="" loading="lazy" decoding="async">':'')+(d.loai?'<b class="tfq-lo l-'+esc(d.loai)+'">'+esc(d.loai)+'</b>':'')+(d.nsfw?'<b class="tfq-18">18+</b>':'')+(d.tt?'<b class="tfq-st '+st+'">'+esc(d.tt)+'</b>':'')+'</span><span class="tfq-t">'+esc(d.ten)+'</span></a>'}
function hash(){var p=[];Object.keys(sel).forEach(function(k){var v=Object.keys(sel[k]);if(v.length)p.push(k+'='+v.map(encodeURIComponent).join(','))});return'/p/loc-truyen.html'+(p.length?'#'+p.join('&'):'')}
function ve(){var co=Object.keys(sel).some(function(k){return Object.keys(sel[k]).length});
var kq=DS.filter(khop);
var h='<div class="tfq-f">'+NHOM.map(function(g){var cs=g.it.map(function(x,i){return chip(g,x,i)}).join('');if(!cs)return'';var du=g.k==='tl'?g.it.filter(function(x){return dem[x[0]]}).length-12:0;
return'<div class="tfq-r"><div class="tfq-l">'+g.t+(g.k==='tl'?'<small>chọn nhiều = có đủ</small>':'')+'</div><div class="tfq-cs">'+cs+(du>0?'<button type="button" class="tfq-more">'+(moTL?'Thu gọn':'+'+du+' thể loại')+'</button>':'')+'</div></div>'}).join('')+'</div>';
h+='<div class="tfq-bar"><span><b>'+kq.length+'</b> truyện'+(co?' phù hợp':'')+'</span>'+'</div>';
h+=kq.length?'<div class="tfq-g">'+kq.slice(0,hien).map(card).join('')+'</div>'+((kq.length>hien||hien>PGQ)?'<div class="tfq-ft">'+(kq.length>hien?'<button type="button" class="tfq-them">Hiện thêm '+Math.min(PGQ,kq.length-hien)+' truyện</button>':'')+(hien>PGQ?'<button type="button" class="tfq-them tfq-gon">Thu gọn ▲</button>':'')+'</div>':''):'<div class="tfq-empty">Không có truyện nào khớp tất cả lựa chọn. Thử bỏ bớt một mục nhé.</div>';
box.querySelector('.tfq-b').innerHTML=h;box.querySelector('.tfq-rs').hidden=!co;box.querySelector('.tfq-adv').href=hash()}
box.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('button');if(!b||!box.contains(b))return;
if(b.classList.contains('tfq-c')){var k=b.getAttribute('data-k'),v=b.getAttribute('data-v');if(sel[k][v])delete sel[k][v];else sel[k][v]=1;hien=PGQ;ve()}
else if(b.classList.contains('tfq-more')){moTL=!moTL;ve()}
else if(b.classList.contains('tfq-gon')){hien=PGQ;ve();var qq=document.getElementById('tfQL');if(qq)qq.scrollIntoView({block:'start',behavior:'smooth'})}else if(b.classList.contains('tfq-them')){hien+=PGQ;ve()}
else if(b.classList.contains('tfq-rs')){sel={loai:{},xx:{},tt:{},tl:{}};hien=PGQ;ve()}});
ve();
}).catch(function(){box.remove()})}
function dichBn(){if(document.getElementById('tfDichBn'))return;try{var an=+localStorage.getItem('tfDichAn')||0;if(Date.now()-an<6e5)return}catch(e){}
var up=document.querySelector('#sidebar .tf-up');if(!up)return;var mo=document.getElementById('allert-green');
var d=document.createElement('div');d.id='tfDichBn';d.className='tf-dich-bn';
d.innerHTML='<span class="ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></span><span class="tx"><b>Bạn dịch truyện?</b> Đăng ký trở thành nhà dịch truyện trên TunFur Web, đăng chương chỉ trong vài phút.</span><button type="button" class="go">Đăng ký ngay <span aria-hidden="true">↓</span></button><button type="button" class="x" aria-label="Ẩn">×</button>';
if(mo&&mo.parentNode)mo.parentNode.insertBefore(d,mo.nextSibling);else{var tr=document.getElementById('tf-recent');if(!tr)return;tr.parentNode.insertBefore(d,tr)}
d.querySelector('.go').addEventListener('click',function(){up.scrollIntoView({behavior:'smooth',block:'center'});up.classList.remove('tf-sang');void up.offsetWidth;up.classList.add('tf-sang');clearTimeout(up.__tfs);up.__tfs=setTimeout(function(){up.classList.remove('tf-sang')},4200)});
d.querySelector('.x').addEventListener('click',function(){try{localStorage.setItem('tfDichAn',Date.now())}catch(e){}d.remove()})}
function go(){if(!document.body.classList.contains('home'))return;rank();tabs(0);boLoc();dichBn()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
(function tfTaiTuan(){
var b=document.querySelector('.post-body.chapter');if(!b)return;
var ims=[].slice.call(b.querySelectorAll('img')).filter(function(i){return/^https?:/.test(i.getAttribute('src')||'')});if(ims.length<3)return;
var DONG=3,hang=[],dang={},lan={};
ims.forEach(function(i,n){var w=+i.getAttribute('data-original-width')||+i.getAttribute('width'),h=+i.getAttribute('data-original-height')||+i.getAttribute('height');if(w&&h)i.style.aspectRatio=w+'/'+h;
if(n<2||(i.complete&&i.naturalWidth))return;
i.setAttribute('data-tf-i',n);i.setAttribute('data-tf-src',i.getAttribute('src'));i.removeAttribute('src');i.removeAttribute('loading');i.classList.add('tf-cho');hang.push(n)});
if(!hang.length)return;
function el(n){return b.querySelector('img[data-tf-i="'+n+'"]')}
function loi(i,n){var d=document.createElement('div');d.className='tf-loi';d.innerHTML='<span>Ảnh này chưa tải được.</span><button type="button">Tải lại</button><a target="_blank" rel="noopener">Mở ảnh gốc</a>';d.querySelector('a').href=i.getAttribute('data-tf-src');d.querySelector('button').addEventListener('click',function(){d.remove();var x=el(n);if(x)x.classList.add('tf-cho');lan[n]=0;hang.unshift(n);tiep()});i.parentNode.insertBefore(d,i.nextSibling)}
function tiep(){while(Object.keys(dang).length<DONG&&hang.length){var n=hang.shift(),i=el(n);if(!i)continue;if(i.complete&&i.naturalWidth&&i.getAttribute('src')){i.classList.remove('tf-cho');continue}dang[n]=1;i.src=i.getAttribute('data-tf-src')}}
function xong(e,ok){var i=e.target;if(!i||i.tagName!=='IMG'||!i.hasAttribute('data-tf-i')||!i.getAttribute('src'))return;var n=i.getAttribute('data-tf-i');if(!dang[n])return;delete dang[n];
if(ok){i.classList.remove('tf-cho')}else{lan[n]=(lan[n]||0)+1;i.removeAttribute('src');if(lan[n]<=2){setTimeout(function(){hang.unshift(+n);tiep()},1200*lan[n])}else{i.classList.remove('tf-cho');loi(i,+n)}}
tiep()}
document.addEventListener('load',function(e){xong(e,true)},true);
document.addEventListener('error',function(e){xong(e,false)},true);
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var n=+e.target.getAttribute('data-tf-i'),x=hang.indexOf(n);if(x>0){hang.splice(x,1);hang.unshift(n)}})},{rootMargin:'0px 0px 1500px 0px'});hang.forEach(function(n){var i=el(n);if(i)io.observe(i)})}
tiep();
})();
(function tfTaiKhoan(){
function go(){var box=document.querySelector('.dropdownprofile .profilehiru'),im=document.getElementById('ppdata');if(!box||!im)return;
function chu(){var a=String(im.alt||'').trim();box.setAttribute('data-chu',a?a.charAt(0).toUpperCase():'');box.classList.toggle('tf-khach',!a)}
function hong(){chu();var mac=window.nullprofile||'';if(mac&&im.getAttribute('src')!==mac){im.src=mac}else{im.classList.add('tf-hong')}}
im.addEventListener('error',hong);
im.addEventListener('load',function(){if(im.naturalWidth)im.classList.remove('tf-hong')});
if(window.MutationObserver)new MutationObserver(function(){im.classList.remove('tf-hong');chu();try{if(window.firebase&&firebase.apps.length)dongBoAnh(firebase.auth().currentUser)}catch(e){}}).observe(im,{attributes:true,attributeFilter:['src','alt']});
chu();if(im.complete&&!im.naturalWidth&&im.getAttribute('src'))hong();
box.addEventListener('click',function(e){if(e.target===im)return;if(typeof window.myFunctionshowpp==='function')window.myFunctionshowpp();else{var d=document.getElementById('myDropdown');if(d)d.classList.toggle('showpp')}});
}
var xong=false;
function dongBoAnh(u){try{if(!u||!u.photoURL||/googleusercontent\.com\/a\//.test(u.photoURL)||!firebase.firestore)return;var k='tfAnhDB_'+u.uid;if(localStorage.getItem(k)===u.photoURL)return;firebase.firestore().collection('users').doc(u.uid).update({anh:String(u.photoURL).slice(0,500)}).then(function(){try{localStorage.setItem(k,u.photoURL)}catch(e){}}).catch(function(){})}catch(e){}}
function nghe(n){if(window.firebase&&firebase.apps&&firebase.apps.length&&firebase.auth){try{firebase.auth().onAuthStateChanged(function(u){xong=true;var c=document.getElementById('tfAuthCham');if(c)c.remove();dongBoAnh(u)})}catch(e){}return}if((n||0)<100)setTimeout(function(){nghe((n||0)+1)},300)}
nghe(0);
setTimeout(function(){if(xong||document.getElementById('tfAuthCham'))return;var d=document.createElement('div');d.id='tfAuthCham';
var fx='';try{fx=localStorage.getItem('tfIdbHang')==='1'?'-FX':''}catch(e){}
var ma=!window.firebase?'F0':(!firebase.apps||!firebase.apps.length)?'F1':!firebase.auth?'F2':'A0';var ver=window.firebase&&firebase.SDK_VERSION?'-v'+firebase.SDK_VERSION:'';
var ck='';try{localStorage.setItem('tf-thu','1');localStorage.removeItem('tf-thu')}catch(e){ck='-L0'}
d.innerHTML='<span>Đang kết nối tài khoản chậm hơn bình thường.<small style="display:block;color:#94a3b8;font-size:11px;margin-top:2px">Mã: '+ma+ver+ck+fx+'</small></span><button type="button" class="tl">Tải lại</button><b role="button" aria-label="Đóng">×</b>';
d.querySelector('.tl').onclick=function(){location.reload()};d.querySelector('b').onclick=function(){d.remove()};document.body.appendChild(d);
function them(x){var s=d.querySelector('small');if(s)s.textContent+=x}
function nutSua(){if(fx||ck||d.querySelector('.sua'))return;var b=document.createElement('button');b.type='button';b.className='sua';b.textContent='Sửa lỗi đăng nhập';b.onclick=function(){try{localStorage.setItem('tfIdbHang','1')}catch(e){}location.reload()};d.insertBefore(b,d.querySelector('.tl'))}
try{if(!window.indexedDB){them('-I0');nutSua()}else{var fin=false;var rq=indexedDB.open('tf-thu');rq.onerror=function(){fin=true;them('-I1');nutSua()};rq.onsuccess=function(){fin=true;try{rq.result.close()}catch(e){}};setTimeout(function(){if(!fin){them('-I9');nutSua()}},3000)}}catch(e){them('-I2');nutSua()}
},10000);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
(function tfAnhVua(){
var SEL='.tfr-cover img,.tfg-cover img,ul.grid>li img,.tf-rank li.r1 .cv img',RE=/([\/=])w\d+-h\d+-c[^\/=]*/,cache={};
try{cache=JSON.parse(localStorage.getItem('tfAnhVua')||'{}')}catch(e){}
function luu(){try{var k=Object.keys(cache);if(k.length>400)cache={};localStorage.setItem('tfAnhVua',JSON.stringify(cache))}catch(e){}}
function tile(u,cb){var k=u.replace(/^https?:\/\/[^\/]+/,'').replace(RE,'$1');if(cache[k]!==undefined)return cb(cache[k]);var i=new Image();i.onload=function(){cache[k]=Math.round(i.naturalWidth/i.naturalHeight*1000)/1000;luu();cb(cache[k])};i.onerror=function(){cb(0)};i.src=u.replace(RE,'$1w40')}
function lam(im){if(im.__tfv)return;im.__tfv=1;var u=im.getAttribute('src')||'';if(!RE.test(u))return;var box=im.parentElement;if(!box)return;
tile(u,function(r){if(!r)return;var bw=box.clientWidth||im.clientWidth,bh=box.clientHeight||im.clientHeight;var khung=bw&&bh?bw/bh:.75;if(r<=khung*1.03)return;
var goc=u.replace(RE,'$1w480');var mo=document.createElement('span');mo.className='tf-mo';mo.style.backgroundImage='url("'+goc+'")';box.insertBefore(mo,box.firstChild);box.classList.add('tf-vua-box');im.classList.add('tf-vua');im.addEventListener('load',function(){im.classList.add('tf-vua')});im.src=goc})}
function quet(){[].forEach.call(document.querySelectorAll(SEL),lam)}
function go(){quet();if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(quet,120)}).observe(document.body,{childList:true,subtree:true})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
