var $=function(i){return document.getElementById(i)};
/* Buchladen zeichnen */
var COL=['#7a2e2e','#2f5d50','#C9A84C','#3d4f7a','#a8872d','#5a5550','#9CC3B4','#8a4b2d','#6b3f6e','#c8b79a'];
function rnd(i){var x=Math.sin(i*97.13)*10000;return x-Math.floor(x)}
function books(x0,w,y,n,seed){var o='',x=x0;var i=0;while(x<x0+w-8){var bw=8+Math.floor(rnd(seed+i)*8),bh=30+Math.floor(rnd(seed+i+50)*24);if(x+bw>x0+w)break;o+='<rect x="'+x+'" y="'+(y-bh)+'" width="'+bw+'" height="'+bh+'" rx="1.5" fill="'+COL[Math.floor(rnd(seed+i+9)*COL.length)]+'"/><rect x="'+(x+1.5)+'" y="'+(y-bh+7)+'" width="'+(bw-3)+'" height="2" fill="#F5F3EE" opacity=".55"/>';x+=bw+1;i++}return o}
(function(){
  var a='';for(var i=0;i<12;i++){a+='<rect x="'+(i*30)+'" y="64" width="30" height="42" fill="'+(i%2?'#F5F3EE':'#a63d3d')+'"/><circle cx="'+(i*30+15)+'" cy="106" r="15" fill="'+(i%2?'#F5F3EE':'#a63d3d')+'"/>'}
  $('awning').innerHTML=a;
  var w='';[[12,0],[248,7]].forEach(function(p){var x=p[0],sd=p[1];
    w+='<rect x="'+x+'" y="146" width="100" height="228" fill="#1f2a24"/><rect x="'+(x+5)+'" y="151" width="90" height="218" fill="#f3dfa8" opacity=".35"/>';
    [208,270,332].forEach(function(y,j){w+=books(x+7,86,y,0,sd*10+j*20)+'<rect x="'+(x+5)+'" y="'+y+'" width="90" height="5" fill="#8a6a46"/>'});
  });
  $('win').innerHTML=w;
  var row=function(n,sd){var o='';for(var i=0;i<n;i++){o+='<i style="width:'+(9+Math.floor(rnd(sd+i)*8))+'px;height:'+(34+Math.floor(rnd(sd+i+30)*26))+'px;background:'+COL[Math.floor(rnd(sd+i+5)*COL.length)]+'"></i>'}return o};
  $('shelf').innerHTML='<div class="row">'+row(26,3)+'</div><div class="board"></div>';
})();

