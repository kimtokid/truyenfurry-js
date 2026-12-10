/* truyenfurry.blogspot.com — tfBinhLuan.js */
(function tfBinhLuan(){
var DAI=1000,CHO=15000;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ago(t){if(!t)return'vừa xong';var s=(Date.now()-t)/1e3;if(s<60)return'vừa xong';if(s<3600)return Math.round(s/60)+' phút trước';if(s<86400)return Math.round(s/3600)+' giờ trước';if(s<2592000)return Math.round(s/86400)+' ngày trước';var d=new Date(t);return('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear()}
function vaiCls(v){return{Admin:'ad',Staff:'st',Modder:'md',Member:'mb'}[v]||''}
function start(){
var cm=document.getElementById('comments');if(!cm||document.getElementById('tfBL'))return;
if(/^\/p\//.test(location.pathname)){cm.style.display='none';return}
if(!window.firebase||!firebase.apps||!firebase.apps.length||!firebase.firestore)return setTimeout(start,300);
var db=firebase.firestore(),au=firebase.auth(),P=location.pathname;
var h2=cm.previousElementSibling&&/^H\d$/.test(cm.previousElementSibling.tagName)?cm.previousElementSibling:null;
var cuCount=cm.querySelectorAll('.comment-thread li.comment, .comment-thread .comment').length;
var box=document.createElement('div');box.id='tfBL';
box.innerHTML='<div class="bl-form" id="blForm"></div><div class="bl-list" id="blList"><div class="bl-empty">Đang tải bình luận...</div></div>'+'';
cm.parentNode.insertBefore(box,cm);
cm.classList.add('bl-cu');cm.style.display='none';
var ME=null,HS=null,DS=[],traLoi=null,last=0;
var HHC={},HHT=['','Đồng','Bạc','Vàng','Bạch kim','Kim cương','Huyền thoại'];
function hhVe(u){var h=HHC[u];if(h&&(h.ten||h.anh))[].forEach.call(document.querySelectorAll('#blList .bl-it[data-u="'+u+'"]'),function(it){if(h.tt&&window.tfDecoGan){var av0=it.querySelector('.bl-av');if(av0&&!av0.querySelector('.tfdeco'))tfDecoGan(av0,h.tt)}if(h.avd&&window.tfAvDongLay){tfAvDongLay(u,+h.avd>1?+h.avd:0).then(function(dd){var a1=it.querySelector('.bl-av');if(dd&&a1)tfAvDongDat(a1,dd,'bl'+u)})}if(h.ten){var b=it.querySelector('.bl-hd > b');if(b){var t=b.querySelector('a')||b;if(t.textContent!==h.ten)t.textContent=h.ten}}if(h.anh&&/^https:\/\//.test(h.anh)){var av=it.querySelector('.bl-av');if(av){av.style.backgroundImage='url("'+h.anh.replace(/"/g,'')+'")';if(!av.children.length)av.textContent=''}}});if(h&&h.pub&&/^[0-9a-f]{16}$/.test(h.k||''))[].forEach.call(document.querySelectorAll('#blList .bl-it[data-u="'+u+'"] .bl-hd > b'),function(b){if(b.querySelector('a'))return;var a=document.createElement('a');a.href='/p/nguoi-dang.html#'+h.k;a.className='bl-nlink';a.title='Xem trang cá nhân';a.textContent=b.textContent;b.textContent='';b.appendChild(a)});if(!h||!h.t)return;[].forEach.call(document.querySelectorAll('#blList .bl-it[data-u="'+u+'"] .bl-hd'),function(hd){if(hd.querySelector('.bl-hh'))return;var s=document.createElement('span');s.className='bl-hh t'+h.t;s.textContent='★ '+(HHT[h.t]||'');s.title='Huy hiệu thành tựu: '+(h.n||HHT[h.t]);var b=hd.querySelector('.bl-vai')||hd.querySelector('b');b.insertAdjacentElement('afterend',s)})}
function hhGan(){var us={};DS.forEach(function(c){if(c.uid)us[c.uid]=1});var can=[];Object.keys(us).forEach(function(u){if(u in HHC){if(HHC[u]!==null&&window.tfEmoHang)tfEmoHang(u,(HHC[u]&&HHC[u].t)||0);if(HHC[u])hhVe(u);return}HHC[u]=null;can.push(u)});if(can.length)fetch('https://script.google.com/macros/s/AKfycbztf_0UGxp5DR9rt9MBSeaReNX6qdORzbW6ZTUfTcBW2hCud7G5c7ztvnVwcXIV5ukp/exec?f=hh&u='+can.join(',')).then(function(r){return r.json()}).then(function(o){can.forEach(function(u){HHC[u]=(o&&o[u])||0;if(window.tfEmoHang)tfEmoHang(u,(HHC[u]&&HHC[u].t)||0);if(HHC[u])hhVe(u)})}).catch(function(){can.forEach(function(u){HHC[u]=0;if(window.tfEmoHang)tfEmoHang(u,0)})})}
function demTieuDe(){if(h2)h2.textContent='BÌNH LUẬN'+(DS.length?' ['+DS.length+(HET?'':'+')+']':'')}
function av(anh,ten){return anh?'<span class="bl-av" style="background-image:url(&quot;'+esc(anh)+'&quot;)"></span>':'<span class="bl-av">'+esc((ten||'?').trim().charAt(0).toUpperCase())+'</span>'}
function form(){
var f=document.getElementById('blForm');
if(!ME){f.innerHTML='<div class="bl-login"><span>Đăng nhập để bình luận.</span><a href="/p/dang-nhap.html">Đăng nhập</a></div>';return}
if(!HS||!HS.username){f.innerHTML='<div class="bl-login"><span>Hãy đặt <b>Tên người dùng</b> ở trang Hồ sơ trước khi bình luận.</span><a href="/p/nguoi-dang.html#toi">Mở Hồ sơ</a></div>';return}
f.innerHTML=(traLoi?'<div class="bl-rep">Đang trả lời <b>'+esc(traLoi.ten)+'</b> <button type="button" id="blHuy">Huỷ</button></div>':'')+'<div class="bl-row">'+av((HS&&HS.anh)||'',HS.username)+'<div class="bl-in"><textarea id="blTxt" maxlength="'+DAI+'" rows="2" placeholder="'+(traLoi?'Viết câu trả lời...':'Viết bình luận với tên '+esc(HS.username)+'... (không spoil nhé)')+'"></textarea><div class="bl-ft"><span id="blDem">0/'+DAI+'</span><span class="bl-msg" id="blMsg"></span><button type="button" id="blEmo" class="bl-emo-btn" title="Chèn emote" aria-label="Chèn emote"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg></button><button type="button" id="blGui">Gửi</button></div></div></div>';
try{if(window.tfEmoGan)tfEmoGan(document.getElementById('blEmo'),document.getElementById('blTxt'))}catch(eE){}var t=document.getElementById('blTxt');
t.addEventListener('input',function(){document.getElementById('blDem').textContent=t.value.length+'/'+DAI;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,240)+'px'});
t.addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();gui()}});
document.getElementById('blGui').addEventListener('click',gui);
var h=document.getElementById('blHuy');if(h)h.addEventListener('click',function(){traLoi=null;form()});
if(traLoi)t.focus();
}
function msg(s){var m=document.getElementById('blMsg');if(m)m.textContent=s||''}
function gui(){
var t=document.getElementById('blTxt'),b=document.getElementById('blGui');var nd=t.value.replace(/\s+$/,'').replace(/^\s+/,'');
if(!nd){msg('Bạn chưa viết gì.');return}
if(Date.now()-last<CHO){msg('Chờ vài giây rồi gửi tiếp nhé.');return}
b.disabled=true;msg('');
var d={p:P,uid:ME.uid,ten:HS.username,anh:String((HS&&HS.anh)||'').slice(0,500),vai:HS.role||'User',nd:nd.slice(0,DAI),t:firebase.firestore.FieldValue.serverTimestamp(),cha:traLoi?traLoi.id:null};
(function(){var FV=firebase.firestore.FieldValue,cr=db.collection('bldem').doc(ME.uid),ref=db.collection('binhluan').doc();function gui(datLai,co){var bt=db.batch();bt.set(ref,d);if(datLai||!co)bt.set(cr,{n:1,t0:FV.serverTimestamp()});else bt.update(cr,{n:FV.increment(1)});return bt.commit()}return cr.get().then(function(c){return gui(false,c.exists).catch(function(er){if(!c.exists)throw er;return gui(true,true).catch(function(e2){if((+(c.data()||{}).n||0)>=30)throw{code:'quota-bl'};throw e2})})}).then(function(){return ref})})().then(function(ref){try{window.tfBaoBL&&window.tfBaoBL(d,ref.id,d.cha?((traLoi?traLoi.uid:'')||(DS.filter(function(x){return x.id===d.cha})[0]||{}).uid):'')}catch(e){}last=Date.now();DS.push({id:ref.id,p:P,uid:d.uid,ten:d.ten,anh:d.anh,vai:d.vai,nd:d.nd,cha:d.cha,tt:Date.now()});if(d.cha)MO[d.cha]=1;traLoi=null;form();ve()}).catch(function(e){b.disabled=false;if(e&&e.code==='quota-bl'){msg('Bạn bình luận hơi nhanh: mỗi giờ tối đa 30 bình luận. Nghỉ chút rồi quay lại nhé.');return}if(!/permission/i.test(e&&e.code||e&&e.message||'')){msg('Không gửi được, thử lại nhé.');return} firebase.firestore().collection('cauhinh').doc('phanh').get().then(function(s){msg(s.exists&&s.data().bl?'Bình luận đang tạm khoá trong ít phút do web đang bị spam. Bạn thử lại sau nhé.':'Không gửi được: tài khoản chưa xác minh email hoặc tên trong Hồ sơ vừa đổi, hãy tải lại trang.')}).catch(function(){msg('Không gửi được, thử lại nhé.')})});
}
function nhac(c,rep){var nd=String(c.nd||'');if(!rep||nd.charAt(0)!=='@')return{ten:'',nd:nd};var best='';DS.forEach(function(x){if(x.id===c.id)return;if(x.id!==c.cha){if(x.cha!==c.cha)return}var t=String(x.ten||'');if(t.length>best.length){if(nd.indexOf('@'+t)===0){var k=nd.charAt(t.length+1);if(k===''||/\s/.test(k))best=t}}});if(!best)return{ten:'',nd:nd};var con=nd.slice(best.length+1).replace(/^\s+/,'');if(!con)return{ten:'',nd:nd};return{ten:best,nd:con}}
function item(c,rep){
var nh=nhac(c,rep);var xoa=ME&&(c.uid===ME.uid||(HS&&(HS.role==='Admin'||HS.role==='Staff')));
var vc=vaiCls(c.vai);
return'<div class="bl-it'+(rep?' rep':'')+'" data-id="'+esc(c.id)+'" data-u="'+esc(c.uid||'')+'">'+av(c.anh,c.ten)+'<div class="bl-bd"><div class="bl-hd"><b>'+esc(c.ten)+'</b>'+(vc?'<span class="bl-vai '+vc+'">'+esc(window.tfVaiTen?tfVaiTen(c.vai):c.vai)+'</span>':'')+(nh.ten?'<span class="bl-toi">▸ <b>'+esc(nh.ten)+'</b></span>':'')+'<span class="bl-tm">'+ago(c.tt)+'</span></div><div class="bl-nd">'+(window.tfEmo?tfEmo(esc(nh.nd).replace(/\n/g,'<br>')):esc(nh.nd).replace(/\n/g,'<br>'))+'</div><div class="bl-ac">'+(ME?'<button type="button" data-a="rep">Trả lời</button>':'')+(xoa?'<button type="button" data-a="del">Xoá</button>':'')+'</div></div></div>';
}
function ve(){
setTimeout(hhGan,0);var L=document.getElementById('blList');demTieuDe();
if(!DS.length){L.innerHTML='<div class="bl-empty">Chưa có bình luận nào. Hãy là người đầu tiên!</div>';return}
var goc=DS.filter(function(c){return!c.cha}).sort(function(a,b){return b.tt-a.tt}),con={};
DS.forEach(function(c){if(c.cha)(con[c.cha]=con[c.cha]||[]).push(c)});
var HB=(String(location.hash||'').match(/^#bl-(.+)$/)||[])[1]||''; L.innerHTML=goc.map(function(c){var r=(con[c.id]||[]).sort(function(a,b){return a.tt-b.tt});var mo=MO[c.id]||GAP>=r.length||r.some(function(x){return x.id===HB});var hien=mo?r:r.slice(0,GAP);return'<div class="bl-th">'+item(c,false)+(r.length?'<div class="bl-reps">'+hien.map(function(x){return item(x,true)}).join('')+(mo?'':'<button type="button" class="bl-xt" data-xt="'+esc(c.id)+'">Xem thêm '+(r.length-GAP)+' câu trả lời</button>')+'</div>':'')+'</div>'}).join('')+(HET?'':'<div class="bl-them-o"><button type="button" class="bl-them" id="blThem">Xem thêm bình luận</button></div>');
}
document.getElementById('blList').addEventListener('click',function(e){
if(e.target.closest&&e.target.closest('#blThem')){tai();return}
var xt=e.target.closest('button[data-xt]');if(xt){MO[xt.getAttribute('data-xt')]=1;ve();return}var b=e.target.closest('button[data-a]');if(!b)return;var it=b.closest('.bl-it'),id=it.getAttribute('data-id');var c=DS.filter(function(x){return x.id===id})[0];if(!c)return;
if(b.getAttribute('data-a')==='rep'){ traLoi={id:c.cha||c.id,ten:c.ten,uid:c.uid||''};form();if(c.cha){var tx=document.getElementById('blTxt');if(tx){if(!tx.value)tx.value='@'+c.ten+' '}}document.getElementById('blForm').scrollIntoView({block:'nearest',behavior:'smooth'})}
else{if(!b.classList.contains('ok')){b.classList.add('ok');b.textContent='Bấm lần nữa để xoá';setTimeout(function(){b.classList.remove('ok');b.textContent='Xoá'},4000);return}b.disabled=true;var ids=[id].concat(DS.filter(function(x){return x.cha===id}).map(function(x){return x.id}));Promise.all(ids.map(function(x){return db.collection('binhluan').doc(x).delete().catch(function(){})})).then(function(){DS=DS.filter(function(x){return ids.indexOf(x.id)<0});ve()})}
});
var MO={},GAP=3,TR=5,CUR=null,HET=false,DANG=false;
function nap(s){var moi=0;s.forEach(function(d){if(DS.some(function(x){return x.id===d.id}))return;var x=d.data();x.id=d.id;x.tt=x.t&&x.t.toMillis?x.t.toMillis():Date.now();if(!x.cha)moi++;DS.push(x)});return moi}
function taiHet(){HET=true;db.collection('binhluan').where('p','==',P).limit(500).get().then(function(s){DS=[];nap(s);DANG=false;ve()}).catch(function(){DANG=false;document.getElementById('blList').innerHTML='<div class="bl-empty">Không tải được bình luận.</div>'})}
function tai(){if(DANG||HET)return;DANG=true;var nb=document.getElementById('blThem');if(nb){nb.disabled=true;nb.textContent='Đang tải...'}
var q=db.collection('binhluan').where('p','==',P).orderBy('t','desc').limit(TR);if(CUR)q=q.startAfter(CUR);
q.get().then(function(s){var moi=nap(s);if(s.docs.length)CUR=s.docs[s.docs.length-1];if(s.docs.length<TR)HET=true;DANG=false;if(!HET&&!moi)return tai();ve()}).catch(function(er){if(er&&er.code==='failed-precondition'&&!CUR){taiHet();return}DANG=false;if(DS.length)ve();else document.getElementById('blList').innerHTML='<div class="bl-empty">Không tải được bình luận.</div>'})}
au.onAuthStateChanged(function(u){ME=u;HS=null;if(!u){form();ve();return}db.collection('users').doc(u.uid).get().then(function(d){HS=d.exists?d.data():{}}).catch(function(){HS={}}).then(function(){form();ve()})});
tai();
}
function lazy(){var c0=document.getElementById('comments');
(function(){var dr=document.getElementById('BIzIXe82RX');if(!c0||!dr||!dr.contains(c0))return;var nut=[].filter.call(document.querySelectorAll('[data-drawer-show="BIzIXe82RX"]'),function(x){return/B\u00ecnh Lu\u1eadn/i.test(x.textContent)})[0];var w=nut&&nut.parentElement;if(!w)return;var sc=c0.parentElement;sc.classList.add('bl-noi');w.parentNode.insertBefore(sc,w);w.style.display='none';document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-drawer-show="BIzIXe82RX"],[data-drawer-target="BIzIXe82RX"],[data-drawer-toggle="BIzIXe82RX"]');if(!t)return;e.preventDefault();e.stopPropagation();sc.scrollIntoView({behavior:'smooth',block:'start'})},true)})();
if(!c0||/#bl-/.test(location.hash))return start();if(!/\/p\//.test(location.pathname))c0.style.display='none';var s0=document.createElement('div');s0.style.height='1px';c0.parentNode.insertBefore(s0,c0);var xong=false;function kt(){if(xong)return;if(s0.getBoundingClientRect().top<innerHeight+1200){xong=true;removeEventListener('scroll',kt);removeEventListener('resize',kt);s0.remove();start()}}addEventListener('scroll',kt,{passive:true});addEventListener('resize',kt); function ktNgan(){if(document.documentElement.scrollHeight<=innerHeight+50)kt()}if(document.readyState==='complete')setTimeout(ktNgan,800);else addEventListener('load',function(){setTimeout(ktNgan,800)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',lazy);else lazy();
})();
