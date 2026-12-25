/* Optional small script, runs last on the page. */
/* No "Which look fits you?" on the first visit: the page starts in the default look, the menu still switches it. */
try{ localStorage.setItem("sd_stil_frage","1"); }catch(e){}
/* The title and the team comparison are written by the old site code and redrawn on language change, so their text is set after each redraw. */
(function(){
  function put(sel,text){ var e=document.querySelector(sel); if(e&&e.textContent!==text) e.textContent=text; }
  /* The site code rewrites a title that has no .sd-stk[data-i] in it, so the new text sits inside one. */
  // The start screen in base/ stays up until the title contains an .sd-p.
  function title(text){ var h=document.querySelector("#hx-root .hx-hero-l>h1"); if(!h||h.textContent===text) return; h.innerHTML='<span class="sd-stk" data-i="0"><span class="kw9-zeile"></span></span><i class="sd-p" hidden></i>'; h.querySelector(".kw9-zeile").textContent=text; breite(); }
  /* --kb is the width of the title in em. home.css divides the window by it, so every language fits on one line. */
  function breite(){ var h=document.querySelector("#hx-root .hx-hero-l>h1"), z=h&&h.querySelector(".kw9-zeile"); if(!z||getComputedStyle(z).whiteSpace!=="nowrap") return; var f=parseFloat(getComputedStyle(h).fontSize), b=z.getBoundingClientRect().width; if(f&&b) h.style.setProperty("--kb",(b/f).toFixed(3)); }
  function texts(){
    var P=window._sdP9, T=P&&P.T; if(!T) return;
    title(T("Finde den besten Pick","Find the best pick"));
    put("#hx-root .hx-hero-l>p",T("Die Slengine liest Picks und Bans in deinem Brawl-Stars-Draft und zeigt dir die Siegchance.","Slengine reads the picks and bans in your Brawl Stars draft and shows your win chance."));
    if(!document.querySelector("#sd-wer.sd-wer-wf")) put("#sd-wer .sd-ak h2",T("Zwei Teams vergleichen","Compare two teams"));
    put(".sd-sph-l",T("Unterstützen","Support"));
    var sp=document.querySelector(".sd-sph"); if(sp){ sp.style.setProperty("background","transparent","important"); sp.style.setProperty("padding","0","important"); sp.style.setProperty("width","40px","important"); var a=T("Slesdrafts unterstützen","Support Slesdrafts"); if(sp.getAttribute("aria-label")!==a){ sp.setAttribute("aria-label",a); sp.title=T("Unterstützen","Support"); } }
    var lab=document.querySelector("#sd-partner .lab"), n=lab&&[].filter.call(lab.childNodes,function(x){ return x.nodeType===3&&x.data.trim(); })[0], l=T("Offizieller Partner","Official partner"); if(n&&n.data!==l) n.data=l;
    var u=document.querySelector("#sd-partner .unter"), m=u&&u.firstChild; if(m&&m.nodeType===3&&m.data!=="Brawl Stars ") m.data="Brawl Stars ";
  }
  /* The page swaps MutationObserver for a version that waits up to 1.2 s. The original is still on the prototype; with it the old title never shows. */
  var Direct=MutationObserver.prototype.constructor;
  new Direct(texts).observe(document.body,{childList:true,subtree:true});
  texts();
  addEventListener("resize",breite); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(breite);
})();

/* Opening scene: --kp runs from 0 (title in front of the tilted map) to 1 (playable draft). The look is at the end of home.css. */
(function(){
  var gross=matchMedia("(min-width:1001px) and (min-height:680px) and (prefers-reduced-motion:no-preference)"), still=matchMedia("(prefers-reduced-motion:reduce)"), plan=0, last=null, lastHero=null;
  /* overflow on body stops position:sticky; html still clips sideways. A rule, not an inline style: the site clears body.style.overflow when it closes a window or changes the section. */
  var regel=document.createElement("style"); regel.textContent="html body.on-home:not(#u#u#u){overflow:visible!important}"; document.head.appendChild(regel);
  function weg(h){ return h.offsetHeight-innerHeight; }
  function setze(){ plan=0;
    var h=document.querySelector("#hx-root .hx-hero"), b=h&&h.querySelector(".w9-b"); if(!b) return;
    var p=still.matches?1:gross.matches?-h.getBoundingClientRect().top/(weg(h)*.8):(innerHeight*.62-b.getBoundingClientRect().top)/(innerHeight*.5);
    p=Math.max(0,Math.min(1,p)); p=Math.round(p*1000)/1000;
    if(p===last&&h===lastHero) return; last=p; lastHero=h;
    h.style.setProperty("--kp",p); h.classList.toggle("kw9-da",p>.7); }
  function los(){ if(!plan) plan=requestAnimationFrame(setze); }
  addEventListener("scroll",los,{passive:true}); addEventListener("resize",los);
  new (MutationObserver.prototype.constructor)(function(){ var h=document.querySelector("#hx-root .hx-hero"); if(h!==lastHero) setze(); }).observe(document.body,{childList:true,subtree:true});
  /* Keyboard: a control of the draft must be on screen when it gets the focus */
  document.addEventListener("focusin",function(e){ var h=e.target.closest&&e.target.closest("#hx-root .hx-hero"); if(!h||!gross.matches||!e.target.matches(":focus-visible")) return;
    if(e.target.closest(".w9")&&last<1) scrollTo(0,h.getBoundingClientRect().top+scrollY+weg(h)); else if(e.target.closest(".hx-cta")&&last>.3) scrollTo(0,0); });
  setze();
})();

