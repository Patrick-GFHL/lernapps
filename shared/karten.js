/* Monster-Sammelkarten für den Lern-Hub. Alle Monster, Namen und das Kartendesign sind eigene Erfindungen.
   Die Bilder werden als SVG aus dem Kartennamen erzeugt (gleicher Name = immer gleiches Monster). */
(function(){
  'use strict';
  var EL = {
    feuer:   {n:'Feuer',   i:'🔥', a:'#ff7a1a', b:'#c3260c', c:'#ffd23f'},
    wasser:  {n:'Wasser',  i:'💧', a:'#3fa9f5', b:'#1a4fa0', c:'#b9ecff'},
    erde:    {n:'Erde',    i:'🪨', a:'#b98a52', b:'#5e4022', c:'#e3c79a'},
    blitz:   {n:'Blitz',   i:'⚡', a:'#8f7bff', b:'#33228f', c:'#d8f6ff'},
    eis:     {n:'Eis',     i:'❄️', a:'#9be7ff', b:'#3c8fb8', c:'#ffffff'},
    natur:   {n:'Natur',   i:'🌿', a:'#6fcf4a', b:'#2b7a1f', c:'#d6ff9c'},
    schatten:{n:'Schatten',i:'🌑', a:'#8a63d2', b:'#2c1f4a', c:'#d1b8ff'},
    licht:   {n:'Licht',   i:'✨', a:'#ffe680', b:'#d49b00', c:'#fffbe6'}
  };
  var RAR = {
    c:{n:'Gewöhnlich', g:'◆',    col:'#b8b8c0', back:3},
    r:{n:'Selten',     g:'◆◆',   col:'#5fd3ff', back:8},
    e:{n:'Episch',     g:'◆◆◆',  col:'#c77dff', back:20},
    l:{n:'Legendär',   g:'◆◆◆◆', col:'#ffc23d', back:50}
  };
  /* id, Name, Element, Seltenheit, Angriff, Abwehr, Text */
  var KARTEN = [
    ['zunderbold','Zunderbold','feuer','c',22,14,'Hustet beim Lachen kleine Funken.'],
    ['glimmwicht','Glimmwicht','feuer','c',18,18,'Wärmt nachts Höhlen auf, wenn man nett fragt.'],
    ['kohlkrabbe','Kohlkrabbe','feuer','r',34,30,'Ihre Scheren glühen wie frische Grillkohle.'],
    ['lavaborg','Lavaborg','feuer','e',58,46,'Schläft in Vulkanen und schnarcht Rauchringe.'],
    ['solaron','Solaron','feuer','l',88,70,'Man sagt, er hat ein Stück Sonne verschluckt.'],
    ['tropfling','Tropfling','wasser','c',16,20,'Wird bei Regen doppelt so groß.'],
    ['blubbquall','Blubbquall','wasser','c',20,16,'Spricht nur in Blubberblasen.'],
    ['strudelfisch','Strudelfisch','wasser','r',36,28,'Dreht sich so schnell, dass Wellen entstehen.'],
    ['tiefseewacht','Tiefseewacht','wasser','e',52,60,'Bewacht versunkene Schätze seit 1000 Jahren.'],
    ['leviaqua','Leviaqua','wasser','l',84,78,'Wenn er taucht, sinkt der Meeresspiegel.'],
    ['kieselkopf','Kieselkopf','erde','c',18,24,'Rollt lieber, als zu laufen.'],
    ['moosbrocken','Moosbrocken','erde','c',14,28,'Auf seinem Rücken wachsen kleine Pilze.'],
    ['grabwurm','Grabwurm','erde','r',32,34,'Gräbt Tunnel schneller als jeder Bagger.'],
    ['felsenkoloss','Felsenkoloss','erde','e',56,66,'Ein Schritt von ihm, und die Erde bebt leicht.'],
    ['terragor','Terragor','erde','l',80,92,'Gebirge sind die Zacken auf seinem Rücken.'],
    ['surrbrumm','Surrbrumm','blitz','c',22,12,'Lädt sich an Steckdosen auf. Bitte nicht nachmachen!'],
    ['zappelfunk','Zappelfunk','blitz','c',24,10,'Kann keine Sekunde stillsitzen.'],
    ['funkfalke','Funkfalke','blitz','r',40,22,'Fliegt so schnell, dass es hinter ihm knallt.'],
    ['donnerwidder','Donnerwidder','blitz','e',62,40,'Seine Hörner ziehen Gewitter an.'],
    ['fulgarion','Fulgarion','blitz','l',94,62,'Jeder Blitz am Himmel ist sein Gruß.'],
    ['frostflocke','Frostflocke','eis','c',16,20,'Keine Frostflocke gleicht der anderen.'],
    ['eiszapfi','Eiszapfi','eis','c',20,18,'Hängt kopfüber an Dachrinnen und kichert.'],
    ['graupelgeist','Graupelgeist','eis','r',30,32,'Bringt im April plötzlichen Hagel.'],
    ['gletscherbaer','Gletscherbär','eis','e',54,58,'Sein Fell ist kälter als der Nordpol.'],
    ['boreon','Boreon','eis','l',82,84,'Malt die Polarlichter an den Himmel.'],
    ['knospling','Knospling','natur','c',14,22,'Blüht auf, wenn man ihm Wasser gibt.'],
    ['pilzpaul','Pilzpaul','natur','c',18,20,'Riecht nach Waldboden nach dem Regen.'],
    ['rankenschlange','Rankenschlange','natur','r',34,30,'Klettert lautlos an jedem Baum hoch.'],
    ['waldwaechter','Waldwächter','natur','e',50,62,'Kennt jeden Baum im Wald beim Namen.'],
    ['sylvara','Sylvara','natur','l',78,88,'Wo sie geht, wächst sofort eine Wiese.'],
    ['nebelwusel','Nebelwusel','schatten','c',20,16,'Taucht nur bei dichtem Nebel auf.'],
    ['daemmerkauz','Dämmerkauz','schatten','c',22,18,'Sieht im Dunkeln besser als bei Tag.'],
    ['schattenpranke','Schattenpranke','schatten','r',38,26,'Schleicht so leise wie ein Schatten.'],
    ['albtraumritter','Albtraumritter','schatten','e',60,48,'Trägt eine Rüstung aus Mitternacht.'],
    ['nocturon','Nocturon','schatten','l',90,72,'Wenn er die Augen schließt, wird es Nacht.'],
    ['glanzi','Glanzi','licht','c',16,18,'Leuchtet wie eine kleine Taschenlampe.'],
    ['leuchtmotte','Leuchtmotte','licht','c',18,16,'Fliegt immer zum hellsten Stern.'],
    ['prismafuchs','Prismafuchs','licht','r',34,30,'Sein Schweif zerlegt Licht in Regenbögen.'],
    ['sonnenhueter','Sonnenhüter','licht','e',56,54,'Weckt jeden Morgen die Sonne.'],
    ['aurelion','Aurelion','licht','l',86,80,'Strahlt heller als tausend Kerzen.']
  ];
  var BY = {}; KARTEN.forEach(function(k){ BY[k[0]] = k; });

  /* ---------- Monster-Generator (deterministisch aus der ID) ---------- */
  function rng(seed){ var h = 2166136261; for(var i = 0; i < seed.length; i++){ h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function(){ h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function art(id, shiny){
    var k = BY[id], e = EL[k[2]], r = rng(id), rar = k[3];
    var big = {c:0.82, r:0.9, e:0.98, l:1.05}[rar];
    var a = e.a, b = e.b, c = e.c;
    if(shiny){ a = shift(a); b = shift(b); }
    var shape = Math.floor(r()*3), W = 120, cx = 60, cy = 72;
    var bw = (30 + r()*8)*big, bh = (30 + r()*10)*big;
    var s = '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">';
    s += '<defs><radialGradient id="g'+id+'" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="'+c+'"/><stop offset=".45" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></radialGradient></defs>';
    // Hintergrund-Aura
    s += '<circle cx="60" cy="64" r="'+(46*big)+'" fill="'+a+'" opacity=".18"/>';
    // Element-Merkmale hinter dem Körper
    s += behind(k[2], cx, cy, bw, bh, a, b, c, r, rar);
    // Flügel ab episch
    if(rar === 'e' || rar === 'l'){ var wy = cy - bh*0.3; s += '<path d="M'+(cx-bw*0.7)+' '+wy+' q-'+(30*big)+' -'+(28*big)+' -'+(36*big)+' '+(6*big)+' q'+(18*big)+' -'+(2*big)+' '+(30*big)+' '+(18*big)+'z" fill="'+b+'" opacity=".85"/>';
      s += '<path d="M'+(cx+bw*0.7)+' '+wy+' q'+(30*big)+' -'+(28*big)+' '+(36*big)+' '+(6*big)+' q-'+(18*big)+' -'+(2*big)+' -'+(30*big)+' '+(18*big)+'z" fill="'+b+'" opacity=".85"/>'; }
    // Füße
    s += '<ellipse cx="'+(cx-bw*0.45)+'" cy="'+(cy+bh*0.95)+'" rx="'+(9*big)+'" ry="'+(6*big)+'" fill="'+b+'"/><ellipse cx="'+(cx+bw*0.45)+'" cy="'+(cy+bh*0.95)+'" rx="'+(9*big)+'" ry="'+(6*big)+'" fill="'+b+'"/>';
    // Körper
    if(shape === 0) s += '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+bw+'" ry="'+bh+'" fill="url(#g'+id+')" stroke="'+b+'" stroke-width="2.5"/>';
    else if(shape === 1) s += '<path d="M'+cx+' '+(cy-bh*1.15)+' C'+(cx+bw*1.25)+' '+(cy-bh*0.9)+' '+(cx+bw*1.1)+' '+(cy+bh)+' '+cx+' '+(cy+bh)+' C'+(cx-bw*1.1)+' '+(cy+bh)+' '+(cx-bw*1.25)+' '+(cy-bh*0.9)+' '+cx+' '+(cy-bh*1.15)+'z" fill="url(#g'+id+')" stroke="'+b+'" stroke-width="2.5"/>';
    else s += '<rect x="'+(cx-bw)+'" y="'+(cy-bh)+'" width="'+(bw*2)+'" height="'+(bh*2)+'" rx="'+(bw*0.55)+'" fill="url(#g'+id+')" stroke="'+b+'" stroke-width="2.5"/>';
    // Bauch
    s += '<ellipse cx="'+cx+'" cy="'+(cy+bh*0.35)+'" rx="'+(bw*0.55)+'" ry="'+(bh*0.45)+'" fill="'+c+'" opacity=".55"/>';
    // Element-Merkmale vor dem Körper
    s += front(k[2], cx, cy, bw, bh, a, b, c, r);
    // Augen
    var eyes = r() < 0.15 ? 1 : (r() < 0.12 && rar !== 'c' ? 3 : 2), ey = cy - bh*0.25, es = (7 + r()*3)*big;
    var xs = eyes === 1 ? [cx] : eyes === 2 ? [cx - bw*0.38, cx + bw*0.38] : [cx - bw*0.45, cx, cx + bw*0.45];
    xs.forEach(function(x, i){ var yy = eyes === 3 && i === 1 ? ey - es*0.9 : ey;
      s += '<ellipse cx="'+x+'" cy="'+yy+'" rx="'+es+'" ry="'+(es*1.15)+'" fill="#fff" stroke="'+b+'" stroke-width="1.5"/>';
      s += '<circle cx="'+(x+es*0.15)+'" cy="'+(yy+es*0.15)+'" r="'+(es*0.55)+'" fill="#1b1b22"/><circle cx="'+(x+es*0.35)+'" cy="'+(yy-es*0.2)+'" r="'+(es*0.2)+'" fill="#fff"/>'; });
    // Mund
    var my = cy + bh*0.15, mt = Math.floor(r()*3);
    if(mt === 0) s += '<path d="M'+(cx-7*big)+' '+my+' q'+(7*big)+' '+(7*big)+' '+(14*big)+' 0" stroke="#1b1b22" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    else if(mt === 1) s += '<path d="M'+(cx-8*big)+' '+my+' q'+(8*big)+' '+(10*big)+' '+(16*big)+' 0z" fill="#1b1b22"/><path d="M'+(cx-4*big)+' '+my+' l'+(2*big)+' '+(4*big)+' l'+(2*big)+' -'+(4*big)+'z" fill="#fff"/>';
    else s += '<ellipse cx="'+cx+'" cy="'+(my+2)+'" rx="'+(4*big)+'" ry="'+(3*big)+'" fill="#1b1b22"/>';
    // Bäckchen (nicht bei Blitz)
    if(k[2] !== 'blitz') s += '<ellipse cx="'+(cx-bw*0.62)+'" cy="'+(my-1)+'" rx="'+(5*big)+'" ry="'+(3*big)+'" fill="#ff6b8a" opacity=".45"/><ellipse cx="'+(cx+bw*0.62)+'" cy="'+(my-1)+'" rx="'+(5*big)+'" ry="'+(3*big)+'" fill="#ff6b8a" opacity=".45"/>';
    // Krone für Legendäre
    if(rar === 'l'){ var ty = cy - bh*1.05 - 6; s += '<path d="M'+(cx-14)+' '+ty+' l4 -14 l6 9 l4 -13 l4 13 l6 -9 l4 14z" fill="#ffc23d" stroke="#8a5a00" stroke-width="1.5"/>'; }
    if(shiny) s += sparkles(r);
    return s + '</svg>';
  }
  function behind(el, cx, cy, bw, bh, a, b, c, r, rar){
    var s = '', t = cy - bh;
    if(el === 'feuer'){ s += '<path d="M'+(cx-12)+' '+(t+8)+' q-4 -22 12 -34 q-2 14 10 18 q6 -10 2 -20 q14 12 6 36z" fill="'+c+'" stroke="'+b+'" stroke-width="2"/>';
      s += '<path d="M'+(cx+bw*0.9)+' '+(cy+bh*0.4)+' q22 4 26 -16 q-8 6 -12 2 q4 -10 -2 -16 q-4 18 -14 18z" fill="'+a+'" stroke="'+b+'" stroke-width="2"/>'; }
    else if(el === 'wasser'){ s += '<path d="M'+cx+' '+(t-18)+' q-12 16 0 24 q12 -8 0 -24z" fill="'+c+'" stroke="'+b+'" stroke-width="2"/>';
      s += '<path d="M'+(cx+bw*0.85)+' '+(cy+bh*0.2)+' q20 -10 22 6 q-12 -2 -20 10z" fill="'+a+'" stroke="'+b+'" stroke-width="2"/>'; }
    else if(el === 'erde'){ for(var i = 0; i < 3; i++){ var x = cx - 16 + i*16; s += '<path d="M'+(x-8)+' '+(t+6)+' l8 -'+(14+i%2*6)+' l8 '+(14+i%2*6)+'z" fill="'+b+'"/>'; } }
    else if(el === 'blitz'){ s += '<path d="M'+(cx-bw*0.4)+' '+(t+4)+' l-6 -14 l8 2 l-6 -14" stroke="'+b+'" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M'+(cx+bw*0.4)+' '+(t+4)+' l6 -14 l-8 2 l6 -14" stroke="'+b+'" stroke-width="3" fill="none" stroke-linejoin="round"/>';
      s += '<circle cx="'+cx+'" cy="'+(cy+bh*0.05)+'" r="'+(bw*1.18)+'" fill="none" stroke="'+c+'" stroke-width="2" stroke-dasharray="4 7" opacity=".8"/>'; }
    else if(el === 'eis'){ for(var j = 0; j < 4; j++){ var xx = cx - 18 + j*12; s += '<path d="M'+(xx-5)+' '+(t+6)+' l5 -'+(16+(j%2)*8)+' l5 '+(16+(j%2)*8)+'z" fill="'+c+'" stroke="'+b+'" stroke-width="1.5"/>'; } }
    else if(el === 'natur'){ s += '<path d="M'+cx+' '+(t+4)+' q-2 -12 0 -16" stroke="'+b+'" stroke-width="3" fill="none"/><path d="M'+cx+' '+(t-10)+' q-18 -10 -22 4 q14 4 22 -4z" fill="'+a+'" stroke="'+b+'" stroke-width="1.5"/><path d="M'+cx+' '+(t-12)+' q18 -12 22 2 q-14 6 -22 -2z" fill="'+c+'" stroke="'+b+'" stroke-width="1.5"/>'; }
    else if(el === 'schatten'){ for(var m = 0; m < 3; m++){ s += '<path d="M'+(cx-bw+m*bw)+' '+(cy+bh*0.6)+' q-6 18 6 30 q-2 -14 8 -20" fill="'+b+'" opacity=".7"/>'; }
      s += '<path d="M'+(cx-bw*0.5)+' '+(t+6)+' l-6 -18 l12 10z M'+(cx+bw*0.5)+' '+(t+6)+' l6 -18 l-12 10z" fill="'+b+'"/>'; }
    else if(el === 'licht'){ s += '<ellipse cx="'+cx+'" cy="'+(t-10)+'" rx="18" ry="5" fill="none" stroke="#ffd23f" stroke-width="3.5"/>';
      for(var n = 0; n < 8; n++){ var ang = n*Math.PI/4, R1 = bw*1.25, R2 = bw*1.5; s += '<line x1="'+(cx+Math.cos(ang)*R1)+'" y1="'+(cy+Math.sin(ang)*R1)+'" x2="'+(cx+Math.cos(ang)*R2)+'" y2="'+(cy+Math.sin(ang)*R2)+'" stroke="'+a+'" stroke-width="3" stroke-linecap="round" opacity=".7"/>'; } }
    return s;
  }
  function front(el, cx, cy, bw, bh, a, b, c, r){
    if(el === 'erde') return '<circle cx="'+(cx-bw*0.5)+'" cy="'+(cy+bh*0.55)+'" r="4" fill="'+b+'" opacity=".5"/><circle cx="'+(cx+bw*0.55)+'" cy="'+(cy+bh*0.2)+'" r="3" fill="'+b+'" opacity=".5"/>';
    if(el === 'eis') return '<path d="M'+(cx-bw*0.7)+' '+(cy+bh*0.5)+' l4 -6 l4 6 l-4 6z" fill="#fff" opacity=".8"/>';
    if(el === 'natur') return '<circle cx="'+(cx+bw*0.6)+'" cy="'+(cy+bh*0.55)+'" r="4" fill="#ff8fb3"/><circle cx="'+(cx+bw*0.6)+'" cy="'+(cy+bh*0.55)+'" r="1.6" fill="#ffd23f"/>';
    return '';
  }
  function sparkles(r){ var s = ''; for(var i = 0; i < 6; i++){ var x = 10 + r()*100, y = 10 + r()*100, z = 3 + r()*4;
    s += '<path d="M'+x+' '+(y-z)+' L'+(x+z*0.3)+' '+(y-z*0.3)+' L'+(x+z)+' '+y+' L'+(x+z*0.3)+' '+(y+z*0.3)+' L'+x+' '+(y+z)+' L'+(x-z*0.3)+' '+(y+z*0.3)+' L'+(x-z)+' '+y+' L'+(x-z*0.3)+' '+(y-z*0.3)+'z" fill="#fff"/>'; } return s; }
  function shift(hex){ var n = parseInt(hex.slice(1), 16), R = n >> 16 & 255, G = n >> 8 & 255, B = n & 255; return '#' + [B, R, G].map(function(v){ return ('0' + v.toString(16)).slice(-2); }).join(''); }

  /* ---------- Karte als HTML ---------- */
  function cardHTML(id, opt){
    opt = opt || {}; var k = BY[id], e = EL[k[2]], ra = RAR[k[3]];
    return '<div class="mk r-'+k[3]+(opt.shiny ? ' shiny' : '')+'" style="--a:'+e.a+';--b:'+e.b+';--c:'+e.c+';--rc:'+ra.col+'">'+
      '<div class="mk-top"><span class="mk-n">'+k[1]+'</span><span class="mk-el" title="'+e.n+'">'+e.i+'</span></div>'+
      '<div class="mk-art">'+art(id, opt.shiny)+'</div>'+
      '<div class="mk-stats"><span>⚔️ '+k[4]+'</span><span>🛡️ '+k[5]+'</span></div>'+
      '<div class="mk-txt">'+k[6]+'</div>'+
      '<div class="mk-bot"><span style="color:'+ra.col+'">'+ra.g+' '+ra.n+'</span>'+(opt.shiny ? '<span>✨ Glitzer</span>' : '')+(opt.count > 1 ? '<span>×'+opt.count+'</span>' : '')+'</div></div>';
  }
  var CSS = '.mk{position:relative;width:170px;border:4px solid var(--line,#0b0b0e);background:linear-gradient(160deg,var(--b),#15151b 70%);padding:7px;color:#f1efe6;font-size:12px;box-shadow:0 0 0 2px var(--rc) inset,inset -4px -4px 0 rgba(0,0,0,.35);overflow:hidden}'+
    '.mk-top{display:flex;justify-content:space-between;align-items:center;font-family:"Press Start 2P",monospace;font-size:8.5px;line-height:1.4;gap:4px}.mk-el{font-size:15px}'+
    '.mk-art{margin:6px 0;background:radial-gradient(circle at 50% 45%,var(--c),var(--a) 55%,var(--b));border:3px solid #0b0b0e;aspect-ratio:1}.mk-art svg{width:100%;height:100%;display:block}'+
    '.mk-stats{display:flex;justify-content:space-around;font-weight:700;font-size:14px}.mk-txt{font-size:11.5px;line-height:1.3;color:#cfcbbf;min-height:30px;margin:4px 0}'+
    '.mk-bot{display:flex;justify-content:space-between;font-size:11px;font-weight:700;gap:4px}'+
    '.mk.r-l{box-shadow:0 0 0 3px #ffc23d inset,0 0 18px rgba(255,194,61,.45)}.mk.r-e{box-shadow:0 0 0 3px #c77dff inset,0 0 12px rgba(199,125,255,.35)}'+
    '.mk.shiny::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.45) 45%,rgba(140,220,255,.3) 52%,transparent 65%);background-size:250% 100%;animation:mkshine 2.6s linear infinite;pointer-events:none;mix-blend-mode:screen}'+
    '@keyframes mkshine{0%{background-position:150% 0}100%{background-position:-100% 0}}'+
    '.mk.leer{filter:grayscale(1) brightness(.35)}.mk.leer .mk-art svg{filter:brightness(0) opacity(.6)}';
  window.MonsterKarten = {EL:EL, RAR:RAR, KARTEN:KARTEN, BY:BY, art:art, cardHTML:cardHTML, CSS:CSS};
})();