/* ---------- Sprache ---------- */
var L=0; /* 0 Deutsch, 1 Englisch */
try{var sv=localStorage.getItem('wb-lang');L=sv!==null?+sv:((navigator.language||'de').slice(0,2)==='de'?0:1)}catch(e){L=((navigator.language||'de').slice(0,2)==='de'?0:1)}
var T={
 kick:['Wegbegleiter · Verlagshaus Rathmer','Companion · Verlagshaus Rathmer'],
 dt:['Herzlich willkommen im Verlagshaus Rathmer','A warm welcome to Verlagshaus Rathmer'],
 dl:['Treten Sie gern ein und lassen Sie sich Zeit. Schauen Sie sich in Ruhe um.','Please come in and take your time. Look around at your leisure.'],
 enter:['Eintreten','Come in'],
 h1:['Womit darf ich Sie unterstützen?','How can I support you?'],
 lead:['Wählen Sie, was gerade am meisten zu Ihnen passt. Die App nennt Ihnen genau einen ersten Schritt. Mehr müssen Sie heute nicht entscheiden.','Choose what fits you best right now. The app names exactly one first step. You do not have to decide more today.'],
 more:['Lieber stöbern?','Rather browse?'],
 apps:['Apps','Apps'],books:['Bücher','Books'],cal:['Kalender','Calendars'],
 res:['Ihr erster Schritt','Your first step'],
 other:['← Etwas anderes wählen','← Choose something else'],
 here:['Hier beginnen','Start here'],
 look:['Ansehen','Take a look'],
 also:['Danach passt auch','Also a good fit'],
 all:['Alles zu diesem Thema anzeigen','Show everything on this topic'],
 back:['← Zurück','← Back'],
 browse:['Alles im Überblick','Everything at a glance'],
 browselead:['Nach Anliegen geordnet. Sie müssen nicht alles kennen.','Sorted by what you need. You do not have to know everything.'],
 free:['Kostenlos','Free'],
 foot:['<details class="inst" style="text-align:left;max-width:460px;margin:0 auto 14px"><summary style="cursor:pointer;font-weight:600">📲 Als App auf den Home-Bildschirm legen</summary><p><b>iPhone (Safari):</b> Unten auf das Teilen-Symbol (Quadrat mit Pfeil nach oben) tippen, dann „Zum Home-Bildschirm“ wählen und „Hinzufügen“ bestätigen.</p><p><b>Android (Chrome):</b> Oben rechts auf die drei Punkte tippen, dann „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.</p><p>Danach öffnet sich der Wegbegleiter wie eine App, auch ohne Netz.</p></details>Kostenlos · ohne Konto · ohne Tracking<br>Ein Angebot des Verlagshauses Rathmer · <a href="https://www.verlagshausrathmer.com/'+'">verlagshausrathmer.com</a>','<details class="inst" style="text-align:left;max-width:460px;margin:0 auto 14px"><summary style="cursor:pointer;font-weight:600">📲 Add to your home screen as an app</summary><p><b>iPhone (Safari):</b> Tap the Share icon (square with an arrow) at the bottom, choose “Add to Home Screen”, then confirm with “Add”.</p><p><b>Android (Chrome):</b> Tap the three dots at the top right, then choose “Install app” or “Add to Home screen”.</p><p>Afterwards the Wegbegleiter opens like an app, even without a network.</p></details>Free · no account · no tracking<br>An offering of Verlagshaus Rathmer · <a href="https://www.verlagshausrathmer.com/index-en.html">verlagshausrathmer.com</a>'],
 note:['Bücher und Kalender gibt es überwiegend auf Deutsch.','Most books and calendars are available in German only.'],
 ty:{app:['App','App'],buch:['Buch','Book'],kal:['Kalender','Calendar']},
 grp:{app:['Apps','Apps'],buch:['Bücher','Books'],kal:['Kalender','Calendars']},
 tab:{start:['Start','Start'],app:['Apps','Apps'],buch:['Bücher','Books'],kal:['Kalender','Calendars'],verlag:['Verlag','Publisher']},
 vtitle:['Das Verlagshaus','The publishing house'],
 vlead:['Hier finden Sie den Verlag, den Autor und alles Rechtliche.','Here you find the publisher, the author and the legal notes.'],
 fach:['Für Homöopathen und Heilpraktiker','For homeopaths and practitioners']
};
function t(k){var v=T[k];return v?v[L]:k}

