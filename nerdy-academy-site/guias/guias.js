/* Analítica de las guías. Misma regla que la portada: Google Analytics solo se carga si el
   visitante lo acepta. La decisión se comparte con el resto del sitio (tna-consent).
   GA4_ID debe ser igual al de index.html. */
(function(){
  var GA4_ID="G-X3EC71CVN3", KEY="tna-consent", box=null;
  function get(){ try{ return localStorage.getItem(KEY); }catch(x){ return null; } }
  function load(){
    if(window.__tnaGA) return;
    window.__tnaGA=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){ dataLayer.push(arguments); };
    gtag("js",new Date());
    gtag("config",GA4_ID);
    var s=document.createElement("script"); s.async=true;
    s.src="https://www.googletagmanager.com/gtag/js?id="+GA4_ID;
    document.head.appendChild(s);
  }
  function choose(v){
    try{ localStorage.setItem(KEY,v); }catch(x){}
    if(box){ box.remove(); box=null; }
    if(v==="granted") load(); else if(window.__tnaGA) location.reload();
  }
  function show(){
    if(box) return;
    box=document.createElement("div");
    box.className="consent"; box.setAttribute("role","dialog"); box.setAttribute("aria-label","Cookies de analítica");
    box.innerHTML='<p>Usamos Google Analytics para entender cómo se usa el sitio y mejorarlo. Solo se activa si aceptas. <a href="/privacidad.html">Política de privacidad</a></p><div><button type="button" data-v="granted">Aceptar</button><button type="button" data-v="denied">Rechazar</button></div>';
    box.addEventListener("click",function(e){ var v=e.target.getAttribute("data-v"); if(v) choose(v); });
    document.body.appendChild(box);
  }
  var prefs=document.getElementById("cookie-prefs");
  if(prefs){ prefs.hidden=false; prefs.addEventListener("click",show); }
  document.addEventListener("click",function(e){
    var a=e.target.closest('a[href$="#unete"]');
    if(a && window.gtag) gtag("event","cta_click",{cta_text:a.textContent.trim().slice(0,60)});
  });
  if(get()==="granted") load(); else if(!get()) show();
})();
