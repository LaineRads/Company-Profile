document.getElementById("yr").textContent=new Date().getFullYear();
var views=["home","profile","about","contact"];
function route(){var h=(location.hash||"#home").slice(1);if(views.indexOf(h)<0)h="home";
views.forEach(function(v){document.getElementById("v-"+v).classList.toggle("on",v===h)});
document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+h)});window.scrollTo(0,0)}
addEventListener("hashchange",route);route();

// ---- GALLERY IMAGES: 50 placeholders. Replace any entry with a real image link later. ----
var IMAGES=[];
function ph(n){var t=190+(n*37)%40,c1="hsl("+t+",65%,"+(28+(n*7)%18)+"%)",c2="hsl("+(t+14)+",70%,"+(48+(n*5)%18)+"%)";
var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="300" fill="#fff" fill-opacity=".92" font-family="Arial,sans-serif" font-size="56" font-weight="700" text-anchor="middle">Photo '+n+'</text><text x="400" y="355" fill="#fff" fill-opacity=".7" font-family="Arial,sans-serif" font-size="26" text-anchor="middle">Replace with your image</text></svg>';
return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}
for(var n=1;n<=50;n++)IMAGES.push("photo"+n+".jpg");

var cur=0,img=document.getElementById("slimg"),cnt=document.getElementById("cnt");
function show(i){cur=(i+IMAGES.length)%IMAGES.length;img.src=IMAGES[cur];img.alt="Company profile photo "+(cur+1);cnt.textContent=(cur+1)+" / "+IMAGES.length}
document.getElementById("prev").onclick=function(){show(cur-1)};
document.getElementById("next").onclick=function(){show(cur+1)};
addEventListener("keydown",function(e){if(!document.getElementById("v-profile").classList.contains("on"))return;
if(e.key==="ArrowLeft")show(cur-1);else if(e.key==="ArrowRight")show(cur+1)});
var sx=null,sl=document.getElementById("sl");
sl.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
sl.addEventListener("touchend",function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1));sx=null});
show(0);
