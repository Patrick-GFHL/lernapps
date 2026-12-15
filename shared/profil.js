/* Gemeinsames Profil für den Lern-Hub.
   Jede App hat ihren EIGENEN Rang, eigene Sterne und eigene Erfolge (Neustart-Gefühl in jeder App).
   Hier liegen nur: Name, Lern-Serie, Gesamt-XP, die Trophäen-Vitrine (alle Erfolge aller Apps)
   und die Meta-Erfolge, die sich automatisch aus Fach und Klassenstufe der Apps ergeben.
   Einbinden mit <script src="../shared/profil.js"></script>, dann window.LernHub nutzen. */
(function(){
  'use strict';
  var KEY = 'lernhub_profil_v1';
  /* Letzter Schultag je Klassenstufe (Baden-Württemberg). Ab diesem Tag kann der versteckte Erfolg
     „Klasse X abgeschlossen“ freigeschaltet werden. Für ein neues Schuljahr einfach eine Zeile ergänzen. */
  var SCHULJAHRESENDE = { 9: '2027-07-28' };

  /* ---------- Erledigte Arbeiten: Übungsmodus ohne Belohnung (Schalter im Eltern-Bereich, mit Eltern-PIN) ---------- */
  /* Von Claude eingetragene Sperren, nach Version nummeriert. Jede neue Version wird auf jedem Gerät einmal übernommen;
     danach gilt der Schalter im Eltern-Bereich. Neue Sperre: neue Nummer anhängen, z. B. 2:['bnt']. */
  var SPERR_LISTE = {1:['chemie-ka1', 'bio-immun-evo', 'geo-plattentektonik', 'nwt-waermelehre', 'nwt-statik', 'gesch-ns', 'musik-klassik']};
  function sperrInit(){ if(!P.gesperrt) P.gesperrt = {}; var v = P.sperrVersion || (P.sperrInit ? 1 : 0), neu = false;
    Object.keys(SPERR_LISTE).map(Number).sort(function(a,b){ return a-b; }).forEach(function(n){ if(n > v){ SPERR_LISTE[n].forEach(function(a){ P.gesperrt[a] = 1; }); v = n; neu = true; } });
    if(neu || !P.sperrInit){ P.sperrVersion = v; P.sperrInit = 1; save(); } }
  function isLocked(app){ sperrInit(); return !!P.gesperrt[app]; }
  function hashPin(pin){ return crypto.subtle.digest('SHA-256', new TextEncoder().encode('lernhub-eltern:' + pin)).then(function(b){ return Array.from(new Uint8Array(b)).map(function(x){ return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
  function lockBanner(app){ if(!isLocked(app) || document.getElementById('lockban')) return;
    var f = function(){ if(document.getElementById('lockban')) return; document.body.insertAdjacentHTML('afterbegin', '<div id="lockban" style="position:sticky;top:0;z-index:60;background:#2b6cb0;color:#fff;padding:8px 12px;font:600 15px system-ui,sans-serif;text-align:center;border-bottom:3px solid #163d66">📘 Übungsmodus: Diese Arbeit ist schon geschrieben. Üben geht weiter, aber hier gibt es keine Diamanten mehr.</div>'); };
    if(document.body) f(); else document.addEventListener('DOMContentLoaded', f); }
  function def(){ return {name:'', xp:0, xpByApp:{}, streak:{last:'',days:0}, ach:{}, apps:{}, log:[], coins:0, coinRest:0, karten:{}, glitzer:{}, pity:0, packs:0}; }
  /* Diamanten: 1 💎 pro 10 XP (XP sind schon durch die Anti-Farming-Bremse gewichtet).
     Diamanten kauft man Monster-Booster (3 Karten). Fair: 3. Karte mindestens selten, spätestens nach
     PITY_LEG Boostern eine legendäre Karte, doppelte Karten geben Diamanten zurück. */
  var XP_PRO_DIAMANT = 10, PACK_PREIS = 50, PITY_LEG = 12, GLITZER = 0.06;
  var W12 = {c:58, r:28, e:11, l:3}, W3 = {r:68, e:24, l:8}, BACK = {c:3, r:8, e:20, l:50};
  function farmCoins(){ if(typeof P.coins !== 'number') P.coins = 0; if(typeof P.coinRest !== 'number') P.coinRest = 0;
    if(!P.karten) P.karten = {}; if(!P.glitzer) P.glitzer = {}; if(typeof P.pity !== 'number') P.pity = 0; if(typeof P.packs !== 'number') P.packs = 0; }
  function roll(w){ var x = Math.random()*100, s = 0; for(var k in w){ s += w[k]; if(x < s) return k; } return Object.keys(w)[0]; }
  function load(){
    try{ var r = localStorage.getItem(KEY); if(r){ var o = JSON.parse(r); var d = def(); for(var k in o) d[k] = o[k]; if(!d.apps) d.apps = {}; if(!d.log) d.log = []; return d; } }catch(e){}
    return def();
  }
  var P = load();
  ['hub:kl9','hub:fach-chemie'].forEach(function(k){ delete P.ach[k]; });
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(P)); }catch(e){} }
  function day(d){ d = d || new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }

  function appIds(){ return Object.keys(P.apps); }
  function played(){ return appIds().filter(function(id){ return (P.xpByApp[id]||0) > 0; }); }
  function achOf(id){ return Object.keys(P.ach).filter(function(k){ return k.indexOf(id+':') === 0; }).length; }
  function complete(id){ var a = P.apps[id]; return a && a.achTotal > 0 && achOf(id) >= a.achTotal; }
  function appAchCount(){ return Object.keys(P.ach).filter(function(k){ return k.indexOf('hub:') !== 0; }).length; }
  function starsAll(){ return appIds().reduce(function(s,id){ return s + (P.apps[id].stars||0); }, 0); }
  function uniq(arr){ return arr.filter(function(v,i){ return arr.indexOf(v) === i; }); }

  /* Meta-Erfolge: feste + automatisch aus den registrierten Apps (je Klassenstufe und je Fach) */
  function globalList(){
    var L = [
      ['apps2','🧭','Allrounder','In 2 verschiedenen Lern-Apps gelernt.',function(){ return played().length >= 2; }],
      ['apps3','🎓','Universalgenie','In 3 verschiedenen Lern-Apps gelernt.',function(){ return played().length >= 3; }],
      ['subj2','🔀','Fächer-Mix','In 2 verschiedenen Fächern gelernt.',function(){ return uniq(played().map(function(id){ return P.apps[id].fach; })).length >= 2; }],
      ['comp1','💯','Komplettist','Alle Erfolge einer App gesammelt.',function(){ return appIds().filter(complete).length >= 1; }],
      ['comp3','🏛️','Sammler-Legende','In 3 Apps alle Erfolge gesammelt.',function(){ return appIds().filter(complete).length >= 3; }],
      ['str3','📅','Dranbleiber','3 Tage hintereinander gelernt.',function(){ return P.streak.days >= 3; }],
      ['str7','🗓️','Wochen-Held','7 Tage hintereinander gelernt.',function(){ return P.streak.days >= 7; }],
      ['str14','🏅','Eiserner Wille','14 Tage hintereinander gelernt.',function(){ return P.streak.days >= 14; }],
      ['ach25','🏆','Trophäenjäger','25 Erfolge in allen Apps zusammen.',function(){ return appAchCount() >= 25; }],
      ['ach100','👑','Trophäenkönig','100 Erfolge in allen Apps zusammen.',function(){ return appAchCount() >= 100; }],
      ['st50','🌌','Sternenhimmel','50 Sterne in allen Apps zusammen.',function(){ return starsAll() >= 50; }]
    ];
    /* Stufen statt „alles komplett“: so bleibt ein Ziel bestehen, auch wenn später neue Apps dazukommen */
    var KL = [[1,'🪵','Holz'],[2,'🪨','Stein'],[3,'🟠','Kupfer'],[4,'⛓️','Eisen'],[6,'🥇','Gold'],[8,'💎','Diamant'],[10,'🔱','Netherit']];
    uniq(appIds().map(function(id){ return P.apps[id].klasse; }).filter(Boolean)).sort().forEach(function(k){
      var ids = appIds().filter(function(id){ return P.apps[id].klasse === k; });
      KL.forEach(function(t){
        L.push(['kl'+k+'-'+t[2].toLowerCase(),t[1],'Klasse '+k+': '+t[2],t[0]+(t[0]===1?' Lern-App':' Lern-Apps')+' der Klasse '+k+' komplett (alle Erfolge).',function(){ return ids.filter(complete).length >= t[0]; }]);
      });
    });
    /* Versteckter Erfolg zum Schuljahresende: alle Apps der Klassenstufe komplett */
    Object.keys(SCHULJAHRESENDE).forEach(function(k){
      var end = SCHULJAHRESENDE[k];
      var ids = appIds().filter(function(id){ return String(P.apps[id].klasse) === String(k); });
      if(!ids.length) return;
      L.push(['kl'+k+'-abschluss','🎓','Klasse '+k+' abgeschlossen','Zum Schuljahresende alle Lern-Apps der Klasse '+k+' komplett gesammelt.',
        function(){ return day() >= end && ids.every(complete); }, true]);
    });
    var FA = [[2,'Profi'],[3,'Meister']];
    uniq(appIds().map(function(id){ return P.apps[id].fach; }).filter(Boolean)).sort().forEach(function(f){
      var ids = appIds().filter(function(id){ return P.apps[id].fach === f; });
      FA.forEach(function(t){
        L.push(['fach-'+f.toLowerCase()+'-'+t[0],t[0]===2?'🧪':'🔬',f+'-'+t[1],t[0]+' '+f+'-Apps komplett (alle Erfolge).',function(){ return ids.filter(complete).length >= t[0]; }]);
      });
    });
    return L;
  }


  /* ---------- Anti-Farming: abnehmende Belohnung + Bonus für Schwachstellen ----------
     Pro Station und Tag: Runde 1–2 volle Belohnung, Runde 3 halb, Runde 4 ein Viertel, ab Runde 5 ein Zehntel.
     Doppelte Belohnung, solange die Station noch keine 3 Sterne hat oder 5+ Tage nicht geübt wurde. */
  function farmInit(){ var t=day(); if(!P.farm || P.farm.day!==t){ P.farm={day:t,n:{},last:(P.farm&&P.farm.last)||{}}; } }
  function daysBetween(a,b){ return Math.round((new Date(b)-new Date(a))/864e5); }
  function peekMult(app,world,stars){
    farmInit(); var k=app+':'+world, n=P.farm.n[k]||0, last=P.farm.last[k];
    var dim = n<2?1 : n===2?0.5 : n===3?0.25 : 0.1;
    var weak = world!=='boss' && stars<3, stale = !!last && last!==day() && daysBetween(last,day())>=5;
    var bonus = (weak||stale)?2:1, m=dim*bonus;
    var parts=[];
    if(bonus===2) parts.push(weak?'Sterne fehlen noch':'lange nicht geübt');
    if(dim<1) parts.push((n+1)+'. Runde heute hier');
    var f=String(m).replace('.',',');
    var label = m===1 ? '' : (m>1?'🎁 Belohnung ×'+f:'⏬ Belohnung ×'+f)+(parts.length?' ('+parts.join(', ')+')':'');
    return {m:m,n:n,bonus:bonus,dim:dim,label:label};
  }
  function roundMult(app,world,stars){ var r=peekMult(app,world,stars); var k=app+':'+world; P.farm.n[k]=r.n+1; P.farm.last[k]=day(); save(); return r; }

  var listeners = [];
  function emit(ev){ listeners.forEach(function(f){ try{ f(ev); }catch(e){} }); }
  function checkGlobal(){
    var news = [];
    globalList().forEach(function(g){
      var id = 'hub:'+g[0];
      if(!P.ach[id] && g[4]()){ P.ach[id] = {t:Date.now(), app:'hub', icon:g[1], name:g[2], desc:g[3]}; news.push(P.ach[id]); }
    });
    if(news.length){ save(); news.forEach(function(a){ emit({type:'ach', ach:a}); }); }
    return news;
  }

  window.LernHub = {
    get: function(){ return P; },
    on: function(f){ listeners.push(f); },
    globalList: globalList,
    setName: function(n){ P.name = n; save(); },
    /* Jede App meldet sich an: {id, name, icon, fach, klasse, achTotal, maxStars, stars} */
    registerApp: function(info){ try{ lockBanner(info.id); }catch(e){}  var a = P.apps[info.id] || {}; for(var k in info) a[k] = info[k]; P.apps[info.id] = a; save(); checkGlobal(); },
    addXP: function(app, n){ P.xp += n; P.xpByApp[app] = (P.xpByApp[app]||0) + n; farmCoins(); if(n > 0 && !isLocked(app)){ P.coinRest += n; var c = Math.floor(P.coinRest / XP_PRO_DIAMANT); P.coins += c; P.coinRest -= c * XP_PRO_DIAMANT; } save(); checkGlobal(); },
    coins: function(){ farmCoins(); return P.coins; },
    PACK_PREIS: PACK_PREIS, XP_PRO_DIAMANT: XP_PRO_DIAMANT, PITY_LEG: PITY_LEG, BACK: BACK,
    karten: function(){ farmCoins(); return {karten:P.karten, glitzer:P.glitzer, pity:P.pity, packs:P.packs}; },
    /* liste: [[id, name, element, seltenheit], ...] */
    openPack: function(liste){
      farmCoins(); if(P.coins < PACK_PREIS) return null;
      P.coins -= PACK_PREIS; P.packs++; P.pity++;
      var out = [], im = {};
      for(var i = 0; i < 3; i++){
        var r = i < 2 ? roll(W12) : roll(W3);
        if(i === 2 && P.pity >= PITY_LEG && !out.some(function(o){ return o.r === 'l'; })) r = 'l';
        if(r === 'l') P.pity = 0;
        var pool = liste.filter(function(k){ return k[3] === r && !im[k[0]]; });
        if(r === 'e' || r === 'l'){ var fehlt = pool.filter(function(k){ return !(P.karten[k[0]] > 0); }); if(fehlt.length) pool = fehlt; }  /* epische/legendäre: zuerst fehlende */
        var id = pool[Math.floor(Math.random()*pool.length)][0];
        if((P.karten[id]||0) > 0){ var id2 = pool[Math.floor(Math.random()*pool.length)][0]; if(!(P.karten[id2] > 0)) id = id2; }  /* zweite Chance auf eine neue Karte */
        im[id] = 1;
        var neu = !(P.karten[id] > 0), shiny = Math.random() < GLITZER, neuGl = shiny && !P.glitzer[id];
        P.karten[id] = (P.karten[id]||0) + 1; if(shiny) P.glitzer[id] = 1;
        var back = (neu || neuGl) ? 0 : BACK[r]; P.coins += back;
        out.push({id:id, r:r, neu:neu, shiny:shiny, neuGl:neuGl, back:back});
      }
      save(); return out;
    },
    touchStreak: function(){
      var t = day(); if(P.streak.last === t) return;
      var y = new Date(); y.setDate(y.getDate()-1);
      P.streak.days = (P.streak.last === day(y)) ? P.streak.days + 1 : 1; P.streak.last = t; save(); checkGlobal();
    },
    has: function(app, id){ return !!P.ach[app+':'+id]; },
    unlock: function(app, id, icon, name, desc){
      var k = app+':'+id; if(P.ach[k]) return false;
      P.ach[k] = {t:Date.now(), app:app, icon:icon, name:name, desc:desc}; save(); checkGlobal(); return true;
    },
    /* Lernprotokoll: eine Zeile pro Runde (auch abgebrochene). Wird nur auf diesem Gerät gespeichert. */
    logRound: function(e){ e.t = Date.now(); P.log.push(e); if(P.log.length > 1500) P.log = P.log.slice(-1500); save(); },
    getLog: function(){ return P.log.slice(); },
    peekMult: peekMult, roundMult: roundMult,
    isLocked: isLocked,
    gesperrt: function(){ sperrInit(); return Object.assign({}, P.gesperrt); },
    setLocked: function(app, on){ sperrInit(); if(on) P.gesperrt[app] = 1; else delete P.gesperrt[app]; save(); },
    hasPin: function(){ return !!P.elternPin; },
    setPin: function(pin){ return hashPin(pin).then(function(h){ P.elternPin = h; save(); }); },
    checkPin: function(pin){ return hashPin(pin).then(function(h){ return h === P.elternPin; }); },
    countApp: achOf,
    checkGlobal: checkGlobal,
    exportData: function(){ return JSON.parse(JSON.stringify(P)); },
    importData: function(o){ var d = def(); for(var k in o) d[k] = o[k]; if(!d.apps) d.apps = {}; P = d; save(); },
    reset: function(){ P = def(); save(); }
  };
})();
