document.getElementById("yr").textContent=new Date().getFullYear();
var views=["home","profile","about","contact"];
function route(){var h=(location.hash||"#home").slice(1);if(views.indexOf(h)<0)h="home";
views.forEach(function(v){document.getElementById("v-"+v).classList.toggle("on",v===h)});
document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+h)});window.scrollTo(0,0)}
addEventListener("hashchange",route);route();

// ---- GALLERY IMAGES: 44 placeholders. Replace any entry with a real image link later. ----
var IMAGES=[];
function ph(n){var t=190+(n*37)%40,c1="hsl("+t+",65%,"+(28+(n*7)%18)+"%)",c2="hsl("+(t+14)+",70%,"+(48+(n*5)%18)+"%)";
var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="300" fill="#fff" fill-opacity=".92" font-family="Arial,sans-serif" font-size="56" font-weight="700" text-anchor="middle">Photo '+n+'</text><text x="400" y="355" fill="#fff" fill-opacity=".7" font-family="Arial,sans-serif" font-size="26" text-anchor="middle">Replace with your image</text></svg>';
return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}
for(var n=1;n<=44;n++)IMAGES.push("photo"+n+".jpg");

var cur=0,img=document.getElementById("slimg"),cnt=document.getElementById("cnt");
var lb=document.getElementById("lb"),lbimg=document.getElementById("lbimg"),lbcnt=document.getElementById("lbcnt"),lbOpen=false;
function show(i){cur=(i+IMAGES.length)%IMAGES.length;img.src=IMAGES[cur];img.alt="Company profile photo "+(cur+1);cnt.textContent=(cur+1)+" / "+IMAGES.length;
lbimg.src=IMAGES[cur];lbimg.alt=img.alt;lbcnt.textContent=cnt.textContent}
document.getElementById("prev").onclick=function(){show(cur-1)};
document.getElementById("next").onclick=function(){show(cur+1)};
addEventListener("keydown",function(e){if(!document.getElementById("v-profile").classList.contains("on"))return;
if(e.key==="ArrowLeft")show(cur-1);else if(e.key==="ArrowRight")show(cur+1)});
var sx=null,sl=document.getElementById("sl");
sl.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
sl.addEventListener("touchend",function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1));sx=null});

// ---- Full screen viewer (shares the same "cur" index as the slider) ----
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement}
function openLB(){if(lbOpen)return;lbOpen=true;lb.hidden=false;document.body.style.overflow="hidden";
var f=lb.requestFullscreen||lb.webkitRequestFullscreen;
if(f){try{var p=f.call(lb);if(p&&p.catch)p.catch(function(){})}catch(e){}}}
function closeLB(){if(!lbOpen)return;lbOpen=false;lb.hidden=true;document.body.style.overflow="";
if(fsEl()){var x=document.exitFullscreen||document.webkitExitFullscreen;try{var p=x.call(document);if(p&&p.catch)p.catch(function(){})}catch(e){}}}
function onFsChange(){if(lbOpen&&!fsEl()&&!lb.hidden&&lb.dataset.native==="1"){closeLB()}if(fsEl())lb.dataset.native="1";else lb.dataset.native=""}
document.addEventListener("fullscreenchange",onFsChange);
document.addEventListener("webkitfullscreenchange",onFsChange);
document.getElementById("fs").onclick=function(e){e.stopPropagation();openLB()};
sl.addEventListener("click",function(){openLB()});
document.getElementById("lbx").onclick=closeLB;
document.getElementById("lbprev").onclick=function(e){e.stopPropagation();show(cur-1)};
document.getElementById("lbnext").onclick=function(e){e.stopPropagation();show(cur+1)};
lb.addEventListener("click",function(e){if(e.target===lb)closeLB()});
addEventListener("keydown",function(e){if(e.key==="Escape")closeLB()});
addEventListener("hashchange",closeLB);
var lx=null;
lb.addEventListener("touchstart",function(e){lx=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){if(lx===null)return;var d=e.changedTouches[0].clientX-lx;if(Math.abs(d)>50)show(cur+(d<0?1:-1));lx=null});
show(0);
