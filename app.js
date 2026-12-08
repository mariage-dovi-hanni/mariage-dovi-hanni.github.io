(() => {
'use strict';
const C = window.CONFIG, $ = id => document.getElementById(id), B = document.body, H = document.documentElement;
const T = {
fr: { ouvTexte:'Une invitation vous attend', ouvrir:'Touchez le sceau pour ouvrir',
 heroIntro:"Les familles Zaetz et Ladayov remercient Hachem d’avoir la joie de vous convier au mariage de leurs enfants", date:'Mercredi 20\u00a0Janvier\u00a02027', date2:'12 Chevat 5787', jours:'jours', heures:'heures', minutes:'minutes', secondes:'secondes', voirCarte:'Voir la carte',
 carteTitre:'Avec joie et émotion', altFr:'Carte d’invitation en français : mariage de Dovi et Hanni, mercredi 12 Chevat 5787, 20 janvier 2027, Kabalat Panim à 17h30, Houppa à 18h30, réception à 20h30, Les Salons du Collectionneur, 51-57 rue de Courcelles, Paris. Agrandir', altHe:'Carte d’invitation en hébreu. Agrandir',
 progTitre:'Le programme', t1:'17h30', h1:'Kabalat Panim', t2:'18h30', h2:'Houppa', t3:'20h30', h3:'Réception', lieu:'Les Salons du Collectionneur', agenda:'Agenda', jourCourt:'Mer.', waze:'Itinéraire Waze', calendrier:'Ajouter au calendrier',
 rsvpTitre:'Serez-vous des nôtres ?', prenom:'Prénom', nom:'Nom', carteSur:'L’invitation', progSur:'Le jour J', rsvpSur:'Votre réponse', rsvpSous:'Merci de confirmer votre présence.', famille:'Invité(e) par la famille', famA:'Zaetz', famB:'Ladayov', presence:'Serez-vous présent(e) ?', oui:'Oui, avec joie', non:'Non, je ne pourrai pas', nombre:'Nombre de personnes', nombreAide:'Vous compris.', nbLigne:'Personnes', hommes:'Hommes', femmes:'Femmes', enfants:'Enfants', total:'Total :', phPrenom:'Yossef', phNom:'Cohen', phMessage:'Mazal Tov !', message:'Un mot pour les mariés (facultatif)', envoyer:'Envoyer ma réponse', envoi:'Envoi en cours…',
 errPrenom:'Indiquez votre prénom.', errNom:'Indiquez votre nom.', errFamille:'Choisissez la famille qui vous invite.', errPresence:'Choisissez oui ou non.', errNombre:'Indiquez combien de personnes viendront.', errEnvoi:'La réponse n’est pas partie. Vérifiez votre connexion et réessayez : rien de ce que vous avez écrit n’est perdu.', errConfig:'Les réponses ne sont pas encore ouvertes. Revenez bientôt.', demo:'Mode aperçu : cette réponse n’a pas été enregistrée.',
 merciOui:'Merci, à très bientôt !', merciOuiTxt:'Votre présence est bien notée. Nous avons hâte de partager ce jour avec vous.', merciNon:'Merci pour votre réponse', merciNonTxt:'Vous serez avec nous par la pensée.', modifier:'Modifier ma réponse', retour:'Revoir l’invitation', dejaTitre:'Merci', dejaNon:'Votre réponse est bien notée. Vous serez avec nous par la pensée.', personne:'personne', personnes:'personnes',
 son1:'Activer la musique', son0:'Couper la musique', sonErr:'La musique n’a pas pu se charger.',
 rabbi:'Mazal Tov ! Que ce soit une construction éternelle basée sur la Thora et les Mitsvot et que votre vie soit heureuse dans tous les domaines.', rabbiNote:'(Fac-similé de la Bra’ha du Rabbi)', altRabbi:'Écriture manuscrite du Rabbi',
 voeu:'C’est avec une foi inébranlable que nous attendons l’accomplissement de la prophétie du Rabbi. Machiah arrive ! Puissions-nous célébrer le mariage à Yeroushalaïm', fam1:'Famille Zaetz', ville1:'Crown Heights, NY', fam2:'Famille Ladayov', ville2:'Sarcelles, France', fermer:'Fermer', espaceAdmin:'Espace admin', closTitre:'Les réponses sont closes', closTxt:'Merci à tous ! Pour toute question, contactez directement les familles.',
 penseeTitre:'Une pensée pour', pensee:['Mr et Mme Yossef Perez & Yuta Zaetz z”l','Mr et Mme Yaacov & Sarah Tordjman z”l','Rabbi Ytshak Hai & Freha Frieda Ladayov z”l','Mr et Mme Reouven Avraham & Rachel Lahiany z”l','Rav Elhanane Meir Ladayov z”l'] },
en: { ouvTexte:'An invitation awaits you', ouvrir:'Tap the seal to open',
 heroIntro:'With heartfelt gratitude to Hashem, the Zaetz and Ladayov families have the joy of inviting you to the wedding of their children', date:'Wednesday, January\u00a020,\u00a02027', date2:'12 Shevat 5787', jours:'days', heures:'hours', minutes:'minutes', secondes:'seconds', voirCarte:'View the invitation',
 carteTitre:'With joy and gratitude', altFr:'English invitation card: wedding of Dovi and Hanni, Wednesday 12 Shevat 5787, January 20, 2027, Kabalas Ponim at 5:30 PM, Chuppah at 6:30 PM followed by the reception, Les Salons du Collectionneur, 51–57 Rue de Courcelles, Paris. Enlarge', altHe:'Hebrew invitation card. Enlarge',
 progTitre:'The schedule', t1:'5:30 PM', h1:'Kabalas Ponim', t2:'6:30 PM', h2:'Chuppah', t3:'8:30 PM', h3:'Reception', lieu:'Les Salons du Collectionneur', agenda:'Calendar', jourCourt:'Wed', waze:'Directions in Waze', calendrier:'Add to calendar',
 rsvpTitre:'Will you join us?', prenom:'First name', nom:'Last name', carteSur:'The invitation', progSur:'The big day', rsvpSur:'Your reply', rsvpSous:'Kindly let us know if you will attend.', famille:'Invited by the family', famA:'Zaetz', famB:'Ladayov', presence:'Will you attend?', oui:'Yes, with joy', non:'No, I won’t be able to', nombre:'Number of guests', nombreAide:'Including yourself.', nbLigne:'Guests', hommes:'Men', femmes:'Women', enfants:'Children', total:'Total:', phPrenom:'Moshe', phNom:'Levy', phMessage:'Mazal Tov!', message:'A few words for the couple (optional)', envoyer:'Send my reply', envoi:'Sending…',
 errPrenom:'Please enter your first name.', errNom:'Please enter your last name.', errFamille:'Please choose the family inviting you.', errPresence:'Please choose yes or no.', errNombre:'Please tell us how many people will come.', errEnvoi:'Your reply was not sent. Check your connection and try again: nothing you wrote is lost.', errConfig:'Replies are not open yet. Please come back soon.', demo:'Preview mode: this reply was not saved.',
 merciOui:'Thank you, see you soon!', merciOuiTxt:'Your attendance is noted. We look forward to celebrating with you.', merciNon:'Thank you for your reply', merciNonTxt:'You will be with us in spirit.', modifier:'Change my reply', retour:'Back to the invitation', dejaTitre:'Thank you', dejaNon:'Your reply is noted. You will be with us in spirit.', personne:'person', personnes:'people',
 son1:'Turn the music on', son0:'Turn the music off', sonErr:'The music could not load.',
 rabbi:'Mazal Tov! May it be an everlasting edifice founded on the Torah and Mitzvos, and may your life be happy in every way.', rabbiNote:'(Facsimile of the Rebbe’s handwritten blessing)', altRabbi:'The Rebbe’s handwriting',
 voeu:'With heartfelt prayers for the immediate redemption', fam1:'Zaetz Family', ville1:'Crown Heights, NY', fam2:'Ladayov Family', ville2:'Sarcelles, France', fermer:'Close', espaceAdmin:'Admin', closTitre:'Replies are now closed', closTxt:'Thank you all! For any question, please contact the families directly.',
 penseeTitre:'In loving memory of', pensee:['Mr. and Mrs. Yosef Perez & Yuta Zaetz z"l','Mr. and Mrs. Yaacov & Sarah Tordjman z"l','Rabbi Ytshak Hai & Freha Frieda Ladayov z"l','Mr. and Mrs. Reouven Avraham & Rachel Lahiany z"l','Rav Elhanane Meir z"l'] },
he: { ouvTexte:'הזמנה מחכה לכם', ouvrir:'געו בחותם לפתיחה',
 heroIntro:'אנו מודים לד׳ על כל הטוב אשר גמלנו, ובחסדו הגדול זיכנו בנשואי צאצאינו', date:'יום רביעי\nי״ב שבט ה׳תשפ״ז\n20 בינואר 2027', date2:'', jours:'ימים', heures:'שעות', minutes:'דקות', secondes:'שניות', voirCarte:'לצפייה בהזמנה',
 carteTitre:'בשמחה וטוב לבב', altFr:'ההזמנה בצרפתית. הגדלה', altHe:'ההזמנה בעברית: חתונת דובער וחנה פרלה דינה, יום רביעי י״ב שבט, קבלת פנים 17:30, חופה 18:30, Les Salons du Collectionneur, פריז. הגדלה',
 progTitre:'סדר האירוע', t1:'17:30', h1:'קבלת פנים', t2:'18:30', h2:'חופה', t3:'20:30', h3:'הסעודה', lieu:'Les Salons du Collectionneur', agenda:'יומן', jourCourt:'רביעי', waze:'ניווט ב־Waze', calendrier:'הוספה ליומן',
 rsvpTitre:'בואו לשמוח איתנו!', prenom:'שם פרטי', nom:'שם משפחה', carteSur:'ההזמנה', progSur:'היום הגדול', rsvpSur:'אישור הגעה', rsvpSous:'נשמח לדעת אם תגיעו.', famille:'הוזמנתם על ידי משפחת', famA:'זייץ', famB:'לדיוב', presence:'האם תגיעו?', oui:'כן, בשמחה', non:'לצערנו לא נוכל', nombre:'מספר אנשים', nombreAide:'כולל אתכם.', nbLigne:'אנשים', hommes:'גברים', femmes:'נשים', enfants:'ילדים', total:'סה״כ:', phPrenom:'שם פרטי', phNom:'שם משפחה', phMessage:'מזל טוב!', message:'כמה מילים לחתן ולכלה (לא חובה)', envoyer:'שלחו לנו תשובה', envoi:'שולח…',
 errPrenom:'נא לכתוב שם פרטי.', errNom:'נא לכתוב שם משפחה.', errFamille:'נא לבחור משפחה.', errPresence:'נא לבחור כן או לא.', errNombre:'נא לציין כמה אנשים יגיעו.', errEnvoi:'התשובה לא נשלחה. בדקו את החיבור ונסו שוב, מה שכתבתם נשמר.', errConfig:'אישורי ההגעה עדיין לא נפתחו. נסו שוב בקרוב.', demo:'מצב תצוגה: התשובה לא נשמרה.',
 merciOui:'תודה, נתראה בשמחה!', merciOuiTxt:'הגעתכם נרשמה. אנו מצפים לשמוח יחד אתכם.', merciNon:'תודה על תשובתכם', merciNonTxt:'תהיו איתנו בלב.', modifier:'שינוי התשובה', retour:'חזרה להזמנה', dejaTitre:'תודה', dejaNon:'קיבלנו את תשובתכם. תהיו איתנו בלב.', personne:'אדם אחד', personnes:'אנשים',
 son1:'הפעלת המוזיקה', son0:'השתקת המוזיקה', sonErr:'לא ניתן היה לטעון את המוזיקה.',
 rabbi:'', rabbiNote:'', altRabbi:'כתב יד קדשו של הרבי',
 voeu:'בתקווה לביאת משיח צדקנו בקרוב ממש!', fam1:'משפחת זייץ', ville1:'קראון הייטס, ניו יורק', fam2:'משפחת לדיוב', ville2:'סארסל, צרפת', fermer:'סגירה', espaceAdmin:'כניסת מנהל', closTitre:'ההרשמה נסגרה', closTxt:'תודה לכולם! לשאלות נוספות אפשר לפנות ישירות למשפחות.',
 penseeTitre:'לעילוי נשמת', pensee:['ר׳ יוסף פרץ ויוטא זייץ ז״ל','ר׳ יעקב ושרה תורג׳מן ז״ל','ר׳ יצחק חי ופריחה פרידה לדיוב ז״ל','ר׳ ראובן אברהם ורחל לחיאני ז״ל','ר׳ אלחנן מאיר לדיוב ז״ל'] }
};
const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch {} } };
let L = new URLSearchParams(location.search).get('lang') || store.get('langue') || (navigator.language || '').slice(0,2);
if (L === 'iw') L = 'he'; if (!T[L]) L = 'fr';
const t = k => T[L][k];