/* Floating glass bar on phones: moving highlight, smaller while scrolling down, bent edge in Chromium. */
(function(){
  var Direct=MutationObserver.prototype.constructor, bar=null, tropfen=null, karte="", alt=scrollY;
  function aktiv(){ var b=[].slice.call(bar.querySelectorAll("button")), i=b.findIndex(function(x){ return x.classList.contains("an"); }); tropfen.hidden=i<0; if(i>=0) tropfen.style.setProperty("--kt",i); b.forEach(function(x,n){ if(n===i) x.setAttribute("aria-current","page"); else x.removeAttribute("aria-current"); }); }
  /* Only Chromium bends the page behind an element. Safari and Firefox say they can and then draw nothing, so CSS.supports is no help. */
  function kannBiegen(){ var d=navigator.userAgentData; return !!(d&&d.brands&&d.brands.some(function(x){ return x.brand==="Chromium"; })); }
  /* Displacement map: grey in the middle, red and green push the picture inwards near the edge. */
  function linse(){ var w=bar.offsetWidth, h=bar.offsetHeight, k=w+"x"+h; if(!w||k===karte) return; karte=k;
    var c=document.createElement("canvas"), g=c.getContext("2d"); c.width=w; c.height=h;
    var bild=g.createImageData(w,h), d=bild.data, r=h/2, rand=18;
    for(var y=0;y<h;y++) for(var x=0;x<w;x++){ var px=x+.5, py=y+.5, mx=Math.max(r,Math.min(w-r,px)), dx=px-mx, dy=py-r, l=Math.sqrt(dx*dx+dy*dy)||1, t=Math.max(0,1-(r-l)/rand), s=l>r?0:t*t, i=(y*w+x)*4;
      d[i]=128-dx/l*s*127; d[i+1]=128-dy/l*s*127; d[i+2]=128; d[i+3]=255; }
    g.putImageData(bild,0,0);
    var alt=document.getElementById("kw9-glas-svg"); if(alt) alt.remove();
    var box=document.createElement("div"); box.id="kw9-glas-svg"; box.setAttribute("aria-hidden","true"); box.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
    box.innerHTML='<svg width="0" height="0"><filter id="kw9-glas" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB" x="0" y="0" width="'+w+'" height="'+h+'"><feImage href="'+c.toDataURL()+'" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="none" result="k"/><feDisplacementMap in="SourceGraphic" in2="k" scale="44" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
    document.body.appendChild(box); bar.classList.add("kw9-linse"); }
  function start(){ var b=document.getElementById("sd-hl"); if(!b||b===bar) return; bar=b; karte="";
    tropfen=document.createElement("i"); tropfen.className="kw9-tropfen"; tropfen.setAttribute("aria-hidden","true"); bar.insertBefore(tropfen,bar.firstChild);
    aktiv(); new Direct(aktiv).observe(bar,{subtree:true,attributes:true,attributeFilter:["class"]});
    if(kannBiegen()){ linse(); new ResizeObserver(linse).observe(bar); } }
  addEventListener("scroll",function(){ if(!bar) return; var y=Math.max(0,scrollY), d=y-alt; if(y<80){ bar.classList.remove("kw9-klein"); alt=y; } else if(Math.abs(d)>12){ bar.classList.toggle("kw9-klein",d>0); alt=y; } },{passive:true});
  new Direct(start).observe(document.body,{childList:true}); start();
})();

