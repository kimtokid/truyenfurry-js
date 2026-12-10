/* truyenfurry.blogspot.com — tfKhoaCh.js */
(function tfKhoaCh(){
var ph=document.querySelector('.post-body .tf-khoa[data-kid]');if(!ph)return;
var API='https://script.google.com/macros/s/AKfycbztf_0UGxp5DR9rt9MBSeaReNX6qdORzbW6ZTUfTcBW2hCud7G5c7ztvnVwcXIV5ukp/exec';
var kid=ph.getAttribute('data-kid'),so=+ph.getAttribute('data-so')||0,K='',chay=false;
var by=document.querySelector('.tf-by'),ten=(by&&by.getAttribute('data-ten'))||'nhà dịch';
if(!document.getElementById('tfkCss')){var st=document.createElement('style');st.id='tfkCss';st.textContent=
'.tfk-card{max-width:520px;margin:28px auto;padding:30px 24px 22px;border:1px solid rgba(148,163,184,.22);border-radius:18px;background:#1b1e2e;color:#e2e8f0;text-align:center;font-family:inherit;line-height:1.55;box-shadow:0 10px 30px rgba(0,0,0,.25)}'+
'.tfk-ic{width:48px;height:48px;margin:0 auto 14px;border-radius:50%;background:#2a2e44;display:flex;align-items:center;justify-content:center}'+
'.tfk-card h3{margin:0 0 14px;font-size:21px;font-weight:700;color:#fff}'+
'.tfk-card p{margin:0 0 12px;font-size:14.5px;color:#a8b0c4}.tfk-card p b{color:#e2e8f0}'+
'.tfk-b{border:0;border-radius:999px;background:#facc15;color:#111827;font-weight:700;font-size:14.5px;padding:10px 20px;cursor:pointer;font-family:inherit}.tfk-b:hover{background:#eab308}.tfk-b:disabled{opacity:.6;cursor:default}'+
'.tfk-hr{height:1px;background:rgba(148,163,184,.18);margin:20px 0 16px}'+
'.tfk-b2{border:0;border-radius:8px;background:#262a3d;color:#e2e8f0;font-size:14px;padding:9px 16px;cursor:pointer;font-family:inherit}.tfk-b2:hover{background:#30354d}'+
'.tfk-m{margin-top:10px;font-size:13px;color:#fca5a5;min-height:1em}';
document.head.appendChild(st)}
var IC='<div class="tfk-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function card(h){ph.style.minHeight='';ph.innerHTML='<div class="tfk-card">'+IC+h+'</div>'}
function ngay(ms){var d=new Date(ms);function p(n){return(n<10?'0':'')+n}return p(d.getHours())+':'+p(d.getMinutes())+' '+p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()}
function au(){try{return window.firebase&&firebase.auth?firebase.auth():null}catch(e){return null}}
function goi(fn,args){var a=au(),u=a&&a.currentUser;return(u?u.getIdToken():Promise.resolve('')).then(function(t){return fetch(API,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({idToken:t||'',fn:fn,args:args})})}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw new Error((j&&j.err)||'Lỗi máy chủ');return j.data})}
function uidK(){try{return localStorage.getItem('tfKUid')||''}catch(e){return''}}
function layK(id){try{var c=JSON.parse(localStorage.getItem('tfK_'+id)||'null');if(c&&c.u===uidK()&&Date.now()-c.t<2592e5){if(c.k){var s=JSON.parse(localStorage.getItem('tfFlw')||'null');if(s&&s.uid===c.u&&s.m&&!s.m[c.k]&&c.u){localStorage.removeItem('tfK_'+id);return''}}return c.h}}catch(e){}return''}
function luuK(id,h,k){var o=JSON.stringify({u:uidK(),t:Date.now(),h:h,k:k||''});try{localStorage.setItem('tfK_'+id,o)}catch(e){try{Object.keys(localStorage).forEach(function(x){if(x.indexOf('tfK_')===0)localStorage.removeItem(x)});localStorage.setItem('tfK_'+id,o)}catch(e2){}}}
function chen(h){var w=document.createElement('div');w.innerHTML=h;var p=ph.parentNode;while(w.firstChild)p.insertBefore(w.firstChild,ph);p.removeChild(ph);try{if(window.tfTaiTuan)window.tfTaiTuan()}catch(e){}}
var daTruoc=false;function truoc(){if(daTruoc)return;daTruoc=true;var a=document.querySelector('a[rel="next"]');if(!a||!a.href)return;setTimeout(function(){fetch(a.href,{credentials:'omit'}).then(function(r){return r.text()}).then(function(h){var m=h.match(/class="tf-khoa" data-kid="([0-9a-f]{20})"/);if(!m||layK(m[1]))return;return goi('khoaChuong',[m[1]]).then(function(d){if(d&&d.mo&&d.html)luuK(m[1],d.html,d.k)})}).catch(function(){})},1500)}
function oDn(){var ml=+ph.getAttribute('data-mo')||0;card('<h3>Chương bị khoá</h3><p>Đăng nhập và theo dõi <b>'+esc(ten)+'</b> để mở khoá.</p>'+(ml?'<p>Chương sẽ mở cho mọi người lúc <b>'+ngay(ml)+'</b>.</p>':'')+'<button type="button" class="tfk-b" data-a="dn">Đăng nhập</button><div class="tfk-hr"></div><button type="button" class="tfk-b2" data-a="ds">Tất cả chương</button><div class="tfk-m"></div>')}
var lang=false,tuNho=null;
var lai=false;function mo(){if(!ph.parentNode)return;if(chay){lai=true;return}var ch=layK(kid);if(ch){tuNho=uidK();chen(ch);truoc();return}chay=true;if(lang)lang=false;else card('<h3>Chương bị khoá</h3><p>Đăng nhập và theo dõi <b>'+esc(ten)+'</b> để mở khoá.</p><p style="margin:0;font-size:13px;color:#94a3b8">Đang kiểm tra…</p>');
goi('khoaChuong',[kid]).then(function(d){chay=false;if(lai){lai=false;return mo()}
if(d.mo){luuK(kid,d.html,d.k);truoc();var w=document.createElement('div');w.innerHTML=d.html;var p=ph.parentNode;while(w.firstChild)p.insertBefore(w.firstChild,ph);p.removeChild(ph);try{if(window.tfTaiTuan)window.tfTaiTuan()}catch(e){}return}
K=d.k||'';var dn=d.can==='dangnhap';
card('<h3>Chương bị khoá</h3><p>'+(dn?'Đăng nhập và theo dõi':'Theo dõi')+' <b>'+esc(ten)+'</b> để mở khoá.</p>'+(d.moLuc?'<p>Chương sẽ mở cho mọi người lúc <b>'+ngay(d.moLuc)+'</b>.</p>':'')+
(dn?'<button type="button" class="tfk-b" data-a="dn">Đăng nhập</button>':'<button type="button" class="tfk-b" data-a="td">Theo dõi '+esc(ten)+'</button>')+
'<div class="tfk-hr"></div><button type="button" class="tfk-b2" data-a="ds">Tất cả chương</button><div class="tfk-m"></div>')
}).catch(function(e){chay=false;card('<p>Không mở được chương: '+esc(e&&e.message)+'</p><button type="button" class="tfk-b" data-a="lai">Thử lại</button>')})}
ph.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var x=b.getAttribute('data-a'),m=ph.querySelector('.tfk-m');
if(x==='dn'){var l=document.getElementById('loginLink');if(l)l.click();else location.href='/p/dang-nhap.html';return}
if(x==='ds'){var ls=document.querySelector('#navi [data-drawer-show]');if(ls)ls.click();else history.back();return}
if(x==='lai'){mo();return}
if(x==='td'&&K){b.disabled=true;b.textContent='Đang theo dõi…';
goi('theoDoi',[K,'xem']).then(function(r){return r.theo?r:goi('theoDoi',[K,'doi'])}).then(function(r){
if(!r.theo)throw new Error('Chưa theo dõi được, thử lại.');
try{var a=au(),s=JSON.parse(localStorage.getItem('tfFlw')||'{}')||{};if(s.uid!==a.currentUser.uid)s={uid:a.currentUser.uid,m:{}};s.m=s.m||{};s.m[K]=1;localStorage.setItem('tfFlw',JSON.stringify(s));localStorage.removeItem('tfNd_'+K)}catch(er){}
var fb=document.getElementById('tfcFl');if(fb)fb.classList.add('on');
mo()}).catch(function(er){b.disabled=false;b.textContent='Theo dõi '+ten;if(m)m.textContent=(er&&er.message)||'Lỗi'})}
});
if(layK(kid))mo();else if(!uidK()&&!(+ph.getAttribute('data-mo')&&Date.now()>=+ph.getAttribute('data-mo'))){oDn();lang=true;mo()}
(function wait(n){var a=au();if(!a){if(n<40)return setTimeout(function(){wait(n+1)},250);return mo()}var lan=0;a.onAuthStateChanged(function(u){lan++;try{if(u)localStorage.setItem('tfKUid',u.uid);else localStorage.removeItem('tfKUid')}catch(e){}if(tuNho!==null&&(u?u.uid:'')!==tuNho){location.reload();return}if(tuNho!==null&&u&&!window.__tfkXm){window.__tfkXm=1;goi('khoaChuong',[kid]).then(function(d){if(d&&!d.mo){try{localStorage.removeItem('tfK_'+kid)}catch(e){}location.reload()}}).catch(function(){})}if(!ph.parentNode)return;if(lan===1&&!u&&(chay||ph.querySelector('[data-a="dn"]')))return;mo()})})(0);
})();