/* ---- Textes modifiés depuis l'espace admin ---- */
// Waze : sur Android, un lien https ouvert depuis WhatsApp reste souvent dans le navigateur.
// On demande donc directement l'application Waze ; si elle manque, Chrome ouvre la page Waze à la place.
const ANDROID = /Android/i.test(navigator.userAgent);
function liensWaze(q){
  const web = `https://www.waze.com/ul?q=${q}&navigate=yes`;
  document.querySelectorAll('[data-waze]').forEach(e => {
    if (ANDROID) { e.href = `intent://?q=${q}&navigate=yes#Intent;scheme=waze;package=com.waze;S.browser_fallback_url=${encodeURIComponent(web)};end`; e.removeAttribute('target'); }
    else e.href = web;
  });
}
const BASE = JSON.parse(JSON.stringify(T)), ADR = '51-57 Rue de Courcelles, 75008 Paris'; let jourJ = Date.parse('2027-01-20T17:30:00+01:00'), musiqueOn = true, ferme = false;
liensWaze(encodeURIComponent(ADR));
function reglages(r){
  if (!r || typeof r !== 'object') return;
  for (const l of ['fr','en','he']) for (const k of ['heroIntro','date','date2','t1','t2','lieu','rsvpTitre','merciOuiTxt','merciNonTxt','voeu']) { const v = r[l] && r[l][k]; T[l][k] = typeof v === 'string' && v ? v : BASE[l][k]; }
  const adr = typeof r.adresse === 'string' && r.adresse || ADR, q = encodeURIComponent(adr);
  document.querySelectorAll('[data-adresse]').forEach(e => e.textContent = adr);
  liensWaze(q);
  document.querySelectorAll('[data-maps]').forEach(e => e.href = `https://www.google.com/maps/search/?api=1&query=${q}`);
  // Heure de Paris : +01:00 en hiver, +02:00 en été.
  const d = /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(r.compte || '') ? r.compte : '2027-01-20T17:30', u = Date.parse(d + ':00Z');
  if (u) { const ete = new Intl.DateTimeFormat('en', { timeZone:'Europe/Paris', timeZoneName:'longOffset' }).format(u).includes('+02'); jourJ = u - (ete ? 2 : 1) * 3600e3; }
  if (r.compte || r.adresse) {
    const z = n => new Date(n).toISOString().replace(/[-:]|\.\d+/g, ''), e = x => x.replace(/[\\;,]/g, '\\$&');
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dovi et Hanni//Mariage//FR','BEGIN:VEVENT','UID:mariage-dovi-hanni-20270120','DTSTAMP:' + z(Date.now()),'DTSTART:' + z(jourJ),'DTEND:' + z(jourJ + 7*3600e3),'SUMMARY:Mariage Dovi & Hanni','LOCATION:' + e(T.fr.lieu + ', ' + adr),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
    const b = URL.createObjectURL(new Blob([ics], { type:'text/calendar' })); document.querySelectorAll('[data-ics]').forEach(a => a.href = b);
  }
  musiqueOn = r.musique !== 'non';
  ferme = r.reponses === 'ferme';
}
try { reglages(JSON.parse(store.get('reglages') || 'null')); } catch {}
const recus = C.endpoint ? Promise.race([new Promise(f => setTimeout(f, 2500)), fetch(C.endpoint + '?r=1', { credentials:'omit', referrerPolicy:'no-referrer' }).then(r => r.json()).then(j => { if (j.ok) { store.set('reglages', JSON.stringify(j.reglages)); reglages(j.reglages); langue(L); } }).catch(() => {})]) : Promise.resolve();

