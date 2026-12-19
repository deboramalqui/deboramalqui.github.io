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
  // libro de la guía
  var bk=d.querySelector('.ep-bk');
  if(bk){
    var pg=[].slice.call(bk.querySelectorAll('.ep-bk__pg')),bar=bk.querySelector('.ep-bk__bar'),cnt=bk.querySelector('.ep-bk__c'),bb=[].slice.call(bk.querySelectorAll('.ep-bk__b')),mq=window.matchMedia('(max-width:700px)'),cur=0,dir=1,en=(d.documentElement.lang||'').indexOf('en')===0,x0=null;
    function sp(){return mq.matches?pg.map(function(_,k){return [k]}):[[0],[1,2],[3,4],[5,6],[7,8],[9]]}
    function ver(i){var S=sp();i=Math.max(0,Math.min(S.length-1,i));cur=i;var s=S[i];
      pg.forEach(function(p,k){var on=s.indexOf(k)>-1;p.classList.toggle('is-v',on);p.classList.remove('is-l','is-r');if(on&&s.length===2)p.classList.add(k===s[0]?'is-l':'is-r')});
      if(s.length===1&&!mq.matches)bk.setAttribute('data-one',s[0]===0?'r':'l');else bk.removeAttribute('data-one');
      bk.style.setProperty('--dir',dir);
      var a=s[0],b=s[s.length-1],t=a===0?(en?'Cover':'Tapa'):(a===b?String(a):a+' – '+b);cnt.textContent=t+'  /  9';
      bb[0].disabled=i===0;bb[1].disabled=i===S.length-1}
    bb.forEach(function(b){b.addEventListener('click',function(){dir=+b.getAttribute('data-d');ver(cur+dir)})});
    bk.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){dir=1;ver(cur+1)}else if(e.key==='ArrowLeft'){dir=-1;ver(cur-1)}});
    bk.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    bk.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50){dir=dx<0?1:-1;ver(cur+dir)}},{passive:true});
    var chg=function(){ver(0)};if(mq.addEventListener)mq.addEventListener('change',chg);else if(mq.addListener)mq.addListener(chg);
    bar.hidden=false;bk.classList.add('is-on');ver(0);
  }
})();
