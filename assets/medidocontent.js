(function(){
  var d=document,calma=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!calma&&'IntersectionObserver' in window){
    d.documentElement.classList.add('mc-js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('is-in')})},{threshold:.12});
    [].forEach.call(d.querySelectorAll('.mc-in'),function(el){io.observe(el)});
  }
  var dlg=d.querySelector('dialog.mc-p');if(!dlg||!dlg.showModal)return;
  var ts=[].slice.call(d.querySelectorAll('[data-reel]')),v=dlg.querySelector('video'),base=dlg.getAttribute('data-base'),i=0;
  function q(x){return dlg.querySelector(x)}
  function fuente(b){
    var k=ts[i].getAttribute('data-reel');
    [].forEach.call(dlg.querySelectorAll('[data-mc="a"],[data-mc="b"]'),function(x){var on=(x.getAttribute('data-mc')==='b')===!!b;x.classList.toggle('is-selected',on);x.setAttribute('aria-pressed',on?'true':'false')});
    v.poster=base+k+'.webp';v.src=base+k+(b?'-b':'')+'.mp4';
    var p=v.play();if(p&&p.catch)p.catch(function(){});
  }
  function ver(n){
    i=(n+ts.length)%ts.length;
    var t=ts[i],g=t.closest('.mc-g'),dia=t.closest('.mc-d'),l=g&&g.querySelector('.mc-g__l');
    q('.mc-p__t').textContent=t.getAttribute('data-t');
    [].forEach.call(dlg.querySelectorAll('[data-cat]'),function(x){x.hidden=x.getAttribute('data-cat')!==t.getAttribute('data-c')});
    q('.mc-p__d').textContent=dia.querySelector('.mc-d__t').textContent+(l?' · '+l.textContent:'');
    q('.mc-p__s').textContent=t.getAttribute('data-s');
    q('.mc-p__n').textContent=(i+1)+' / '+ts.length;
    q('.mc-p__ab').hidden=!t.hasAttribute('data-b');
    fuente(false);
  }
  ts.forEach(function(t,n){t.addEventListener('click',function(){dlg.showModal();d.body.classList.add('s-lock');ver(n)})});
  dlg.addEventListener('click',function(e){
    if(e.target===dlg){dlg.close();return}
    var b=e.target.closest('[data-mc]');if(!b)return;var a=b.getAttribute('data-mc');
    if(a==='x')dlg.close();else if(a==='a'||a==='b')fuente(a==='b');else ver(i+(+a));
  });
  dlg.addEventListener('keydown',function(e){if(e.target===v)return;if(e.key==='ArrowRight')ver(i+1);else if(e.key==='ArrowLeft')ver(i-1)});
  dlg.addEventListener('close',function(){v.pause();v.removeAttribute('src');v.removeAttribute('poster');v.load();d.body.classList.remove('s-lock');ts[i].focus()});
})();