/* ---- Langue ---- */
function langue(l){
  L = l; store.set('langue', l); H.lang = l; H.dir = l === 'he' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('[data-p]').forEach(e => e.placeholder = t(e.dataset.p));
  document.querySelectorAll('[data-moins],[data-plus]').forEach(e => e.setAttribute('aria-label', (e.dataset.plus ? '+ ' : '− ') + t(e.dataset.plus || e.dataset.moins)));
  document.querySelectorAll('[data-a]').forEach(e => e.setAttribute('aria-label', t(e.dataset.a)));
  document.querySelectorAll('[data-alt]').forEach(e => e.alt = t(e.dataset.alt));
  document.querySelectorAll('[data-langue]').forEach(e => e.setAttribute('aria-pressed', e.dataset.langue === l));
  document.title = { fr:'Dovi & Hanni · 20 janvier 2027', en:'Dovi & Hanni · January 20, 2027', he:'דובער וחנה פרלה דינה · י״ב שבט ה׳תשפ״ז' }[l];
  // La page « latine » du livret : la carte française, ou l'anglaise en anglais.
  const pl = l === 'en' ? 'en' : 'fr', pf = document.querySelector('.page-fr'), pi = pf.querySelector('img');
  if (pf.dataset.page !== pl) { pf.dataset.page = pl; pi.srcset = `img/carte-${pl}.jpg 1500w, img/carte-${pl}-hd.jpg 2600w`; pi.src = `img/carte-${pl}.jpg`; }
  $('pensee').replaceChildren(...t('pensee').map(x => { const li = document.createElement('li'); li.textContent = x; return li; }));
  document.querySelectorAll('[data-jour]').forEach(e => e.textContent = t('jourCourt'));
  ['errPrenom','errNom','errPresence','errNombre','errGen'].forEach(i => $(i).textContent = '');
  if (dernier) affiche(); $('clos').hidden = !ferme; if (ferme) { $('blocForm').hidden = true; $('deja').hidden = true; } else if (!dernier) $('blocForm').hidden = false; etatSon(); $('bulle').hidden = true;
}
document.querySelectorAll('[data-langue]').forEach(b => b.onclick = () => langue(b.dataset.langue));

