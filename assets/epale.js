(function(){
  var d=document,r=d.documentElement;r.classList.add('ep-js');
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  // aparecer al entrar en pantalla
  var ins=[].slice.call(d.querySelectorAll('.ep-in'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    ins.forEach(function(x){io.observe(x)});
  }else ins.forEach(function(x){x.classList.add('is-in')});
  // recorrido de versiones
  var v=d.querySelector('.ep-v');
  if(v){
    var bs=[].slice.call(v.querySelectorAll('.ep-v__b[data-v]')),ps=[].slice.call(v.querySelectorAll('.ep-v__p')),bar=v.querySelector('.ep-v__bar i'),play=v.querySelector('.ep-v__play'),i=0,t=null,io2=null;
    function mio(){if(io2){io2.disconnect();io2=null}}
    function ver(n){i=(n+ps.length)%ps.length;ps.forEach(function(p,k){p.hidden=k!==i});bs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i?'true':'false')});if(bar)bar.style.setProperty('--p',(i+1)/ps.length)}
    function parar(){if(t){clearInterval(t);t=null}if(play){play.setAttribute('aria-pressed','false');play.querySelector('[data-on]').hidden=true;play.querySelector('[data-off]').hidden=false}}
    function andar(){parar();if(i===ps.length-1)ver(0);t=setInterval(function(){if(i>=ps.length-1){parar();return}ver(i+1)},2600);if(play){play.setAttribute('aria-pressed','true');play.querySelector('[data-on]').hidden=false;play.querySelector('[data-off]').hidden=true}}
    v.querySelector('.ep-v__nav').hidden=false;if(bar)bar.parentNode.hidden=false;ver(0);
    bs.forEach(function(b,k){b.addEventListener('click',function(){mio();parar();ver(k)})});
    if(play)play.addEventListener('click',function(){mio();t?parar():andar()});
    v.addEventListener('keydown',function(e){if(e.target.closest('.ep-v__nav')){if(e.key==='ArrowRight'){mio();parar();ver(i+1);bs[i].focus()}else if(e.key==='ArrowLeft'){mio();parar();ver(i-1);bs[i].focus()}}});
    if(!quieto&&'IntersectionObserver' in window){io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&io2){mio();andar()}})},{threshold:.5});io2.observe(v.querySelector('.ep-v__nav'))}
  }
  // boceto del cliente y logo final
  [].slice.call(d.querySelectorAll('.ep-ba')).forEach(function(b){
    var bt=[].slice.call(b.querySelectorAll('.ep-ba__sw button')),toco=false;
    function pon(n){b.setAttribute('data-s',n);bt.forEach(function(x,k){x.setAttribute('aria-pressed',k===n?'true':'false')})}
    bt.forEach(function(x,k){x.addEventListener('click',function(){toco=true;pon(k)})});
    if(!quieto&&'IntersectionObserver' in window){var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io3.disconnect();setTimeout(function(){if(!toco)pon(1)},1400)}})},{threshold:.6});io3.observe(b.querySelector('.ep-ba__stage'))}
  });
})();
