/* Medición v4 (3/12/2026) · www.malquidebora.com
   Decisión de Débora (3/12, «Solo Cloudflare»): sin aviso de cookies, sin Google Analytics y sin Clarity.
   Todas las visitas se cuentan con Cloudflare Web Analytics, que no usa cookies ni guarda nada en el navegador.
   - Lee <meta name="didi-cloudflare" content="…">. Sin esa meta no cuenta.
   - ?interno=1 marca este navegador como de Débora (no cuenta); ?interno=0 lo desmarca.
   - El formulario lleva el origen de la visita como campo oculto (calculado en el momento, sin guardar nada).
   - Limpia lo que dejó la versión anterior en navegadores que habían aceptado (claves y cookies de GA4/Clarity). */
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

  /* Conteo sin cookies */
  var CF=meta('didi-cloudflare');
  function contar(){var s=d.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon',JSON.stringify({token:CF}));d.head.appendChild(s)}
  /* 3/12 (Débora: «Sí, demoralo»): el conteo arranca 3 s después de la carga. Los tiempos reales no cambiaban, pero el simulador de Lighthouse contaba el script de Cloudflare
     y bajaba el puntaje a 97–99. Quien se va antes de 3 s no se cuenta. */
  function programar(){setTimeout(contar,3000)}
  if(CF&&!interno){if(d.readyState==='complete')programar();else addEventListener('load',programar)}

  /* Origen para el formulario (solo esta página, nada guardado) */
  var oi=d.querySelector('form.s-form input[name="origen"]');if(!oi)return;
  function host(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}}
  function propio(r){return r===location.hostname.replace(/^www\./,'')||/(^|\.)malquidebora\.com$|^deboramalqui\.github\.io$/.test(r)}
  var o={},r=host(d.referrer);
  ['utm_source','utm_medium','utm_campaign'].forEach(function(k){var v=q.get(k);if(v)o[k]=v.slice(0,100)});
  var t;
  if(o.utm_source)t=o.utm_source+' / '+(o.utm_medium||'(sin medio)');
  else if(q.get('gclid'))t='google / cpc';
  else if(q.get('fbclid'))t='meta / social';
  else if(!r)t='directo';
  else if(propio(r))t='(navegación interna)';
  else{var ia=r.match(/chatgpt|openai|perplexity|claude|gemini|copilot|deepseek|you\.com/),bus=r.match(/google|bing|duckduckgo|yahoo|yandex|ecosia|baidu/);
    t=ia?(ia[0]==='openai'?'chatgpt':ia[0].replace('.com',''))+' / ia':bus?bus[0]+' / orgánico':/linkedin|lnkd\.in/.test(r)?'linkedin / social':/marketingmedido/.test(r)?'medido / referencia':r+' / referencia'}
  oi.value=t+(o.utm_campaign?' · '+o.utm_campaign:'');
})();