/* ---- Musique : le fichier audio du site ---- */
const audio = C.musique ? new Audio() : null; let joue = false, attend = false, entre = false, veut = true;
function etatSon(){ const b = $('musique'), on = joue || (veut && attend); b.classList.toggle('joue', joue); b.classList.toggle('appel', attend && !joue); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', t(on ? 'son0' : 'son1')); }
function bulle(k){ const b = $('bulle'); b.textContent = t(k); b.hidden = false; clearTimeout(bulle.t); bulle.t = setTimeout(() => b.hidden = true, 6000); }
function lance(){ if (!audio || !musiqueOn || !veut) return; audio.play().catch(e => { if (e.name === 'NotAllowedError') attend = true; else if (e.name !== 'AbortError') { attend = true; if (entre) bulle('sonErr'); } etatSon(); }); }
function stop(){ if (audio) audio.pause(); }
if (audio) {
  audio.loop = true; audio.preload = 'auto'; audio.src = C.musique; $('musique').hidden = !musiqueOn;
  audio.onplaying = () => { if (!veut || !musiqueOn) { audio.pause(); return; } joue = true; attend = false; $('bulle').hidden = true; etatSon(); };
  audio.onpause = () => { joue = false; etatSon(); };
  $('musique').onclick = () => { if (joue || (veut && attend)) { veut = false; attend = false; stop(); } else { veut = true; attend = false; lance(); } etatSon(); };
  // Dès l'arrivée. Si le navigateur refuse le son sans geste, au tout premier geste, où qu'il soit.
  for (const ev of ['pointerup','touchend','click','keydown']) document.addEventListener(ev, e => { if (veut && attend && !joue && !e.target.closest?.('#musique')) lance(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!audio.paused) { stop(); attend = true; } } else if (veut && attend) lance(); });
  recus.then(() => { $('musique').hidden = !musiqueOn; if (!musiqueOn) stop(); });
}

