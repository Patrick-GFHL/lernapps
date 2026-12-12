/* Anzeige „Auf allen Geräten spielen“ im Hub. Braucht shared/sync.js und ein <div id="sync">. */
(function(){
  var S = window.LernSync, box = document.getElementById('sync');
  if(!S || !box) return;
  window.LERNSYNC_AUTORELOAD = true;
  var LBL = window.SYNC_LABEL || 'Geräte-Code';
  function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function when(t){ if(!t) return 'noch nie'; var d = new Date(t), n = new Date(); var hm = String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
    return d.toDateString() === n.toDateString() ? 'heute '+hm : d.getDate()+'.'+(d.getMonth()+1)+'. '+hm; }
  function render(msg){
    if(!S.ready()){ box.style.display = 'none'; return; }
    box.style.display = '';
    var st = S.status();
    if(S.active()){
      box.innerHTML = '<h2>☁️ Auf allen Geräten spielen</h2>'+
        '<p>Dein '+LBL+': <b style="font-size:1.25em;letter-spacing:1px;user-select:all">'+esc(S.code())+'</b></p>'+
        '<p class="muted" style="font-size:15px">Gib diesen Code auf deinen anderen Geräten ein, dann ist dein Fortschritt überall gleich. Verrate ihn niemandem sonst.</p>'+
        '<p style="font-size:15px">'+(st.err ? '⚠️ '+esc(st.err)+' · Es wird automatisch erneut versucht.' : '✔ Zuletzt abgeglichen: '+when(st.last))+'</p>'+
        '<div class="row" style="flex-wrap:wrap;gap:8px"><button class="mini green" id="sy_now">🔄 Jetzt abgleichen</button><button class="mini" id="sy_off">Gerät trennen</button></div>'+
        '<div id="sy_msg" style="margin-top:8px">'+(msg||'')+'</div>';
      document.getElementById('sy_now').onclick = function(){ this.disabled = true; S.syncNow().then(function(){ render(S.status().err ? '' : '✔ Abgeglichen.'); }); };
      document.getElementById('sy_off').onclick = function(){
        document.getElementById('sy_msg').innerHTML = '<span>Dieses Gerät trennen? Der Spielstand bleibt hier und in der Cloud erhalten, wird aber nicht mehr abgeglichen.</span> <button class="mini" id="sy_yes">Ja, trennen</button>';
        document.getElementById('sy_yes').onclick = function(){ S.leave(); render(); };
      };
    } else {
      box.innerHTML = '<h2>☁️ Auf allen Geräten spielen</h2>'+
        '<p class="muted" style="font-size:15px">Mit einem '+LBL+' ist dein Fortschritt auf iPad, Handy und Computer gleich.</p>'+
        '<p style="margin:12px 0 6px"><b>Schon einen Code?</b> Hier eingeben. Fortschritt von diesem Gerät wird dabei mit übernommen.</p>'+
        '<div class="row" style="flex-wrap:wrap;gap:8px"><input id="sy_in" placeholder="z. B. '+esc(window.SYNC_EXAMPLE||'PIA-FUCHS-123456')+'" autocapitalize="characters" autocomplete="off" style="min-width:220px"><button class="mini green" id="sy_join">Verbinden</button></div>'+
        '<p style="margin:16px 0 6px"><b>Erstes Gerät?</b> Dann hier einen neuen Code erstellen und aufschreiben.</p>'+
        '<button class="mini" id="sy_new">✨ Neuen '+LBL+' erstellen</button>'+
        '<div id="sy_msg" style="margin-top:10px">'+(msg||'')+'</div>';
      var busy = function(b){ ['sy_join','sy_new'].forEach(function(id){ document.getElementById(id).disabled = b; }); };
      document.getElementById('sy_join').onclick = function(){
        busy(true); document.getElementById('sy_msg').textContent = 'Verbinde …';
        S.join(document.getElementById('sy_in').value).then(function(){ location.reload(); },
          function(e){ busy(false); document.getElementById('sy_msg').textContent = '✘ '+(e.message||'Hat nicht geklappt. Gibt es Internet?'); });
      };
      document.getElementById('sy_in').onkeydown = function(e){ if(e.key === 'Enter') document.getElementById('sy_join').click(); };
      document.getElementById('sy_new').onclick = function(){
        busy(true); document.getElementById('sy_msg').textContent = 'Erstelle …';
        S.create().then(function(){ render('✔ Fertig! Schreib dir den Code auf und gib ihn auf den anderen Geräten ein.'); },
          function(e){ busy(false); document.getElementById('sy_msg').textContent = '✘ '+(e.message||'Hat nicht geklappt. Gibt es Internet?'); });
      };
    }
  }
  S.on(function(){ if(!document.getElementById('sy_in') || !document.getElementById('sy_in').value) render(); });
  render();
})();
