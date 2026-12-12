// mobile menu
var b=document.querySelector('.burger'),m=document.querySelector('.menu');
if(b){b.addEventListener('click',function(){m.classList.toggle('open')})}
// slider
var slides=document.querySelectorAll('.slide'),dots=document.querySelector('.dots'),cur=0,timer;
function show(n){cur=(n+slides.length)%slides.length;slides.forEach(function(s,i){s.classList.toggle('show',i===cur)});
if(dots){dots.querySelectorAll('span').forEach(function(d,i){d.classList.toggle('on',i===cur)})}}
if(slides.length){
slides.forEach(function(_,i){var d=document.createElement('span');d.onclick=function(){show(i);reset()};dots.appendChild(d)});
document.querySelector('.prev').onclick=function(){show(cur-1);reset()};
document.querySelector('.next').onclick=function(){show(cur+1);reset()};
function reset(){clearInterval(timer);timer=setInterval(function(){show(cur+1)},4500)}
show(0);reset();}
// flavour filter
var fb=document.querySelectorAll('.filters button'),fc=document.querySelectorAll('.card[data-cat]');
fb.forEach(function(x){x.onclick=function(){fb.forEach(function(y){y.classList.remove('active')});x.classList.add('active');
fc.forEach(function(c){c.style.display=(x.dataset.f==='all'||c.dataset.cat===x.dataset.f)?'':'none'})}});
// contact form
var f=document.getElementById('contactForm');
if(f){f.onsubmit=function(e){e.preventDefault();document.getElementById('note').style.display='block';f.reset()}}
