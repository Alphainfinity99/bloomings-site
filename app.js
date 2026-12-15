(function(){
var d=document,b=d.body,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function q(s,c){return (c||d).querySelector(s)}function qa(s,c){return [].slice.call((c||d).querySelectorAll(s))}

var intro=q('.intro'),seen=false;
try{seen=sessionStorage.getItem('seen')}catch(e){}
function start(){b.classList.add('ready');b.classList.add('go');qa('.hero,.page-head').forEach(function(h){h.classList.add('go')})}
if(intro&&!seen&&!reduce){
setTimeout(function(){intro.classList.add('done');start();try{sessionStorage.setItem('seen','1')}catch(e){}},1100);
}else{if(intro)intro.remove();requestAnimationFrame(start)}

var nav=q('.nav'),last=0,bar=q('.progress');
function onScroll(){
var y=window.scrollY;
nav.classList.toggle('scrolled',y>20);
nav.classList.toggle('hide',y>last&&y>400&&!b.classList.contains('menu-open'));
last=y;
var h=d.documentElement.scrollHeight-innerHeight;
if(bar)bar.style.width=(h>0?y/h*100:0)+'%';
if(!reduce){qa('[data-par]').forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var p=(r.top+r.height/2-innerHeight/2)*parseFloat(el.dataset.par);el.style.transform='translateY('+p.toFixed(1)+'px)'})}
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

var burger=q('.burger'),menu=q('.menu');
if(burger&&menu){
burger.addEventListener('click',function(){
var open=menu.classList.toggle('open');b.classList.toggle('menu-open',open);
burger.setAttribute('aria-expanded',open);b.style.overflow=open?'hidden':'';
});
qa('a',menu).forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');b.classList.remove('menu-open');b.style.overflow=''})});
}

var els=qa('.rv,.rv-img');
if('IntersectionObserver' in window&&!reduce){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(el){io.observe(el)});
}else{els.forEach(function(el){el.classList.add('in')})}

qa('[data-count]').forEach(function(el){
var end=parseFloat(el.dataset.count),suf=el.dataset.suffix||'',pre=el.dataset.prefix||'',done=false;
var o=new IntersectionObserver(function(es){
if(es[0].isIntersecting&&!done){done=true;var t0=null;
function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1),v=Math.round(end*(1-Math.pow(1-p,4)));el.textContent=pre+v+suf;if(p<1)requestAnimationFrame(f)}
requestAnimationFrame(f)}
},{threshold:.6});o.observe(el);
});

if(!reduce&&matchMedia('(hover:hover)').matches){
qa('.btn').forEach(function(btn){
btn.addEventListener('mousemove',function(e){var r=btn.getBoundingClientRect();btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});
btn.addEventListener('mouseleave',function(){btn.style.transform=''});
});
var cur=d.createElement('div');cur.className='cursor';b.appendChild(cur);
var cx=0,cy=0,tx=0,ty=0;
addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY});
(function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(loop)})();
qa('a,button,.card,.tier').forEach(function(el){el.addEventListener('mouseenter',function(){cur.classList.add('big')});el.addEventListener('mouseleave',function(){cur.classList.remove('big')})});
var col=q('.collage');
if(col){
var hero=q('.hero');
hero.addEventListener('mousemove',function(e){var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
qa('.im',col).forEach(function(im,i){var s=(i+1)*14;im.style.translate=(x*s)+'px '+(y*s)+'px'})});
}
}

qa('a[href]').forEach(function(a){
var h=a.getAttribute('href');
if(!h||h.charAt(0)==='#'||h.indexOf('mailto:')===0||a.target==='_blank'||/^https?:/.test(h))return;
a.addEventListener('click',function(e){
if(e.metaKey||e.ctrlKey||reduce)return;
e.preventDefault();b.classList.add('leaving');setTimeout(function(){location.href=h},320);
});
});
addEventListener('pageshow',function(e){if(e.persisted)b.classList.remove('leaving')});

