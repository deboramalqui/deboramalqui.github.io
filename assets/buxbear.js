(function(){
  var d=document,r=d.documentElement;r.classList.add('bb-js');
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ins=[].slice.call(d.querySelectorAll('.bb-in'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    ins.forEach(function(x){io.observe(x)});
  }else ins.forEach(function(x){x.classList.add('is-in')});
  // recorridos (la historia de Bruno y el proceso)
  [].slice.call(d.querySelectorAll('.bb-v')).forEach(function(v){
    var bs=[].slice.call(v.querySelectorAll('.bb-v__b[data-v]')),ps=[].slice.call(v.querySelectorAll('.bb-v__p')),bar=v.querySelector('.bb-v__bar i'),play=v.querySelector('.bb-v__play'),i=0,t=null,io2=null;
    function mio(){if(io2){io2.disconnect();io2=null}}
    function ver(n){i=(n+ps.length)%ps.length;ps.forEach(function(p,k){p.hidden=k!==i});bs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i?'true':'false')});if(bar)bar.style.setProperty('--p',(i+1)/ps.length)}
    function parar(){if(t){clearInterval(t);t=null}if(play){play.setAttribute('aria-pressed','false');play.querySelector('[data-on]').hidden=true;play.querySelector('[data-off]').hidden=false}}
    function andar(){parar();if(i===ps.length-1)ver(0);t=setInterval(function(){if(i>=ps.length-1){parar();return}ver(i+1)},3400);if(play){play.setAttribute('aria-pressed','true');play.querySelector('[data-on]').hidden=false;play.querySelector('[data-off]').hidden=true}}
    v.querySelector('.bb-v__nav').hidden=false;if(bar)bar.parentNode.hidden=false;ver(0);
    bs.forEach(function(b,k){b.addEventListener('click',function(){mio();parar();ver(k)})});
    if(play)play.addEventListener('click',function(){mio();t?parar():andar()});
    v.addEventListener('keydown',function(e){if(e.target.closest('.bb-v__nav')){if(e.key==='ArrowRight'){mio();parar();ver(i+1);bs[i].focus()}else if(e.key==='ArrowLeft'){mio();parar();ver(i-1);bs[i].focus()}}});
    if(v.hasAttribute('data-auto')&&!quieto&&'IntersectionObserver' in window){io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&io2){mio();andar()}})},{threshold:.5});io2.observe(v.querySelector('.bb-v__nav'))}
  });
  // piezas por locación y formato
  [].slice.call(d.querySelectorAll('.bb-pc')).forEach(function(c){
    var L=[].slice.call(c.querySelectorAll('[data-l]')),F=[].slice.call(c.querySelectorAll('[data-f]')),fg=[].slice.call(c.querySelectorAll('[data-k]')),ds=[].slice.call(c.querySelectorAll('[data-d]')),l='ri',f='flyer';
    function hay(a,b){return fg.some(function(x){return x.getAttribute('data-k')===a+'-'+b})}
    function pon(){
      if(!hay(l,f))f='corto';
      L.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-l')===l?'true':'false')});
      F.forEach(function(b){var k=b.getAttribute('data-f');b.disabled=!hay(l,k);b.setAttribute('aria-pressed',k===f?'true':'false')});
      fg.forEach(function(x){x.classList.toggle('on',x.getAttribute('data-k')===l+'-'+f)});
      ds.forEach(function(x){x.classList.toggle('on',x.getAttribute('data-d')===f)});
    }
    L.forEach(function(b){b.addEventListener('click',function(){l=b.getAttribute('data-l');pon()})});
    F.forEach(function(b){b.addEventListener('click',function(){f=b.getAttribute('data-f');pon()})});
    c.querySelector('.bb-pc__ctl').hidden=false;pon();
  });
})();