/* ---------- Anliegen ---------- */
/* first = erste Wahl, also = Nachbarn; fehlt etwas in der Sprache, rückt das nächste nach */
var NEEDS=[
 {id:'selbst',ic:'🧭',t:['Mich selbst besser verstehen','Understand myself better'],s:['Ich möchte wissen, warum ich so bin, wie ich bin.','I want to know why I am the way I am.'],
  q:['Sie möchten sich selbst besser verstehen.','You want to understand yourself better.'],
  first:['balken','codeapp'],also:['b-der-code-deiner-persoenlichkeit','typenblick','b-rathmer-s-enneagramm-typentest'],
  why:['Hier ist kein Vorwissen nötig. Nach wenigen Minuten haben Sie einen ersten Eindruck von Ihrem Muster.','No prior knowledge needed. After a few minutes you have a first impression of your pattern.'],
  calm:['Wenn es Ihnen gefällt, führen die anderen weiter. Sie verpassen nichts, wenn Sie hier beginnen.','If you like it, the others lead further. You miss nothing by starting here.']},
 {id:'beziehung',ic:'💞',t:['Beziehung und Familie','Relationships and family'],s:['Partner, Freunde, Kinder, Eltern: besser miteinander.','Partners, friends, children, parents: better together.'],
  q:['Sie möchten das Miteinander verstehen.','You want to understand how we relate.'],
  first:['beziehungapp'],also:['b-die-sprache-unserer-beziehungen','begegnung','eltern'],
  why:['Sie wählen zwei Typen und sehen sofort, was verbindet und was auslöst, mit Beispielen aus dem Alltag.','You choose two types and see at once what connects and what triggers, with everyday examples.'],
  calm:['Sie können anfangen, auch wenn Ihr Gegenüber das Enneagramm nicht kennt.','You can begin even if the other person does not know the Enneagram.']},
 {id:'beruf',ic:'🧱',t:['Beruf, Führung und Team','Work, leadership and teams'],s:['Gespräche vorbereiten, Menschen führen, Teams verstehen.','Prepare conversations, lead people, understand teams.'],
  q:['Sie suchen Orientierung im Beruf.','You are looking for orientation at work.'],
  first:['fuehrungapp'],also:['b-fuehrung-mit-fundament','burnoutapp','b-wenn-die-stille-brennt'],
  why:['Die App hilft bei der Vorbereitung konkreter Gespräche. Eine freie Leseprobe lässt Sie vorher hineinschauen.','The app helps you prepare real conversations. A free sample lets you look inside first.'],
  calm:['Die Leseprobe ist frei. Sie können in Ruhe prüfen, ob es passt.','The sample is free. You can check calmly whether it suits you.']},
 {id:'ruhe',ic:'🌿',t:['Ruhe und Wohlbefinden','Calm and wellbeing'],s:['Abschalten, durchatmen, zu sich kommen.','Switch off, breathe, come to yourself.'],
  q:['Sie suchen Ruhe.','You are looking for calm.'],
  first:['stille'],also:['autogen','schlaf','b-sei-still-und-wisse-ich-bin-gott'],
  why:['Hier gibt es keinen Druck: ohne Konto, ohne Tracking, jederzeit nur ein paar Minuten.','No pressure here: no account, no tracking, just a few minutes at a time.'],
  calm:['Beginnen Sie klein. Eine Übung genügt für den ersten Tag.','Start small. One exercise is enough for the first day.']},
 {id:'natur',ic:'🌸',t:['Naturheilkunde','Natural medicine'],s:['Bachblüten, Homöopathie, Düfte und mehr.','Bach flowers, homeopathy, scents and more.'],
  q:['Sie interessieren sich für Naturheilkunde.','You are interested in natural medicine.'],
  first:['kompass'],also:['seelen','aroma','b-heilung-als-erinnerung'],
  why:['Der Kompass ist die große Übersicht: alle 27 Subtypen mit Homöopathie, Bachblüten, Edelsteinen und mehr. Gratis ausprobieren.','The compass is the big overview: all 27 subtypes with homeopathy, Bach flowers, gemstones and more. Try it free.'],
  calm:['Die Apps und Bücher ersetzen keine ärztliche Behandlung. Sie sind eine Anregung zum Weiterlesen.','The apps and books do not replace medical treatment. They are food for thought.']},
 {id:'nachschlagen',ic:'🔎',t:['Nachschlagen und entdecken','Look up and discover'],s:['Ich will mehr wissen, tiefer eintauchen.','I want to know more and dive deeper.'],
  q:['Sie möchten nachschlagen und entdecken.','You want to look things up and discover.'],
  first:['lexikonapp'],also:['b-rathmer-s-grosses-enneagramm-lexikon-von-a-z-taschenbuch','subtypenapp','weltreise'],
  why:['Über 6.000 Stichwörter mit großer Suche. Sie schlagen nach, was Sie gerade interessiert.','Over 6,000 entries with a big search. You look up whatever interests you right now.'],
  calm:['Sie müssen nichts von vorn lesen. Springen Sie einfach hinein.','You do not have to read from the start. Just jump in.']},
 {id:'hoeren',ic:'🎧',t:['Musik, Geschichten, Spielen','Music, stories, playing'],s:['Zuhören, mitsingen, raten.','Listen, sing along, guess.'],
  q:['Sie möchten hören und spielen.','You want to listen and play.'],
  first:['klang'],also:['zooapp','typenblick','b-meta-intelligenz-das-hoerbuch'],
  why:['Über 1.300 Lieder von Detlef Rathmer. Sie finden schnell, was zu Ihrer Stimmung passt.','Over 1,300 songs by Detlef Rathmer. You quickly find what suits your mood.'],
  calm:['Zum Spielen eignen sich Typenblick und der Zoo besonders gut.','For playing, Type Spotter and the Zoo are especially good.']},
 {id:'geschenk',ic:'🎁',t:['Ein Geschenk finden','Find a gift'],s:['Kalender, Bücher und Apps zum Verschenken.','Calendars, books and apps to give.'],
  q:['Sie suchen ein Geschenk.','You are looking for a gift.'],
  first:['b-der-ewige-kalender-der-selbsterkenntnis','b-enneagramm-zoo','advent'],also:['b-der-ewige-kalender-der-liebe','b-7-wege-zu-dir-selbst-lebenskunst-fuer-den-alltag','naturwunder','b-der-weltweit-erste-enneagramm-wandkalender'],
  why:['Ein ewiger Kalender gilt jedes Jahr und passt zu fast jedem Menschen.','An eternal calendar works every year and suits almost anyone.'],
  calm:['Wenn Sie den Menschen kennen, wählen Sie das Thema. Wenn nicht, ist ein Kalender eine sichere Wahl.','If you know the person, pick the topic. If not, a calendar is a safe choice.']},
 {id:'fach',ic:'🩺',hidden:true,t:['Für Homöopathen und Heilpraktiker','For homeopaths and practitioners'],s:['Fachbücher und Software.','Professional books and software.'],
  q:['Sie arbeiten fachlich.','You work professionally.'],
  first:['repapp'],also:['b-rathmer-s-repertorium-gebundene-ausgabe','b-der-kern-der-heilmittel-the-core-of-the-remedies-gebunden','b-lehrbuch-der-enneagramm-homoeopathie-band-1-taschenbuch'],
  why:['Das Repertorium gibt es als Software zum Ausprobieren, bevor Sie ein Buch kaufen.','The repertory is available as software to try before you buy a book.'],
  calm:['Alle Fachbücher stehen unten unter „Alles zu diesem Thema“.','All professional books are listed below under “Show everything on this topic”.']}
];

