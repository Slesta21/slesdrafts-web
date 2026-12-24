/* Build 869: Besucherzahlen – legt nichts im Browser ab, keine Cookies. Aus mit „Nicht verfolgen“/GPC oder über den Knopf im Datenschutz. */
(function(){ if(window._sdZahl) return; var A="/.netlify/functions/bs-zahlen",N=navigator,W=window,D=document,f={},p={},g={},akt="",t0=0,sek=0,an=true;
W._sdZahl=function(k){ f[k]=(f[k]||0)+1; };
/* Build 871: benannte Zähler – weg (Draft-Schritte), map (im Draft gewählt), smap/sbr (in der Suche geöffnet). Nie freier Suchtext, nie Spielernamen. */
W._sdZahlN=function(a,k){ k=String(k||"").trim().slice(0,30); if(k){ var o=g[a]=g[a]||{}; o[k]=(o[k]||0)+1; } };
function aus(){ try{ return localStorage.getItem("sd_nz")==="1"; }catch(e){ return false; } }
W._sdZahlAus=function(el){ var a=!aus(); try{ a?localStorage.setItem("sd_nz","1"):localStorage.removeItem("sd_nz"); }catch(e){} an=!a; if(el) el.textContent=el.getAttribute(a?"data-aus":"data-an")||el.textContent; };
var HER=""; try{ var U0=new URL(location.href); HER=U0.searchParams.get("_q")||""; if(HER){ U0.searchParams.delete("_q"); history.replaceState(history.state,"",U0.pathname+U0.search+U0.hash); } }catch(e){}
try{ if(N.webdriver||N.doNotTrack==="1"||N.globalPrivacyControl||aus()||localStorage.getItem("sd_dev_key")) return; }catch(e){}
if(!/(^|\.)slesdrafts\.com$|^localhost$/.test(location.hostname)) return;
function seite(){ var s=location.pathname.replace(/\/+$/,"").replace(/\.html$/,"").toLowerCase(),h=location.hash.slice(1).split(/[=&\/]/)[0].toLowerCase(),t=null,l=D.querySelectorAll("[id^=tab-].visible"),i;
 if(/^\/(maps|brawlers)\b/.test(s)) return s.slice(1).split("/")[0]; if(s==="/guess"&&D.getElementById("tab-quiz")) s="/"; if(/^\/(tier-list|methodik|team|team-privat|guess|scrims|beleg|werkzeug)$/.test(s)) return s.slice(1); if(/^\/p\//.test(s)) return "profil";
 for(i=0;i<l.length;i++) if(l[i].offsetParent){ t=l[i].id.slice(4); break; } if(!t) return s.slice(1).replace(/[^a-z0-9]+/g,"-").slice(0,24)||"home";
 if(t==="pro"&&/^[a-z]{3,16}$/.test(h)&&h!=="pro") t="pro-"+h; return t.toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,24); }
function weg(o){ if(!an) return; var s=JSON.stringify(o); try{ if(N.sendBeacon&&N.sendBeacon(A,s)) return; }catch(e){} try{ fetch(A,{method:"POST",body:s,keepalive:true}).catch(function(){}); }catch(e){} }
function ref(){ try{ var u=new URLSearchParams(location.search).get("utm_source"); if(u&&/^[\w.-]{2,30}$/.test(u)) return u.indexOf(".")>0?u:u==="twitter"?"x.com":u+".com"; if(HER) return HER.slice(0,60); return D.referrer?new URL(D.referrer).hostname:""; }catch(e){ return ""; } }
function start(){ var u=N.userAgent||"",ip=/iPad/.test(u)||(N.platform==="MacIntel"&&N.maxTouchPoints>1),kl=D.body&&D.body.classList; akt=seite(); t0=Date.now();
 weg({t:1,p:akt,r:ref(),g:ip||(/Android/.test(u)&&!/Mobile/.test(u))?"tablet":/Mobi|iPhone|Android/.test(u)?"handy":"pc",
 b:/Discord/i.test(u)?"discord":/Edg/.test(u)?"edge":/OPR|Opera/.test(u)?"opera":/SamsungBrowser/.test(u)?"samsung":/Firefox|FxiOS/.test(u)?"firefox":/Chrome|CriOS/.test(u)?"chrome":/Safari/.test(u)?"safari":"andere",
 o:/iPhone|iPod/.test(u)||ip?"ios":/Android/.test(u)?"android":/Windows/.test(u)?"windows":/Mac/.test(u)?"macos":/Linux|CrOS/.test(u)?"linux":"andere",
 l:(D.documentElement.lang||N.language||"").slice(0,2),s:kl&&kl.contains("sd-klar")?"klar":kl&&/\bsd-/.test(D.body.className)?"bold":"",app:N.standalone||(W.matchMedia&&matchMedia("(display-mode: standalone)").matches)?1:0}); }
/* Build 879: Meta lädt seine Spiele erst beim Öffnen; bis die Ansicht steht (#meta, #bans …), hieße sie nur „pro“ → kurz warten */
var wart=0; function schau(n,fest){ var s=seite(); clearTimeout(wart); wart=0; n=+n||0; if(!fest&&s==="pro"&&akt!=="pro"&&n<20){ wart=setTimeout(function(){ schau(n+1); },400); return; } if(s&&s!==akt){ akt=s; p[s]=(p[s]||0)+1; } }
function ende(){ if(wart) schau(0,1); if(t0){ sek+=Date.now()-t0; t0=0; } var s=Math.round(sek/1000); if(s<1&&!Object.keys(f).length&&!Object.keys(p).length&&!Object.keys(g).length) return; weg({t:2,p:p,f:f,g:g,s:s}); p={}; f={}; g={}; sek=0; }
var los=function(){ setTimeout(function(){ if(D.visibilityState==="hidden"){ D.addEventListener("visibilitychange",function x(){ if(D.visibilityState==="visible"){ D.removeEventListener("visibilitychange",x); gehen(); } }); return; } gehen(); },1200); },da=0;
function gehen(){ if(da) return; da=1; start(); D.addEventListener("click",function(){ setTimeout(schau,500); },true); W.addEventListener("hashchange",function(){ setTimeout(schau,300); }); W.addEventListener("popstate",function(){ setTimeout(schau,300); });
 D.addEventListener("visibilitychange",function(){ if(D.visibilityState==="hidden") ende(); else if(!t0) t0=Date.now(); }); W.addEventListener("pagehide",ende); }
W.addEventListener("error",function(e){ if(e&&e.message&&!/^Script error|ResizeObserver/.test(e.message)) W._sdZahl("fehler"); });
if(D.readyState==="complete") los(); else W.addEventListener("load",los); })();
