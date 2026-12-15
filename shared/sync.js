/* Geräte-Sync über Firebase Firestore (REST, ohne SDK).
   Jedes Kind hat einen geheimen Hof-Code. Darunter liegt EIN Dokument mit allen Spielständen dieses Hubs.
   Abgleich pro Spielstand (= localStorage-Schlüssel): der zuletzt geänderte gewinnt.
   Muss VOR shared/profil.js eingebunden werden, damit Speichervorgänge erkannt werden.
   Offline läuft alles normal weiter, abgeglichen wird beim nächsten Start mit Netz. */
(function(){
  'use strict';
  var PROJECT = 'lernapps-bihler';          // Firebase-Projekt-ID
  var HUB = 'alex', PREFIX = 'ALEX';
  function tracked(k){ return k === 'lernhub_profil_v1' || ['chemieMinerKA1_v1','bioImmunEvo_v1','geoPlatten_v1','nwtWaerme_v1','nwtStatik_v1','geschNS_v1','musikKlassik_v1','matheRechenwerk_v1'].indexOf(k) >= 0; }
  var PROFILE_KEYS = ['lernhub_profil_v1'];

  var LS; try{ LS = window.localStorage; }catch(e){ return; }
  var CODE_KEY = 'sync_code_'+HUB, META_KEY = 'sync_meta_'+HUB, STAT_KEY = 'sync_status_'+HUB;
  var origSet = Storage.prototype.setItem, origRemove = Storage.prototype.removeItem;
  function rget(k){ try{ return LS.getItem(k); }catch(e){ return null; } }
  function rset(k,v){ try{ origSet.call(LS,k,v); }catch(e){} }
  function jget(k,d){ try{ var v = rget(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } }
  var meta = jget(META_KEY, {});
  var code = rget(CODE_KEY) || '';
  var phase = 'pre', pending = {}, pushTimer = null, busy = false, again = false;
  function saveMeta(){ rset(META_KEY, JSON.stringify(meta)); }
  function setStatus(o){ var s = jget(STAT_KEY, {}); for(var k in o) s[k] = o[k]; rset(STAT_KEY, JSON.stringify(s)); emit(); }
  function active(){ return !!(PROJECT && PROJECT.indexOf('__') !== 0 && code); }
  var listeners = [];
  function emit(){ listeners.forEach(function(f){ try{ f(); }catch(e){} }); }

  function touched(k){
    if(phase === 'pre'){ pending[k] = 1; return; }
    meta[k] = Date.now(); saveMeta(); schedulePush();
  }
  Storage.prototype.setItem = function(k, v){
    var watch = this === LS && tracked(k), old = watch ? rget(k) : null;
    origSet.call(this, k, v);
    if(watch && old !== String(v)) touched(k);
  };
  Storage.prototype.removeItem = function(k){
    var watch = this === LS && tracked(k), old = watch ? rget(k) : null;
    origRemove.call(this, k);
    if(watch && old !== null) touched(k);
  };

  function url(){ return 'https://firestore.googleapis.com/v1/projects/'+PROJECT+'/databases/(default)/documents/hoefe/'+encodeURIComponent(code); }
  function fetchRemote(){
    return fetch(url(), {cache:'no-store'}).then(function(r){
      if(r.status === 404) return null;
      if(!r.ok) throw new Error('Server antwortet nicht ('+r.status+')');
      return r.json().then(function(j){ try{ return JSON.parse(j.fields.d.stringValue); }catch(e){ return null; } });
    });
  }
  function putRemote(obj, keepalive){
    var body = JSON.stringify({fields:{d:{stringValue:JSON.stringify(obj)}}});
    return fetch(url(), {method:'PATCH', headers:{'Content-Type':'application/json'}, body:body, keepalive:!!keepalive && body.length < 60000})
      .then(function(r){ if(!r.ok) throw new Error('Speichern fehlgeschlagen ('+r.status+')'); });
  }
  function localKeys(){ var out = []; for(var i = 0; i < LS.length; i++){ var k = LS.key(i); if(k && tracked(k)) out.push(k); } return out; }
  function snapshot(){
    var keys = {}, m = {};
    localKeys().forEach(function(k){ keys[k] = rget(k); m[k] = meta[k] || 0; });
    Object.keys(meta).forEach(function(k){ if(tracked(k) && !(k in keys)){ keys[k] = null; m[k] = meta[k]; } });
    return {v:1, keys:keys, meta:m, t:Date.now()};
  }
  /* Remote in lokal einmischen. preferRemote: beim Beitreten gewinnt der Cloud-Stand immer. */
  function merge(remote, preferRemote){
    var changed = false, needPush = false;
    if(!remote){ return {changed:false, needPush:localKeys().length > 0}; }
    var rk = remote.keys || {}, rm = remote.meta || {};
    var all = {}; Object.keys(rk).concat(Object.keys(meta), localKeys()).forEach(function(k){ if(tracked(k)) all[k] = 1; });
    Object.keys(all).forEach(function(k){
      var rt = rm[k] || 0, lt = meta[k] || 0, hasR = k in rk, rv = rk[k], lv = rget(k);
      if(hasR && (preferRemote || rt > lt)){
        if(rv === null){ if(lv !== null){ origRemove.call(LS, k); changed = true; } }
        else if(lv !== rv){ rset(k, rv); changed = true; }
        meta[k] = rt;
      } else if(lv !== null || lt > rt){
        if(!lt) meta[k] = Date.now();
        if(!hasR || lv !== rv) needPush = true;
      }
    });
    saveMeta();
    return {changed:changed, needPush:needPush};
  }
  /* ---------- Einmaliges Zusammenführen beim Verbinden eines Geräts ----------
     Beide Geräte haben schon gespielt: nichts soll verloren gehen.
     Lern-Apps: der Stand mit mehr XP gewinnt. Profil: Erfolge, Tiere, Protokoll werden vereinigt,
     Zahlen (XP, Coins, Serie) nehmen den höheren Wert. */
  function P(s){ try{ return JSON.parse(s); }catch(e){ return null; } }
  function isObj(o){ return o && typeof o === 'object' && !Array.isArray(o); }
  function maxMap(a, b){ var o = {}; [a||{}, b||{}].forEach(function(m){ for(var k in m){ o[k] = (typeof m[k] === 'number' && typeof o[k] === 'number') ? Math.max(o[k], m[k]) : (k in o ? o[k] : m[k]); } }); return o; }
  function mergeProfile(L, R){
    var o = {}; for(var k in R) o[k] = R[k]; for(var k2 in L) if(!(k2 in o)) o[k2] = L[k2];
    o.name = L.name || R.name || '';
    o.xpByApp = maxMap(L.xpByApp, R.xpByApp);
    var sum = 0; for(var a in o.xpByApp) sum += o.xpByApp[a] || 0;
    o.xp = Math.max(L.xp||0, R.xp||0, sum);
    if(L.coins !== undefined || R.coins !== undefined) o.coins = Math.max(L.coins||0, R.coins||0);
    if(L.tiere || R.tiere) o.tiere = maxMap(L.tiere, R.tiere);
    if(L.spins !== undefined || R.spins !== undefined) o.spins = Math.max(L.spins||0, R.spins||0);
    if(L.pity !== undefined || R.pity !== undefined) o.pity = Math.min(L.pity||0, R.pity||0);
    if(L.coinsByApp || R.coinsByApp) o.coinsByApp = maxMap(L.coinsByApp, R.coinsByApp);
    if(L.coinRest !== undefined || R.coinRest !== undefined) o.coinRest = Math.max(L.coinRest||0, R.coinRest||0);
    if(L.karten || R.karten) o.karten = maxMap(L.karten, R.karten);
    if(L.glitzer || R.glitzer) o.glitzer = maxMap(L.glitzer, R.glitzer);
    if(L.packs !== undefined || R.packs !== undefined) o.packs = Math.max(L.packs||0, R.packs||0);
    if(L.gutscheine || R.gutscheine){ var gm = {}; (R.gutscheine||[]).concat(L.gutscheine||[]).forEach(function(g){ var x = gm[g.id]; if(!x) gm[g.id] = g; else if((g.eingeloest||0) > (x.eingeloest||0)) gm[g.id] = g; });
      o.gutscheine = Object.keys(gm).map(function(k){ return gm[k]; }).sort(function(a,b){ return a.t - b.t; }); }
    o.ach = {}; [R.ach||{}, L.ach||{}].forEach(function(m){ for(var k in m) if(!o.ach[k] || (m[k].t||0) < (o.ach[k].t||0)) o.ach[k] = m[k]; });
    o.apps = {}; [R.apps||{}, L.apps||{}].forEach(function(m){ for(var k in m) if(!o.apps[k] || (m[k].stars||0) > (o.apps[k].stars||0)) o.apps[k] = m[k]; });
    var ls = L.streak || {}, rs = R.streak || {};
    o.streak = (ls.last||'') > (rs.last||'') ? ls : (rs.last||'') > (ls.last||'') ? rs : {last:rs.last||'', days:Math.max(ls.days||0, rs.days||0)};
    var seen = {}, log = []; (R.log||[]).concat(L.log||[]).forEach(function(e){ var id = (e.t||0)+'|'+(e.app||'')+'|'+(e.world||''); if(!seen[id]){ seen[id] = 1; log.push(e); } });
    log.sort(function(a,b){ return (a.t||0) - (b.t||0); }); o.log = log.slice(-1500);
    return o;
  }
  function joinMerge(remote){
    var rk = remote.keys || {}, rm = remote.meta || {}, now = Date.now();
    var all = {}; Object.keys(rk).concat(localKeys()).forEach(function(k){ if(tracked(k)) all[k] = 1; });
    Object.keys(all).forEach(function(k){
      var lv = rget(k), rv = k in rk ? rk[k] : null, out;
      if(rv === null) out = lv;
      else if(lv === null || lv === rv) out = rv;
      else {
        var L = P(lv), R = P(rv);
        if(isObj(L) && isObj(R)){
          if(PROFILE_KEYS.indexOf(k) >= 0) out = JSON.stringify(mergeProfile(L, R));
          else out = ((L.xp||0) > (R.xp||0)) ? lv : rv;
        } else out = rv;
      }
      if(out === null) return;
      if(out !== lv) rset(k, out);
      meta[k] = (out === rv && rm[k]) ? rm[k] : now;
    });
    saveMeta();
  }
  function schedulePush(){ if(!active()) return; clearTimeout(pushTimer); pushTimer = setTimeout(push, 4000); }
  function push(keepalive){
    if(!active()) return Promise.resolve();
    if(busy){ again = true; return Promise.resolve(); }
    busy = true; clearTimeout(pushTimer);
    return fetchRemote().then(function(remote){
      merge(remote, false);
      return putRemote(snapshot(), keepalive);
    }).then(function(){ setStatus({last:Date.now(), err:''}); }, function(e){ setStatus({err:(e && e.message) || 'Kein Internet'}); })
      .then(function(){ busy = false; if(again){ again = false; schedulePush(); } });
  }
  function finishPre(){
    phase = 'live';
    var any = false;
    Object.keys(pending).forEach(function(k){ meta[k] = Date.now(); any = true; });
    pending = {}; saveMeta();
    return any;
  }
  /* Start: Cloud-Stand holen. Ist er neuer als der lokale, wird die Seite einmal neu geladen. */
  function startup(){
    if(!active()){ finishPre(); return; }
    fetchRemote().then(function(remote){
      var r = merge(remote, false);
      var any = finishPre();
      setStatus({last:Date.now(), err:''});
      var guard = 'sync_reloaded_'+HUB;
      if(r.changed && !sessionStorage.getItem(guard)){ sessionStorage.setItem(guard, '1'); location.reload(); return; }
      sessionStorage.removeItem(guard);
      if(r.needPush || any) push();
    }, function(e){ finishPre(); setStatus({err:(e && e.message) || 'Kein Internet'}); });
  }
  document.addEventListener('visibilitychange', function(){
    if(!active()) return;
    if(document.visibilityState === 'hidden'){ if(pushTimer){ push(true); } }
    else if(window.LERNSYNC_AUTORELOAD){
      fetchRemote().then(function(remote){ var r = merge(remote, false); if(r.changed) location.reload(); else if(r.needPush) push(); }, function(){});
    }
  });
  window.addEventListener('pagehide', function(){ if(active() && pushTimer) push(true); });

  var WORDS = ['FUCHS','PONY','IGEL','LAMA','OTTER','EULE','HASE','DACHS','BIBER','FALKE','KAUZ','LUCHS','ELCH','WAL','ZEBRA','KOALA','PANDA','TIGER','DRACHE','FOHLEN'];
  function newCode(){
    var a = new Uint32Array(2); (window.crypto || window.msCrypto).getRandomValues(a);
    return PREFIX + '-' + WORDS[a[0] % WORDS.length] + '-' + String(100000 + a[1] % 900000);
  }
  function clean(c){ return String(c || '').toUpperCase().trim().replace(/\s+/g, '-').replace(/[^A-Z0-9ÄÖÜ-]/g, ''); }

  window.LernSync = {
    ready: function(){ return !!(PROJECT && PROJECT.indexOf('__') !== 0); },
    active: active,
    code: function(){ return code; },
    status: function(){ return jget(STAT_KEY, {}); },
    on: function(f){ listeners.push(f); },
    syncNow: function(){ return push(false); },
    /* Neuen Hof-Code anlegen: lädt den Stand dieses Geräts hoch */
    create: function(){
      code = newCode();
      return fetchRemote().then(function(remote){
        if(remote) throw new Error('Zufallscode schon vergeben, bitte nochmal versuchen');
        localKeys().forEach(function(k){ meta[k] = Date.now(); }); saveMeta();
        return putRemote(snapshot());
      }).then(function(){ rset(CODE_KEY, code); setStatus({last:Date.now(), err:''}); return code; },
              function(e){ code = ''; throw e; });
    },
    /* Mit vorhandenem Hof-Code verbinden: Cloud-Stand wird auf dieses Gerät geholt */
    join: function(c){
      var prev = code; code = clean(c);
      if(code.length < 12){ code = prev; return Promise.reject(new Error('Der Code ist zu kurz.')); }
      return fetchRemote().then(function(remote){
        if(!remote) throw new Error('Diesen Hof-Code gibt es nicht. Bitte genau abschreiben.');
        joinMerge(remote);
        return putRemote(snapshot());
      }).then(function(){ rset(CODE_KEY, code); setStatus({last:Date.now(), err:''}); return code; },
              function(e){ code = prev; throw e; });
    },
    leave: function(){ code = ''; origRemove.call(LS, CODE_KEY); setStatus({last:0, err:''}); }
  };
  startup();
})();