/* Footer: the name across the window. --kf runs from 0 to 1 while it scrolls in and lifts the brawlers up behind the letters. */
(function(){
  var Direct=MutationObserver.prototype.constructor, still=matchMedia("(prefers-reduced-motion:reduce)"), name=null, plan=0;
  function setze(){ plan=0; if(!name) return; var r=name.getBoundingClientRect(), p=still.matches?1:(innerHeight-r.top-r.height*.25)/(r.height*.75); name.style.setProperty("--kf",Math.max(0,Math.min(1,p)).toFixed(3)); }
  function los(){ if(!plan) plan=requestAnimationFrame(setze); }
  function bau(){ var hf=document.querySelector(".site-footer .hf"), P=window._sdP9; if(!hf||!P||!window._sdFigur||hf.parentNode.querySelector(".kw9-name")) return;
    var steh=function(t,k,n){ var f=P.fig(k); return '<span class="kw9-steh">'+(f?'<span class="kw9-auf" style="--kn:'+n+'">'+f+'</span>':'')+t+'</span>'; };
    name=document.createElement("div"); name.className="kw9-name"; name.setAttribute("aria-hidden","true");
    name.innerHTML="Sl"+steh("es","Shelly",0)+"<i>d"+steh("ra","Spike",1)+"ft"+steh("s","Colt",2)+"</i>";
    hf.parentNode.insertBefore(name,hf.nextSibling);
    var T=P.T, ruf=document.createElement("div"); ruf.className="kw9-ruf"; ruf.innerHTML='<h2>'+T("Bereit für den nächsten Draft?","Ready for your next draft?")+'</h2><button type="button" onclick="_engOeffnen()">'+T("Slengine starten","Start Slengine")+'</button>';
    hf.insertBefore(ruf,hf.firstChild); setze(); }
  new Direct(bau).observe(document.body,{childList:true,subtree:true}); bau();
  addEventListener("scroll",los,{passive:true}); addEventListener("resize",los);
})();

/* Simulator: it caches the "not ready" answer and never asks again, so "Loading ..." stays until the first click. Drop that answer and redraw while a loader is showing. */
(function(){
  var versuch=0, stand="";
  setInterval(function(){
    var tab=document.getElementById("tab-sim"), lader=tab&&tab.classList.contains("visible")&&tab.querySelector(".dz-laden");
    if(!lader||typeof renderSim!=="function"||typeof _simngBanCache==="undefined"){ versuch=0; stand=""; return; }
    var s=(tab.querySelector(".dz-jetzt-t")||lader).textContent; if(s!==stand){ stand=s; versuch=0; }
    var feld=document.activeElement; if(++versuch>15||feld&&feld.tagName==="INPUT"&&tab.contains(feld)) return;
    _simngBanCache=_simngRecoCache=null; renderSim();
  },900);
})();

/* Search on phones: a result reacts on press and closes the panel, so the click that follows landed on whatever was underneath. Swallow that one click. */
(function(){
  var bis=0;
  document.addEventListener("pointerdown",function(e){ bis=e.target.closest&&e.target.closest("#nav-search-dd")?Date.now()+700:0; },true);
  window.addEventListener("click",function(e){ if(Date.now()<bis&&e.isTrusted&&!e.target.closest("#nav-search-dd,#sd-such")){ bis=0; e.preventDefault(); e.stopImmediatePropagation(); } },true);
})();

/* Plans: the empty state replaces the whole workspace, list included, so the first saved plan had nowhere to appear. Keep the workspace and put it back. */
(function(){
  var Direct=MutationObserver.prototype.constructor, weg=null, main=null;
  function zurueck(){ if(!weg||!main||!main.querySelector(".pl-leer")||typeof dpData==="undefined"||!dpData.length) return;
    main.classList.remove("pl-leer-box"); main.replaceChildren.apply(main,weg); weg=null; dpRender(); }
  new Direct(function(l){ l.forEach(function(m){ var n=[].slice.call(m.removedNodes); if(n.some(function(x){ return x.id==="dp-grid-wrap"||x.querySelector&&x.querySelector("#dp-grid-wrap"); })&&m.target.isConnected){ weg=n; main=m.target; } }); if(weg) zurueck(); })
    .observe(document.body,{childList:true,subtree:true});
})();

/* Back button: the site replaces the history entry when the section changes, so Back left the page. Add an entry for every section the visitor opens. */
(function(){
  var klick=0, zurueck=0, alt=window.showTab; if(typeof alt!=="function") return;
  function offen(){ var v=document.querySelector(".section.visible"); return v?v.id.slice(4):""; }
  function merke(t){ history.replaceState(Object.assign({},history.state,{kwTab:t}),""); }
  window.showTab=function(n){ var von=offen(), e=window.event, r;
    if(!von||n===von||Date.now()-klick>1500||Date.now()<zurueck||e&&/^(popstate|hashchange)$/.test(e.type)) return alt.apply(this,arguments);
    klick=0; merke(von); history.pushState(null,"",location.href); r=alt.apply(this,arguments);
    setTimeout(function(){ var t=offen(); if(t!==von) merke(t); },60); return r; };
  for(var k in alt) window.showTab[k]=alt[k];
  ["pointerdown","click","keydown"].forEach(function(t){ addEventListener(t,function(e){ if(e.isTrusted) klick=Date.now(); },true); });
  addEventListener("popstate",function(e){ zurueck=Date.now()+600; var t=e.state&&e.state.kwTab; if(t&&t!==offen()) showTab(t,document.getElementById("tab-btn-"+t)); });
})();
