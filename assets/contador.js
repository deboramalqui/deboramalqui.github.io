/* Medición v5 (20/12/2026) · www.malquidebora.com
   v4 (3/12, «Solo Cloudflare»): sin aviso de cookies, sin Google Analytics y sin Clarity; las visitas se cuentan con Cloudflare Web Analytics.
   v5 (20/12, Débora: «Contador propio»): además, las acciones se mandan a un contador propio en Cloudflare (didi-eventos), sin cookies.
   - Lee <meta name="didi-cloudflare" content="…"> (conteo de visitas) y <meta name="didi-eventos" content="https://…/e"> (acciones). Sin una meta, esa parte no hace nada.
   - ?interno=1 marca este navegador como de Débora (no cuenta nada); ?interno=0 lo desmarca.
   - El origen de la visita se calcula en el momento, sin guardar nada: va en el formulario (campo oculto) y en cada acción.
   - Nada se manda antes de 3 s después de la carga (quien se va antes no se cuenta) y no se guarda nada en el navegador, salvo la marca de interno.
   - Limpia lo que dejó la v1/v2 en navegadores que habían aceptado (claves y cookies de GA4/Clarity). */
(function(){
  var d=document,q=new URLSearchParams(location.search);
  function meta(n){var m=d.querySelector('meta[name="'+n+'"]');return m?m.content:''}
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
  var IKEY='didi_interno';
  if(q.get('interno')==='1')put(IKEY,'1');else if(q.get('interno')==='0')put(IKEY,null);
  var interno=get(IKEY)==='1';

  /* Limpieza de la v1/v2 (aviso + GA4 + Clarity) */
  put('didi_medicion_v1',null);put('didi_origen_v1',null);
  (function(){var dom=location.hostname.replace(/^www\./,'');
    d.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();
      if(/^(_ga|_gid|_cl|CLID|MUID)/.test(n))['',';domain='+location.hostname,';domain=.'+dom].forEach(function(x){d.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+x})});
  })();

  /* Origen de la visita (solo esta página, nada guardado) */
  function host(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}}
  function propio(r){return r===location.hostname.replace(/^www\./,'')||/(^|\.)malquidebora\.com$|^deboramalqui\.github\.io$/.test(r)}
  var origen=(function(){
    var o={},r=host(d.referrer),t;
    ['utm_source','utm_medium','utm_campaign'].forEach(function(k){var v=q.get(k);if(v)o[k]=v.slice(0,100)});
    if(o.utm_source)t=o.utm_source+' / '+(o.utm_medium||'(sin medio)');
    else if(q.get('gclid'))t='google / cpc';
    else if(q.get('fbclid'))t='meta / social';
    else if(!r)t='directo';
    else if(propio(r))t='(navegación interna)';
    else{var ia=r.match(/chatgpt|openai|perplexity|claude|gemini|copilot|deepseek|you\.com/),bus=r.match(/google|bing|duckduckgo|yahoo|yandex|ecosia|baidu/);
      t=ia?(ia[0]==='openai'?'chatgpt':ia[0].replace('.com',''))+' / ia':bus?bus[0]+' / orgánico':/linkedin|lnkd\.in/.test(r)?'linkedin / social':/marketingmedido/.test(r)?'medido / referencia':r+' / referencia'}
    return t+(o.utm_campaign?' · '+o.utm_campaign:'');
  })();
  var oi=d.querySelector('form.s-form input[name="origen"]');if(oi)oi.value=origen;

  /* Acciones al contador propio */
  var EV=meta('didi-eventos'),lang=(d.documentElement.lang||'es').slice(0,2);
  var mc=location.pathname.match(/\/casos\/([\w-]+)\.html/),caso=mc?mc[1]:'';
  var listo=false,cola=[],espera=0;
  function enviar(){
    espera=0;if(!listo||!cola.length)return;
    var cuerpo=JSON.stringify({e:cola.splice(0,10)});
    try{if(navigator.sendBeacon&&navigator.sendBeacon(EV,new Blob([cuerpo],{type:'text/plain'}))){if(cola.length)enviar();return}}catch(e){}
    try{fetch(EV,{method:'POST',body:cuerpo,keepalive:true,mode:'no-cors'})}catch(e){}
    if(cola.length)enviar();
  }
  function ev(n,det){
    if(!EV||interno)return;
    cola.push({n:n,p:location.pathname,c:caso,d:String(det||'').slice(0,80),o:origen,l:lang});
    if(listo&&!espera)espera=setTimeout(enviar,1000);
  }
  addEventListener('pagehide',enviar);
  d.addEventListener('visibilitychange',function(){if(d.visibilityState==='hidden')enviar()});

  /* Conteo de visitas (Cloudflare) y primera acción, 3 s después de la carga.
     3/12 (Débora: «Sí, demoralo»): con el script de Cloudflare enseguida, el simulador de Lighthouse bajaba el puntaje a 97–99. */
  var CF=meta('didi-cloudflare');
  function arrancar(){
    if(interno)return;
    if(CF){var s=d.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon',JSON.stringify({token:CF}));d.head.appendChild(s)}
    if(EV){listo=true;cola.unshift({n:'vista',p:location.pathname,c:caso,d:'',o:origen,l:lang});enviar()}
  }
  function programar(){setTimeout(arrancar,3000)}
  if((CF||EV)&&!interno){if(d.readyState==='complete')programar();else addEventListener('load',programar)}
  if(!EV||interno)return;

  /* Lectura: llegó al 75 % de un caso (una vez por página) */
  if(caso){var leido=false;addEventListener('scroll',function(){
    if(leido)return;var h=d.documentElement,fin=(h.scrollTop+innerHeight)/Math.max(1,h.scrollHeight);
    if(fin>=.75){leido=true;ev('lectura')}},{passive:true})}

  /* Clics */
  function donde(el){return el.closest('.s-head')?'barra':el.closest('.s-fab')?'boton':el.closest('.s-foot')?'pie':'pagina'}
  d.addEventListener('click',function(e){
    var t=e.target;if(!t||!t.closest)return;
    var b=t.closest('[data-live]');if(b){ev('interactuar',b.getAttribute('data-live'));return}
    var a=t.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href')||'',u;try{u=new URL(a.href,location.href)}catch(x){return}
    if(/^mailto:/i.test(h)){ev('mail');return}
    if(/wa\.me|whatsapp\.com/i.test(u.hostname)){ev('whatsapp',donde(a));return}
    if(/linkedin\.com$/i.test(u.hostname)){ev('linkedin',donde(a));return}
    if(/campaign-suite-demo/.test(u.href)){ev('demo','campaign-suite');return}
    if(/coupons-pwa-demo/.test(u.href)){ev('demo','cupones');return}
    if(propio(u.hostname.replace(/^www\./,''))&&u.hostname!=='deboramalqui.github.io'){
      if(/contacto\.html$/.test(u.pathname)&&!/contacto\.html$/.test(location.pathname)){ev('contacto',donde(a));return}
      var de=(location.pathname.match(/^\/(es|en)\//)||[])[1],a2=(u.pathname.match(/^\/(es|en)\//)||[])[1];
      if(de&&a2&&de!==a2)ev('idioma',de+'>'+a2);
      return;
    }
    if(/^https?:$/.test(u.protocol))ev('saliente',u.hostname.replace(/^www\./,''));
  },true);

  /* Formulario: cuenta cuando se muestra el mensaje de enviado (no el clic) */
  var ok=d.querySelector('form.s-form .s-form__ok'),avisado=false;
  function revisar(){if(!avisado&&ok&&!ok.hidden){avisado=true;ev('formulario')}}
  if(ok){revisar();new MutationObserver(revisar).observe(ok,{attributes:true,attributeFilter:['hidden']})}
})();