function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function validate(fields){
var ok=true;
fields.forEach(function(f){var el=d.getElementById(f[0]),er=d.getElementById('e_'+f[0]),v=el.value.trim(),bad=!v||(f[0]==='email'&&!/^\S+@\S+\.\S+$/.test(v));er.textContent=bad?f[1]:'';if(bad)ok=false});
return ok;
}

var form=d.getElementById('book');
if(form){
var tiers=qa('.tier'),chosen=null,step=0,panes=qa('.pane',form),bars=qa('.prog i',form);
function show(n){step=n;panes.forEach(function(p,i){p.classList.toggle('show',i===n)});bars.forEach(function(x,i){x.classList.toggle('on',i<=n)})}
function pick(t){chosen={name:t.dataset.name,price:t.dataset.price};d.getElementById('sel0').textContent='Selected: '+chosen.name+' ('+chosen.price+'). Tap another option above to change it, or continue.';tiers.forEach(function(x){x.classList.toggle('sel',x===t)});d.getElementById('e0').textContent=''}
tiers.forEach(function(t){t.addEventListener('click',function(){pick(t);show(1);form.scrollIntoView({behavior:'smooth',block:'start'})})});
var qs=new URLSearchParams(location.search).get('t');
if(qs){tiers.forEach(function(t){if(t.dataset.key===qs)pick(t)})}
var pre=!!chosen;
qa('[data-next]',form).forEach(function(bt){bt.addEventListener('click',function(){
if(step===0){if(!chosen){d.getElementById('e0').textContent='Choose a session to continue';return}show(1);return}
if(step===1){
if(!validate([['name','Enter your name'],['email','Enter a valid email'],['goal','Tell us what you want to get out of the session']]))return;
d.getElementById('sum').innerHTML='<b>'+chosen.name+'</b> ('+chosen.price+')<br><b>Name:</b> '+esc(d.getElementById('name').value)+'<br><b>Email:</b> '+esc(d.getElementById('email').value)+'<br><b>Goal:</b> '+esc(d.getElementById('goal').value);
show(2)}
})});
qa('[data-back]',form).forEach(function(bt){bt.addEventListener('click',function(){show(step-1)})});
d.getElementById('send').addEventListener('click',function(){
var body='Session: '+chosen.name+' ('+chosen.price+')\nName: '+d.getElementById('name').value+'\nEmail: '+d.getElementById('email').value+'\nCompany: '+d.getElementById('company').value+'\nGoal: '+d.getElementById('goal').value;
location.href='mailto:info@thebreakco.com?subject='+encodeURIComponent('Consultation request: '+chosen.name)+'&body='+encodeURIComponent(body);
show(3)});
show(pre?1:0);
}

var simple=d.getElementById('simple');
if(simple){
d.getElementById('go').addEventListener('click',function(){
var req=[['name','Enter your name'],['email','Enter a valid email']];
if(d.getElementById('msg'))req.push(['msg','Write a short message']);
if(!validate(req))return;
var m=d.getElementById('msg');
var body='Name: '+d.getElementById('name').value+'\nEmail: '+d.getElementById('email').value+(m?'\n\n'+m.value:'');
location.href='mailto:info@thebreakco.com?subject='+encodeURIComponent(simple.dataset.subject)+'&body='+encodeURIComponent(body);
d.getElementById('done').textContent='Your email app has opened. Send it and we will be in touch.';
});
}
})();

/* ── Exploded step cards ───────────────────────────────── */
(function () {
  var cards = document.querySelectorAll('.steps-exploded .step-card');
  if (!cards.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cards.forEach(function (c) { c.classList.add('in-view'); });
    return;
  }
  // Use threshold:0 so card triggers as soon as a single pixel enters viewport
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
  cards.forEach(function (c) { observer.observe(c); });
  // Fallback: if already in viewport on load (page loaded scrolled down)
  setTimeout(function () {
    cards.forEach(function (c) {
      var r = c.getBoundingClientRect();
      if (r.top < window.innerHeight) c.classList.add('in-view');
    });
  }, 100);
})();
