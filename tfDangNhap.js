/* truyenfurry.blogspot.com — tfDangNhap.js */
(function(){
function start(){
var form=document.getElementById('formlogin');
if(!form||typeof auth==='undefined')return;
var M=(typeof pesanLogin!=='undefined'&&pesanLogin)||{};
function msg(k,d,macDinh){return(M[k]&&M[k][d])||macDinh;}
var $e=document.getElementById('login_email'),
$p=document.getElementById('login_password'),
$eye=document.getElementById('clickShowpass_login'),
$btn=form.querySelector('button[type="submit"], button');
if($eye){
$eye.style.cursor='pointer';
$eye.addEventListener('click',function(ev){
ev.stopImmediatePropagation();
var hien=$p.type==='password';
$p.type=hien?'text':'password';
var i1=$eye.querySelector('.icon1'),i2=$eye.querySelector('.icon2');
if(i1)i1.classList.toggle('hidden',hien);
if(i2)i2.classList.toggle('hidden',!hien);
},true);
}
function trangTiepTheo(){
var q=new URLSearchParams(location.search);
var u=q.get('murl')||q.get('m_url')||'';
try{
if(!u&&document.referrer)u=document.referrer;
var url=new URL(u,location.origin);
if(url.origin===location.origin&&!/\/p\/(dang-nhap|dang-ky|doi-mat-khau)\.html/.test(url.pathname))return url.href;
}catch(e){}
return'/';
}
function loi(tieuDe,noiDung){return Swal.fire({icon:'error',title:tieuDe,text:noiDung});}
form.addEventListener('submit',function(ev){
ev.preventDefault();
ev.stopImmediatePropagation();
var email=$e.value.trim(),mk=$p.value;
if(!email||!mk)return loi('Thiếu thông tin','Vui lòng nhập email và mật khẩu.');
if($btn)$btn.disabled=true;
Swal.fire({
title:msg('loaderLogin','judul','Xin chờ'),text:msg('loaderLogin','pesan','Đang kiểm tra dữ liệu của bạn'),
allowOutsideClick:false,didOpen:function(){Swal.showLoading();}
});
auth.signInWithEmailAndPassword(email,mk).then(function(cred){
var user=cred.user;
if(!user.emailVerified){
return Swal.fire({
icon:'warning',
title:msg('emailBelumTervertifikasi','judul','Email chưa được xác minh'),
text:msg('emailBelumTervertifikasi','pesan','Đảm bảo bạn đã xác minh email trước khi thử đăng nhập.'),
showCancelButton:true,
confirmButtonText:msg('kirimEmailVertifikasi','ya','Vâng, gửi'),
cancelButtonText:msg('kirimEmailVertifikasi','tidak','Hủy'),
footer:msg('kirimEmailVertifikasi','pesan','Bạn có muốn xác minh email bây giờ không?')
}).then(function(r){
if(!r.isConfirmed)return;
return user.sendEmailVerification().then(function(){
return Swal.fire({
icon:'success',title:msg('vertifyTerkirim','judul','Xác minh đã gửi'),
text:msg('vertifyTerkirim','pesan','Email xác minh đã được gửi đến')+' '+user.email+'. '+
msg('vertifyTerkirim','pesan2','Vui lòng kiểm tra hộp thư đến của bạn')
});
},function(e){
return loi('Chưa gửi được',e&&e.code==='auth/too-many-requests'
?'Bạn vừa yêu cầu quá nhiều lần. Vui lòng thử lại sau ít phút.':'Không gửi được thư xác minh. Vui lòng thử lại sau.');
});
}).then(function(){return auth.signOut();});
}
if(typeof db!=='undefined'){
db.collection('users').doc(user.uid).update({emailVerified:true}).catch(function(){});
}
return Swal.fire({
icon:'success',title:msg('berhasilLogin','judul','Đăng nhập thành công!'),
text:msg('berhasilLogin','pesan','Bạn đã đăng nhập vào tài khoản của mình thành công.'),
timer:1500,showConfirmButton:false
}).then(function(){location.href=trangTiepTheo();});
}).catch(function(e){
var code=(e&&e.code)||'';
if(code==='auth/user-not-found'){
loi(msg('userTidakDitemukan','judul','Đăng nhập thất bại'),msg('userTidakDitemukan','pesan','Email không tìm thấy. Vui lòng đăng ký trước.'));
}else if(code==='auth/wrong-password'){
loi(msg('passwordSalah','judul','Đăng nhập thất bại'),msg('passwordSalah','pesan','Mật khẩu sai. Vui lòng thử lại.'));
}else if(code==='auth/invalid-email'){
loi('Email chưa hợp lệ','Vui lòng nhập đúng địa chỉ email.');
}else if(code==='auth/user-disabled'){
loi('Tài khoản bị khoá','Tài khoản này đã bị khoá. Vui lòng liên hệ quản trị viên.');
}else if(code==='auth/too-many-requests'){
loi('Tạm khoá đăng nhập','Bạn đã thử sai quá nhiều lần. Vui lòng đợi ít phút rồi thử lại, hoặc bấm "Quên mật khẩu?".');
}else if(code==='auth/network-request-failed'){
loi('Mất kết nối','Không kết nối được máy chủ. Vui lòng kiểm tra mạng rồi thử lại.');
}else{
loi(msg('errorLog','judul','Đăng nhập thất bại'),msg('errorLog','pesan','Sai mật khẩu hoặc Tài khoản không tồn tại. Vui lòng thử lại sau.'));
}
}).then(function(){if($btn)$btn.disabled=false;});
},true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
