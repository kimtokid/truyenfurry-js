/* truyenfurry.blogspot.com — tfDangKy.js */
(function(){
function start(){
var form=document.getElementById('register-form');
if(!form||typeof auth==='undefined'||typeof db==='undefined')return;
var M=(typeof pesanNotifregister!=='undefined'&&pesanNotifregister)||{};
function msg(k,d){return(M[k]&&M[k][d])||'';}
var $u=document.getElementById('register-username'),
$e=document.getElementById('register-email'),
$p=document.getElementById('register-password'),
$c=document.getElementById('register-confirm-password'),
$warn=document.getElementById('passTidaksama'),
$btn=form.querySelector('button[type="submit"], button');
function khop(){
var bad=$c.value&&$p.value!==$c.value;
if($warn)$warn.textContent=bad?'Mật khẩu xác nhận không khớp':'';
return!bad;
}
$p.addEventListener('input',khop);
$c.addEventListener('input',khop);
function loi(tieuDe,noiDung){Swal.fire({icon:'error',title:tieuDe,text:noiDung});}
form.addEventListener('submit',function(ev){
ev.preventDefault();
ev.stopImmediatePropagation();
var ten=$u.value.trim(),email=$e.value.trim().toLowerCase(),mk=$p.value;
if(ten.length<2||ten.length>30)return loi('Tên chưa hợp lệ','Tên của bạn cần dài từ 2 đến 30 ký tự.');
if(window.tfTenCam)if(tfTenCam(ten))return loi('Tên chưa hợp lệ','Tên này dành riêng cho ban quản trị / TunFur Web, hãy chọn tên khác.');
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return loi('Email chưa hợp lệ','Vui lòng nhập đúng địa chỉ email.');
if(mk.length<8)return loi('Mật khẩu quá ngắn','Mật khẩu cần ít nhất 8 ký tự.');
if(!khop())return loi('Mật khẩu không khớp','Mật khẩu xác nhận chưa giống mật khẩu.');
Swal.fire({
title:msg('konfimasiRegister','judul')||'Bạn có chắc chắn muốn đăng ký?',
html:(msg('konfimasiRegister','pesan')||'Bạn sẽ tạo tài khoản mới với email này ')+'<b>'+
email.replace(/[<>&"]/g,'')+'</b>.'+(msg('konfimasiRegister','pesan2')||''),
icon:'question',showCancelButton:true,
confirmButtonText:msg('konfimasiRegister','ya')||'Chắc chắn',
cancelButtonText:msg('konfimasiRegister','tidak')||'Hủy'
}).then(function(r){
if(!r.isConfirmed)return;
if($btn)$btn.disabled=true;
Swal.fire({
title:msg('loaderSaatRegister','judul')||'Đang đăng ký',
text:msg('loaderSaatRegister','pesan')||'Xin chờ... đang xử lý',
allowOutsideClick:false,didOpen:function(){Swal.showLoading();}
});
var user;
auth.createUserWithEmailAndPassword(email,mk).then(function(cred){
user=cred.user;
return user.updateProfile({displayName:ten});
}).then(function(){
return db.collection('users').doc(user.uid).set({
username:ten,email:email,role:'User',coin:'0',exp:'?',emailVerified:false
}).catch(function(e){console.warn('Không ghi được hồ sơ:',e);});
}).then(function(){
return user.sendEmailVerification();
}).then(function(){
return auth.signOut();
}).then(function(){
return Swal.fire({
icon:'success',
title:msg('registerBerhasil','judul')||'Đăng ký thành công!',
text:msg('registerBerhasil','pesan')||'Vui lòng kiểm tra email để xác minh tài khoản trước khi đăng nhập.'
});
}).then(function(){
location.href='/p/dang-nhap.html';
}).catch(function(e){
var code=(e&&e.code)||'';
if(code==='auth/email-already-in-use'){
loi(msg('emailTerdaftar','judul')||'Email đã được đăng ký',
msg('emailTerdaftar','pesan')||'Email đã được sử dụng. Vui lòng dùng email khác.');
}else if(code==='auth/invalid-email'){
loi('Email chưa hợp lệ','Vui lòng nhập đúng địa chỉ email.');
}else if(code==='auth/weak-password'){
loi('Mật khẩu quá yếu','Hãy chọn mật khẩu dài hơn, có cả chữ và số.');
}else if(code==='auth/too-many-requests'||code==='auth/operation-not-allowed'){
loi('Tạm thời chưa đăng ký được','Có quá nhiều lần thử. Vui lòng thử lại sau ít phút.');
}else{
loi(msg('errorRegister','judul')||'Đăng ký thất bại',(msg('errorRegister','pesan')||'Đăng ký thất bại.')+(code?' ('+code+')':''));
}
}).then(function(){if($btn)$btn.disabled=false;});
});
},true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