/* ---------- Katalog ---------- */
var IDX={};KATALOG.forEach(function(i){IDX[i.id]=i});
function ok(i){return L===0?!!i.d:!!i.e}
function url(i){return L===0?i.d:i.e}
function pick(ids){return ids.map(function(k){return IDX[k]}).filter(function(i){return i&&ok(i)})}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function thumb(i){return i.img?'<img class="th" src="'+i.img+'" alt="" loading="lazy">':'<span class="th app" aria-hidden="true">📱</span>'}
var FAV=[];try{FAV=JSON.parse(localStorage.getItem('wb-fav')||'[]')}catch(e){}
function isFav(id){return FAV.indexOf(id)>-1}
function favBtn(id){return '<button class="fav" data-f="'+esc(id)+'" aria-pressed="'+isFav(id)+'" aria-label="'+t('favlbl')+'">'+(isFav(id)?'♥':'♡')+'</button>'}
function toggleFav(id){var k=FAV.indexOf(id);if(k>-1)FAV.splice(k,1);else FAV.push(id);try{localStorage.setItem('wb-fav',JSON.stringify(FAV))}catch(e){}}
function mini(i,start){return '<div class="mw">'+mini0(i)+favBtn(i.id)+'</div>'}
function mini0(i,start){return '<a class="mini" href="'+esc(url(i))+'" rel="noopener"><span>'+thumb(i)+'</span><span class="tx"><b><span class="badge">'+T.ty[i.typ][L]+'</span>'+esc(i.t[L])+(i.pr?'<span class="pr">'+esc(i.pr)+'</span>':'')+'</b><span>'+esc(i.s[L])+'</span></span></a>'}

