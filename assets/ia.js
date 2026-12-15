(function(){
  var d=document,calma=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(d.querySelectorAll('[data-ia-apis]'),function(w){
    var bs=w.querySelectorAll('[data-f]'),it=w.querySelectorAll('.ia-api'),n=w.querySelector('.ia-apis__n b');
    [].forEach.call(bs,function(b){b.addEventListener('click',function(){
      var f=b.getAttribute('data-f'),c=0;
      [].forEach.call(bs,function(x){var on=x===b;x.classList.toggle('is-selected',on);x.setAttribute('aria-pressed',on?'true':'false')});
      [].forEach.call(it,function(li){var on=f==='*'||(' '+li.getAttribute('data-t')+' ').indexOf(' '+f+' ')>-1;li.classList.toggle('is-off',!on);if(on)c++});
      if(n)n.textContent=c;
    })});
  });
  if(calma||!('IntersectionObserver' in window))return;
  d.documentElement.classList.add('ia-js');
  function contar(el){
    var m=el.textContent.match(/^(\D*)([\d.,]+)(\D*)$/);if(!m)return;
    var sep=(m[2].match(/[.,]/)||[''])[0],fin=+m[2].replace(/[.,]/g,''),t0=0;
    function f(x){x=String(x);return sep?x.replace(/\B(?=(\d{3})+(?!\d))/g,sep):x}
    function paso(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1100),e=1-Math.pow(1-k,3);el.textContent=m[1]+f(Math.round(fin*e))+m[3];if(k<1)requestAnimationFrame(paso)}
    requestAnimationFrame(paso);
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('is-in');
    [].forEach.call(e.target.querySelectorAll('.ia-n'),contar);
    setTimeout(function(){e.target.classList.add('is-hecho')},1600);
  })},{threshold:.15});
  [].forEach.call(d.querySelectorAll('.ia-in'),function(el){io.observe(el)});
})();