/* ---- Ouverture ---- */
const ouv = $('ouverture'); $('contenu').inert = true;
$('ouvrir').onclick = () => {
  if (entre) return; entre = true;
  ouv.classList.add('ouvert'); B.classList.remove('ferme'); $('contenu').inert = false; ouv.inert = true; scrollTo(0, 0);
  stopPetales(); setTimeout(() => ouv.classList.add('fini'), 1450); $('accueil').classList.add('vu'); poussiere(); observe();
};

/* ---- Compte à rebours ---- */
function compte(){
  let s = Math.floor((jourJ - Date.now()) / 1000); if (s <= 0) { $('compte').hidden = true; return; }
  const v = { j:Math.floor(s/86400), h:Math.floor(s/3600)%24, m:Math.floor(s/60)%60, s:s%60 };
  for (const k in v) document.querySelector(`[data-c=${k}]`).textContent = v[k];
}
compte(); setInterval(compte, 1000);

/* ---- Apparitions : elles rejouent à la descente comme à la remontée ---- */
function observe(){
  const o = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) e.target.classList.remove('vu');
    else if (e.intersectionRatio >= .12 || e.intersectionRect.height > innerHeight * .25) e.target.classList.add('vu');
  }), { threshold:[0,.06,.12,.2,.3] });
  document.querySelectorAll('.ap,.hero,.scene,.rsvp').forEach(e => o.observe(e));
}
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---- Carte en grand : entière d'abord, puis zoom (toucher, pincer, molette) ---- */
const Z = $('zoomIn'), ZI = $('zoomImg'); let ze = 1, zx = 0, zy = 0; const doigts = new Map(); let geste = null;
function pose(doux){
  Z.classList.toggle('doux', !!doux);
  const mx = Math.max(0, (ZI.offsetWidth*ze - Z.clientWidth)/2 + (ze > 1 ? 24 : 0)), my = Math.max(0, (ZI.offsetHeight*ze - Z.clientHeight)/2 + (ze > 1 ? 24 : 0));
  zx = Math.max(-mx, Math.min(mx, zx)); zy = Math.max(-my, Math.min(my, zy));
  ZI.style.transform = `translate(${zx}px,${zy}px) scale(${ze})`; ZI.style.cursor = ze > 1 ? 'grab' : 'zoom-in';
}
function zoomA(e, x, y, doux){ const r = Z.getBoundingClientRect(), px = x-r.left-r.width/2, py = y-r.top-r.height/2, n = Math.max(1, Math.min(4, e)), k = n/ze; zx = px-(px-zx)*k; zy = py-(py-zy)*k; ze = n; if (n === 1) zx = zy = 0; pose(doux); }
document.querySelectorAll('[data-page]').forEach(p => p.onclick = () => { const i = p.querySelector('img'); ZI.src = `img/carte-${p.dataset.page}-hd.jpg`; ZI.alt = i.alt; ze = 1; zx = zy = 0; doigts.clear(); $('zoom').showModal(); pose(); });
$('fermerZoom').onclick = () => $('zoom').close();
const centre = () => { const d = [...doigts.values()]; return d.length > 1 ? { x:(d[0].x+d[1].x)/2, y:(d[0].y+d[1].y)/2, l:Math.hypot(d[0].x-d[1].x, d[0].y-d[1].y) } : { x:d[0].x, y:d[0].y, l:0 }; };
Z.onpointerdown = e => { Z.setPointerCapture(e.pointerId); doigts.set(e.pointerId, { x:e.clientX, y:e.clientY }); geste = { ...centre(), bouge:doigts.size > 1 || (geste && doigts.size > 1 && geste.bouge), cible:e.target }; };
Z.onpointermove = e => {
  if (!doigts.has(e.pointerId)) return; doigts.set(e.pointerId, { x:e.clientX, y:e.clientY }); const c = centre();
  if (!geste.bouge && Math.hypot(c.x-geste.x, c.y-geste.y) < 8) return; geste.bouge = true;
  zx += c.x-geste.x; zy += c.y-geste.y; if (c.l && geste.l) zoomA(ze*c.l/geste.l, c.x, c.y); else pose();
  Object.assign(geste, c);
};
Z.onpointerup = Z.onpointercancel = e => {
  if (!doigts.delete(e.pointerId)) return;
  if (doigts.size) { Object.assign(geste, centre()); return; }
  if (e.type === 'pointerup' && !geste.bouge) { if (geste.cible === ZI) zoomA(ze > 1 ? 1 : 2.2, e.clientX, e.clientY, true); else $('zoom').close(); }
};
Z.addEventListener('wheel', e => { e.preventDefault(); zoomA(ze*Math.exp(-e.deltaY*.0025), e.clientX, e.clientY); }, { passive:false });
addEventListener('resize', () => { if ($('zoom').open) pose(); });