/* ---------- Ansichten ---------- */
var cur='door',curNeed=null,curBrowse=null;
function setText(){
  $('kick').textContent=t('kick');$('dt').textContent=t('dt');$('dl').textContent=t('dl');$('enter').textContent=t('enter');
  $('foot').innerHTML=t('foot');document.documentElement.lang=L?'en':'de';$('opentxt').textContent=L?'Open':'Geöffnet';
  $('lang').textContent=L?'EN':'DE';
  $('more').innerHTML=t('more')+' <a href="#" data-b="app">'+t('apps')+'</a>·<a href="#" data-b="buch">'+t('books')+'</a>·<a href="#" data-b="kal">'+t('cal')+'</a>';
}
var TABS=[['start','🧭'],['app','📱'],['buch','📖'],['kal','🗓️'],['verlag','🏛️']];
function markTab(k){var n=$('tabs');n.classList.remove('hide');n.firstChild.innerHTML=TABS.map(function(x){return '<button data-t="'+x[0]+'" class="'+(x[0]===k?'on':'')+'"><i aria-hidden="true">'+x[1]+'</i>'+T.tab[x[0]][L]+'</button>'}).join('')}
$('tabs').onclick=function(e){var b=e.target.closest('[data-t]');if(!b)return;var k=b.dataset.t;if(k==='start')renderStart();else if(k==='verlag')renderVerlag();else renderBrowse(k)};
var VL=[['index.html','index-en.html',['Zur Homepage des Verlagshauses','To the publisher’s homepage']],'DOOR',['ueber-den-autor.html','about-en.html',['Über den Autor','About the author']],['seminare.html','',['Seminare','Seminars']],['kontakt.html','contact-en.html',['Kontakt','Contact']],['impressum.html','legal-notice-en.html',['Impressum','Legal notice']],['datenschutz.html','privacy-en.html',['Datenschutz','Privacy']]];
function renderVerlag(){
  curNeed=null;curBrowse=null;$('h1').textContent=t('vtitle');$('lead').textContent=t('vlead');
  var fl=FAV.map(function(k){return IDX[k]}).filter(function(i){return i&&ok(i)});
  var h='<h3 class="fh">♥ '+t('favh')+(fl.length?' ('+fl.length+')':'')+'</h3>'+(fl.length?fl.map(mini).join('')+'<button class="expand" id="shr">'+t('share')+'</button>':'<p class="sub2">'+t('favempty')+'</p>')+'<div class="links" style="margin-top:22px">'+VL.filter(function(x){return x==='DOOR'||L===0||x[1]}).map(function(x){if(x==='DOOR')return '<a href="#" id="todoor" class="doorlink">🚪 '+t('todoor')+'</a>';return '<a href="https://www.verlagshausrathmer.com/'+(L?x[1]:x[0])+'" rel="noopener">'+x[2][L]+'</a>'}).join('')+'</div>';
  $('v-all').innerHTML=h;show('v-all');markTab('verlag');cur='v-verlag';$('todoor').onclick=function(e){e.preventDefault();toDoor()};var sh=$('shr');if(sh)sh.onclick=shareFav;
}
function show(v){cur=v;$('top').classList.remove('hide');$('bar').classList.remove('hide');['v-start','v-result','v-all'].forEach(function(x){$(x).classList.toggle('hide',x!==v)});window.scrollTo(0,0)}
function renderStart(){
  $('h1').textContent=t('h1');$('lead').textContent=t('lead');
  $('needs').innerHTML=NEEDS.filter(function(n){return !n.hidden}).map(function(n){return '<button class="card" data-id="'+n.id+'"><span class="ic" aria-hidden="true">'+n.ic+'</span><span><b>'+esc(n.t[L])+'</b><span class="s">'+esc(n.s[L])+'</span></span></button>'}).join('')+
   '<button class="card" data-id="fach"><span class="ic" aria-hidden="true">🩺</span><span><b>'+esc(t('fach'))+'</b><span class="s">'+esc(NEEDS[8].s[L])+'</span></span></button>';
  show('v-start');markTab('start');curNeed=null;curBrowse=null;
}
function renderResult(id){
  curNeed=id;curBrowse=null;
  var n=NEEDS.filter(function(x){return x.id===id})[0];
  var pool=pick(n.first.concat(n.also)),f=pool[0];
  var nb=pool.slice(1,3);
  $('h1').textContent=t('res');$('lead').textContent=n.q[L];
  var all=KATALOG.filter(function(i){return i.needs.indexOf(id)>-1&&ok(i)&&i!==f&&nb.indexOf(i)<0});
  var rest='';['app','buch','kal'].forEach(function(ty){var g=all.filter(function(i){return i.typ===ty});if(g.length)rest+='<div class="all-group"><h4>'+T.grp[ty][L]+'</h4>'+g.map(mini).join('')+'</div>'});
  var h='<button class="back" id="b1">'+t('other')+'</button>';
  if(!f){h+='<p class="calm">'+esc(t('note'))+'</p>'}
  else{h+='<div class="first" style="position:relative">'+favBtn(f.id)+(f.img?'<img class="cover" src="'+f.img+'" alt="">':'')+'<span class="tag">'+t('here')+' · '+T.ty[f.typ][L]+'</span><h3>'+esc(f.t[L])+'</h3><p>'+esc(f.s[L])+(f.pr?' <span class="pr">'+esc(f.pr)+'</span>':'')+'</p><p class="why" style="clear:both">'+esc(n.why[L])+'</p><a class="btn" href="'+esc(url(f))+'" rel="noopener">'+t('look')+'</a></div><p class="calm">'+esc(n.calm[L])+'</p>'}
  if(nb.length)h+='<div class="next"><h4>'+t('also')+'</h4>'+nb.map(mini).join('')+'</div>';
  if(rest)h+='<button class="expand" id="ex">'+t('all')+' ('+all.length+')</button><div id="exl" class="hide">'+rest+'</div>';
  if(L)h+='<p class="note">'+t('note')+'</p>';
  $('v-result').innerHTML=h;$('b1').onclick=renderStart;
  if($('ex'))$('ex').onclick=function(){$('exl').classList.remove('hide');$('ex').classList.add('hide')};
  show('v-result');markTab('start');
}
function renderBrowse(ty){
  curBrowse=ty;curNeed=null;
  $('h1').textContent=t('browse');$('lead').textContent=t('browselead');
  var tabs='';
  var h='<button class="back" id="b2">'+t('back')+'</button>'+tabs;
  NEEDS.forEach(function(n){var g=KATALOG.filter(function(i){return i.typ===ty&&i.needs[0]===n.id&&ok(i)});if(g.length)h+='<div class="all-group"><h4>'+n.ic+' '+esc(n.t[L])+'</h4>'+g.map(mini).join('')+'</div>'});
  if(L&&ty!=='app')h+='<p class="note">'+t('note')+'</p>';
  $('v-all').innerHTML=h;$('b2').onclick=renderStart;show('v-all');markTab(ty);
}
function shareFav(){
  var fl=FAV.map(function(k){return IDX[k]}).filter(function(i){return i&&ok(i)});
  var txt=fl.map(function(i){return '• '+i.t[L]+' – '+url(i)}).join('\n');
  var title=L?'My list from Verlagshaus Rathmer':'Meine Liste aus dem Verlagshaus Rathmer';
  if(navigator.share){navigator.share({title:title,text:title+'\n\n'+txt}).catch(function(){})}
  else if(navigator.clipboard){navigator.clipboard.writeText(title+'\n\n'+txt).then(function(){var n=$('toast');n.textContent=t('copied');n.classList.add('show');setTimeout(function(){n.classList.remove('show')},2200)})}
}
document.addEventListener('click',function(e){
  var fb=e.target.closest('.fav');if(fb){e.preventDefault();toggleFav(fb.dataset.f);var on=isFav(fb.dataset.f);document.querySelectorAll('.fav[data-f="'+fb.dataset.f+'"]').forEach(function(x){x.textContent=on?'♥':'♡';x.setAttribute('aria-pressed',on)});if(cur==='v-verlag')renderVerlag();return}

  var b=e.target.closest('[data-b]');if(b){e.preventDefault();renderBrowse(b.dataset.b)}
});
$('needs').onclick=function(e){var b=e.target.closest('.card');if(b)renderResult(b.dataset.id)};
$('lang').onclick=function(){L=L?0:1;try{localStorage.setItem('wb-lang',L)}catch(e){}
  setText();loadWeather();closeSheet();
  if(cur==='v-start')renderStart();else if(cur==='v-result')renderResult(curNeed);else if(cur==='v-all')renderBrowse(curBrowse);else if(cur==='v-verlag')renderVerlag();
};
function enter(){var s=$('v-door');if(s.dataset.go)return;s.dataset.go=1;
  $('shop').classList.add('open');
  var d=window.matchMedia('(prefers-reduced-motion:reduce)').matches?0:950;
  setTimeout(function(){s.classList.add('hide');renderStart();$('v-start').classList.add('fade')},d)}
