/* Optional small script, runs last on the page. */
/* No "Which look fits you?" on the first visit: the page starts in the default look, the menu still switches it. */
try{ localStorage.setItem("sd_stil_frage","1"); }catch(e){}
/* The title and the team comparison are written by the old site code and redrawn on language change, so their text is set after each redraw. */
(function(){
  function put(sel,text){ var e=document.querySelector(sel); if(e&&e.textContent!==text) e.textContent=text; }
  /* The site code rewrites a title that has no .sd-stk[data-i] in it, so the new text sits inside one. */
  function title(text){ var h=document.querySelector("#hx-root .hx-hero-l>h1"); if(!h||h.textContent===text) return; h.innerHTML='<span class="sd-stk" data-i="0"><span class="kw9-zeile"></span></span>'; h.querySelector(".kw9-zeile").textContent=text; breite(); }
  /* --kb is the width of the title in em. home.css divides the window by it, so every language fits on one line. */
  function breite(){ var h=document.querySelector("#hx-root .hx-hero-l>h1"), z=h&&h.querySelector(".kw9-zeile"); if(!z||getComputedStyle(z).whiteSpace!=="nowrap") return; var f=parseFloat(getComputedStyle(h).fontSize), b=z.getBoundingClientRect().width; if(f&&b) h.style.setProperty("--kb",(b/f).toFixed(3)); }
  function texts(){
    var P=window._sdP9, T=P&&P.T; if(!T) return;
    title(T("Finde den besten Pick","Find the best pick"));
    put("#hx-root .hx-hero-l>p",T("Die Slengine liest Picks und Bans in deinem Brawl-Stars-Draft und zeigt dir die Siegchance.","Slengine reads the picks and bans in your Brawl Stars draft and shows your win chance."));
    if(!document.querySelector("#sd-wer.sd-wer-wf")) put("#sd-wer .sd-ak h2",T("Zwei Teams vergleichen","Compare two teams"));
    put(".sd-sph-l",T("Unterstützen","Support"));
    var sp=document.querySelector(".sd-sph"); if(sp){ sp.style.setProperty("background","transparent","important"); var a=T("Slesdrafts unterstützen","Support Slesdrafts"); if(sp.getAttribute("aria-label")!==a){ sp.setAttribute("aria-label",a); sp.title=T("Unterstützen","Support"); } }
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
