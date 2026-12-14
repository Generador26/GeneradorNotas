/* NAVIDAD – decoración del login. Para quitarla: borra las 2 líneas "navidad" del index.html */
(function(){
'use strict';
var login=document.getElementById('login-view'); if(!login) return;
var card=document.getElementById('lfxCard');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

var HAT='<svg viewBox="0 0 120 90"><path d="M14 70 Q18 8 70 6 Q98 6 104 42 L100 72Z" fill="#d62828"/><path d="M14 70 Q18 30 50 16 Q30 40 30 72Z" fill="#a8101a" opacity=".55"/><rect x="6" y="62" width="104" height="22" rx="11" fill="#fff"/><circle cx="106" cy="40" r="11" fill="#fff"/></svg>';

var SANTA='<svg viewBox="0 0 120 170"><rect x="38" y="132" width="18" height="30" rx="7" fill="#2a2a2a"/><rect x="64" y="132" width="18" height="30" rx="7" fill="#2a2a2a"/><path d="M25 138 Q20 82 60 72 Q100 82 95 138Z" fill="#d62828"/><rect x="24" y="126" width="72" height="13" rx="6" fill="#fff"/><rect x="26" y="104" width="68" height="10" fill="#222"/><rect x="53" y="101" width="14" height="16" rx="2" fill="#f6c945"/><rect x="57" y="105" width="6" height="8" fill="#222"/><g class="xm-wave"><path d="M92 90 Q114 72 108 50" stroke="#d62828" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="108" cy="45" r="8" fill="#fff"/></g><path d="M28 92 Q20 108 30 118" stroke="#d62828" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="30" cy="120" r="8" fill="#fff"/><circle cx="60" cy="48" r="22" fill="#ffd7b5"/><path d="M36 50 Q38 94 60 98 Q82 94 84 50 Q72 68 60 63 Q48 68 36 50Z" fill="#fff"/><ellipse cx="60" cy="60" rx="12" ry="5" fill="#fff"/><circle cx="52" cy="45" r="2.6" fill="#222"/><circle cx="68" cy="45" r="2.6" fill="#222"/><circle cx="60" cy="53" r="4.5" fill="#f4a38c"/><circle cx="47" cy="52" r="4" fill="#ff9a9a" opacity=".5"/><circle cx="73" cy="52" r="4" fill="#ff9a9a" opacity=".5"/><path d="M36 38 Q40 4 70 6 Q86 8 90 30 L86 42 Q60 34 36 40Z" fill="#d62828"/><rect x="32" y="35" width="56" height="12" rx="6" fill="#fff"/><circle cx="91" cy="26" r="7" fill="#fff"/></svg>';

var TREE='<svg viewBox="0 0 140 200"><polygon points="70,18 112,80 28,80" fill="#1f8f4e"/><polygon points="70,50 122,122 18,122" fill="#177a41"/><polygon points="70,86 132,170 8,170" fill="#126a38"/><rect x="60" y="168" width="20" height="16" fill="#7a4a24"/><polygon class="xm-star" points="70,0 75,10 86,10 77,17 81,28 70,22 59,28 63,17 54,10 65,10" fill="#ffd34d"/><circle class="xm-orn" cx="60" cy="58" r="4.5" fill="#ff3b3b"/><circle class="xm-orn" cx="80" cy="70" r="4.5" fill="#ffd34d"/><circle class="xm-orn" cx="48" cy="100" r="5" fill="#4dd8ff"/><circle class="xm-orn" cx="88" cy="106" r="5" fill="#ff3b3b"/><circle class="xm-orn" cx="66" cy="124" r="5" fill="#ffd34d"/><circle class="xm-orn" cx="34" cy="146" r="5" fill="#ff3b3b"/><circle class="xm-orn" cx="104" cy="148" r="5" fill="#4dd8ff"/><circle class="xm-orn" cx="70" cy="150" r="5" fill="#ffd34d"/><rect x="10" y="172" width="30" height="24" fill="#d62828"/><rect x="22" y="172" width="6" height="24" fill="#ffd34d"/><rect x="10" y="180" width="30" height="5" fill="#ffd34d"/><rect x="98" y="176" width="28" height="20" fill="#1f8fd6"/><rect x="109" y="176" width="6" height="20" fill="#fff"/></svg>';

var TREE2='<svg viewBox="0 0 140 200"><polygon points="70,10 118,100 22,100" fill="#2aa35f"/><polygon points="70,60 128,170 12,170" fill="#1f8f4e"/><rect x="60" y="168" width="20" height="18" fill="#7a4a24"/><polygon class="xm-star" points="70,0 75,10 86,10 77,17 81,28 70,22 59,28 63,17 54,10 65,10" fill="#ffd34d"/><circle class="xm-orn" cx="62" cy="70" r="5" fill="#ff3b3b"/><circle class="xm-orn" cx="84" cy="120" r="6" fill="#ffd34d"/><circle class="xm-orn" cx="50" cy="140" r="6" fill="#4dd8ff"/></svg>';

var SLEIGH='<svg viewBox="0 0 260 90"><path d="M200 50 L132 44" stroke="#c9a15a" stroke-width="2"/><ellipse cx="206" cy="48" rx="22" ry="11" fill="#8b5a2b"/><circle cx="231" cy="36" r="9" fill="#8b5a2b"/><circle class="xm-nose" cx="239" cy="38" r="3.8" fill="#ff2a2a"/><path d="M226 28 L222 12 M222 18 L214 14 M226 27 L234 11 M233 17 L241 14" stroke="#5a3a1a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M192 56 L190 74 M202 58 L204 76 M214 57 L218 74 M222 54 L228 72" stroke="#6b431f" stroke-width="4" stroke-linecap="round"/><circle cx="92" cy="30" r="15" fill="#8b5a2b"/><path d="M18 34 Q18 64 46 64 H114 Q130 64 128 40 L120 40 Q118 54 108 54 H48 Q34 54 30 34Z" fill="#d62828"/><path d="M8 72 H118 Q138 72 134 54" stroke="#f6c945" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M46 64 L44 72 M100 64 L102 72" stroke="#f6c945" stroke-width="3"/><circle cx="58" cy="32" r="10" fill="#ffd7b5"/><path d="M48 36 Q58 56 68 36Z" fill="#fff"/><path d="M48 28 Q52 12 66 16 L68 26 Q58 24 48 28Z" fill="#d62828"/><rect x="47" y="26" width="22" height="5" rx="2.5" fill="#fff"/><circle cx="68" cy="16" r="3.5" fill="#fff"/></svg>';

function el(cls,html,tag){var e=document.createElement(tag||'div');e.className=cls;if(html)e.innerHTML=html;return e}

var layer=el('xmas-layer');
layer.setAttribute('aria-hidden','true');
var canvas=el('','','canvas'); canvas.id='xmCanvas';
var lights=el('xm-lights','','ul');
layer.appendChild(canvas);
layer.appendChild(lights);
layer.appendChild(el('xm-greet','🎄 ¡Feliz Navidad y próspero 2027! 🎅'));
layer.appendChild(el('xm-sleigh',SLEIGH));
layer.appendChild(el('xm-ground'));
layer.appendChild(el('xm-santa',SANTA));
layer.appendChild(el('xm-tree2',TREE2));
layer.appendChild(el('xm-tree',TREE));
var pile=el('xm-pile'), hat=el('xm-hat',HAT);
layer.appendChild(pile); layer.appendChild(hat);
login.appendChild(layer);

function buildLights(){
  var n=Math.ceil(window.innerWidth/44)+1, h='';
  for(var i=0;i<n;i++) h+='<li></li>';
  lights.innerHTML=h;
}
buildLights();

/* Nieve */
var ctx=canvas.getContext('2d'), W=0,H=0,flakes=[],dpr=Math.min(window.devicePixelRatio||1,2);
function size(){
  W=window.innerWidth;H=window.innerHeight;
  canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  var n=Math.max(60,Math.min(170,Math.round(W*H/13000)));
  flakes=[];
  for(var i=0;i<n;i++) flakes.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*3,v:.4+Math.random()*1.1,ph:Math.random()*6.28});
}
size();
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();buildLights()},150)});

var t=0,last='';
function place(){
  if(!card) return;
  var r=card.getBoundingClientRect(); if(!r.width) return;
  var k=[r.left|0,r.top|0,r.width|0].join();
  if(k===last) return; last=k;
  hat.style.transform='translate3d('+(r.right-hat.offsetWidth*0.78)+'px,'+(r.top-hat.offsetWidth*0.62)+'px,0) rotate(12deg)';
  pile.style.width=Math.max(0,r.width-44)+'px';
  pile.style.transform='translate3d('+(r.left+22)+'px,'+(r.top-13)+'px,0)';
}
function frame(){
  if(login.hidden){setTimeout(frame,800);return}
  t+=.012;
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#fff';
  for(var i=0;i<flakes.length;i++){
    var f=flakes[i];
    f.y+=f.v; f.x+=Math.sin(t+f.ph)*.5;
    if(f.y>H+5){f.y=-5;f.x=Math.random()*W}
    ctx.globalAlpha=.45+f.r/6;
    ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fill();
  }
  place();
  requestAnimationFrame(frame);
}
if(reduce){place();window.addEventListener('resize',function(){last='';place()});}
else{document.addEventListener('visibilitychange',function(){});requestAnimationFrame(frame)}
})();