$('enter').onclick=enter;$('doorleaf').onclick=enter;

/* ---------- Leiste: Wetter, Musik, Farbe ---------- */
T.todoor=['Zurück zum Eingang, noch einmal eintreten','Back to the entrance, come in once more'];T.favlbl=['Auf die Merkliste','Add to wishlist'];T.favh=['Meine Merkliste','My wishlist'];T.favempty=['Tippen Sie auf das Herz bei einem Eintrag, dann finden Sie ihn hier wieder.','Tap the heart on an entry and you will find it here again.'];T.share=['Merkliste teilen','Share wishlist'];T.copied=['Liste kopiert','List copied'];T.mus=['Musik','Music'];T.musSub=['Entspannter Jazz zum Stöbern, aus dem Klangkompass.','Relaxed jazz while you browse, from the Sound Compass.'];T.musMore=['Mehr davon im Klangkompass →','More in the Sound Compass →'];
T.col=['Farbe wählen','Choose a colour'];T.colSub=['Wie soll es um Sie herum aussehen?','How should it look around you?'];
T.th={creme:['Creme','Cream'],salbei:['Salbei','Sage'],abend:['Abendrot','Sunset'],nacht:['Nacht','Night']};
var SW={creme:'#F5F3EE',salbei:'#9CC3B4',abend:'#D79A4E',nacht:'#1c1e1d'};
var TRACKS=[[802,'Footsteps through Velvet Streets',179],[803,'No Answers, Just Light',179],[835,'The Silence Between Our Words',181],[1522,'Syncopated Journeys',178],[1738,'Between the Clocks and the Sky',186],[1759,'Stillness Holds the Sky',228],[805,'Where Silence Used to Breathe',295]];
var AU=new Audio(),ti=-1;AU.preload='none';
function mmss(n){return Math.floor(n/60)+':'+('0'+(n%60)).slice(-2)}
function playTrack(i){ti=(i+TRACKS.length)%TRACKS.length;AU.src='musik/'+TRACKS[ti][0]+'.m4a';AU.play().catch(function(){});syncMus()}
function togglePlay(){if(ti<0)return playTrack(0);if(AU.paused)AU.play().catch(function(){});else AU.pause()}
AU.addEventListener('ended',function(){playTrack(ti+1)});
AU.addEventListener('play',syncMus);AU.addEventListener('pause',syncMus);
function syncMus(){$('bmus').classList.toggle('on',!AU.paused);
  document.querySelectorAll('.trk').forEach(function(b,i){b.classList.toggle('on',i===ti);b.firstChild.textContent=(i===ti&&!AU.paused)?'❚❚':'▶'});
  var pp=$('pp');if(pp)pp.textContent=AU.paused?'▶':'❚❚'}