/* ---- Confettis ---- */
function confettis(){
  if (calme) return;
  const c = $('confettis'), g = c.getContext('2d'), d = Math.min(devicePixelRatio, 2); c.style.display = 'block';
  const w = c.clientWidth, h = c.clientHeight; c.width = w*d; c.height = h*d; g.scale(d, d);
  const teintes = ['#7c3626','#d9907a','#7a4b26','#f2b8a0','#c9a05a','#e6c27f','#f6dcc8'];
  const P = Array.from({ length:170 }, (_, i) => { const g2 = i%2, a = (g2 ? -1 : 1)*(.25+Math.random()*.75), v = h*(.75+Math.random()*.75); return { x:g2 ? w+10 : -10, y:h*(.72+Math.random()*.2), vx:a*w*.62, vy:-v, r:Math.random()*6.3, vr:(Math.random()-.5)*9, t:5+Math.random()*7, p:Math.random()<.4, c:teintes[i%7], d:Math.random()*.35, f:3+Math.random()*4 }; });
  let t0 = 0, av = 0;
  const pas = ms => {
    t0 = t0 || ms; const t = (ms-t0)/1000, dt = Math.min(.04, av ? (ms-av)/1000 : 0); av = ms; g.clearRect(0,0,w,h);
    for (const o of P) { if (t < o.d) continue; o.vy += h*1.15*dt; o.vx *= 1-1.1*dt; if (o.vy > h*.34) o.vy = h*.34; o.x += (o.vx + Math.sin(t*o.f)*28)*dt; o.y += o.vy*dt; o.r += o.vr*dt;
      g.save(); g.translate(o.x, o.y); g.rotate(o.r); g.scale(1, Math.cos(t*o.f)); g.fillStyle = o.c; g.globalAlpha = Math.min(1, Math.max(0, 5-t));
      g.beginPath(); if (o.p) g.ellipse(0,0,o.t*.85,o.t*.5,0,0,7); else g.rect(-o.t/2,-o.t/4,o.t,o.t/2); g.fill(); g.restore(); }
    if (t < 5) requestAnimationFrame(pas); else { g.clearRect(0,0,w,h); c.style.display = 'none'; }
  };
  requestAnimationFrame(pas);
}

