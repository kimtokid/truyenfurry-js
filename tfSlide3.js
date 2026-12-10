/* truyenfurry.blogspot.com — tfSlide3.js */
function ow(){
if(!window.jQuery||!jQuery.fn||!jQuery.fn.owlCarousel){if(!ow.cho){ow.cho=1;document.addEventListener('DOMContentLoaded',function(){ow.cho=0;ow()})}return}
if(window.matchMedia&&matchMedia('(max-width: 767px)').matches){$('.owl-carousel').each(function(){$(this).children().slice(3).remove()})}
$('.owl-carousel').owlCarousel({
loop:true,
dots:true,
lazyLoad:true,
nav:true,
rtl:false,
autoplay:true,
autoplayTimeout:15000,
responsive:{
0:{
items:1
}
}
})
};
let custompost1=new BloggerScript({
noImage:"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiVL98e3nZd9HQK1gCfEq1gf61_CDB8hGD88WPMtrlxM4OTqsBxxkSJQHJK3rUOc-XW5Tv-pe0OYNYFqy-5GmYuPBkfZPMyJUrIh4em-NI2SEgb7bnYkvYmtxUrvRhTybBVdtXgcxd4gY8c/s0/No+Image+Berkas+Kita.jpg",
sizeImage:"s720-rw"
});
function tfHeroW(){return(window.matchMedia&&matchMedia('(max-width: 767px)').matches)?400:640}
function tfHeroAnh(u){var W=tfHeroW();u=String(u||'');if(/\/s\d+(-[a-z0-9-]+)?\/[^\/]*$/.test(u))return u.replace(/\/s\d+(-[a-z0-9-]+)?\/([^\/]*)$/,'/w'+W+'-rw/$2');if(/googleusercontent\.com\/d\/[-\w]+/.test(u))return u.replace(/(\/d\/[-\w]+).*$/,'$1=w'+W+'-rw');return u}
function getCustomPost1(j){var N=window.__tfHeroN||6;var es=(j&&j.feed&&j.feed.entry)||[];
try{var W_='w'+tfHeroW()+'-rw';es.forEach(function(e){['content','summary'].forEach(function(k){if(e[k]&&e[k].$t)e[k].$t=e[k].$t.replace(/(googleusercontent\.com\/img\/[^"'\s]*?)\/s\d+(?:-[a-z0-9-]+)?\//g,'$1/'+W_+'/')})})}catch(e0){}
tfFeedC('/feeds/posts/summary?alt=json&orderby=published&max-results=150',18e4).then(function(f){var rank={},k=0;((f.feed&&f.feed.entry)||[]).forEach(function(e){(e.category||[]).forEach(function(c){if(!(c.term in rank))rank[c.term]=k++})});
es.sort(function(a,b){var ra=rank[a.title.$t],rb=rank[b.title.$t];return(ra==null?1e9:ra)-(rb==null?1e9:rb)})}).catch(function(){}).then(function(){j.feed.entry=es.slice(0,N);tfHeroRender(j)})}
function tfHeroRender(j){
var sp=document.getElementById('Slider_Post');var items=custompost1.getFeed(j);if(!sp||!items||!items.length)return;
var G=["Dị giới","Hành động","Phiêu lưu","Phép thuật","Hiện đại","Boys Love","Cốt truyện","Hư cấu","Girls Love","Vui nhộn","Kinh dị","Bí ẩn","Tình cảm","Buồn","Đời thường","Thể thao","Truyện ngắn","Cute","Tâm lý","Học đường","Sinh tồn"];
var TY=["Furry","Bear","Chubby","LN","WN","Manga","Manhwa","Manhua","Comic","Doujin","Novel","Oneshot"],ST=["Đang Update","Hoàn Thành","Hoàn thành","Trì Hoãn","Sắp ra mắt","Tạm ngưng"];
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ago(d){var s=(Date.now()-new Date(d))/1000;if(s<3600)return Math.max(1,Math.round(s/60))+' phút trước';if(s<86400)return Math.round(s/3600)+' giờ trước';if(s<2592000)return Math.round(s/86400)+' ngày trước';if(s<31536000)return Math.round(s/2592000)+' tháng trước';return Math.round(s/31536000)+' năm trước'}
var h='<div class="owl-carousel owl-theme">';
items.forEach(function(e,i){
var syn='';if(e.content){var d=document.createElement('div');d.innerHTML=e.content;var x=d.querySelector('#synopsis');syn=x?(x.textContent||''):''}
syn=syn.replace(/\s+/g,' ').trim().replace(/^["“”']+|["“”']+$/g,'');if(/^(nothing|no synopsis)[!. ]*$/i.test(syn))syn='';if(syn.length>240){syn=syn.slice(0,240);syn=syn.slice(0,syn.lastIndexOf(' '))+'…'}
var L=e.label||[];var tags=L.filter(function(x){return G.indexOf(x)>-1}).slice(0,4);
var tys=TY.filter(function(x){return L.indexOf(x)>-1}),rt=L.filter(function(x){return/^\d+(\.\d+)?$/.test(x)&&parseFloat(x)>0})[0],st=L.filter(function(x){return ST.indexOf(x)>-1})[0];
var ser=L.indexOf(e.title)>-1?e.title:'';var img0=e.image||'',img=tfHeroAnh(img0);var bg=img0.replace(/\/s\d+(-[a-z0-9-]+)?\//,'/w160/');if(/googleusercontent\.com\/d\//.test(img0))bg=img0.replace(/(\/d\/[-\w]+).*$/,'$1=w160');
var meta=tys.map(function(t){return'<span class="tfh-badge t-'+t.toLowerCase()+'">'+esc(t)+'</span>'}).join('')+(rt?'<span>★ '+esc(rt)+'</span>':'')+(st?'<span>'+esc(st)+'</span>':'');
h+='<div class="tfh"><div class="tfh-bg" style="background-image:url(\''+esc(bg)+'\')"></div><div class="tfh-in"><div class="tfh-txt">'
+(meta?'<div class="tfh-meta">'+meta+'</div>':'')
+'<h2 class="tfh-title"><a href="'+esc(e.link)+'">'+esc(e.title)+'</a></h2>'
+'<div class="tfh-info" data-s="'+esc(ser)+'"></div>'
+(syn?'<p class="tfh-desc">'+esc(syn)+'</p>':'')
+(tags.length?'<div class="tfh-tags">'+tags.map(function(t){return'<a href="/search/label/'+encodeURIComponent(t)+'">'+esc(t)+'</a>'}).join('')+'</div>':'')
+'<div class="tfh-btns"><a class="tfh-go" href="'+esc(e.link)+'"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>Đọc ngay</a><a class="tfh-more" href="/search/label/Series">Xem thêm truyện</a></div>'
+'</div><a class="tfh-cover" href="'+esc(e.link)+'" aria-label="'+esc(e.title)+'"><img src="'+esc(img)+'" alt="'+esc(e.title)+'" decoding="async"'+(i?' loading="lazy"':' fetchpriority="high"')+'/></a></div></div>'});
sp.innerHTML=h+'</div>';ow();
(function(){var $c=$(sp).find('.owl-carousel'),tm=null,hov=false;function stop(){clearTimeout(tm);$c.trigger('stop.owl.autoplay')}function later(ms){clearTimeout(tm);tm=setTimeout(function(){if(!hov)$c.trigger('play.owl.autoplay',[15000])},ms)}
sp.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hov=true;stop()}});sp.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hov=false;later(4000)}});
['pointerdown','touchstart','wheel','focusin'].forEach(function(n){sp.addEventListener(n,function(){stop();if(!hov)later(15000)},{passive:true})})})();
var seen={};items.forEach(function(e){var ser=(e.label||[]).indexOf(e.title)>-1?e.title:'';if(!ser||seen[ser])return;seen[ser]=1;
tfFeedC('/feeds/posts/summary/-/'+encodeURIComponent(ser)+'?alt=json&max-results=1&orderby=published',6e5).then(function(j){var n=+j.feed.openSearch$totalResults.$t-1;var en=(j.feed.entry||[])[0];var t=[];if(n>0)t.push(n+' chương');if(en)t.push('Cập nhật '+ago(en.published.$t));if(!t.length)return;
[].forEach.call(sp.querySelectorAll('.tfh-info'),function(x){if(x.getAttribute('data-s')===ser){x.textContent=t.join(' · ');x.classList.add('on')}})}).catch(function(){})})}
if(a=document.querySelector("#Slider_Post"),a){
let e=a.dataset.label||!1,
t=a.dataset.max||!1;
window.__tfHeroN=+(t||6)||6;
custompost1.xhr("GET",`/feeds/posts/default${0==e?"":`/-/${e}`}?alt=json-in-script&max-results=60`,getCustomPost1)
}