function openSheet(kind){
  var h='';
  if(kind==='mus'){h='<h3>'+t('mus')+'</h3><p class="sub">'+t('musSub')+'</p>'+TRACKS.map(function(x,i){return '<button class="trk" data-i="'+i+'"><span class="pl">▶</span><span>'+esc(x[1])+'</span><small>'+mmss(x[2])+'</small></button>'}).join('')+
   '<div class="ctl"><button id="pv" aria-label="‹">⏮</button><button id="pp" aria-label="Play">▶</button><button id="nx" aria-label="›">⏭</button></div><a class="mlink" href="https://www.verlagshausrathmer.com/'+(L?'sound-compass-app.html':'klangkompass-app.html')+'" rel="noopener">'+t('musMore')+'</a>'}
  else{var cur=document.documentElement.dataset.theme||'creme';h='<h3>'+t('col')+'</h3><p class="sub">'+t('colSub')+'</p><div class="sw">'+Object.keys(SW).map(function(k){return '<button data-th="'+k+'" class="'+(k===cur?'on':'')+'"><i style="background:'+SW[k]+'"></i>'+T.th[k][L]+'</button>'}).join('')+'</div>'}
  $('sheet').innerHTML=h;$('sheet').classList.remove('hide');$('shade').classList.remove('hide');syncMus();
}
function closeSheet(){$('sheet').classList.add('hide');$('shade').classList.add('hide')}
$('shade').onclick=closeSheet;
$('bmus').onclick=function(){openSheet('mus')};$('bcol').onclick=function(){openSheet('col')};
$('sheet').onclick=function(e){
  var tr=e.target.closest('.trk');if(tr){var i=+tr.dataset.i;if(i===ti)togglePlay();else playTrack(i);return}
  if(e.target.closest('#pp'))return togglePlay();if(e.target.closest('#nx'))return playTrack(ti+1);if(e.target.closest('#pv'))return playTrack(ti-1);
  var th=e.target.closest('[data-th]');if(th){var k=th.dataset.th;document.documentElement.dataset.theme=k==='creme'?'':k;try{localStorage.setItem('wb-theme',k==='creme'?'':k)}catch(x){}openSheet('col')}
};
function toDoor(){
  closeSheet();['v-start','v-result','v-all'].forEach(function(x){$(x).classList.add('hide')});
  ['top','bar','tabs'].forEach(function(x){$(x).classList.add('hide')});
  var d=$('v-door');delete d.dataset.go;$('shop').classList.remove('open');d.classList.remove('hide','fade');d.classList.add('fade');cur='door';window.scrollTo(0,0);
}
$('emb').onclick=function(){closeSheet();renderStart()};
var WXT='';
function wxIcon(c){return c===0?'☀️':c<=2?'⛅':c===3?'☁️':(c===45||c===48)?'🌫️':(c>=51&&c<=57)?'🌦️':(c>=61&&c<=67)?'🌧️':(c>=71&&c<=77)?'🌨️':(c>=80&&c<=82)?'🌦️':(c>=85&&c<=86)?'🌨️':c>=95?'⛈️':'🌡️'}
function loadWeather(){
  fetch((/workers\.dev$|localhost/.test(location.hostname)?'/api/wetter':'https://rathmer-wetter.9rathmer.workers.dev/api/biowetter')+'?lang='+(L?'en':'de')).then(function(r){return r.json()}).then(function(j){
    if(!j||!j.ok||typeof j.temp!=='number'){$('wx').classList.add('hide');return}
    $('wx').textContent=wxIcon(j.code)+' '+j.temp+'°';WXT=j.text+' · '+j.temp+' °C'+(j.druck?' · '+j.druck+' hPa':'');$('wx').classList.remove('hide');
  }).catch(function(){$('wx').classList.add('hide')});
}
var tt;$('wx').onclick=function(){var n=$('toast');n.textContent=WXT;n.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){n.classList.remove('show')},2600)};
loadWeather();
setText();