/* ---- Poussière d'or ---- */
/* Pétales : de vrais pétales dessinés une seule fois, puis simplement déplacés (léger pour le téléphone). */
function ciel(c, n0, petales){
  if (calme || !c) return () => {};
  const g = c.getContext('2d'); let w, h, visible = true, dernierT = 0, actif = true;
  const taille = () => { const d = Math.min(devicePixelRatio, 1.5); w = c.clientWidth; h = c.clientHeight; c.width = w*d; c.height = h*d; g.setTransform(d,0,0,d,0,0); };
  taille(); addEventListener('resize', taille);
  const P = Array.from({ length:Math.min(n0, Math.round(w/16)) }, () => ({ x:Math.random(), y:Math.random(), r:.5+Math.random()*1.7, v:.006+Math.random()*.014, p:Math.random()*6.3 }));
  const dessine = ms => {
    if (!actif || !visible || document.hidden) return dernierT = 0;
    const dt = dernierT ? Math.min(.05, (ms-dernierT)/1000) : 0; dernierT = ms; g.clearRect(0,0,w,h);
    g.fillStyle = '#b88a3e';
    for (const o of P) { o.y -= o.v*dt; if (o.y < -.02) o.y = 1.02; g.globalAlpha = .18+.4*Math.abs(Math.sin(ms/1900+o.p)); g.beginPath(); g.arc((o.x+Math.sin(ms/5200+o.p)*.012)*w, o.y*h, o.r, 0, 7); g.fill(); }
    g.globalAlpha = 1; requestAnimationFrame(dessine);
  };
  new IntersectionObserver(([e]) => { const av = visible; visible = e.isIntersecting; if (visible && !av) requestAnimationFrame(dessine); }).observe(c);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) requestAnimationFrame(dessine); });
  requestAnimationFrame(dessine);
  return () => { actif = false; g.clearRect(0,0,w,h); };
}
function poussiere(){ ciel($('poussiere'), 54, 0); }

