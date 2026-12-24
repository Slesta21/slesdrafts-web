/* Optional small script, runs last on the page. */
/* The title and the team comparison are written by the old site code and redrawn on language change, so their text is set after each redraw. */
(function(){
  function put(sel,text){ var e=document.querySelector(sel); if(e&&e.textContent!==text) e.textContent=text; }
  /* The site code rewrites a title that has no .sd-stk[data-i] in it, so the new text sits inside one. */
  function title(text){ var h=document.querySelector("#hx-root .hx-hero-l>h1"); if(!h||h.textContent===text) return; h.innerHTML='<span class="sd-stk" data-i="0"></span>'; h.firstChild.textContent=text; }
  function texts(){
    var P=window._sdP9, T=P&&P.T; if(!T) return;
    title(T("Finde den besten Pick für deinen Brawl-Stars-Draft","Find the best pick for your Brawl Stars draft"));
    put("#hx-root .hx-hero-l>p",T("Die Slengine liest Picks und Bans mit und zeigt dir die Siegchance.","Slengine reads the picks and bans and shows your win chance."));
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
})();