/* ---- Réponse ---- */
const F = $('form'), QUI = ['personnes']; let dernier = null, enCours = false;
const hasard = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,'0')).join('');
let id = store.get('reponseId'); if (!/^[0-9a-f]{32}$/.test(id || '')) { id = hasard(); store.set('reponseId', id); }
const nb = k => /^\d{1,2}$/.test($(k).value.trim()) ? +$(k).value : 0, total = () => QUI.reduce((a, k) => a + nb(k), 0);
function regle(k, v){ $(k).value = Math.max(0, Math.min(30, v || 0)); bornes(); }
function bornes(){ for (const k of QUI) { document.querySelector(`[data-moins=${k}]`).disabled = nb(k) <= 0; document.querySelector(`[data-plus=${k}]`).disabled = nb(k) >= 30; } if (total()) $('errNombre').textContent = ''; }
for (const k of QUI) { document.querySelector(`[data-moins=${k}]`).onclick = () => regle(k, nb(k)-1); document.querySelector(`[data-plus=${k}]`).onclick = () => regle(k, nb(k)+1); $(k).oninput = bornes; $(k).onfocus = e => e.target.select(); $(k).onblur = () => regle(k, nb(k)); }
bornes();
F.addEventListener('change', e => { if (e.target.name === 'presence') { $('pliNombre').classList.toggle('on', e.target.value !== 'non'); $('errPresence').textContent = ''; } });
for (const [c, e] of [['prenom','errPrenom'],['nom','errNom']]) $(c).oninput = () => { $(e).textContent = ''; $(c).removeAttribute('aria-invalid'); };
async function envoie(d){
  for (let i = 0; i < 6; i++) { // jusqu'à ~1 min 30 de nouvelles tentatives si le serveur est très demandé
    if (i) await new Promise(r => setTimeout(r, [0, 2000, 5000, 12000, 25000, 40000][i] + Math.random()*1500));
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(C.endpoint, { method:'POST', body:JSON.stringify(d), redirect:'follow', credentials:'omit', referrerPolicy:'no-referrer', signal:ctl.signal });
      const j = await r.json(); if (j.ok === true) return true; if (j.erreur === 'invalide') return false; if (j.erreur === 'ferme') { ferme = true; langue(L); return false; }
    } catch {} finally { clearTimeout(to); }
  }
  return false;
}
F.addEventListener('submit', async e => {
  e.preventDefault(); if (enCours) return; $('errGen').textContent = '';
  const v = { prenom:$('prenom').value.trim(), nom:$('nom').value.trim(), presence:F.elements.presence.value };
  let premier = null;
  for (const [c, e] of [['prenom','errPrenom'],['nom','errNom'],['presence','errPresence']]) {
    $(e).textContent = v[c] ? '' : t(e);
    if (!v[c]) { const el = $(c) || F.querySelector(`[name=${c}]`); if (el.type === 'text') el.setAttribute('aria-invalid','true'); premier = premier || el; }
  }
  if (v.presence === 'oui' && !total()) { $('errNombre').textContent = t('errNombre'); premier = premier || document.querySelector('[data-plus=personnes]'); } else $('errNombre').textContent = '';
  if (premier) { premier.focus(); return; }
  const d = { id, ...v, message:$('message').value.trim(), langue:L, site:$('site').value };
  for (const k of QUI) d[k] = v.presence === 'oui' ? nb(k) : 0;
  const local = ['localhost','127.0.0.1'].includes(location.hostname);
  if (!C.endpoint && !local) { $('errGen').textContent = t('errConfig'); return; }
  enCours = true; $('envoyer').disabled = true; $('envoyer').firstChild.textContent = t('envoi');
  const ok = C.endpoint ? await envoie(d) : true;
  enCours = false; $('envoyer').disabled = false; $('envoyer').firstChild.textContent = t('envoyer');
  if (!ok) { $('errGen').textContent = t('errEnvoi'); return; }
  dernier = { ...v, message:d.message, personnes:d.personnes };
  store.set('reponse', JSON.stringify(dernier)); affiche(); ouvreMerci(); if (v.presence === 'oui') confettis();
});
const compteur = r => { const n = QUI.reduce((a, k) => a + (+r[k] || 0), 0); return L === 'he' && n === 1 ? t('personne') : `${n} ${t(n > 1 ? 'personnes' : 'personne')}`; };
function affiche(){
  const oui = dernier.presence === 'oui';
  $('blocForm').hidden = true; $('deja').hidden = false;
  const n = QUI.reduce((a, k) => a + (+dernier[k] || 0), 0);
  $('dejaTitre').textContent = `${t('dejaTitre')}${L === 'fr' ? ' ' : ', '}\u2068${dernier.prenom} ${dernier.nom}\u2069${L === 'fr' ? ' !' : '!'}`;
  $('dejaTxt').textContent = !oui ? t('dejaNon') : L === 'he' ? `שמרנו לכם ${n === 1 ? 'מקום אחד' : n + ' מקומות'}. מחכים לכם בשמחה!` : L === 'en' ? `${n > 1 ? `You will be ${n} people` : 'You will be 1 person'}. We look forward to seeing you!` : `${n > 1 ? `Vous serez ${n} personnes` : 'Vous serez 1 personne'}. Nous avons hâte de vous voir !`;
  $('merciTitre').textContent = t(oui ? 'merciOui' : 'merciNon');
  $('merciTxt').textContent = C.endpoint ? t(oui ? 'merciOuiTxt' : 'merciNonTxt') : t('demo');
  $('recap').textContent = `${dernier.prenom} ${dernier.nom}` + (oui ? ` · ${compteur(dernier)}` : '');
  $('merciActions').hidden = !oui;
}
// La page de remerciement : une vraie étape (bouton retour compris), sans couper la musique.
function montreMerci(on){ $('merci').hidden = !on; $('contenu').inert = on; B.classList.toggle('remercie', on); if (on) { $('merci').scrollTop = 0; requestAnimationFrame(() => requestAnimationFrame(() => $('merci').classList.add('vu'))); $('merci').focus({ preventScroll:true }); } else $('merci').classList.remove('vu'); }
function ouvreMerci(){ history.pushState({ merci:1 }, '', '#merci'); montreMerci(true); }
addEventListener('popstate', () => { if (entre) montreMerci(location.hash === '#merci' && !!dernier); });
if (location.hash === '#merci') history.replaceState(null, '', location.pathname + location.search);
const retour = apres => { montreMerci(false); if (location.hash === '#merci') history.back(); setTimeout(apres, 60); };
$('retour').onclick = () => retour(() => scrollTo({ top:0 }));
function modifie(){ dernier = null; $('deja').hidden = true; $('blocForm').hidden = false; $('reponse').scrollIntoView(); $('prenom').focus({ preventScroll:true }); }
$('modifier').onclick = modifie; $('modifier2').onclick = () => retour(modifie);
// Déjà répondu sur ce téléphone.
try {
  const r = C.endpoint && JSON.parse(store.get('reponse'));
  if (r && (r.presence === 'oui' || r.presence === 'non')) {
    $('prenom').value = r.prenom || ''; $('nom').value = r.nom || ''; $('message').value = r.message || '';
    for (const c of ['presence']) { const el = F.querySelector(`[name=${c}][value="${r[c]}"]`); if (el) el.checked = true; }
    $('pliNombre').classList.toggle('on', r.presence !== 'non'); for (const k of QUI) regle(k, +r[k]); dernier = r;
  }
} catch {}

langue(L);
if (document.hidden) attend = true; else lance();
// Les fleurs n'entrent qu'une fois décodées et les volets préparés : pas d'à-coups.
let stopPetales = () => {};
Promise.race([Promise.all([...ouv.querySelectorAll('img')].map(i => i.decode().catch(() => {}))), new Promise(f => setTimeout(f, 2500))]).then(() => requestAnimationFrame(() => requestAnimationFrame(() => { ouv.classList.add('la'); setTimeout(() => { if (!entre) stopPetales = ciel($('petalesOuv'), 40, 0); }, 1300); })));
})();
