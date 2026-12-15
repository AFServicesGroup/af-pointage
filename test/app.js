/* ==== AF Services – Chantiers & Pointage : application ==== */
'use strict';
const LOGO='../logo.png';
const IC={
 play:'<polygon points="7 4 20 12 7 20 7 4"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 tipper:'<path d="M2 16V8h10v8"/><path d="M12 11h5l4 3v2h-9"/><path d="M2 8l3-4h6l1 4"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
 truck:'<path d="M2 6h12v10H2z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
 container:'<path d="M3 8h18l-2 11H5L3 8z"/><path d="M8 8V5h8v3"/><path d="M9 12v4M12 12v4M15 12v4"/>',
 depot:'<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-8h10v8"/><path d="M7 17h10"/>',
 rain:'<path d="M17.5 15a4 4 0 0 0 0-8 6 6 0 0 0-11.6 1.6A3.5 3.5 0 0 0 6.5 15z"/><path d="M8 18.5l-1 2.5M12 18.5l-1 2.5M16 18.5l-1 2.5"/>',
 cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
 bandage:'<rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M10.5 11.5h.01M13.5 12.5h.01M12 10h.01M12 14h.01"/>',
 alert:'<path d="M12 3.5l9.5 17h-19z"/><path d="M12 10v4.5M12 17.5v.01"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
 note:'<path d="M5 3h10l4 4v14H5z"/><path d="M9 12h6M9 16h6"/>',
 pin:'<path d="M12 21s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 check:'<path d="M4 12.5l5 5L20 6.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
 dl:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 left:'<path d="M15 5l-7 7 7 7"/>',
 right:'<path d="M9 5l7 7-7 7"/>',
 out:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/><path d="M10 17l-5-5 5-5M5 12h11"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 nav:'<path d="M3 11l18-8-8 18-2-8z"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
};const ic=(n,c='')=>`<svg class="ico ${c}" viewBox="0 0 24 24">${IC[n]||''}</svg>`;

/* ---------- dates & heures (fuseau Europe/Bruxelles) ---------- */
const pad=n=>String(n).padStart(2,'0');
const toMin=s=>{if(!s)return 0;const[h,m]=s.split(':').map(Number);return h*60+m};
const toHM=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const fmtDur=m=>m<=0?'0h00':Math.floor(m/60)+'h'+pad(Math.round(m%60));
const fmtDec=m=>(m/60).toFixed(2).replace('.',',');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const MOIS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const _fmtD=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels'});
const _fmtT=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Brussels',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const nowDate=()=>_fmtD.format(new Date());
const nowMin=()=>toMin(_fmtT.format(new Date()));
let TODAY=nowDate();
const dObj=d=>new Date(d+'T12:00:00Z');
const addDays=(d,n)=>{const x=dObj(d);x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const dow=d=>dObj(d).getUTCDay();
const mondayOf=d=>addDays(d,-((dow(d)+6)%7));
const dayLong=d=>{const x=dObj(d);return JOURS[x.getUTCDay()]+' '+x.getUTCDate()+' '+MOIS[x.getUTCMonth()]};
const dayShort=d=>{const x=dObj(d);return JOURS[x.getUTCDay()].slice(0,3)+'. '+x.getUTCDate()};
const fmtDate=d=>{if(!d)return '—';const x=dObj(d);return pad(x.getUTCDate())+'/'+pad(x.getUTCMonth()+1)+'/'+x.getUTCFullYear()};
const weekLabel=m=>{const f=dObj(m),t=dObj(addDays(m,4));return `Semaine du ${f.getUTCDate()}${f.getUTCMonth()!==t.getUTCMonth()?' '+MOIS[f.getUTCMonth()]:''} au ${t.getUTCDate()} ${MOIS[t.getUTCMonth()]} ${t.getUTCFullYear()}`};
/* jours affichés d'une semaine : lundi → vendredi, + samedi/dimanche s'il y a des pointages */
function weekDays(off){const m=addDays(mondayOf(TODAY),off*7);const ds=[0,1,2,3,4].map(i=>addDays(m,i));
 [5,6].forEach(i=>{const d=addDays(m,i);if(D.pointages.some(p=>p.date===d)||D.aff.some(a=>a.date===d))ds.push(d)});return ds}
function workdaysBetween(a,b,max=130){const out=[];if(!a)return out;let d=a;if(!b||b<a)b=a;while(d<=b&&out.length<max){if(dow(d)!==0&&dow(d)!==6)out.push(d);d=addDays(d,1)}return out}

/* ---------- constantes métier ---------- */
const ABS=['intemperie','maladie','accident'];
const TYPES={
 chantier:{l:'Chantier',ic:'pin',p:'p-ch'},trajet:{l:'Trajet',ic:'truck',p:'p-tr'},depot:{l:'Dépôt',ic:'depot',p:'p-de'},camion:{l:'Transport camion',ic:'tipper',p:'p-cam'},cont_dep:{l:'Dépôt container',ic:'container',p:'p-cam'},cont_rep:{l:'Reprise container',ic:'container',p:'p-cam'},
 intemperie:{l:'Intempérie',ic:'rain',p:'p-int',c:'int'},maladie:{l:'Maladie',ic:'cross',p:'p-mal',c:'mal'},accident:{l:'Accident du travail',ic:'bandage',p:'p-acc',c:'acc'}
};
const STATUTS={ec:{l:'En cours',p:'p-ec'},te:{l:'Clôturé',p:'p-te'}};
const SOCS={af:'AF Services Group',fr:'Franelst'};
const HORS_ZONE=300;
const CFG=window.AF_CONFIG||{};
const CAMIONS=CFG.CAMIONS&&CFG.CAMIONS.length?CFG.CAMIONS:['2-JNN-264'];
const MATIERES=['Terre végétale','Terre de remblai','Déchets verts','Gravier','Sable','Paillis','Écorces','Gazon en rouleaux','Pierres','Gravats / béton'];
const SENS={liv:{l:'Livraison',p:'p-ch'},enl:{l:'Enlèvement',p:'p-de'}};

/* ---------- état ---------- */
let D={ouvriers:[],chantiers:[],aff:[],pointages:[],medias:[],clients:[],bc:[]};
const S={mode:'boot',me:null,user:null,loginList:[],loginErr:'',pinFor:null,pin:'',pinErr:'',af:{m:'login',err:'',info:''},
 wv:'today',wch:null,wpw:0,wweek:0,bcv:null,bcd:null,
 av:'dash',ach:null,achPts:null,afilter:'ec',hweek:0,pweek:0,hmode:'ouv',bcf:'tf',bccl:null,
 soc:'af',pending:null,modal:null,toast:null,busy:null,range:null,totals:null,pins:null,devs:null,adm:null,offline:!navigator.onLine,lastLoad:0};

const ouv=id=>D.ouvriers.find(o=>o.id===id);
const chan=id=>D.chantiers.find(c=>c.id===id);
const cli=id=>D.clients.find(c=>c.id===id);
const bcOf=id=>D.bc.find(b=>b.id===id);
const fullName=o=>o?o.prenom+' '+o.nom:'—';
const initials=o=>o?(o.prenom[0]||'')+(o.nom[0]||''):'?';
const isAdmin=()=>S.mode==='admin';
const dur=p=>{if(ABS.includes(p.type))return 480;const e=p.fin?toMin(p.fin):(p.date===TODAY?nowMin():toMin(p.debut));return Math.max(0,e-toMin(p.debut))};
const psOf=(o,d)=>D.pointages.filter(p=>p.ouvrier===o&&p.date===d).sort((a,b)=>a.debut.localeCompare(b.debut));
const absOf=(o,d)=>D.pointages.find(p=>p.ouvrier===o&&p.date===d&&ABS.includes(p.type));
const workTotal=(o,d)=>psOf(o,d).filter(p=>!ABS.includes(p.type)).reduce((s,p)=>s+dur(p),0);
const socMin=(o,d,soc)=>psOf(o,d).filter(p=>!ABS.includes(p.type)&&(p.soc||'af')===soc).reduce((s,p)=>s+dur(p),0);
const dayTotal=(o,d)=>absOf(o,d)?480:socMin(o,d,'af');
const openOf=o=>D.pointages.filter(p=>p.ouvrier===o&&!p.fin&&!ABS.includes(p.type)).sort((a,b)=>(b.date+b.debut).localeCompare(a.date+a.debut))[0];
const planOf=(o,d)=>D.aff.filter(a=>a.ouvrier===o&&a.date===d).map(a=>chan(a.chantier)).filter(Boolean);
const wPlan=(o,d)=>planOf(o,d).filter(c=>c.statut==='ec');
const socPill=x=>x&&x.soc==='fr'?' <span class="pill p-fr">Franelst</span>':'';
const teamOf=(c,d)=>D.aff.filter(a=>a.chantier===c&&a.date===d).map(a=>ouv(a.ouvrier)).filter(Boolean);
const label=p=>p.type==='chantier'?(chan(p.chantier)?.nom||'Chantier'):TYPES[p.type].l;
const flagsOf=p=>({hz:p.ecart!=null&&p.ecart>HORS_ZONE&&p.type==='chantier',auto:p.auto,nf:p.type==='chantier'&&!!p.fin&&!(p.note||'').trim()});
const fmtEcart=m=>m>=1000?(m/1000).toFixed(1).replace('.',',')+' km':m+' m';
const canBC=o=>!!(ouv(o)&&ouv(o).camion);
const noteNeeded=p=>p&&p.type!=='trajet'&&!ABS.includes(p.type);
const bonsDay=(c,d)=>D.medias.filter(m=>m.type==='bon'&&m.chantier===c&&m.date===d).sort((a,b)=>(a.heure||'').localeCompare(b.heure||''));
const bonLine=m=>{const o=ouv(m.ouvrier);return `${m.img?`<a href="${m.img}" target="_blank" rel="noopener">`:''}<b>${esc(m.cat)}</b>${m.texte?' · '+esc(m.texte):''}${m.img?'</a>':''} <span class="muted">(${esc(o?o.prenom:'Bureau')}, ${m.heure})</span>`};
const wAbsent=()=>!!(S.me&&S.me.absent);
const mapsUrl=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const qteTxt=b=>Number(b.qte).toLocaleString('fr-BE')+' kg';
const byDateDesc=(a,b)=>(b.date+(b.heure||'')).localeCompare(a.date+(a.heure||''));

/* ---------- outils ---------- */
function errMsg(e){
 const m=(e&&(e.message||e.error_description||e.msg||e.details))||String(e);
 const M={pin_incorrect:'Code incorrect',trop_essais:"Trop d'essais ratés. Réessaie dans 15 minutes.",absent:"Pas de pointage possible aujourd'hui. Contacte le bureau.",
  note_requise:"Indique d'abord ce que tu as fait sur le chantier.",reserve_camion:'Transport camion : réservé aux chauffeurs autorisés.',non_connecte:'Session expirée : reconnecte-toi.',
  pointage_introuvable:'Ce pointage est déjà terminé.',non_invite:"Cette adresse e-mail n'a pas été invitée par un administrateur.",compte_email_requis:'Connectez-vous avec une adresse e-mail.',
  bc_verrouille:'Ce bon ne peut plus être modifié (déjà facturé).','Invalid login credentials':'E-mail ou mot de passe incorrect.',
  'Email not confirmed':"Adresse e-mail pas encore confirmée : cliquez sur le lien reçu par e-mail.",'User already registered':'Un compte existe déjà avec cet e-mail : utilisez « Se connecter ».',
  'Anonymous sign-ins are disabled':"La connexion des ouvriers n'est pas activée dans Supabase (voir le guide : « Allow anonymous sign-ins »)."};
 for(const k in M)if(m.includes(k))return M[k];
 if(/Failed to fetch|NetworkError|Load failed|network/i.test(m))return 'Pas de connexion internet. Réessaie dans un instant.';
 if(/PGRST116|multiple \(or no\) rows|0 rows/i.test(m))return "Modification refusée (déjà facturé ou plus autorisé).";
 if(/row-level security|permission denied/i.test(m))return 'Action non autorisée.';
 if(/Password should be at least|weak/i.test(m))return 'Mot de passe trop court (8 caractères minimum conseillés).';
 if(/rate limit|too many/i.test(m))return 'Trop de tentatives. Réessayez dans quelques minutes.';
 return 'Erreur : '+m;
}
function getPos(){return new Promise(res=>{if(!navigator.geolocation)return res(null);
 navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}),()=>res(null),{enableHighAccuracy:true,timeout:9000,maximumAge:60000})})}
function distM(a,b){const R=6371000,r=x=>x*Math.PI/180;const dl=r(b.lat-a.lat),dg=r(b.lng-a.lng);
 const h=Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dg/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(h)))}
function compress(file,max=1600,q=.8){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();
 im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',q))};im.onerror=()=>rej(new Error('Image illisible'));im.src=r.result};r.readAsDataURL(file)})}
function download(name,text){const b=new Blob(['﻿'+text],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function upsertById(arr,x){const i=arr.findIndex(y=>y.id===x.id);if(i>=0)arr[i]=x;else arr.push(x);return x}
const scrollTop=()=>{const sc=document.querySelector('.scroll');if(sc)sc.scrollTop=0;window.scrollTo(0,0)};

/* ---------- chargement ---------- */
async function loadData(){
 TODAY=nowDate();
 const m=mondayOf(TODAY), from=addDays(m,-14), to=addDays(m,13);
 const nd=await API.load(from,to,{bons:isAdmin()||canBCme()});
 D=nd;S.range={from,to};S.lastLoad=Date.now();
 if(isAdmin()){S.totals=await API.chantierTotals().catch(()=>null);S.bill=await API.billingSummary().catch(()=>null)}
}
function canBCme(){return S.me&&S.me.ouvrier&&S.me.ouvrier.camion}
async function ensureWeek(off){
 const m=addDays(mondayOf(TODAY),off*7),f=m,t=addDays(m,6);
 if(!S.range||(f>=S.range.from&&t<=S.range.to))return;
 const nf=f<S.range.from?f:addDays(S.range.to,1), nt=t>S.range.to?t:addDays(S.range.from,-1);
 S.busy='load';render();
 try{const r=await API.loadPointages(nf,nt);
  D.pointages=D.pointages.filter(p=>p.date<nf||p.date>nt).concat(r.pointages);
  D.aff=D.aff.filter(a=>a.date<nf||a.date>nt).concat(r.aff);
  S.range={from:nf<S.range.from?nf:S.range.from,to:nt>S.range.to?nt:S.range.to};
 }catch(e){toast(errMsg(e))}finally{S.busy=null;render()}
}
async function refresh(silent){
 if(S.mode!=='worker'&&S.mode!=='admin')return;
 try{
  const me=await API.whoami();
  if(!me||(!me.admin&&!me.ouvrier)){return route()}
  S.me=me;
  const keep=S.range;await loadData();
  if(keep&&(keep.from<S.range.from||keep.to>S.range.to)){/* recharge les semaines consultées hors fenêtre */}
  if(S.ach&&S.av==='chantier')S.achPts=await API.chantierDetail(S.ach).catch(()=>S.achPts);
  if(!silent)toast('Données à jour');
 }catch(e){if(!silent)toast(errMsg(e))}
 render();
}

/* ======== RENDU ======== */
function render(){
 const app=document.getElementById('app');
 const sy=(document.querySelector('.scroll')||{}).scrollTop||0, wy=window.scrollY;
 /* garde ce qui a été tapé dans une fenêtre ouverte (sinon un nouvel affichage l'effacerait) */
 const mEls=[...document.querySelectorAll('.modal input,.modal textarea,.modal select')];
 const mVals=mEls.map(e=>e.type==='checkbox'?e.checked:e.value), mTitle=S.modal&&S.modal.t, mFocus=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.modal')?mEls.indexOf(document.activeElement):-1;
 const mBox=document.querySelector('.modal'), mScroll=mBox?mBox.scrollTop:0;
 let body;
 switch(S.mode){
  case 'boot':body=bootScreen();break;
  case 'setup':body=setupScreen();break;
  case 'login':body=S.pinFor?wrapPhone(pinScreen()):wrapPhone(loginScreen());break;
  case 'adminLogin':body=wrapPhone(adminLoginScreen());break;
  case 'claim':body=wrapPhone(claimScreen());break;
  case 'recovery':body=wrapPhone(recoveryScreen());break;
  case 'worker':body=workerApp();break;
  case 'admin':body=adminApp();break;
  default:body='';
 }
 app.innerHTML=(S.offline?`<div class="offbar">${ic('alert','sm')} Pas de connexion internet</div>`:'')+body+modalHTML()+(S.toast?`<div class="toast">${S.toast}</div>`:'')+(S.busy&&S.busy!=='quiet'?`<div class="busy"><span class="spin"></span></div>`:'');
 const sc=document.querySelector('.scroll'); if(sc)sc.scrollTop=sy; window.scrollTo(0,wy);
 if(S.modal&&S.modal.t===mTitle&&mVals.length){const nEls=[...document.querySelectorAll('.modal input,.modal textarea,.modal select')];
  if(nEls.length===mVals.length){nEls.forEach((e,i)=>{if(e.type==='checkbox')e.checked=mVals[i];else if(e.type!=='file')e.value=mVals[i]});
   if(mFocus>=0&&nEls[mFocus])nEls[mFocus].focus();const nb=document.querySelector('.modal');if(nb)nb.scrollTop=mScroll;
   const bc=document.getElementById('bon_cat');if(bc)document.querySelectorAll('#bon_sw button').forEach(x=>x.classList.toggle('on',x.dataset.v===bc.value))}}
 initSig();
}
const wrapPhone=inner=>`<div class="phonewrap"><div class="phone">${inner}</div></div>`;
function bootScreen(){return `<div class="boot"><img src="${LOGO}" alt="AF Services"><span class="spin dark"></span></div>`}
function setupScreen(){return wrapPhone(`<div class="scroll login"><div class="brand"><img src="${LOGO}" alt="AF"><h1>AF Services Group</h1><p>Naturellement Professionnel</p></div>
 <div class="card"><b>Configuration à terminer</b><p class="muted" style="font-size:14px">Ouvrez le fichier <code>config.js</code> et collez l'adresse et la clé de votre projet Supabase (voir le guide, étape 3), puis remettez le dossier en ligne.</p></div></div>`)}

/* ---------- installation sur le téléphone ---------- */
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;render()});
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function installHint(){
 if(isStandalone())return '';
 const ua=navigator.userAgent;
 const inApp=/FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|Snapchat|; wv\)|WhatsApp/i.test(ua);
 const iosOther=isIOS()&&/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua);
 const copyBtn=`<button class="btn ghost mt8" style="width:100%" data-a="copyapp">${ic('copy','sm')} Copier le lien</button>`;
 if(deferredPrompt)return `<button class="btn big dark mt16" data-a="install">${ic('dl')} Installer l'application sur ce téléphone</button>`;
 if(isIOS()&&(inApp||iosOther))return `<div class="card install warn mt16"><b>${ic('alert','sm')} Ouvre ce lien dans Safari</b><p>Sur iPhone, l'application ne s'installe que depuis <b>Safari</b> (l'icône boussole bleue).</p><ol><li>Copie le lien avec le bouton ci-dessous</li><li>Ouvre <b>Safari</b> et colle-le dans la barre d'adresse</li><li>Bouton <b>Partager</b> <span class="share">⬆︎</span> puis <b>« Sur l'écran d'accueil »</b></li></ol>${copyBtn}</div>`;
 if(isIOS())return `<div class="card install mt16"><b>${ic('dl','sm')} Installer sur l'iPhone</b><ol><li>Touche le bouton <b>Partager</b> <span class="share">⬆︎</span> en bas de Safari</li><li>Descends et choisis <b>« Sur l'écran d'accueil »</b></li><li>Touche <b>Ajouter</b> : l'icône AF apparaît sur ton écran</li></ol></div>`;
 if(inApp)return `<div class="card install warn mt16"><b>${ic('alert','sm')} Ouvre ce lien dans Chrome</b><p>Ce lien est ouvert dans WhatsApp ou Messenger : l'installation n'y est pas possible.</p><ol><li>Touche les <b>3 points ⋮</b> en haut à droite</li><li>Choisis <b>« Ouvrir dans Chrome »</b> (ou « Ouvrir dans le navigateur »)</li></ol>${copyBtn}</div>`;
 return `<div class="card install mt16"><b>${ic('dl','sm')} Installer sur Android</b><ol><li>Dans <b>Chrome</b>, touche les <b>3 points ⋮</b> en haut à droite</li><li>Choisis <b>« Installer l'application »</b> ou <b>« Ajouter à l'écran d'accueil »</b></li><li>Confirme : l'icône AF apparaît sur ton écran</li></ol></div>`;
}

/* ---------- connexion ---------- */
function loginScreen(){
 const L=S.loginList||[];
 return `<div class="scroll login"><div class="brand"><img src="${LOGO}" alt="AF"><h1>AF Services Group</h1><p>Naturellement Professionnel</p></div>
 ${installHint()}
 <div class="sect">Qui es-tu ?</div>
 ${S.loginErr?`<div class="card" style="color:var(--red)">${esc(S.loginErr)} <button class="lnk" data-a="reloadlist">Réessayer</button></div>`:''}
 <div class="names">${L.map(o=>`<button data-a="pick" data-id="${o.id}"><span class="av">${esc((o.prenom[0]||'')+(o.nom[0]||''))}</span>${esc(o.prenom)} ${esc(o.nom[0]||'')}.</button>`).join('')}</div>
 ${!L.length&&!S.loginErr?'<div class="card empty">Aucun ouvrier pour le moment. Le bureau doit d\'abord créer les fiches.</div>':''}
 <button class="lnk adm" data-a="admlogin">${ic('gear','sm')} Accès bureau (administrateur)</button></div>`;
}
function pinScreen(){
 const o=(S.loginList||[]).find(x=>x.id===S.pinFor)||{prenom:'',nom:''};
 return `<div class="scroll login"><button class="back" data-a="unpick">${ic('left','sm')} Changer de nom</button>
 <div class="brand" style="margin:4px 0 0"><span class="av" style="width:64px;height:64px;font-size:22px;margin:0 auto">${esc((o.prenom[0]||'')+(o.nom[0]||''))}</span><h1>${esc(o.prenom+' '+o.nom)}</h1></div>
 <div class="pinbox">${[0,1,2,3].map(i=>`<span class="${S.pin.length>i?'f':''}"></span>`).join('')}</div>
 <div class="err">${esc(S.pinErr)}</div>
 <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-a="pk" data-v="${n}" ${S.busy?'disabled':''}>${n}</button>`).join('')}<span></span><button data-a="pk" data-v="0" ${S.busy?'disabled':''}>0</button><button data-a="pk" data-v="del" style="font-size:16px">⌫</button></div>
 <p class="hint">Entre ton code à 4 chiffres. Tu ne le feras qu'une fois sur ce téléphone.</p></div>`;
}
function adminLoginScreen(){
 const f=S.af, m=f.m;
 const T={login:'Connexion bureau',signup:'Créer mon compte bureau',reset:'Mot de passe oublié'};
 return `<div class="scroll login"><button class="back" data-a="admback">${ic('left','sm')} Retour</button>
 <div class="brand" style="margin:0 0 18px"><img src="${LOGO}" alt="AF" style="width:64px"><h1>${T[m]}</h1></div>
 <div class="card">
 <label class="f">Adresse e-mail</label><input class="in" id="ad_mail" type="email" autocomplete="username" value="${esc(f.mail||'')}">
 ${m!=='reset'?`<label class="f">Mot de passe</label><input class="in" id="ad_pw" type="password" autocomplete="${m==='signup'?'new-password':'current-password'}">`:''}
 ${f.err?`<div class="err" style="text-align:left;margin-top:10px">${esc(f.err)}</div>`:''}${f.info?`<div class="note-info">${esc(f.info)}</div>`:''}
 <button class="btn big prim mt16" data-a="admsubmit">${m==='login'?'Se connecter':m==='signup'?'Créer le compte':'Recevoir le lien par e-mail'}</button></div>
 <div class="flex mt12" style="justify-content:space-between">
 ${m!=='login'?`<button class="lnk" data-a="admmode" data-v="login">J'ai déjà un compte</button>`:`<button class="lnk" data-a="admmode" data-v="signup">Créer un compte</button>`}
 ${m==='login'?`<button class="lnk" data-a="admmode" data-v="reset">Mot de passe oublié ?</button>`:''}</div>
 <p class="hint">Réservé à Arno et au bureau. Le premier compte créé devient administrateur ; les suivants doivent être invités depuis « Réglages ».</p></div>`;
}
function claimScreen(){
 const me=S.me||{};
 return `<div class="scroll login"><div class="brand"><img src="${LOGO}" alt="AF"><h1>Bienvenue</h1><p style="font-family:inherit;color:var(--muted)">${esc(me.email||'')}</p></div>
 <div class="card">${me.peut_devenir_admin?`<b>Activer l'accès bureau</b><p class="muted" style="font-size:14px">${S.me&&S.me.peut_devenir_admin?'Ce compte peut devenir administrateur de l\'application.':''}</p>
 <button class="btn big prim" data-a="claim">${ic('check')} Devenir administrateur</button>`:`<b>Accès non autorisé</b><p class="muted" style="font-size:14px">Ce compte n'a pas encore été invité. Demandez à Arno de vous ajouter dans « Réglages » avec cette adresse e-mail, puis reconnectez-vous.</p>`}</div>
 <button class="btn big ghost mt12" data-a="logout">${ic('out')} Se déconnecter</button></div>`;
}
function recoveryScreen(){
 return `<div class="scroll login"><div class="brand"><img src="${LOGO}" alt="AF" style="width:64px"><h1>Nouveau mot de passe</h1></div>
 <div class="card"><label class="f">Nouveau mot de passe</label><input class="in" id="rc_pw" type="password" autocomplete="new-password">
 <button class="btn big prim mt16" data-a="rcsave">Enregistrer</button></div></div>`;
}

/* ======== OUVRIER ======== */
function workerApp(){
 const inner=`<div class="scroll">${S.wch?wChantier():S.wv==='carte'?wCarte():S.wv==='bc'?wBC():S.wv==='hours'?wHours():wToday()}</div>${tabbar()}`;
 return wrapPhone(inner);
}
function tabbar(){
 const t=(v,i,l)=>`<button data-a="wv" data-v="${v}" class="${S.wv===v&&!S.wch?'on':''}">${ic(i)}${l}</button>`;
 return `<nav class="tabbar">${t('today','home',"Aujourd'hui")}${t('hours','clock','Mes heures')}${t('carte','pin','Fournisseurs')}${canBC(S.user)?t('bc','truck','Bons camions'):''}</nav>`;
}
function whead(sub){
 const o=ouv(S.user);
 return `<div class="whead"><div class="row"><img src="${LOGO}" alt=""><div><div class="hi">Bonjour ${esc(o?o.prenom:'')}</div><div class="sub">${sub}</div></div>
 <button class="out" data-a="refresh" title="Actualiser" style="margin-left:auto">${ic('refresh')}</button><button class="out" style="margin-left:0" data-a="logoutask" title="Se déconnecter">${ic('out')}</button></div></div>`;
}
function wToday(){
 const o=S.user, me=ouv(o), op=openOf(o), ab=wAbsent(), soc=me&&me.multi?S.soc:'af', ps=psOf(o,TODAY).filter(p=>!ABS.includes(p.type));
 const curC=op&&op.type==='chantier'?op.chantier:null;
 const plan=(soc==='fr'?D.chantiers.filter(c=>c.soc==='fr'&&c.statut==='ec'&&c.createur===o):D.chantiers.filter(c=>c.statut==='ec'&&c.soc!=='fr')).sort((a,b)=>(b.id===curC)-(a.id===curC)||a.nom.localeCompare(b.nom));
 const dis=ab||S.busy?'disabled':'';
 let top;
 if(ab){top=`<div class="card idle"><div class="t">Pas de pointage possible aujourd'hui</div><div class="s">Contacte le bureau.</div></div>`;}
 else if(op){
  const m=dur(op), f=flagsOf(op), isCh=op.type==='chantier', nn=noteNeeded(op), bd=isCh?bonsDay(op.chantier,TODAY):[];
  top=`<div class="card live"><div class="lbl"><span class="dot"></span>En service · ${TYPES[op.type].l}${op.soc==='fr'?' · Franelst':''}</div>
  <div class="what">${esc(label(op))}</div><div class="since">Depuis ${op.debut}${op.date!==TODAY?' (hier)':''}</div>
  <div class="chrono">${fmtDur(m).replace('h',' h ')}</div>
  <div class="gps">${ic('pin','sm')} ${op.lat!=null?'Position enregistrée à '+op.debut+(isCh&&op.ecart!=null?(f.hz?' · <b style="color:#FFC88A">à '+fmtEcart(op.ecart)+' du chantier</b>':' · sur le chantier'):''):'Position non disponible (GPS refusé ou désactivé)'}</div>
  ${nowMin()>=18*60?`<div class="rappel">${ic('bell','sm')} Il est plus de 18h : pense à terminer ton pointage.</div>`:''}
  <label class="flbl">${nn?"Qu'as-tu fait ?<b>obligatoire</b>":'Remarque (facultatif)'}</label>
  <textarea data-in="pnote" data-id="${op.id}" class="${nn&&!op.note.trim()?'req':''}" placeholder="${isCh?'ex. pose des bordures côté rue, évacuation des déchets verts':nn?'ex. chargement de terre, entretien du matériel':'facultatif'}">${esc(op.note)}</textarea>
  ${['camion','cont_rep'].includes(op.type)&&canBC(o)?`<button class="btn big mt12" style="background:var(--clair);color:var(--sapin)" data-a="bcnew">${ic('receipt')} Remplir un bon camion</button>`:''}
  ${isCh?`<label class="flbl">Bons de livraison / d'enlèvement du jour</label>
  ${bd.length?`<div class="bonsday">${bd.map(b=>`<div>${ic('receipt','sm')} ${bonLine(b)}</div>`).join('')}</div><div class="bonok">${ic('check','sm')} Déjà photographié pour ce chantier aujourd'hui</div>`:`<div class="bonok none">Personne n'a encore photographié de bon ici aujourd'hui.</div>`}
  <button class="btn sm ghostw mt8" data-a="bon" data-c="${op.chantier}">${ic('camera','sm')} Photographier un bon</button>`:''}
  <button class="btn big stop mt12" data-a="stop" ${S.busy?'disabled':''}>${ic('stop')} ${isCh?'Clôturer ce chantier':'Terminer le pointage'}</button>
  ${isCh?`<div class="hint2">2e chantier aujourd'hui ? Clôture celui-ci, puis touche « Commencer » sur le suivant.</div>`:''}</div>`;
 } else top=`<div class="card idle"><div class="t">Tu n'es pas pointé</div><div class="s">Choisis un chantier ci-dessous pour commencer.</div></div>`;

 const sw=me&&me.multi?`<div class="socsw"><button data-a="soc" data-v="af" class="${soc==='af'?'on':''}">AF Services Group</button><button data-a="soc" data-v="fr" class="${soc==='fr'?'on':''}">Franelst</button></div>`:'';

 const chCards=plan.length?plan.map(c=>{
  const cur=op&&op.type==='chantier'&&op.chantier===c.id;
  const nb=bonsDay(c.id,TODAY).length, team=nb?`${ic('receipt','sm')} ${nb} bon(s) photographié(s) aujourd'hui`:'';
  return `<div class="card ch ${cur?'cur':''}" data-name="${esc((c.nom+' '+c.client+' '+c.ville).toLowerCase())}"><div class="top"><div style="flex:1"><div class="nm">${esc(c.nom)}</div><div class="ad">${ic('pin','sm')}${esc([c.adresse,c.ville].filter(Boolean).join(', ')||'Adresse non renseignée')}</div>${team?`<div class="team mt8">${team}</div>`:''}</div>${c.soc==='fr'?'<span class="pill p-fr">Franelst</span>':''}</div>
  <div class="acts">${cur?`<button class="btn stopc" data-a="stop" ${dis}>${ic('stop','sm')} Clôturer</button>`:`<button class="btn prim" data-a="start" data-t="chantier" data-c="${c.id}" ${dis}>${ic('play','sm')} Commencer</button>`}
  <button class="btn ghost" data-a="wopen" data-c="${c.id}">Fiche</button>
  <a class="btn ghost" style="flex:0 0 auto;text-decoration:none" target="_blank" rel="noopener" href="${mapsUrl(c.adresse+', '+c.ville)}" title="Itinéraire">${ic('nav','sm')}</a></div></div>`;
 }).join(''):`<div class="card empty">${soc==='fr'?'Aucun chantier Franelst en cours. Crée-le avant de pointer.':"Aucun chantier en cours pour le moment."}</div>`;
 const search=plan.length>5?`<input class="in chq" data-in="chq" placeholder="🔍 Chercher un chantier (nom, client, commune)">`:'';

 const tl=ps.length?`<ul class="tl">${ps.map(p=>`<li><span class="tm">${p.debut+' – '+(p.fin||'…')}</span><span class="tx"><span class="pill ${TYPES[p.type].p}">${TYPES[p.type].l}</span> ${p.type==='chantier'?esc(label(p)):''}${socPill(p)}${p.auto?' <span class="pill p-warn">clôture auto</span>':''}${p.note?`<small>« ${esc(p.note)} »</small>`:''}</span><span class="du">${fmtDur(dur(p))}</span></li>`).join('')}</ul>
 <div class="total"><span>Total du jour</span><span>${fmtDur(workTotal(o,TODAY))}</span></div>`:`<div class="empty">Aucun pointage aujourd'hui.</div>`;

 const camTile=canBC(o)?`<button class="tile cam" data-a="start" data-t="camion" ${dis}><span class="ib">${ic('tipper')}</span>Transport camion</button>`:`<button class="tile locked" data-a="camlock"><span class="ib">${ic('tipper')}</span>Transport camion<small>Réservé</small></button>`;
 return whead(dayLong(TODAY))+`<div class="wbody">${top}${sw}
 <div class="sect">${soc==='fr'?'Mes chantiers Franelst':'Chantiers en cours'}</div>${search}${chCards}
 <div class="sect">Autre pointage</div>
 <div class="grid3 ${soc==='fr'?'g2':''}">
  <button class="tile" data-a="start" data-t="trajet" ${dis}><span class="ib">${ic('truck')}</span>Trajet</button>
  <button class="tile" data-a="start" data-t="depot" ${dis}><span class="ib">${ic('depot')}</span>Dépôt</button>
  ${camTile}
  ${canBC(o)?`<button class="tile cam" data-a="start" data-t="cont_dep" ${dis}><span class="ib">${ic('container')}</span>Dépôt container</button><button class="tile cam" data-a="start" data-t="cont_rep" ${dis}><span class="ib">${ic('container')}</span>Reprise container</button>`:''}
  ${soc!=='fr'&&ouv(o)&&ouv(o).createur?`<button class="tile" data-a="chnew"><span class="ib">${ic('plus')}</span>Nouveau chantier</button>`:''}
  ${soc==='fr'?`<button class="tile" data-a="frnew" ${dis}><span class="ib">${ic('plus')}</span>Créer un chantier</button>`:''}
 </div>
 <div class="sect">Ma journée</div><div class="card">${tl}</div>
 <div style="height:10px"></div></div>`;
}
function wWeek(){
 const o=S.user, days=weekDays(S.wpw), m=days[0];
 return whead(weekLabel(m))+`<div class="wbody" style="margin-top:-20px">
 <div class="card"><div class="wknav" style="justify-content:space-between"><button data-a="wpw" data-v="0" ${S.wpw===0?'disabled':''}>${ic('left','sm')}</button><span>${S.wpw?'Semaine prochaine':'Cette semaine'}</span><button data-a="wpw" data-v="1" ${S.wpw===1?'disabled':''}>${ic('right','sm')}</button></div></div>
 ${days.map(d=>{
  const pl=wPlan(o,d), isT=d===TODAY;
  return `<div class="card" style="${isT?'border:2px solid var(--vert)':''};margin-top:10px"><div class="flex" style="justify-content:space-between"><b class="disp" style="text-transform:capitalize;font-size:16px">${dayLong(d)}</b>${isT?'<span class="pill p-live">Aujourd\'hui</span>':''}</div>
  ${pl.length?pl.map(c=>`<button data-a="wopen" data-c="${c.id}" style="display:flex;width:100%;text-align:left;gap:10px;align-items:center;padding:10px 0 2px"><span class="ib" style="width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:var(--clair-2);color:var(--sapin)">${ic('pin','sm')}</span><span style="flex:1"><b>${esc(c.nom)}</b><br><span class="muted" style="font-size:13px">${esc(c.ville)} · avec ${esc(teamOf(c.id,d).filter(x=>x.id!==o).map(x=>x.prenom).join(', ')||'personne')}</span></span>${ic('right','sm')}</button>`).join(''):'<div class="empty">Rien de prévu</div>'}</div>`;
 }).join('')}</div>`;
}
function wHours(){
 const o=S.user, wk=weekDays(S.wweek); let tot=0;
 const rows=wk.map(d=>{const m=d>TODAY?0:workTotal(o,d);tot+=m;const ps=psOf(o,d).filter(p=>!ABS.includes(p.type));const auto=ps.some(p=>p.auto);
  return `<li><span class="tm" style="text-transform:capitalize">${dayShort(d)}</span><span class="tx">${ps.length?esc([...new Set(ps.map(label))].join(', ')):'<span class="muted">—</span>'}${auto?' <span class="pill p-warn">clôture auto</span>':''}</span><span class="du">${d>TODAY?'':fmtDur(m)}</span></li>`}).join('');
 return whead('Mes heures')+`<div class="wbody" style="margin-top:-20px"><div class="card">
 <div class="flex" style="justify-content:space-between;margin-bottom:6px"><div class="wknav"><button data-a="wwk" data-v="${S.wweek-1}" ${S.wweek<=-2?'disabled':''}>${ic('left','sm')}</button><span>${weekLabel(wk[0]).replace('Semaine du','Sem. du')}</span><button data-a="wwk" data-v="${S.wweek+1}" ${S.wweek>=0?'disabled':''}>${ic('right','sm')}</button></div></div>
 <ul class="tl">${rows}</ul><div class="total"><span>Total semaine</span><span>${fmtDur(tot)}</span></div></div>
 <p class="hint">Si une heure te paraît fausse, préviens le bureau.</p></div>`;
}
function wChantier(){
 const c=chan(S.wch), o=S.user;
 if(!c){S.wch=null;return wToday()}
 const ms=D.medias.filter(m=>m.chantier===c.id&&m.type!=='bon').sort(byDateDesc), bd=bonsDay(c.id,TODAY);
 const op=openOf(o), cur=op&&op.chantier===c.id;
 return `<div class="whead"><button class="back" style="color:#B9CDBF" data-a="wclose">${ic('left','sm')} Retour</button><div class="hi">${esc(c.nom)}</div><div class="sub" style="text-transform:none">${esc(c.client)}</div></div>
 <div class="wbody"><div class="card" style="margin-top:-30px;position:relative">
  <div class="flex" style="justify-content:space-between"><span class="pill ${STATUTS[c.statut].p}">${STATUTS[c.statut].l}</span><span class="muted" style="font-size:13px">${fmtDate(c.debut)} → ${fmtDate(c.fin)}</span></div>
  <div class="ad mt12" style="display:flex;gap:6px">${ic('pin','sm')}<span>${esc(c.adresse)}<br>${esc(c.ville)}</span></div>
  <a class="btn ghost mt12" style="width:100%;text-decoration:none" target="_blank" rel="noopener" href="${mapsUrl(c.adresse+', '+c.ville)}">${ic('nav','sm')} Itinéraire</a>
  ${c.consignes?`<div class="note-info"><b>Consignes :</b> ${esc(c.consignes)}</div>`:''}
 </div>
 ${cur?`<button class="btn big stop mt12" data-a="stop" ${S.busy?'disabled':''}>${ic('stop')} Clôturer mon pointage sur ce chantier</button>`:''}
 ${c.statut!=='te'&&!cur&&!wAbsent()?`<button class="btn big prim mt12" data-a="start" data-t="chantier" data-c="${c.id}" ${S.busy?'disabled':''}>${ic('play')} Commencer sur ce chantier</button>`:''}
 <div class="grid3 mt12" style="grid-template-columns:1fr 1fr">
  <button class="tile" data-a="photo" data-c="${c.id}"><span class="ib">${ic('camera')}</span>Photo</button>
  <button class="tile" data-a="note" data-c="${c.id}"><span class="ib">${ic('note')}</span>Note</button>
 </div>
 <div class="sect">Bons de livraison / d'enlèvement aujourd'hui</div><div class="card">${bd.length?bd.map(b=>`<div class="jr" style="align-items:center">${ic('receipt')}<div>${bonLine(b)}</div></div>`).join(''):'<div class="empty" style="padding:6px 0">Aucun bon photographié aujourd\'hui.</div>'}<button class="btn sm ghost mt8" data-a="bon" data-c="${c.id}">${ic('camera','sm')} Photographier un bon</button></div>
 ${canBC(o)?`<button class="btn big mt12" style="background:var(--clair);color:var(--sapin)" data-a="bcnew" data-c="${c.id}">${ic('tipper')} Ajouter un transport camion à ce chantier</button>`:''}
 <div class="sect">Photos & notes</div><div class="card">${ms.length?ms.map(mediaRow).join(''):'<div class="empty">Rien pour le moment.</div>'}</div>
 <p class="hint">À la fin de ta journée, clôture simplement ton pointage. C'est le bureau qui clôture le chantier.</p>
 <div style="height:10px"></div></div>`;
}
function mediaRow(m){
 const o=ouv(m.ouvrier);
 return `<div class="jr">${m.type==='photo'?(m.img?`<a href="${m.img}" target="_blank" rel="noopener"><img class="thumb" src="${m.img}" alt="" loading="lazy"></a>`:`<div class="thumb">${ic('camera','lg')}</div>`):`<div class="thumb n">${ic('note','lg')}</div>`}
 <div style="flex:1;min-width:0"><span class="pill ${m.cat==='Problème'?'p-red':'p-ch'}">${esc(m.cat)}</span><div style="margin-top:4px;font-size:14px">${esc(m.texte)||'<span class="muted">(sans légende)</span>'}</div><div class="m">${esc(o?fullName(o):'Bureau')} · ${dayShort(m.date)} à ${m.heure}</div></div></div>`;
}

/* ======== BONS CAMIONS ======== */
const nextBCNum=()=>{const y=TODAY.slice(0,4);const n=D.bc.filter(b=>(b.num||'').startsWith('BC-'+y)).reduce((mx,b)=>Math.max(mx,parseInt(b.num.slice(8))||0),0)+1;return 'BC-'+y+'-'+String(n).padStart(3,'0')};
function wBC(){
 if(S.bcv==='new'&&S.bcd)return wBCForm();
 if(S.bcv&&bcOf(S.bcv))return wBCView();
 const mine=D.bc.filter(b=>b.chauffeur===S.user).sort(byDateDesc);
 return whead('Bons camions · '+CAMIONS.join(', '))+`<div class="wbody">
 <button class="btn big prim" style="margin-top:-34px;position:relative;box-shadow:0 14px 30px -14px rgba(20,35,30,.6)" data-a="bcnew">${ic('plus')} Nouveau bon camion</button>
 <div class="sect">Mes derniers bons</div>
 ${mine.length?mine.slice(0,40).map(b=>{const c=cli(b.client);return `<button class="card bccard" data-a="bcopen" data-id="${b.id}"><div class="flex" style="justify-content:space-between;width:100%"><b class="disp">${esc(c?c.nom:'—')}</b><span class="pill ${SENS[b.sens].p}">${SENS[b.sens].l}</span></div>
  <div class="muted" style="font-size:14px">${esc(b.matiere)} · <b style="color:var(--ink)">${qteTxt(b)}</b></div>
  <div class="m">${b.num} · ${dayShort(b.date)} à ${b.heure}${b.chantier?' · '+esc(chan(b.chantier)?.nom||'chantier'):''}${b.sign?' · signé':''}${b.photoPaths.length?' · '+b.photoPaths.length+' photo(s)':''}${b.modif?' · corrigé':''}</div></button>`}).join(''):'<div class="card empty">Aucun bon pour le moment.</div>'}
 <div style="height:10px"></div></div>`;
}
function wBCForm(){
 const d=S.bcd, ed=d.editId?bcOf(d.editId):null, drv=ouv(ed?ed.chauffeur:S.user), c=cli(+d.client), er=k=>d.err&&d.err.includes(k)?' bad':'';
 return `<div class="whead"><button class="back" style="color:#B9CDBF" data-a="bcback">${ic('left','sm')} Annuler</button><div class="hi">${ed?'Corriger le bon':'Nouveau bon camion'}</div><div class="sub" style="text-transform:none">${ed?ed.num:nextBCNum()+' (numéro provisoire)'}</div></div>
 <div class="wbody"><div class="card" style="margin-top:-30px;position:relative">
  <label class="f">Client <b class="req">obligatoire</b></label>
  <div class="flex" style="flex-wrap:nowrap"><select class="in${er('client')}" data-bc="client"><option value="">— Choisir un client —</option>${D.clients.slice().sort((a,b)=>a.nom.localeCompare(b.nom)).map(x=>`<option value="${x.id}" ${+d.client===x.id?'selected':''}>${esc(x.nom)}</option>`).join('')}</select>
  <button class="btn ghost" style="flex:none" data-a="clform" data-from="bc" title="Nouveau client">${ic('plus','sm')}</button></div>
  ${c?`<div class="clinfo">${ic('pin','sm')}<span>${esc(c.adresse||'Adresse non renseignée')}${c.tel?`<br><a href="tel:${esc(c.tel.replace(/\s/g,''))}">${esc(c.tel)}</a>`:''}</span></div>`:`<button class="lnk" data-a="clform" data-from="bc">+ Créer un nouveau client</button>`}
  <label class="f">Chantier <span style="text-transform:none;letter-spacing:0;font-weight:500">(pour facturer le transport)</span></label>
  <select class="in" data-bc="chantier"><option value="">— Pas lié à un chantier —</option>${D.chantiers.filter(x=>x.statut==='ec'||x.id===+d.chantier).sort((a,b)=>a.nom.localeCompare(b.nom)).map(x=>`<option value="${x.id}" ${+d.chantier===x.id?'selected':''}>${esc(x.nom)}${x.client?' · '+esc(x.client):''}</option>`).join('')}</select>
  <div class="row2"><div><label class="f">Date</label><input class="in" type="date" data-bc="date" value="${d.date}"></div>
  <div><label class="f">Camion</label>${CAMIONS.length>1?`<select class="in" data-bc="camion">${CAMIONS.map(x=>`<option ${d.camion===x?'selected':''}>${x}</option>`).join('')}</select>`:`<div class="ro">${ic('truck','sm')} ${CAMIONS[0]}</div>`}</div></div>
  <label class="f">Chauffeur</label><div class="ro"><span class="av" style="width:24px;height:24px;font-size:10px">${initials(drv)}</span> ${esc(fullName(drv))}</div>
  <label class="f">Type</label>
  <div class="socsw" style="margin-top:0"><button data-a="bcsens" data-v="liv" class="${d.sens==='liv'?'on':''}">Livraison</button><button data-a="bcsens" data-v="enl" class="${d.sens==='enl'?'on':''}">Enlèvement</button></div>
  <label class="f">Matière <b class="req">obligatoire</b></label>
  <input class="in${er('matiere')}" data-bc="matiere" list="bc_mat" value="${esc(d.matiere)}" placeholder="ex. terre végétale, déchets verts…">
  <datalist id="bc_mat">${MATIERES.map(m=>`<option value="${m}">`).join('')}</datalist>
  <div class="chipsel">${MATIERES.slice(0,6).map(m=>`<button data-a="bcmat" data-v="${m}" class="${d.matiere===m?'on':''}">${m}</button>`).join('')}</div>
  <label class="f">Poids en kilos <b class="req">obligatoire</b></label>
  <div class="unit"><input class="in${er('qte')}" type="number" inputmode="numeric" min="1" step="1" data-bc="qte" value="${esc(d.qte)}" placeholder="ex. 7500"><span>kg</span></div>
  <label class="f">Remarque</label><textarea class="in" data-bc="rem" placeholder="facultatif">${esc(d.rem)}</textarea>
 </div>
 <div class="sect">Photos</div>
 <div class="card"><div class="phgrid">${d.photos.map((p,i)=>`<div class="ph"><img src="${p}" alt=""><button data-a="bcphdel" data-i="${i}" title="Retirer">${ic('x','sm')}</button></div>`).join('')}
  <button class="ph add" data-a="bcphoto">${ic('camera','lg')}<span>Ajouter</span></button></div>
  <p class="muted" style="font-size:12px;margin:8px 0 0">Plusieurs photos possibles : ticket de pesée, chargement, déchargement…</p></div>
 <div class="sect">Signature du client <span style="text-transform:none;letter-spacing:0;font-weight:500">(facultatif)</span></div>
 <div class="card"><canvas id="sigpad" class="sig"></canvas>
  <div class="flex" style="justify-content:space-between;margin-top:8px"><span class="muted" style="font-size:12px">Le client signe avec le doigt</span><button class="btn sm ghost" data-a="sigclear">Effacer</button></div></div>
 <button class="btn big prim mt16" data-a="bcsave" ${S.busy?'disabled':''}>${ic('check')} ${d.editId?'Enregistrer la correction':'Enregistrer le bon'}</button>
 <div style="height:10px"></div></div>`;
}
function bcDetail(b,admin){
 const c=cli(b.client), o=ouv(b.chauffeur);
 return `<dl class="kv"><dt>N° de bon</dt><dd><b>${b.num}</b></dd><dt>Date</dt><dd>${fmtDate(b.date)} à ${b.heure}</dd>
 <dt>Client</dt><dd><b>${esc(c?c.nom:'—')}</b>${c&&c.adresse?'<br>'+esc(c.adresse):''}${c&&c.tel?`<br><a href="tel:${esc(c.tel.replace(/\s/g,''))}">${esc(c.tel)}</a>`:''}</dd>
 <dt>Chantier</dt><dd>${b.chantier?esc(chan(b.chantier)?.nom||'Chantier clôturé'):'<span class="muted">Pas lié à un chantier</span>'}</dd>
 <dt>Type</dt><dd><span class="pill ${SENS[b.sens].p}">${SENS[b.sens].l}</span></dd>
 <dt>Matière</dt><dd>${esc(b.matiere)}</dd><dt>Poids</dt><dd><b>${qteTxt(b)}</b></dd>
 <dt>Chauffeur</dt><dd>${esc(o?fullName(o):'—')}</dd><dt>Camion</dt><dd>${esc(b.camion)}</dd>
 ${b.rem?`<dt>Remarque</dt><dd>${esc(b.rem)}</dd>`:''}
 ${b.modif?`<dt>Corrigé</dt><dd><span class="pill p-warn">${ic('edit','sm')} le ${fmtDate(b.modif.date)} à ${b.modif.heure}</span></dd>`:''}
 ${admin?`<dt>Facturation</dt><dd>${b.facture?'<span class="pill p-fa">Facturé</span>':'<span class="pill p-tf">À facturer</span>'}</dd>`:''}</dl>
 <label class="f">Photos (${b.photoPaths.length})</label>${b.photos.length?`<div class="phgrid">${b.photos.map(p=>`<a class="ph" href="${p}" target="_blank" rel="noopener"><img src="${p}" alt=""></a>`).join('')}</div>`:'<div class="empty" style="padding:0">Aucune photo.</div>'}
 <label class="f">Signature du client</label>${b.sign?`<img class="sigimg" src="${b.sign}" alt="Signature">`:'<div class="empty" style="padding:0">Non signé.</div>'}`;
}
function wBCView(){
 const b=bcOf(S.bcv);
 return `<div class="whead"><button class="back" style="color:#B9CDBF" data-a="bcback">${ic('left','sm')} Mes bons</button><div class="hi">${b.num}</div><div class="sub" style="text-transform:none">${esc(cli(b.client)?.nom||'')}</div></div>
 <div class="wbody"><div class="card" style="margin-top:-30px;position:relative">${bcDetail(b,false)}</div>
 ${b.facture?'<p class="hint">Ce bon est déjà facturé : pour une correction, préviens le bureau.</p>':`<button class="btn big ghost mt12" style="background:#fff" data-a="bcedit" data-id="${b.id}">${ic('edit')} Corriger le bon</button>`}
 <div style="height:10px"></div></div>`;
}
function initSig(){
 const cv=document.getElementById('sigpad');if(!cv||!S.bcd)return;
 const r=window.devicePixelRatio||1, w=cv.clientWidth, h=cv.clientHeight;
 cv.width=w*r;cv.height=h*r;const x=cv.getContext('2d');x.scale(r,r);x.lineWidth=2.6;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#1B2A24';
 if(S.bcd.sign){const im=new Image();if(!S.bcd.sign.startsWith('data:'))im.crossOrigin='anonymous';im.onload=()=>x.drawImage(im,0,0,w,h);im.src=S.bcd.sign}
 let dn=false,lx=0,ly=0;const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 cv.onpointerdown=e=>{dn=true;cv.setPointerCapture(e.pointerId);[lx,ly]=pos(e);x.beginPath();x.arc(lx,ly,1.2,0,7);x.fillStyle='#1B2A24';x.fill()};
 cv.onpointermove=e=>{if(!dn)return;const[px,py]=pos(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(px,py);x.stroke();lx=px;ly=py};
 cv.onpointerup=cv.onpointercancel=()=>{if(!dn)return;dn=false;try{S.bcd.sign=cv.toDataURL('image/png')}catch(e){S.bcd.sign=null;toast('Signature : efface puis recommence')}};
}
function aBons(){
 const F={tf:b=>!b.facture,fa:b=>b.facture,all:()=>true};
 const f=S.bcf, cf=S.bccl;
 const base=D.bc.filter(b=>!cf||b.client===cf);
 const list=base.filter(F[f]).sort(byDateDesc);
 const t=(v,l)=>`<button data-a="bcf" data-v="${v}" class="${f===v?'on':''}">${l} (${base.filter(F[v]).length})</button>`;
 const tf=base.filter(b=>!b.facture).length;
 const drivers=D.ouvriers.filter(o=>o.camion&&o.actif).map(fullName);
 return `<div class="mhead"><div><h1>Bons camions</h1><div class="sub" style="text-transform:none">Camion ${CAMIONS.join(', ')} · chauffeurs autorisés : ${esc(drivers.join(', ')||'aucun (à cocher dans la fiche ouvrier)')}</div></div>
 <div class="r"><button class="btn ghost" data-a="bcexp">${ic('dl','sm')} Exporter</button><button class="btn prim" data-a="clform">${ic('plus','sm')} Nouveau client</button></div></div>
 <div class="flex" style="margin-bottom:14px"><div class="tabs">${t('tf','À facturer')}${t('fa','Facturés')}${t('all','Tous')}</div>
 <select class="in" style="width:auto;min-width:220px" data-sel="bccl"><option value="">Tous les clients</option>${D.clients.slice().sort((a,b)=>a.nom.localeCompare(b.nom)).map(c=>`<option value="${c.id}" ${cf===c.id?'selected':''}>${esc(c.nom)}</option>`).join('')}</select>
 ${cf&&tf?`<button class="btn sm prim" data-a="bcfactall">${ic('check','sm')} Marquer les ${tf} bon(s) de ce client comme facturés</button>`:''}</div>
 <div class="tw"><table class="t"><thead><tr><th>N°</th><th>Date</th><th>Client</th><th>Chantier</th><th>Type</th><th>Matière</th><th class="num">Poids</th><th>Chauffeur</th><th>Signé</th><th class="num">Photos</th><th>Facturation</th></tr></thead><tbody>
 ${list.map(b=>{const c=cli(b.client),o=ouv(b.chauffeur);return `<tr class="cl" data-a="abc" data-id="${b.id}"><td style="white-space:nowrap"><b>${b.num}</b>${b.modif?' <span class="pill p-warn" title="Corrigé par le chauffeur">corrigé</span>':''}</td><td>${fmtDate(b.date)}</td><td>${esc(c?c.nom:'—')}</td><td>${b.chantier?esc(chan(b.chantier)?.nom||'—'):'<span class="muted">—</span>'}</td><td><span class="pill ${SENS[b.sens].p}">${SENS[b.sens].l}</span></td><td>${esc(b.matiere)}</td><td class="num" style="white-space:nowrap"><b>${qteTxt(b)}</b></td><td>${esc(o?o.prenom:'')}</td><td>${b.sign?'<span class="pill p-live">Oui</span>':'<span class="muted">Non</span>'}</td><td class="num">${b.photoPaths.length||'<span class="muted">—</span>'}</td><td>${b.facture?'<span class="pill p-fa">Facturé</span>':'<span class="pill p-tf">À facturer</span>'}</td></tr>`}).join('')||'<tr><td colspan="11" class="empty">Aucun bon.</td></tr>'}
 </tbody></table></div>
 <h2 class="disp" style="font-size:18px;margin:26px 0 10px">Clients</h2>
 <div class="tw"><table class="t"><thead><tr><th>Nom</th><th>Adresse</th><th>Téléphone</th><th class="num">Bons</th><th class="num">À facturer</th><th></th></tr></thead><tbody>
 ${D.clients.slice().sort((a,b)=>a.nom.localeCompare(b.nom)).map(c=>{const bs=D.bc.filter(b=>b.client===c.id);return `<tr><td><b>${esc(c.nom)}</b></td><td>${esc(c.adresse)||'<span class="muted">—</span>'}</td><td>${esc(c.tel)||'<span class="muted">—</span>'}</td><td class="num">${bs.length}</td><td class="num">${bs.filter(b=>!b.facture).length||'<span class="muted">—</span>'}</td><td style="text-align:right"><button class="btn sm ghost" data-a="clform" data-id="${c.id}">${ic('edit','sm')} Modifier</button></td></tr>`}).join('')||'<tr><td colspan="6" class="empty">Aucun client.</td></tr>'}
 </tbody></table></div>`;
}
function clForm(id,from){
 const c=id?cli(id):{nom:'',adresse:'',tel:''};
 openModal(id?'Modifier le client':'Nouveau client',`<label class="f">Nom</label><input class="in" id="cl_nom" value="${esc(c.nom)}" placeholder="ex. M. Durand ou Société X">
 <label class="f">Adresse</label><input class="in" id="cl_adr" value="${esc(c.adresse)}" placeholder="Rue, n°, code postal, commune">
 <label class="f">Téléphone</label><input class="in" id="cl_tel" type="tel" inputmode="tel" value="${esc(c.tel)}" placeholder="ex. 0475 12 34 56">
 <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="clsave" data-id="${id||''}" data-from="${from||''}">Enregistrer</button></div>`);
}
function bcCSV(){
 const F={tf:b=>!b.facture,fa:b=>b.facture,all:()=>true};const q=s=>'"'+String(s||'').replace(/"/g,'""')+'"';
 const L=['N°;Date;Heure;Client;Adresse;Téléphone;Type;Matière;Poids (kg);Chauffeur;Camion;Signé;Photos;Remarque;Facturé;Corrigé'];
 D.bc.filter(b=>(!S.bccl||b.client===S.bccl)&&F[S.bcf](b)).sort((a,b)=>(a.date+a.heure).localeCompare(b.date+b.heure)).forEach(b=>{const c=cli(b.client)||{},o=ouv(b.chauffeur);
  L.push([b.num,fmtDate(b.date),b.heure,q(c.nom),q(c.adresse),c.tel||'',SENS[b.sens].l,q(b.matiere),b.qte,o?fullName(o):'',b.camion,b.sign?'oui':'non',b.photoPaths.length,q(b.rem),b.facture?'oui':'non',b.modif?fmtDate(b.modif.date):''].join(';'))});
 return L.join('\n');
}

/* ======== BUREAU ======== */
function alerts(){
 const out=[];const from=addDays(TODAY,-14);
 D.pointages.filter(p=>p.date>=from).forEach(p=>{const f=flagsOf(p);
  if(f.auto)out.push({p,k:'auto',t:`Non terminé — clôturé automatiquement à ${p.fin}${f.nf?', travail effectué non renseigné':''}`});
  else if(f.nf)out.push({p,k:'auto',t:'Travail effectué non renseigné'});
  if(f.hz)out.push({p,k:'hz',t:`Position à ${fmtEcart(p.ecart)} du chantier`});
 });
 return out.sort((a,b)=>(b.p.date+b.p.debut).localeCompare(a.p.date+a.p.debut));
}
function adminApp(){
 const al=alerts().length;
 const n=(v,i,l,b)=>`<button data-a="av" data-v="${v}" class="${S.av===v||(v==='chantiers'&&S.av==='chantier')?'on':''}">${ic(i)}${l}${b?`<span class="badge">${b}</span>`:''}</button>`;
 const views={carte:aCarte,fact:aFact,fchantier:aFactCh,dash:aDash,chantiers:aChantiers,chantier:aChantier,planning:aPlanning,ouvriers:aOuvriers,heures:aHeures,bons:aBons,reglages:aReglages};
 const v=(views[S.av]||aDash)();
 return `<div class="admin"><nav class="side"><div class="logo"><img src="${LOGO}" alt=""><b>AF Services<small>Gestion chantiers</small></b></div>
 ${n('dash','home','Tableau de bord',al)}${n('chantiers','list','Chantiers')}${n('fact','receipt','Facturation',billCount())}${n('carte','pin','Carte fournisseurs')}${n('bons','truck','Bons camions',D.bc.filter(b=>!b.facture).length)}${n('ouvriers','users','Ouvriers')}${n('heures','clock','Heures & absences')}${n('reglages','gear','Réglages')}
 <button class="mobonly" data-a="refresh">${ic('refresh')}Actualiser</button><button class="mobonly" data-a="logout">${ic('out')}Quitter</button>
 <div class="who">Connecté : ${esc(S.me&&S.me.email||'')}<div class="whoacts"><button data-a="refresh">${ic('refresh','sm')} Actualiser</button><button data-a="logout">${ic('out','sm')} Se déconnecter</button></div></div></nav><main class="main">${v}</main></div>`;
}
function statusNow(o){
 const op=openOf(o.id), ab=absOf(o.id,TODAY);
 if(ab)return `<span class="pill ${TYPES[ab.type].p}">${TYPES[ab.type].l}</span>`;
 if(op)return `<span class="pill p-live"><span class="dot" style="width:7px;height:7px"></span>${TYPES[op.type].l}</span>`;
 const ps=psOf(o.id,TODAY);
 return ps.length?`<span class="pill p-nc">Terminé</span>`:`<span class="pill p-warn">Pas encore pointé</span>`;
}
function aDash(){
 const act=D.ouvriers.filter(o=>o.actif);
 const enService=act.filter(o=>openOf(o.id)).length;
 const hJour=act.reduce((s,o)=>s+dayTotal(o.id,TODAY),0);
 const ec=D.chantiers.filter(c=>c.statut==='ec');
 const al=alerts();
 return `<div class="mhead"><div><h1>Tableau de bord</h1><div class="sub">${dayLong(TODAY)} · ${toHM(nowMin())}</div></div>
 <div class="r"><button class="btn ghost" data-a="aabs">${ic('rain','sm')} Déclarer une absence</button><button class="btn prim" data-a="chform">${ic('plus','sm')} Nouveau chantier</button></div></div>
 ${!act.length?`<div class="panel" style="margin-bottom:16px"><h2>${ic('alert','sm')} Pour commencer</h2><p style="margin:0">1. Créez les fiches des ouvriers (menu <b>Ouvriers</b>) avec leur code PIN.<br>2. Créez vos chantiers.<br>3. Remplissez le <b>Planning</b>.<br>4. Envoyez le lien de l'application aux ouvriers pour qu'ils l'installent.</p></div>`:''}
 <div class="kpis"><div class="kpi"><div class="v">${enService}<span style="font-size:18px;color:var(--muted)">/${act.length}</span></div><div class="l">En service maintenant</div></div>
 <div class="kpi"><div class="v">${fmtDur(hJour)}</div><div class="l">Heures pointées aujourd'hui</div></div>
 <button class="kpi ${billDays()?'w':''}" data-a="gotf"><div class="v">${billDays()}</div><div class="l">Journées à facturer (${billCount()} chantier(s))</div></button>
 <div class="kpi ${al.length?'w':''}"><div class="v">${al.length}</div><div class="l">Pointages à vérifier (14 j)</div></div></div>
 <div class="cols"><div class="panel"><h2>Qui est où, maintenant</h2>
 ${act.map(o=>{const op=openOf(o.id);const pl=[...new Set(psOf(o.id,TODAY).filter(p=>p.type==='chantier').map(label))].join(' + ');
  return `<div class="who-row cl" data-a="pdet" data-o="${o.id}" data-d="${TODAY}"><span class="av">${initials(o)}</span><span class="n">${esc(fullName(o))}</span><span>${statusNow(o)}</span><span class="w">${op?esc(label(op))+' · depuis '+op.debut+(flagsOf(op).hz?' · <b style="color:var(--warn)">hors zone</b>':''):(pl?'Aujourd\'hui : '+esc(pl):'—')}</span><span class="h">${fmtDur(dayTotal(o.id,TODAY))}</span></div>`}).join('')||'<div class="empty">Aucun ouvrier.</div>'}
 </div>
 <div class="panel"><h2>${ic('alert','sm')} À vérifier</h2>${al.length?al.slice(0,8).map(alertRow).join(''):'<div class="empty">Rien à signaler.</div>'}</div></div>
 <h2 class="disp mt16" style="font-size:18px;margin:22px 0 10px">Chantiers en cours</h2>
 <div class="chc">${ec.map(chCard).join('')||'<div class="empty">Aucun chantier en cours.</div>'}</div>`;
}
function alertRow(a){const o=ouv(a.p.ouvrier);
 return `<div class="alert ${a.k==='hz'?'r':''}" data-a="pdet" data-o="${a.p.ouvrier}" data-d="${a.p.date}"><span class="ib">${ic(a.k==='hz'?'pin':'clock','sm')}</span><div><b>${esc(fullName(o))}</b> · ${dayShort(a.p.date)} · ${esc(label(a.p))}<small>${a.t}</small></div></div>`}
function chHours(cid){
 const closed=S.totals?S.totals.heures.filter(r=>r.chantier_id===cid).reduce((s,r)=>s+Number(r.minutes),0):0;
 const open=D.pointages.filter(p=>p.chantier===cid&&p.type==='chantier'&&!p.fin).reduce((s,p)=>s+dur(p),0);
 return closed+open;
}
function chBonsN(cid){const r=S.totals&&S.totals.bons.find(x=>x.chantier_id===cid);return r?Number(r.n):0}
function chCard(c){
 const team=[...new Set(D.pointages.filter(p=>p.chantier===c.id&&p.date===TODAY).map(p=>ouv(p.ouvrier)).filter(Boolean))];const live=D.pointages.filter(p=>p.chantier===c.id&&p.date===TODAY&&!p.fin).length;
 return `<button class="chcard" data-a="ach" data-c="${c.id}"><div class="flex" style="justify-content:space-between;width:100%"><span class="nm">${esc(c.nom)}</span><span class="pill ${STATUTS[c.statut].p}">${STATUTS[c.statut].l}</span></div>
 <span class="mt">${esc(c.client)}${c.client&&c.ville?' · ':''}${esc(c.ville)}</span>
 <span class="mt">Aujourd'hui : ${team.length?esc(team.map(o=>o.prenom).join(', ')):'personne'}</span>
 <span class="bt"><span class="pill ${live?'p-live':'p-nc'}">${live} sur place</span><b class="disp">${fmtDur(chHours(c.id))}</b></span></button>`;
}
function aChantiers(){
 const F={all:()=>true,ec:c=>c.statut==='ec',te:c=>c.statut==='te',tf:c=>!!billOf(c.id)};
 const f=S.afilter, list=D.chantiers.filter(F[f]).sort((a,b)=>(b.debut||'').localeCompare(a.debut||''));
 const t=(v,l)=>`<button data-a="afilter" data-v="${v}" class="${f===v?'on':''}">${l} (${D.chantiers.filter(F[v]).length})</button>`;
 return `<div class="mhead"><div><h1>Chantiers</h1></div><div class="r"><button class="btn prim" data-a="chform">${ic('plus','sm')} Nouveau chantier</button></div></div>
 <div class="tabs" style="margin-bottom:14px">${t('ec','En cours')}${t('te','Clôturés')}${t('tf','À facturer')}${t('all','Tous')}</div>
 <div class="tw"><table class="t"><thead><tr><th>Chantier</th><th>Client</th><th>Lieu</th><th>Dates prévues</th><th>Statut</th><th>Facturation</th><th class="num">Bons</th><th class="num">Heures</th></tr></thead><tbody>
 ${list.map(c=>`<tr class="cl" data-a="ach" data-c="${c.id}"><td><b>${esc(c.nom)}</b>${socPill(c)}${c.lat==null&&(c.adresse||c.ville)?' <span class="pill p-warn" title="Adresse introuvable sur la carte : le contrôle de position est désactivé">GPS ?</span>':''}</td><td>${esc(c.client)}</td><td>${esc(c.ville)}</td><td>${fmtDate(c.debut)} → ${fmtDate(c.fin)}</td><td><span class="pill ${STATUTS[c.statut].p}">${STATUTS[c.statut].l}</span></td><td>${billOf(c.id)?`<span class="pill p-tf">${billOf(c.id).jours} j. à facturer</span>`:'<span class="muted">—</span>'}</td><td class="num">${chBonsN(c.id)||'<span class="muted">—</span>'}</td><td class="num"><b>${fmtDur(chHours(c.id))}</b></td></tr>`).join('')||'<tr><td colspan="8" class="empty">Aucun chantier.</td></tr>'}
 </tbody></table></div>`;
}
function aChantier(){
 const c=chan(S.ach);
 if(!c){S.av='chantiers';return aChantiers()}
 const all=S.achPts;
 const ps=(all||[]).filter(p=>p.type==='chantier');
 const byO={};ps.forEach(p=>byO[p.ouvrier]=(byO[p.ouvrier]||0)+dur(p));
 const notes=ps.filter(p=>p.note).sort((a,b)=>(b.date+b.debut).localeCompare(a.date+a.debut));
 const bons=ps.flatMap(p=>(p.bons||[]).map(b=>({...b,p})));
 const ms=D.medias.filter(m=>m.chantier===c.id&&m.type!=='bon').sort(byDateDesc), mb=D.medias.filter(m=>m.chantier===c.id&&m.type==='bon').sort(byDateDesc);
 const week=weekDays(0);
 const ld='<div class="empty">Chargement…</div>';
 return `<button class="back" data-a="av" data-v="chantiers">${ic('left','sm')} Tous les chantiers</button>
 <div class="mhead"><div><h1>${esc(c.nom)}</h1><div class="sub" style="text-transform:none">${esc(c.client)}</div></div>
 <div class="r">${socPill(c)}<span class="pill ${STATUTS[c.statut].p}" style="font-size:14px;padding:7px 12px">${STATUTS[c.statut].l}</span><button class="btn prim" data-a="fopen" data-c="${c.id}">${ic('receipt','sm')} Facturation${billOf(c.id)?` (${billOf(c.id).jours} j.)`:''}</button><button class="btn ghost" data-a="chform" data-c="${c.id}">${ic('edit','sm')} Modifier</button><button class="btn ghost" style="color:var(--red)" data-a="chdel" data-c="${c.id}">${ic('x','sm')} Supprimer</button></div></div>
 <div class="det"><div class="panel"><h2>Informations</h2><dl class="kv">
 <dt>Adresse</dt><dd>${esc([c.adresse,c.ville].filter(Boolean).join(', '))||'—'} ${c.adresse||c.ville?`<a target="_blank" rel="noopener" href="${mapsUrl(c.adresse+', '+c.ville)}">carte</a>`:''}${c.lat==null&&(c.adresse||c.ville)?'<br><span class="pill p-warn">Adresse non trouvée sur la carte : pas de contrôle de position</span>':''}</dd><dt>Dates prévues</dt><dd>${fmtDate(c.debut)} → ${fmtDate(c.fin)}</dd>
 <dt>Ouvriers passés</dt><dd>${!all?'…':esc([...new Set(ps.map(p=>ouv(p.ouvrier)?.prenom).filter(Boolean))].join(', ')||'—')}</dd>
 <dt>Consignes</dt><dd>${esc(c.consignes)||'—'}</dd></dl></div>
 <div class="panel"><h2>Heures passées · ${fmtDur(chHours(c.id))}</h2>
 ${!all?ld:Object.keys(byO).length?Object.entries(byO).sort((a,b)=>b[1]-a[1]).map(([o,m])=>`<div class="who-row"><span class="av">${initials(ouv(+o))}</span><span class="n" style="flex:1">${esc(fullName(ouv(+o)))}</span><span class="h">${fmtDur(m)}</span></div>`).join(''):'<div class="empty">Aucune heure pointée.</div>'}
 </div>
 <div class="panel"><h2>Photos & notes des ouvriers</h2>${ms.length?ms.map(mediaRow).join(''):'<div class="empty">Rien pour le moment.</div>'}</div>
 <div class="panel"><h2>${ic('receipt','sm')} Bons de livraison / d'enlèvement (pour la facturation)</h2>${mb.map(b=>`<div class="bonrow"><span class="bi">${b.img&&!/\.pdf/i.test(b.path||'')?`<a href="${b.img}" target="_blank" rel="noopener"><img src="${b.img}" alt=""></a>`:b.img?`<a href="${b.img}" target="_blank" rel="noopener">${ic('receipt')}</a>`:ic('receipt')}</span><div style="flex:1"><b>${esc(b.cat)}</b>${b.texte?' · '+esc(b.texte):''}<div class="muted" style="font-size:12px">${esc(fullName(ouv(b.ouvrier)))} · ${dayShort(b.date)} à ${b.heure}</div></div></div>`).join('')}${!all?'':bons.map(b=>`<div class="bonrow"><span class="bi">${b.img?`<a href="${b.img}" target="_blank" rel="noopener">${/\.pdf/i.test(b.path||'')?ic('receipt'):`<img src="${b.img}" alt="">`}</a>`:ic('receipt')}</span><div style="flex:1"><b>${esc(b.nom||'Bon')}</b><div class="muted" style="font-size:12px">${esc(fullName(ouv(b.p.ouvrier)))} · ${dayShort(b.p.date)} à ${b.heure||b.p.debut}</div></div></div>`).join('')}${!mb.length&&(!all||!bons.length)?'<div class="empty">Aucun bon ajouté.</div>':''}</div>

 <div class="panel"><h2>Travail effectué (pointages)</h2>${!all?ld:notes.length?notes.slice(0,15).map(p=>`<div class="jr"><div class="thumb n" style="width:40px;height:40px">${ic('clock','sm')}</div><div><div style="font-size:14px">« ${esc(p.note)} »</div><div class="m">${esc(fullName(ouv(p.ouvrier)))} · ${dayShort(p.date)} ${p.debut}–${p.fin||'…'}</div></div></div>`).join(''):'<div class="empty">Aucune remarque.</div>'}</div></div>`;
}
function aPlanning(){
 const wk=weekDays(S.pweek);
 return `<div class="mhead"><div><h1>Planning</h1><div class="sub" style="text-transform:none">${weekLabel(wk[0])}</div></div>
 <div class="r"><div class="wknav"><button data-a="pwk" data-v="${S.pweek-1}">${ic('left','sm')}</button><button data-a="pwk" data-v="0" style="padding:7px 11px;font-size:13px">Cette semaine</button><button data-a="pwk" data-v="${S.pweek+1}">${ic('right','sm')}</button></div></div></div>
 <p class="muted" style="margin:-8px 0 14px;font-size:14px">Cliquez sur une case pour affecter un ouvrier à un ou plusieurs chantiers ce jour-là. Les ouvriers voient ce planning dans leur app.</p>
 <div class="tw"><table class="t plan"><thead><tr><th>Ouvrier</th>${wk.map(d=>`<th class="${d===TODAY?'today':''}" style="text-transform:capitalize">${dayShort(d)}</th>`).join('')}</tr></thead><tbody>
 ${D.ouvriers.filter(o=>o.actif).map(o=>`<tr><td style="white-space:nowrap"><b>${esc(fullName(o))}</b></td>${wk.map(d=>{const ab=absOf(o.id,d);const pl=planOf(o.id,d);
  return `<td class="${d===TODAY?'today':''}"><button class="cell" data-a="cell" data-o="${o.id}" data-d="${d}">${ab?`<span class="chip" style="background:var(--${TYPES[ab.type].c==='int'?'blue':TYPES[ab.type].c==='mal'?'warn':'red'}-bg)">${TYPES[ab.type].l}</span>`:''}${pl.map(c=>`<span class="chip">${esc(c.nom)}</span>`).join('')}${!ab&&!pl.length?'<span class="add">+ affecter</span>':''}</button></td>`}).join('')}</tr>`).join('')||`<tr><td colspan="${wk.length+1}" class="empty">Créez d'abord les fiches des ouvriers.</td></tr>`}
 </tbody></table></div>`;
}
function aOuvriers(){
 const wk=weekDays(0);
 return `<div class="mhead"><div><h1>Ouvriers</h1></div><div class="r"><button class="btn prim" data-a="oform">${ic('plus','sm')} Nouvel ouvrier</button></div></div>
 <div class="tw"><table class="t"><thead><tr><th>Nom</th><th>Téléphone</th><th>Code PIN</th><th>Accès</th><th>Statut</th><th class="num">Téléphones</th><th class="num">Heures sem.</th><th></th></tr></thead><tbody>
 ${D.ouvriers.map(o=>{const h=wk.filter(d=>d<=TODAY).reduce((s,d)=>s+dayTotal(o.id,d),0);const pin=S.pins&&S.pins[o.id];const nd=S.devs?S.devs[o.id]||0:null;
 return `<tr><td><div class="flex"><span class="av">${initials(o)}</span><b>${esc(fullName(o))}</b></div></td><td>${esc(o.tel)||'<span class="muted">—</span>'}</td><td>${pin?`<span style="letter-spacing:3px">••••</span> <button class="muted" style="font-size:12px;text-decoration:underline" data-a="showpin" data-id="${o.id}">voir</button>`:'<span class="pill p-warn">pas de code</span>'}</td>
 <td>${o.camion?'<span class="pill p-cam">Camion</span> ':''}${o.multi?'<span class="pill p-fr">Franelst</span>':''}${!o.camion&&!o.multi?'<span class="muted">—</span>':''}</td>
 <td><span class="pill ${o.actif?'p-ec':'p-nc'}">${o.actif?'Actif':'Inactif'}</span></td><td class="num">${nd==null?'…':nd}</td><td class="num"><b>${fmtDur(h)}</b></td><td class="num" style="white-space:nowrap"><button class="btn sm ghost" data-a="oform" data-id="${o.id}">${ic('edit','sm')} Modifier</button></td></tr>`}).join('')||'<tr><td colspan="8" class="empty">Aucun ouvrier. Cliquez sur « Nouvel ouvrier ».</td></tr>'}
 </tbody></table></div>
 <p class="muted" style="font-size:13px">Un ouvrier « inactif » n'apparaît plus dans la liste de connexion et ses téléphones sont bloqués. « Téléphones » = nombre d'appareils connectés avec son code.</p>`;
}
function aHeures(){
 const wk=weekDays(S.hweek);
 const nav=`<div class="wknav"><button data-a="hwk" data-v="${S.hweek-1}">${ic('left','sm')}</button><span>${weekLabel(wk[0])}</span><button data-a="hwk" data-v="${S.hweek+1}" ${S.hweek>=0?'disabled':''}>${ic('right','sm')}</button></div>`;
 let table;
 if(S.hmode==='ouv'){
  const act=D.ouvriers.filter(o=>o.actif||wk.some(d=>psOf(o.id,d).length));const colT=wk.map(()=>0);let gt=0,gfr=0;
  const rows=act.map(o=>{let t=0,tfr=0;const cells=wk.map((d,i)=>{if(d>TODAY)return `<td></td>`;const m=dayTotal(o.id,d);const fr=socMin(o.id,d,'fr');tfr+=fr;t+=m;colT[i]+=m;const ab=absOf(o.id,d);const fl=psOf(o.id,d).some(p=>{const f=flagsOf(p);return f.auto||f.hz||f.nf});
   const cls=ab?TYPES[ab.type].c:(m===0&&!fr?'z':(fl?'flag':''));
   return `<td><button class="hc ${cls}" data-a="pdet" data-o="${o.id}" data-d="${d}">${m?fmtDur(m):'—'}${fr?`<small style="color:#5B3F8A;text-transform:none">+ Franelst ${fmtDur(fr)}</small>`:''}${ab?`<small>${ab.type==='accident'?'Accident':TYPES[ab.type].l}</small>`:fl?'<small>à vérifier</small>':''}</button></td>`}).join('');gt+=t;gfr+=tfr;
   return `<tr><td style="white-space:nowrap"><b>${esc(fullName(o))}</b></td>${cells}<td class="num"><b>${fmtDur(t)}</b></td><td class="num" style="color:#5B3F8A">${tfr?fmtDur(tfr):'<span class="muted">—</span>'}</td></tr>`}).join('');
  table=`<table class="t"><thead><tr><th>Ouvrier</th>${wk.map(d=>`<th style="text-align:center;text-transform:capitalize">${dayShort(d)}</th>`).join('')}<th class="num">Total AF</th><th class="num">Franelst</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td>Total</td>${colT.map((m,i)=>`<td style="text-align:center">${wk[i]>TODAY?'':fmtDur(m)}</td>`).join('')}<td class="num">${fmtDur(gt)}</td><td class="num">${fmtDur(gfr)}</td></tr></tfoot></table>`;
 } else if(S.hmode==='recap'){
  const days=wk.filter(d=>d<=TODAY);const T={p:0,int:0,mal:0,acc:0,h:0,fp:0,fh:0};
  const rows=D.ouvriers.filter(o=>o.actif).map(o=>{const r={p:0,int:0,mal:0,acc:0,h:0,fp:0,fh:0};days.forEach(d=>{const ab=absOf(o.id,d);const af=socMin(o.id,d,'af'),fr=socMin(o.id,d,'fr');if(fr>0){r.fp++;r.fh+=fr}if(ab){r[TYPES[ab.type].c]++}else if(af>0){r.p++;r.h+=af}});Object.keys(T).forEach(k=>T[k]+=r[k]);
   const c=(v,cl)=>`<td style="text-align:center">${v?`<span class="pill ${cl}">${v}</span>`:'<span class="muted">—</span>'}</td>`;
   return `<tr><td style="white-space:nowrap"><b>${esc(fullName(o))}</b></td><td style="text-align:center"><b>${r.p}</b></td>${c(r.int,'p-int')}${c(r.mal,'p-mal')}${c(r.acc,'p-acc')}<td class="num">${fmtDur(r.h)}</td>${c(r.fp,'p-fr')}<td class="num" style="color:#5B3F8A">${r.fh?fmtDur(r.fh):'<span class="muted">—</span>'}</td></tr>`}).join('');
  table=`<table class="t"><thead><tr><th>Ouvrier</th><th style="text-align:center">Jours AF</th><th style="text-align:center">Intempérie</th><th style="text-align:center">Maladie</th><th style="text-align:center">Accident</th><th class="num">Heures AF</th><th style="text-align:center">J. Franelst</th><th class="num">H. Franelst</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td>Total</td><td style="text-align:center">${T.p}</td><td style="text-align:center">${T.int}</td><td style="text-align:center">${T.mal}</td><td style="text-align:center">${T.acc}</td><td class="num">${fmtDur(T.h)}</td><td style="text-align:center">${T.fp}</td><td class="num">${fmtDur(T.fh)}</td></tr></tfoot></table>
  <p class="muted" style="font-size:12px;padding:0 12px 10px">Jours écoulés uniquement. Les heures Franelst sont comptées à part et ne sont pas incluses dans les jours et heures AF Services Group.</p>`;
 } else {
  const rows=D.chantiers.map(c=>{let t=0;const cells=wk.map(d=>{const m=D.pointages.filter(p=>p.chantier===c.id&&p.type==='chantier'&&p.date===d).reduce((s,p)=>s+dur(p),0);t+=m;return `<td style="text-align:center" class="${m?'':'muted'}">${m?fmtDur(m):'—'}</td>`}).join('');return t?`<tr class="cl" data-a="ach" data-c="${c.id}"><td><b>${esc(c.nom)}</b></td>${cells}<td class="num"><b>${fmtDur(t)}</b></td></tr>`:''}).join('');
  const other=['trajet','depot','camion','cont_dep','cont_rep'].map(ty=>{let t=0;const cells=wk.map(d=>{const m=D.pointages.filter(p=>p.type===ty&&p.date===d).reduce((s,p)=>s+dur(p),0);t+=m;return `<td style="text-align:center">${m?fmtDur(m):'—'}</td>`}).join('');return `<tr><td><span class="pill ${TYPES[ty].p}">${TYPES[ty].l}</span> <span class="muted">(tous chantiers)</span></td>${cells}<td class="num"><b>${fmtDur(t)}</b></td></tr>`}).join('');
  table=`<table class="t"><thead><tr><th>Chantier</th>${wk.map(d=>`<th style="text-align:center;text-transform:capitalize">${dayShort(d)}</th>`).join('')}<th class="num">Total</th></tr></thead><tbody>${rows}${other}</tbody></table>`;
 }
 return `<div class="mhead"><div><h1>Heures & absences</h1></div><div class="r"><button class="btn ghost" data-a="exk" data-v="jour">${ic('dl','sm')} Exporter</button><button class="btn prim" data-a="aabs">${ic('plus','sm')} Déclarer une absence</button></div></div>
 <div class="flex" style="justify-content:space-between;margin-bottom:14px">${nav}<div class="tabs"><button data-a="hmode" data-v="ouv" class="${S.hmode==='ouv'?'on':''}">Par ouvrier / jour</button><button data-a="hmode" data-v="ch" class="${S.hmode==='ch'?'on':''}">Par chantier</button><button data-a="hmode" data-v="recap" class="${S.hmode==='recap'?'on':''}">Récap jours</button></div></div>
 <div class="tw">${table}</div>
 <div class="flex mt12" style="font-size:12px"><span class="pill p-int">Intempérie = 8h</span><span class="pill p-mal">Maladie = 8h</span><span class="pill p-acc">Accident du travail = 8h</span><span class="pill p-warn">À vérifier : clôture auto, travail non renseigné ou hors zone (&gt; ${HORS_ZONE} m)</span><span class="muted">Cliquez sur une case pour le détail.</span></div>`;
}
function aReglages(){
 const a=S.adm;
 const link=location.origin+location.pathname;
 return `<div class="mhead"><div><h1>Réglages</h1></div></div>
 <div class="det"><div class="panel"><h2>${ic('users','sm')} Accès bureau (administrateurs)</h2>
 ${!a?'<div class="empty">Chargement…</div>':`${a.admins.map(x=>`<div class="who-row"><span class="av">${esc((x.email[0]||'?').toUpperCase())}</span><span class="n" style="flex:1">${esc(x.email)}</span>${S.me&&x.email===S.me.email?'<span class="pill p-ec">vous</span>':`<button class="btn sm ghost" data-a="admdel" data-id="${x.auth_uid}">Retirer</button>`}</div>`).join('')}
 ${a.invites.map(x=>`<div class="who-row"><span class="av" style="background:#EEF0EC">?</span><span class="n" style="flex:1">${esc(x.email)} <span class="pill p-warn">invité</span></span><button class="btn sm ghost" data-a="invdel" data-v="${esc(x.email)}">Annuler</button></div>`).join('')}`}
 <label class="f">Inviter une personne du bureau (ex. Pauline)</label><div class="flex" style="flex-wrap:nowrap"><input class="in" id="inv_mail" type="email" placeholder="adresse e-mail"><button class="btn prim" style="flex:none" data-a="invite">Inviter</button></div>
 <p class="muted" style="font-size:13px">La personne ouvre ensuite l'application, choisit « Accès bureau » puis « Créer un compte » avec cette adresse e-mail.</p></div>
 <div class="panel"><h2>${ic('dl','sm')} Installer l'app sur les téléphones</h2>
 <p style="margin-top:0">Lien à envoyer aux ouvriers (SMS ou WhatsApp) :</p>
 <div class="flex" style="flex-wrap:nowrap"><input class="in" readonly value="${esc(link)}" id="applink"><button class="btn ghost" style="flex:none" data-a="copylink">${ic('copy','sm')} Copier</button></div>
 <p class="muted" style="font-size:13px"><b>iPhone :</b> ouvrir le lien dans Safari → bouton Partager → « Sur l'écran d'accueil ».<br><b>Android :</b> ouvrir le lien dans Chrome → menu ⋮ → « Installer l'application ».<br>Ensuite, l'ouvrier choisit son nom et tape son code PIN une seule fois.</p>
 <p class="muted" style="font-size:13px">Clôture automatique des pointages oubliés : tous les jours à 20h30.</p></div></div>`;
}

/* ---------- modales ---------- */
function modalHTML(){if(!S.modal)return '';return `<div class="ov" data-a="ovclose"><div class="modal"><h3>${S.modal.t}<button class="x" data-a="mclose">${ic('x')}</button></h3>${S.modal.h}</div></div>`}
function openModal(t,h){S.modal={t,h};render();setTimeout(()=>{const f=document.querySelector('.modal input:not([type=checkbox]):not([readonly]),.modal textarea');if(f&&!('ontouchstart' in window))f.focus()},50)}
let _toastT;function toast(m){S.toast=m;render();clearTimeout(_toastT);_toastT=setTimeout(()=>{S.toast=null;render()},3200)}
function pdetModal(o,d){
 const ps=psOf(o,d), ab=absOf(o,d);
 const h=`<p class="muted" style="margin:-4px 0 10px;text-transform:capitalize">${dayLong(d)}</p><ul class="tl">${ps.map(p=>{const f=flagsOf(p);
  return `<li><span class="tm">${ABS.includes(p.type)?'Journée':p.debut+' – '+(p.fin||'en cours')}</span><span class="tx"><span class="pill ${TYPES[p.type].p}">${TYPES[p.type].l}</span> ${p.type==='chantier'?'<b>'+esc(label(p))+'</b>':''}${socPill(p)}
  ${f.auto?'<span class="pill p-warn">clôturé auto à '+p.fin+'</span>':''}${f.nf&&!f.auto?'<span class="pill p-warn">travail non renseigné</span>':''}${f.hz?'<span class="pill p-red">'+fmtEcart(p.ecart)+' du chantier</span>':''}
  ${p.note?`<small>${p.type==='chantier'?'<b>Fait :</b> ':''}« ${esc(p.note)} »</small>`:''}${(p.bons||[]).map(b=>`<small>${ic('receipt','sm')} ${b.img?`<a href="${b.img}" target="_blank" rel="noopener">${esc(b.nom||'Bon')}</a>`:esc(b.nom)}</small>`).join('')}
  ${!ABS.includes(p.type)?`<small><button class="lnk" style="color:var(--red);font-size:12px;padding:0" data-a="pdel" data-id="${p.id}" data-o="${o}" data-d="${d}">${ic('x','sm')} Supprimer ce pointage</button></small>`:''}
  ${p.lat!=null?`<small>${ic('pin','sm')} <a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${p.lat},${p.lng}">position au début</a>${p.finLat!=null?` · <a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${p.finLat},${p.finLng}">à la fin</a>`:''}${p.ecart!=null&&!f.hz&&p.type==='chantier'?` · conforme (${p.ecart} m)`:''}</small>`:(!ABS.includes(p.type)?'<small class="muted">pas de position (GPS refusé)</small>':'')}</span><span class="du">${fmtDur(dur(p))}</span></li>`}).join('')||'<li class="empty">Aucun pointage.</li>'}</ul>
  <div class="total"><span>Total du jour</span><span>${fmtDur(dayTotal(o,d))}</span></div>
  ${ab&&ps.length>1?'<div class="note-info">Une absence est déclarée ce jour-là : la journée compte 8h00 au total, même si l\'ouvrier a pointé des heures.</div>':''}
  ${ab?`<div class="foot" style="justify-content:flex-start"><button class="btn sm danger" data-a="absdel" data-id="${ab.id}">${ic('x','sm')} Supprimer l'absence (${TYPES[ab.type].l})</button></div>`:`<div class="foot" style="justify-content:flex-start"><button class="btn sm ghost" data-a="aabs" data-o="${o}" data-d="${d}">${ic('plus','sm')} Déclarer une absence ce jour</button></div>`}`;
 openModal(esc(fullName(ouv(o))),h);
}
function chForm(id){
 const c=id?chan(id):{nom:'',client:'',adresse:'',ville:'',debut:TODAY,fin:'',statut:'ec',consignes:'',soc:'af'};
 const week=weekDays(0);
 const team=id?[...new Set(D.aff.filter(a=>a.chantier===id&&a.date>=TODAY).map(a=>a.ouvrier))]:[];
 openModal(id?'Modifier le chantier':'Nouveau chantier',`
 <label class="f">Nom du chantier</label><input class="in" id="f_nom" value="${esc(c.nom)}" placeholder="ex. Jardin Durand">
 <label class="f">Client</label><input class="in" id="f_client" value="${esc(c.client)}">
 <div class="row2"><div><label class="f">Adresse</label><input class="in" id="f_adr" value="${esc(c.adresse)}" placeholder="Rue et numéro"></div><div><label class="f">Code postal + commune</label><input class="in" id="f_ville" value="${esc(c.ville)}" placeholder="ex. 4910 Theux"></div></div>
 <div class="row2"><div><label class="f">Début prévu</label><input class="in" type="date" id="f_deb" value="${c.debut}"></div><div><label class="f">Fin prévue</label><input class="in" type="date" id="f_fin" value="${c.fin}"></div></div>
 <label class="f">Société</label><select class="in" id="f_soc">${Object.entries(SOCS).map(([k,v])=>`<option value="${k}" ${c.soc===k?'selected':''}>${v}</option>`).join('')}</select>
 <label class="f">Statut</label><select class="in" id="f_st">${Object.entries(STATUTS).map(([k,v])=>`<option value="${k}" ${c.statut===k?'selected':''}>${v.l}</option>`).join('')}</select>
 <label class="f">Consignes pour l'équipe</label><textarea class="in" id="f_cons">${esc(c.consignes)}</textarea>
 <div class="note-info">Tous les ouvriers voient tous les chantiers en cours et peuvent y pointer. L'adresse sert à vérifier leur position au pointage.</div>
 <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="chsave" data-id="${id||''}">Enregistrer</button></div>`);
}
function oForm(id){
 const o=id?ouv(id):{prenom:'',nom:'',tel:'',actif:true,multi:false,camion:false,createur:false};
 const pin=id&&S.pins&&S.pins[id]?S.pins[id]:String(Math.floor(1000+Math.random()*9000));
 openModal(id?'Modifier la fiche':'Nouvel ouvrier',`
 <div class="row2"><div><label class="f">Prénom</label><input class="in" id="o_pre" value="${esc(o.prenom)}"></div><div><label class="f">Nom</label><input class="in" id="o_nom" value="${esc(o.nom)}"></div></div>
 <label class="f">Téléphone</label><input class="in" id="o_tel" type="tel" value="${esc(o.tel)}">
 <label class="f">Code PIN (4 chiffres)</label><input class="in" id="o_pin" value="${esc(pin)}" inputmode="numeric" maxlength="4" style="letter-spacing:6px;font-weight:700;font-size:18px">
 <label class="chk mt12"><input type="checkbox" id="o_act" ${o.actif?'checked':''}> Actif (apparaît dans la liste de connexion)</label>
 <label class="chk"><input type="checkbox" id="o_cam" ${o.camion?'checked':''}> Chauffeur camion (« Transport camion » et bons camions)</label>
 <label class="chk"><input type="checkbox" id="o_crea" ${o.createur?'checked':''}> Peut créer des chantiers depuis son téléphone (visibles par tous)</label>
 <label class="chk"><input type="checkbox" id="o_multi" ${o.multi?'checked':''}> Travaille aussi pour Franelst (crée ses chantiers Franelst)</label>
 ${id?`<div class="foot" style="justify-content:flex-start;margin-top:10px"><button class="btn sm danger" data-a="odisc" data-id="${id}">${ic('out','sm')} Déconnecter ses téléphones</button></div>`:''}
 <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="osave" data-id="${id||''}">Enregistrer</button></div>`);
}
function csv(kind){
 const wk=weekDays(S.hweek).filter(d=>d<=TODAY);const q=s=>'"'+String(s||'').replace(/"/g,'""')+'"';
 if(kind==='jour'){
  const L=['Date;Ouvrier;Heures AF (décimal);Heures AF;Heures Franelst;Type de journée'];
  wk.forEach(d=>D.ouvriers.forEach(o=>{const m=dayTotal(o.id,d),fr=socMin(o.id,d,'fr');if(!m&&!fr)return;const ab=absOf(o.id,d);L.push([fmtDate(d),fullName(o),fmtDec(m),fmtDur(m),fr?fmtDur(fr):'',ab?TYPES[ab.type].l:'Travail'].join(';'))}));
  return L.join('\n');
 }
 const L=['Date;Ouvrier;Type;Chantier;Société;Début;Fin;Durée (décimal);Remarque;Écart position (m);Clôture auto'];
 wk.forEach(d=>D.ouvriers.forEach(o=>psOf(o.id,d).forEach(p=>L.push([fmtDate(d),fullName(o),TYPES[p.type].l,p.type==='chantier'?q(label(p)):'',SOCS[p.soc]||'',ABS.includes(p.type)?'':p.debut,ABS.includes(p.type)?'':(p.fin||''),fmtDec(dur(p)),q(p.note),p.ecart??'',p.auto?'oui':''].join(';')))));
 return L.join('\n');
}
function absForm(o,d){
 openModal('Déclarer une absence',`<label class="f">Type</label><select class="in" id="ab_t"><option value="intemperie">Intempérie</option><option value="maladie">Maladie</option><option value="accident">Accident du travail</option></select>
 <div class="row2"><div><label class="f">Du</label><input class="in" type="date" id="ab_du" value="${d}"></div><div><label class="f">Au (inclus)</label><input class="in" type="date" id="ab_au" value="${d}"></div></div>
 <label class="f">Ouvrier(s)</label><div class="chkgrid">${D.ouvriers.filter(x=>x.actif).map(x=>`<label class="chk"><input type="checkbox" class="ab_o" value="${x.id}" ${x.id===o?'checked':''}>${esc(fullName(x))}</label>`).join('')}</div>
 <label class="f">Remarque interne (facultatif)</label><textarea class="in" id="ab_note" placeholder="ex. certificat reçu le…"></textarea>
 <div class="note-info">Chaque jour ouvrable de la période compte 8h00, même si l'ouvrier a pointé des heures ce jour-là. Les ouvriers ne voient pas les absences dans leur app, mais ne peuvent pas pointer ces jours-là.</div>
 <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="absok">Enregistrer</button></div>`);
}
function exportModal(kind='jour'){
 const wk=weekDays(S.hweek);
 openModal('Exporter les heures',`<p class="muted" style="margin-top:-4px">${weekLabel(wk[0])}</p>
 <div class="tabs" style="margin-bottom:10px"><button data-a="exk" data-v="jour" class="${kind==='jour'?'on':''}">Total par ouvrier et par jour</button><button data-a="exk" data-v="det" class="${kind==='det'?'on':''}">Détail des pointages</button></div>
 <pre class="csv" id="csvbox">${esc(csv(kind))}</pre>
 <div class="foot"><button class="btn ghost" data-a="copycsv">${ic('copy','sm')} Copier</button><button class="btn prim" data-a="dlcsv" data-v="${kind}">${ic('dl','sm')} Télécharger (Excel)</button></div>`);
}

/* ======== FACTURATION (par journées de chantier) ======== */
const billOf=cid=>{const r=S.bill&&S.bill.jours.find(x=>x.chantier_id===cid);return r&&Number(r.jours)>0?{jours:Number(r.jours),minutes:Number(r.minutes),tr:Number(r.transports||0)}:null};
const billDays=()=>S.bill?S.bill.jours.reduce((s,r)=>s+Number(r.jours),0):0;
const billCount=()=>S.bill?S.bill.jours.filter(r=>Number(r.jours)>0).length:0;
const fCan=x=>!x.inv&&!x.open&&(x.min>0||x.tr.length>0);
const trTxt=b=>`${SENS[b.sens].l} · ${esc(b.matiere)} · ${qteTxt(b)}`;
function aFact(){
 const f=S.ffilter||'tf';
 const list=D.chantiers.filter(c=>f==='all'||billOf(c.id));
 const groups={};list.forEach(c=>{const k=(c.client||'Sans client').trim();(groups[k]=groups[k]||[]).push(c)});
 const lastF=cid=>S.bill&&S.bill.factures.find(x=>x.chantier_id===cid&&x.type!=='non');
 const keys=Object.keys(groups).sort((a,b)=>a.localeCompare(b));
 return `<div class="mhead"><div><h1>Facturation</h1><div class="sub" style="text-transform:none">Tous les pointages et transports camion de chaque chantier, classés par client. Cochez les journées à facturer.</div></div></div>
 <div class="kpis"><div class="kpi ${billDays()?'w':''}"><div class="v">${billDays()}</div><div class="l">Journées à facturer</div></div><div class="kpi"><div class="v">${billCount()}</div><div class="l">Chantiers concernés</div></div><div class="kpi"><div class="v">${fmtDur(S.bill?S.bill.jours.reduce((s,r)=>s+Number(r.minutes),0):0)}</div><div class="l">Heures à facturer</div></div><div class="kpi"><div class="v">${S.bill?S.bill.jours.reduce((s,r)=>s+Number(r.transports||0),0):0}</div><div class="l">Transports camion à facturer</div></div></div>
 <div class="tabs" style="margin:6px 0 14px"><button data-a="ffilter" data-v="tf" class="${f==='tf'?'on':''}">À facturer</button><button data-a="ffilter" data-v="all" class="${f==='all'?'on':''}">Tous les chantiers</button></div>
 ${!S.bill?'<div class="empty">Chargement…</div>':keys.length?keys.map(k=>`<div class="panel" style="margin-bottom:14px"><h2>${ic('users','sm')} ${esc(k)}</h2>
  <div class="tw" style="box-shadow:none;border:0"><table class="t"><thead><tr><th>Chantier</th><th>Commune</th><th>Statut</th><th class="num">Journées à facturer</th><th class="num">Heures à facturer</th><th class="num">Transports</th><th>Dernière facture</th></tr></thead><tbody>
  ${groups[k].sort((a,b)=>a.nom.localeCompare(b.nom)).map(c=>{const b=billOf(c.id),lf=lastF(c.id);return `<tr class="cl" data-a="fopen" data-c="${c.id}"><td><b>${esc(c.nom)}</b>${socPill(c)}</td><td>${esc(c.ville)}</td><td><span class="pill ${STATUTS[c.statut].p}">${STATUTS[c.statut].l}</span></td><td class="num">${b?`<span class="pill p-tf">${b.jours}</span>`:'<span class="muted">—</span>'}</td><td class="num"><b>${b?fmtDur(b.minutes):'—'}</b></td><td class="num">${b&&b.tr?b.tr:'<span class="muted">—</span>'}</td><td>${lf?`${esc(lf.ref||'sans réf.')} · ${fmtDate(lf.created_at.slice(0,10))}`:'<span class="muted">—</span>'}</td></tr>`}).join('')}
  </tbody></table></div></div>`).join(''):`<div class="panel empty">${f==='tf'?'Rien à facturer pour le moment.':'Aucun chantier.'}</div>`}`;
}
function fDays(){
 const d=S.fdet;if(!d)return [];
 const inv={};d.jours.forEach(j=>inv[j.date]=d.factures.find(f=>f.id===j.facture_id)||{ref:'',created_at:'',type:'facture'});
 const byD={},get=dt=>byD[dt]=byD[dt]||{date:dt,ouv:{},min:0,notes:[],open:false,bons:[],tr:[],pids:[]};
 d.pointages.forEach(p=>{const x=get(p.date);x.pids.push(p.id);
  if(!p.fin)x.open=true;const m=p.fin?dur(p):0;x.min+=m;x.ouv[p.ouvrier]=(x.ouv[p.ouvrier]||0)+m;if(p.note)x.notes.push({o:p.ouvrier,t:p.note});(p.bons||[]).forEach(b=>x.bons.push({img:b.img,l:b.nom||'Bon'}))});
 d.bons.forEach(b=>get(b.date).bons.push({img:b.img,l:b.cat+(b.texte?' · '+b.texte:'')}));
 (d.bc||[]).forEach(b=>get(b.date).tr.push(b));
 return Object.values(byD).sort((a,b)=>b.date.localeCompare(a.date)).map(x=>({...x,inv:inv[x.date]||null}));
}
function aFactCh(){
 const c=chan(S.fch);if(!c){S.av='fact';return aFact()}
 const days=fDays(), sel=S.fsel||new Set();
 const todo=days.filter(fCan), done=days.filter(x=>x.inv&&x.inv.type!=='non'), non=days.filter(x=>x.inv&&x.inv.type==='non');
 const selMin=days.filter(x=>sel.has(x.date)).reduce((s,x)=>s+x.min,0), selTr=days.filter(x=>sel.has(x.date)).reduce((s,x)=>s+x.tr.length,0);
 const rows=days.map(x=>{const can=fCan(x);
  return `<tr class="${x.inv?'fdone':''}"><td style="width:34px">${can?`<input type="checkbox" class="fchk" data-fd="${x.date}" ${sel.has(x.date)?'checked':''}>`:x.inv?ic(x.inv.type==='non'?'x':'check','sm'):''}</td>
  <td style="white-space:nowrap"><b style="text-transform:capitalize">${dayShort(x.date)}</b><br><span class="muted" style="font-size:12px">${fmtDate(x.date)}</span></td>
  <td>${Object.entries(x.ouv).map(([o,m])=>`<div style="white-space:nowrap">${esc(ouv(+o)?.prenom||'?')} <span class="muted">${fmtDur(m)}</span></div>`).join('')||'<span class="muted">—</span>'}</td>
  <td class="num"><b>${x.min?fmtDur(x.min):'—'}</b></td>
  <td style="min-width:200px;font-size:13px">${x.notes.map(n=>`<div>« ${esc(n.t)} » <span class="muted">— ${esc(ouv(n.o)?.prenom||'')}</span></div>`).join('')||'<span class="muted">—</span>'}</td>
  <td style="font-size:13px;min-width:170px">${x.tr.map(b=>`<div><button class="lnk" style="padding:0;text-align:left" data-a="fbc" data-id="${b.id}">${ic('tipper','sm')} <b>${b.num}</b></button><br><span class="muted">${trTxt(b)} · ${esc(ouv(b.chauffeur)?.prenom||'')}</span></div>`).join('')||'<span class="muted">—</span>'}</td>
  <td style="font-size:13px">${x.bons.map(b=>b.img?`<div><a href="${b.img}" target="_blank" rel="noopener">${ic('receipt','sm')} ${esc(b.l)}</a></div>`:`<div>${ic('receipt','sm')} ${esc(b.l)}</div>`).join('')||'<span class="muted">—</span>'}</td>
  <td>${x.inv?(x.inv.type==='non'?`<span class="pill p-fa">Non facturée${x.inv.ref?' · '+esc(x.inv.ref):''}</span>`:`<span class="pill p-fa">Facturée${x.inv.ref?' · '+esc(x.inv.ref):''}</span>`)+`<div class="muted" style="font-size:11px;margin-top:2px">le ${fmtDate((x.inv.created_at||'').slice(0,10))}</div>`:x.open?'<span class="pill p-live">Pointage en cours</span>':can?`<span class="pill p-tf">À facturer</span><div><button class="lnk" style="font-size:12px;padding:4px 0 0;color:var(--red)" data-a="fnon" data-fd="${x.date}">Ne pas facturer / supprimer</button></div>`:'<span class="muted">—</span>'}</td></tr>`}).join('');
 return `<button class="back" data-a="av" data-v="fact">${ic('left','sm')} Facturation</button>
 <div class="mhead"><div><h1>${esc(c.nom)}</h1><div class="sub" style="text-transform:none">${esc(c.client||'Sans client')}${c.ville?' · '+esc(c.ville):''}</div></div>
 <div class="r"><span class="pill ${STATUTS[c.statut].p}" style="font-size:14px;padding:7px 12px">${STATUTS[c.statut].l}</span>${c.statut==='ec'?`<button class="btn ghost" data-a="chclose" data-c="${c.id}">${ic('check','sm')} Clôturer le chantier</button>`:`<button class="btn ghost" data-a="chreopen" data-c="${c.id}">Rouvrir le chantier</button>`}<button class="btn ghost" data-a="ach" data-c="${c.id}">Fiche chantier</button></div></div>
 ${!S.fdet?'<div class="empty">Chargement des pointages…</div>':`
 <div class="kpis"><div class="kpi ${todo.length?'w':''}"><div class="v">${todo.length}</div><div class="l">Journées à facturer</div></div><div class="kpi"><div class="v">${fmtDur(todo.reduce((s,x)=>s+x.min,0))}</div><div class="l">Heures à facturer</div></div><div class="kpi"><div class="v">${todo.reduce((s,x)=>s+x.tr.length,0)}</div><div class="l">Transports camion à facturer</div></div><div class="kpi"><div class="v">${done.length}${non.length?` <span style="font-size:15px" class="muted">+ ${non.length} non fact.</span>`:''}</div><div class="l">Journées déjà facturées</div></div></div>
 <div class="fbar"><div><b>${sel.size}</b> journée(s) cochée(s) · <b>${fmtDur(selMin)}</b>${selTr?` · <b>${selTr}</b> transport(s)`:''}</div>
 <div class="flex"><button class="btn sm ghost" data-a="fselall" ${todo.length?'':'disabled'}>Tout cocher</button><button class="btn sm ghost" data-a="fselnone" ${sel.size?'':'disabled'}>Tout décocher</button><button class="btn sm ghost" data-a="fexp">${ic('dl','sm')} Exporter</button><button class="btn sm ghost" data-a="fnon" ${sel.size?'':'disabled'}>Ne pas facturer</button><button class="btn prim" data-a="ffacturer" ${sel.size?'':'disabled'}>${ic('check','sm')} Marquer comme facturées</button></div></div>
 <div class="tw"><table class="t ftab"><thead><tr><th></th><th>Journée</th><th>Ouvriers</th><th class="num">Heures</th><th>Travail effectué</th><th>Transports camion</th><th>Bons</th><th>État</th></tr></thead><tbody>${rows||'<tr><td colspan="8" class="empty">Aucun pointage ni transport sur ce chantier.</td></tr>'}</tbody></table></div>
 <p class="muted" style="font-size:12px">Une journée facturée (ou marquée « non facturée ») est verrouillée : impossible de la facturer une deuxième fois. Une journée avec un pointage encore en cours ne peut pas être facturée.</p>
 ${S.fdet.factures.length?`<div class="panel mt16"><h2>${ic('receipt','sm')} Historique</h2>${S.fdet.factures.map(f=>{const n=S.fdet.jours.filter(j=>j.facture_id===f.id);const isNon=f.type==='non';return `<div class="who-row"><span class="av" style="background:var(--clair-2)">${ic(isNon?'x':'receipt','sm')}</span><span class="n" style="flex:1"><b>${isNon?'Non facturé':'Facture'} · ${esc(f.ref||'sans référence')}</b> <span class="muted">· ${n.length} journée(s) · le ${fmtDate(f.created_at.slice(0,10))}${f.created_by?' par '+esc(f.created_by):''}</span>${f.note?`<br><span class="muted" style="font-size:12px">${esc(f.note)}</span>`:''}</span><button class="btn sm ghost" data-a="fannul" data-id="${f.id}" data-non="${isNon?1:''}">${isNon?'Remettre à facturer':'Annuler'}</button></div>`}).join('')}</div>`:''}`}`;
}
function fCSV(dates){
 const q=s=>'"'+String(s||'').replace(/"/g,'""')+'"';const c=chan(S.fch);
 const L=['Client;Chantier;Date;Ouvrier / transport;Heures (décimal);Heures;Travail effectué / détail'];
 fDays().filter(x=>dates.includes(x.date)).sort((a,b)=>a.date.localeCompare(b.date)).forEach(x=>{
  Object.entries(x.ouv).forEach(([o,m])=>L.push([q(c.client),q(c.nom),fmtDate(x.date),q(fullName(ouv(+o))),fmtDec(m),fmtDur(m),q(x.notes.filter(n=>n.o===+o).map(n=>n.t).join(' / '))].join(';')));
  x.tr.forEach(b=>L.push([q(c.client),q(c.nom),fmtDate(x.date),q('Transport camion '+b.num),'','',q(SENS[b.sens].l+' · '+b.matiere+' · '+b.qte+' kg'+(b.rem?' · '+b.rem:''))].join(';')))});
 return L.join('\n');
}

/* ======== ACTIONS ======== */
async function run(fn,{busy='work'}={}){
 if(busy==='quiet'){try{return await fn()}catch(e){console.error(e);toast(errMsg(e))}finally{render()}return}
 if(S.busy)return;
 S.busy=busy;render();
 try{return await fn()}catch(e){console.error(e);toast(errMsg(e))}finally{S.busy=null;render()}
}
/* enregistrement différé de « Qu'as-tu fait ? » */
const noteT={};
function queueNote(id,v){clearTimeout(noteT[id]&&noteT[id].t);noteT[id]={v,t:setTimeout(()=>flushNote(id),1200)}}
async function flushNote(id){const n=noteT[id];if(!n)return;clearTimeout(n.t);delete noteT[id];try{await API.setNote(id,n.v)}catch(e){toast(errMsg(e))}}
async function flushAll(){await Promise.all(Object.keys(noteT).map(k=>flushNote(+k)))}

async function startPointage(t,c){
 const o=S.user, ch=c?chan(c):null;
 await run(async()=>{
  await flushAll();
  const pos=await getPos();
  const ecart=pos&&ch&&ch.lat!=null?distM(pos,ch):null;
  const prev=openOf(o);
  const p=await API.startPointage(t,c,c?null:(ouv(o).multi?S.soc:'af'),pos,ecart);
  if(prev){prev.fin=prev.date===TODAY?p.debut:'20:30';if(prev.date!==TODAY)prev.auto=true}
  D.pointages.push(p);
  S.modal=null;S.wch=null;S.wv='today';
  toast((prev?'« '+label(prev)+' » terminé · ':'')+'Pointage commencé à '+p.debut+(pos?' · position enregistrée':' · position non disponible'));
  if(t==='camion'&&canBC(o))A.bcnew();
 });
}
function needFait(){const op=openOf(S.user);return op&&noteNeeded(op)&&!(op.note||'').trim()?op:null}
/* Avant de fermer un pointage : note obligatoire, puis bon de livraison/enlèvement (une seule photo par chantier et par jour suffit) */
const bonKey=op=>'afbon:'+op.chantier+':'+op.date;
const bonDone=op=>{try{return localStorage.getItem(bonKey(op))==='1'}catch(e){return false}};
function proceed(next){if(next==='stop')doStop();else if(next&&next.fr)A.frsave(next);else if(next)startPointage(next.t,next.c?+next.c:null)}
function gate(next){
 const op=openOf(S.user);
 if(!op)return proceed(next);
 if(noteNeeded(op)&&!(op.note||'').trim())return askFait(op,next);
 if(op.type==='chantier'&&op.date===TODAY&&!bonDone(op)&&!bonsDay(op.chantier,TODAY).length)return askBon(op,next);
 proceed(next);
}
function askBon(op,next){S.pending=next;openModal('📸 Bon de livraison ou d\'enlèvement ?',`<p style="margin-top:-4px">Personne n'a encore photographié de bon aujourd'hui sur <b>${esc(label(op))}</b>.</p>
 <p class="muted" style="font-size:14px">Y a-t-il eu une <b>livraison d'un fournisseur</b> ou un <b>enlèvement</b> (terre, déchets verts…) ? Si un collègue s'en occupe, il suffit d'une photo par chantier.</p>
 <div class="foot" style="flex-direction:column;align-items:stretch"><button class="btn big prim" data-a="bon" data-c="${op.chantier}" data-after="1">${ic('camera')} Oui, je photographie le bon</button><button class="btn big ghost" data-a="bonnone" data-id="${op.id}">Non, aucune livraison ni enlèvement</button></div>`)}
function askFait(op,next){S.pending=next;openModal("Qu'as-tu fait ?",`<p class="muted" style="margin-top:-4px">Obligatoire pour terminer ton pointage sur <b>${esc(label(op))}</b>.</p>
 <textarea class="in" id="fait_txt" placeholder="ex. taille de la haie côté rue, évacuation des déchets verts"></textarea>
 <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="faitok" data-id="${op.id}">Valider</button></div>`)}

function doStop(){A._stop()}
const A={
 /* --- connexion --- */
 reloadlist:()=>route(),
 pick:d=>{S.pinFor=+d.id;S.pin='';S.pinErr='';render()},
 unpick:()=>{S.pinFor=null;render()},
 pk:async d=>{if(S.busy)return;if(d.v==='del')S.pin=S.pin.slice(0,-1);else if(S.pin.length<4)S.pin+=d.v;S.pinErr='';render();
  if(S.pin.length===4){S.busy='login';render();
   try{await API.loginOuvrier(S.pinFor,S.pin);S.pinFor=null;S.pin='';S.busy=null;S.wv='today';S.soc='af';await route()}
   catch(e){S.busy=null;S.pinErr=errMsg(e);S.pin='';render()}}},
 admlogin:()=>{S.mode='adminLogin';S.af={m:'login',err:'',info:''};render()},
 admback:()=>{route()},
 admmode:d=>{S.af={m:d.v,err:'',info:'',mail:(document.getElementById('ad_mail')||{}).value||''};render()},
 admsubmit:async()=>{const mail=document.getElementById('ad_mail').value.trim(),pwEl=document.getElementById('ad_pw'),pw=pwEl?pwEl.value:'';
  S.af.mail=mail;S.af.err='';S.af.info='';
  if(!mail){S.af.err='Indiquez votre adresse e-mail.';return render()}
  S.busy='login';render();
  try{
   if(S.af.m==='login'){await API.loginAdmin(mail,pw);S.busy=null;await route();return}
   if(S.af.m==='signup'){if(pw.length<8){throw new Error('Password should be at least 8')}const r=await API.signupAdmin(mail,pw);
    if(r.confirm){S.af={m:'login',mail,err:'',info:"Compte créé. Ouvrez l'e-mail de confirmation reçu, cliquez sur le lien, puis connectez-vous ici."};}
    else{S.busy=null;await route();return}}
   if(S.af.m==='reset'){await API.resetPassword(mail);S.af.info='Si un compte existe, un e-mail avec un lien vient d\'être envoyé.'}
  }catch(e){S.af.err=errMsg(e)}
  S.busy=null;render()},
 claim:()=>run(async()=>{await API.claimAdmin();await route()}),
 rcsave:()=>run(async()=>{const pw=document.getElementById('rc_pw').value;if(pw.length<8)throw new Error('Password should be at least 8');await API.setPassword(pw);toast('Mot de passe enregistré');await route()}),
 install:async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice.catch(()=>{});deferredPrompt=null;render()},
 logoutask:()=>openModal('Se déconnecter ?',`<p>Tu devras retaper ton code PIN pour te reconnecter sur ce téléphone.</p><div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn dark" data-a="logout">Se déconnecter</button></div>`),
 logout:()=>run(async()=>{await flushAll();await API.logout(S.mode==='worker');S.modal=null;S.user=null;S.wch=null;S.bcv=null;S.bcd=null;D={ouvriers:[],chantiers:[],aff:[],pointages:[],medias:[],clients:[],bc:[]};await route()}),
 refresh:()=>run(()=>refresh(false)),

 /* --- ouvrier --- */
 wv:d=>{if(d.v==='bc'&&S.bcv!=='new')S.bcv=null;S.wv=d.v;S.wch=null;render();scrollTop()},
 wwk:d=>{S.wweek=+d.v;ensureWeek(S.wweek);render()},
 wpw:d=>{S.wpw=+d.v;render()},
 wopen:d=>{S.wch=+d.c;render();scrollTop()},
 wclose:()=>{S.wch=null;render()},
 camlock:()=>toast('Transport camion : réservé aux chauffeurs autorisés'),
 start:d=>{if(wAbsent()){S.modal=null;toast("Pas de pointage possible aujourd'hui. Contacte le bureau.");return}
  if(['camion','cont_dep','cont_rep'].includes(d.t)&&!canBC(S.user)){A.camlock();return}
  gate({t:d.t,c:d.c})},
 faitok:async d=>{const el=document.getElementById('fait_txt');const v=el.value.trim();if(!v){el.classList.add('err');el.focus();return}
  const p=D.pointages.find(x=>x.id===+d.id);p.note=v;const nx=S.pending;S.pending=null;S.modal=null;
  await run(()=>API.setNote(p.id,v));
  if(nx)gate(nx);else render()},
 boncat:d=>{document.getElementById('bon_cat').value=d.v;document.querySelectorAll('#bon_sw button').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v))},
 bonnone:d=>{const op=D.pointages.find(x=>x.id===+d.id);if(op){try{localStorage.setItem(bonKey(op),'1')}catch(e){}}const nx=S.pending;S.pending=null;S.modal=null;if(nx)gate(nx);else render()},
 soc:d=>{S.soc=d.v;render()},
 stop:()=>gate('stop'),
 _stop:()=>run(async()=>{await flushAll();const op=openOf(S.user);if(!op)return;const pos=await getPos();const r=await API.stopPointage(op.id,op.note,pos);upsertById(D.pointages,{...op,...r,bons:op.bons});S.wch=null;S.wv='today';toast('« '+label(op)+' » clôturé à '+r.fin+(op.type==='chantier'?' · tu peux commencer le chantier suivant':''))}),
 join:()=>{const o=S.user,mine=planOf(o,TODAY).map(c=>c.id);const L=D.chantiers.filter(c=>c.statut==='ec'&&c.soc!=='fr'&&!mine.includes(c.id));
  openModal('Rejoindre un chantier',`<p class="muted" style="margin-top:-4px">Chantier ajouté par le bureau, remplacement… Il s'ajoute à ta journée, puis tu peux commencer.</p>${L.map(c=>`<button class="chk" style="width:100%" data-a="joinok" data-c="${c.id}">${ic('pin','sm')}<span style="flex:1;text-align:left"><b>${esc(c.nom)}</b><br><span class="muted" style="font-size:13px">${esc([c.adresse,c.ville].filter(Boolean).join(', '))}</span></span>${ic('plus','sm')}</button>`).join('')||'<div class="empty">Aucun autre chantier en cours.</div>'}<p class="muted" style="font-size:12px">Seuls les chantiers créés par le bureau apparaissent ici.</p>`)},
 joinok:d=>run(async()=>{const a=await API.join(S.user,+d.c,TODAY);D.aff.push(a);S.modal=null;toast('« '+chan(+d.c).nom+' » ajouté à ta journée')}),
 frnew:()=>openModal('Nouveau chantier Franelst',`<label class="f">Nom du chantier</label><input class="in" id="fr_nom" placeholder="ex. Haie M. Durand">
  <label class="f">Client</label><input class="in" id="fr_cli">
  <div class="row2"><div><label class="f">Adresse</label><input class="in" id="fr_adr"></div><div><label class="f">Code postal + commune</label><input class="in" id="fr_vil"></div></div>
  <div class="note-info">Le chantier est créé pour Franelst et le pointage démarre tout de suite.</div>
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="frok">${ic('play','sm')} Créer et commencer</button></div>`),
 chnew:()=>openModal('Nouveau chantier',`<label class="f">Nom du chantier <b class="req">obligatoire</b></label><input class="in" id="cn_nom" placeholder="ex. Haie M. Durand">
  <label class="f">Client</label><input class="in" id="cn_cli">
  <label class="f">Adresse</label><input class="in" id="cn_adr" placeholder="rue et numéro">
  <label class="f">Code postal + commune</label><input class="in" id="cn_vil" placeholder="ex. 4000 Liège">
  <label class="f">Consignes pour les ouvriers</label><textarea class="in" id="cn_cons" placeholder="facultatif"></textarea>
  <div class="note-info">Le chantier apparaît tout de suite chez tous les ouvriers.</div>
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="chnewok">${ic('check','sm')} Créer le chantier</button></div>`),
 chnewok:()=>{const g=id=>document.getElementById(id).value.trim();if(!g('cn_nom')){document.getElementById('cn_nom').style.borderColor='var(--red)';return}
  const x={nom:g('cn_nom'),client:g('cn_cli'),adresse:g('cn_adr'),ville:g('cn_vil'),consignes:g('cn_cons')};
  run(async()=>{const c=await API.createChantierAF(x,S.user,TODAY);D.chantiers.push(c);S.modal=null;toast('Chantier « '+c.nom+' » créé · visible par tous les ouvriers')})},
 frok:()=>{const g=id=>document.getElementById(id).value.trim();if(!g('fr_nom')){document.getElementById('fr_nom').style.borderColor='var(--red)';return}
  const nx={fr:1,nom:g('fr_nom'),client:g('fr_cli'),adresse:g('fr_adr'),ville:g('fr_vil')};S.modal=null;gate(nx)},
 frsave:async x=>{let c;await run(async()=>{c=await API.createChantierFr({...x,consignes:'Chantier créé par '+ouv(S.user).prenom+' (Franelst).'},S.user,TODAY);D.chantiers.push(c);S.modal=null});if(c)startPointage('chantier',c.id)},
 bon:d=>{const inp=document.getElementById('bonIn');inp.dataset.c=d.c;S.bonAfter=d.after?S.pending:null;inp.value='';inp.click()},
 bonsave:d=>run(async()=>{const c=+d.c;const cat=document.getElementById('bon_cat').value;const nom=document.getElementById('bon_nom').value.trim();
  const m=await API.addMedia({chantier:c,ouvrier:S.user,type:'bon',cat,texte:nom,file:S.pendingBon.data||S.pendingBon.file});D.medias.unshift(m);S.pendingBon=null;S.modal=null;
  toast('Bon enregistré · visible par toute l\'équipe et le bureau');const nx=S.bonAfter;S.bonAfter=null;S.pending=null;if(nx)setTimeout(()=>gate(nx),50)}),
 photo:d=>{const inp=document.getElementById('photoIn');inp.dataset.c=d.c;inp.value='';inp.click()},
 note:d=>openModal('Ajouter une note',`<label class="f">Type</label><select class="in" id="n_cat"><option>Info</option><option>Problème</option><option>Avant</option><option>Pendant</option><option>Après</option></select>
  <label class="f">Note</label><textarea class="in" id="n_txt" placeholder="ex. arrosage automatique endommagé côté nord"></textarea>
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="notesave" data-c="${d.c}">Enregistrer</button></div>`),
 notesave:d=>{const t=document.getElementById('n_txt').value.trim();if(!t)return;const cat=document.getElementById('n_cat').value;
  run(async()=>{const m=await API.addMedia({chantier:+d.c,ouvrier:S.user,type:'note',cat,texte:t});D.medias.unshift(m);S.modal=null;toast('Note ajoutée')})},
 photosave:d=>{const cat=document.getElementById('ph_cat').value,texte=document.getElementById('ph_txt').value.trim();
  run(async()=>{const m=await API.addMedia({chantier:+d.c,ouvrier:S.user,type:'photo',cat,texte,file:S.pendingImg});D.medias.unshift(m);S.pendingImg=null;S.modal=null;toast('Photo ajoutée')})},
 finish:d=>{const c=chan(+d.c);openModal('Chantier terminé ?',`<p>Confirmer que <b>${esc(c.nom)}</b> est terminé ? Le bureau le verra immédiatement.</p><p class="muted" style="font-size:14px">Astuce : ajoute une photo « Après » avant de confirmer.</p><div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn dark" data-a="finishok" data-c="${c.id}">${ic('check','sm')} Oui, terminé</button></div>`)},
 finishok:d=>run(async()=>{await API.finishChantier(+d.c);chan(+d.c).statut='te';S.modal=null;S.wch=null;toast('Chantier marqué comme terminé')}),
 mclose:()=>{S.modal=null;S.pending=null;S.bonAfter=null;render()},
 ovclose:()=>{S.modal=null;S.pending=null;render()},

 /* --- bons camions --- */
 bcnew:d=>{S.bcd={client:'',chantier:d&&d.c?String(d.c):'',date:TODAY,camion:CAMIONS[0],sens:'liv',matiere:'',qte:'',rem:'',photos:[],sign:null,err:null};bcAutoClient();S.bcv='new';S.wv='bc';S.wch=null;render();scrollTop()},
 bcopen:d=>{S.bcv=+d.id;render();scrollTop()},
 bcback:()=>{S.bcv=S.bcd&&S.bcd.editId?S.bcd.editId:null;S.bcd=null;render()},
 bcedit:d=>{const b=bcOf(+d.id);if(b.facture){toast('Bon déjà facturé : préviens le bureau');return}
  const photoMap={};b.photoPaths.forEach(p=>{const u=b.photos[b.photoPaths.indexOf(p)];if(u)photoMap[u]=p});
  S.bcd={client:String(b.client),chantier:b.chantier?String(b.chantier):'',date:b.date,camion:b.camion,sens:b.sens,matiere:b.matiere,qte:b.qte,rem:b.rem,photos:b.photos.slice(),photoMap,sign:b.sign,signPath:b.signPath,err:null,editId:b.id};
  S.bcv='new';render();scrollTop()},
 bcsens:d=>{S.bcd.sens=d.v;render()},
 bcmat:d=>{S.bcd.matiere=d.v;S.bcd.err=S.bcd.err&&S.bcd.err.filter(k=>k!=='matiere');render()},
 bcphoto:()=>{const i=document.getElementById('bcPhotoIn');i.value='';i.click()},
 bcphdel:d=>{S.bcd.photos.splice(+d.i,1);render()},
 sigclear:()=>{S.bcd.sign=null;render()},
 bcsave:()=>{const d=S.bcd;const err=[];if(!d.client)err.push('client');if(!d.matiere.trim())err.push('matiere');if(!(parseFloat(String(d.qte).replace(',','.'))>0))err.push('qte');
  if(err.length){d.err=err;toast('À compléter : '+err.map(k=>({client:'client',matiere:'matière',qte:'poids'}[k])).join(', '));return}
  run(async()=>{const b=await API.saveBC(d,S.user);upsertById(D.bc,b);const was=d.editId;S.bcd=null;S.bcv=b.id;toast(was?'Bon '+b.num+' corrigé · le bureau le voit':'Bon '+b.num+' enregistré · visible au bureau')})},
 clform:d=>clForm(d.id?+d.id:null,d.from),
 clsave:d=>{const g=id=>document.getElementById(id).value.trim();if(!g('cl_nom')){const e=document.getElementById('cl_nom');e.style.borderColor='var(--red)';e.focus();return}
  const x={id:d.id?+d.id:null,nom:g('cl_nom'),adresse:g('cl_adr'),tel:g('cl_tel')};
  run(async()=>{const c=await API.saveClient(x);upsertById(D.clients,c);
   if(d.from==='bc'&&S.bcd){S.bcd.client=String(c.id);S.bcd.err=S.bcd.err&&S.bcd.err.filter(k=>k!=='client')}
   S.modal=null;toast(x.id?'Client modifié':'Client « '+c.nom+' » créé')})},
 bcf:d=>{S.bcf=d.v;render()},
 abc:d=>{const b=bcOf(+d.id);openModal('Bon camion '+b.num,bcDetail(b,true)+`<div class="foot"><button class="btn ghost" data-a="mclose">Fermer</button>${b.facture?`<button class="btn ghost" data-a="bcfact" data-id="${b.id}" data-v="0">Annuler « facturé »</button>`:`<button class="btn prim" data-a="bcfact" data-id="${b.id}" data-v="1">${ic('check','sm')} Marquer comme facturé</button>`}</div>`)},
 bcfact:d=>run(async()=>{const r=await API.setBCFacture([+d.id],d.v==='1');r.forEach(b=>upsertById(D.bc,b));S.modal=null;toast(d.v==='1'?'Bon marqué comme facturé':'Bon remis « à facturer »')}),
 bcfactall:()=>run(async()=>{const ids=D.bc.filter(b=>b.client===S.bccl&&!b.facture).map(b=>b.id);const r=await API.setBCFacture(ids,true);r.forEach(b=>upsertById(D.bc,b));toast(r.length+' bon(s) marqué(s) comme facturé(s)')}),
 bcexp:()=>openModal('Exporter les bons camions',`<p class="muted" style="margin-top:-4px">Bons affichés (filtre actuel) · pour la facturation</p><pre class="csv" id="csvbox">${esc(bcCSV())}</pre>
  <div class="foot"><button class="btn ghost" data-a="copycsv">${ic('copy','sm')} Copier</button><button class="btn prim" data-a="dlbc">${ic('dl','sm')} Télécharger (Excel)</button></div>`),
 dlbc:()=>download('bons-camions-'+TODAY+'.csv',bcCSV()),

 /* --- bureau --- */
 av:d=>{S.av=d.v;render();window.scrollTo(0,0);
  if(d.v==='ouvriers')run(async()=>{const [p,dv]=await Promise.all([API.getPins(),API.devicesCount()]);S.pins=p;S.devs=dv},{busy:'quiet'});
  if(d.v==='reglages')run(async()=>{S.adm=await API.admins()},{busy:'quiet'});
  if(d.v==='chantiers'||d.v==='dash'||d.v==='fact')run(async()=>{S.totals=await API.chantierTotals();S.bill=await API.billingSummary()},{busy:'quiet'})},
 ach:d=>{S.ach=+d.c;S.achPts=null;S.av='chantier';render();window.scrollTo(0,0);run(async()=>{S.achPts=await API.chantierDetail(S.ach)},{busy:'quiet'})},
 afilter:d=>{S.afilter=d.v;render()},
 hwk:d=>{S.hweek=+d.v;render();ensureWeek(S.hweek)},
 pwk:d=>{S.pweek=+d.v;render();ensureWeek(S.pweek)},
 hmode:d=>{S.hmode=d.v;render()},
 gotf:()=>A.av({v:'fact'}),
 ffilter:d=>{S.ffilter=d.v;render()},
 fopen:d=>{S.fch=+d.c;S.fdet=null;S.fsel=new Set();S.av='fchantier';render();window.scrollTo(0,0);run(async()=>{S.fdet=await API.billingDetail(S.fch)},{busy:'quiet'})},
 fselall:()=>{S.fsel=new Set(fDays().filter(fCan).map(x=>x.date));render()},
 fselnone:()=>{S.fsel=new Set();render()},
 fexp:()=>{const sel=[...(S.fsel||[])];const dates=sel.length?sel:fDays().filter(fCan).map(x=>x.date);
  openModal('Exporter les journées',`<p class="muted" style="margin-top:-4px">${sel.length?'Journées cochées':'Toutes les journées à facturer'} · ${dates.length} journée(s)</p><pre class="csv" id="csvbox">${esc(fCSV(dates))}</pre>
  <div class="foot"><button class="btn ghost" data-a="copycsv">${ic('copy','sm')} Copier</button><button class="btn prim" data-a="fdl">${ic('dl','sm')} Télécharger (Excel)</button></div>`)},
 fdl:()=>{const sel=[...(S.fsel||[])];const dates=sel.length?sel:fDays().filter(fCan).map(x=>x.date);download('facturation-'+(chan(S.fch).nom||'chantier').replace(/[^a-z0-9]+/gi,'-')+'.csv',fCSV(dates))},
 ffacturer:()=>{const sel=[...(S.fsel||[])].sort();if(!sel.length)return;const m=fDays().filter(x=>sel.includes(x.date)).reduce((s,x)=>s+x.min,0);
  openModal('Marquer comme facturées',`<p style="margin-top:-4px"><b>${sel.length} journée(s)</b> · ${fmtDur(m)} sur <b>${esc(chan(S.fch).nom)}</b> :<br><span class="muted" style="font-size:13px">${sel.map(d=>fmtDate(d)).join(', ')}</span></p>
  <label class="f">N° de facture (facultatif)</label><input class="in" id="f_ref" placeholder="ex. 2026-045">
  <label class="f">Remarque (facultatif)</label><input class="in" id="f_note">
  <div class="note-info">Ces journées seront verrouillées : impossible de les facturer une deuxième fois.</div>
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="ffactok">${ic('check','sm')} Confirmer</button></div>`)},
 ffactok:()=>{const sel=[...(S.fsel||[])].sort();const ref=document.getElementById('f_ref').value.trim(),note=document.getElementById('f_note').value.trim();
  run(async()=>{await API.facturer(S.fch,sel,ref,note);S.modal=null;S.fsel=new Set();S.fdet=await API.billingDetail(S.fch);S.bill=await API.billingSummary();toast(sel.length+' journée(s) marquée(s) comme facturée(s)')})},
 fannul:d=>openModal(d.non?'Remettre à facturer ?':'Annuler cette facture ?',`<p>Les journées ${d.non?'':'de cette facture '}redeviendront « à facturer ».</p><div class="foot"><button class="btn ghost" data-a="mclose">Non</button><button class="btn danger" data-a="fannulok" data-id="${d.id}">Oui, annuler</button></div>`),
 fannulok:d=>run(async()=>{await API.annulerFacture(+d.id);S.modal=null;S.fdet=await API.billingDetail(S.fch);S.bill=await API.billingSummary();toast('Facture annulée')}),
 fbc:d=>{const b=(S.fdet&&S.fdet.bc||[]).find(x=>x.id===+d.id)||bcOf(+d.id);if(b)openModal('Bon camion '+b.num,bcDetail(b,true)+'<div class="foot"><button class="btn ghost" data-a="mclose">Fermer</button></div>')},
 fnon:d=>{const dates=d.fd?[d.fd]:[...(S.fsel||[])].sort();if(!dates.length)return;const days=fDays().filter(x=>dates.includes(x.date));const np=days.reduce((s,x)=>s+x.pids.length,0),nt=days.reduce((s,x)=>s+x.tr.length,0);
  openModal('Ne pas facturer',`<p style="margin-top:-4px"><b>${dates.length} journée(s)</b> sur <b>${esc(chan(S.fch).nom)}</b> :<br><span class="muted" style="font-size:13px">${dates.map(x=>fmtDate(x)).join(', ')}</span></p>
  <label class="f">Raison</label><input class="in" id="fn_ref" value="Garantie">
  <div class="note-info"><b>Ne pas facturer</b> retire ces journées de la facturation. Les heures restent dans « Heures & absences » pour les salaires. On peut revenir en arrière dans l'historique.</div>
  <div class="foot" style="flex-wrap:wrap"><button class="btn ghost" data-a="mclose">Annuler</button>${np?`<button class="btn ghost" style="color:var(--red)" data-a="fdelask" data-dates="${dates.join(',')}">${ic('x','sm')} Supprimer les pointages</button>`:''}<button class="btn prim" data-a="fnonok" data-dates="${dates.join(',')}">${ic('check','sm')} Ne pas facturer</button></div>`)},
 fnonok:d=>{const dates=d.dates.split(',');const ref=(document.getElementById('fn_ref').value.trim()||'Non facturé');
  run(async()=>{await API.facturer(S.fch,dates,ref,'','non');S.modal=null;dates.forEach(x=>S.fsel&&S.fsel.delete(x));S.fdet=await API.billingDetail(S.fch);S.bill=await API.billingSummary();toast(dates.length+' journée(s) retirée(s) de la facturation')})},
 fdelask:d=>{const dates=d.dates.split(',');const days=fDays().filter(x=>dates.includes(x.date));const np=days.reduce((s,x)=>s+x.pids.length,0),nt=days.reduce((s,x)=>s+x.tr.length,0);
  openModal('Supprimer définitivement ?',`<p>Tu vas supprimer <b>${np} pointage(s)</b> (${dates.map(x=>fmtDate(x)).join(', ')}) sur <b>${esc(chan(S.fch).nom)}</b>.</p>
  <div class="note-info" style="background:#FBEAEA;color:#8A2A2A">Les heures disparaissent aussi de « Heures & absences » (salaires). C'est définitif.${nt?` Les ${nt} bon(s) camion de ces journées sont gardés mais détachés du chantier.`:''}</div>
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn danger" data-a="fdelok" data-dates="${d.dates}">Oui, supprimer</button></div>`)},
 fdelok:d=>{const dates=d.dates.split(',');const days=fDays().filter(x=>dates.includes(x.date));const ids=days.flatMap(x=>x.pids),bids=days.flatMap(x=>x.tr.map(b=>b.id));
  run(async()=>{await API.deletePointages(ids);await API.detachBC(bids);D.pointages=D.pointages.filter(p=>!ids.includes(p.id));D.bc.forEach(b=>{if(bids.includes(b.id))b.chantier=null});S.modal=null;dates.forEach(x=>S.fsel&&S.fsel.delete(x));S.fdet=await API.billingDetail(S.fch);S.bill=await API.billingSummary();toast(ids.length+' pointage(s) supprimé(s)')})},
 pdel:d=>{const p=D.pointages.find(x=>x.id===+d.id);if(!p)return;openModal('Supprimer ce pointage ?',`<p><b>${esc(fullName(ouv(+d.o)))}</b> · ${fmtDate(d.d)}<br>${TYPES[p.type].l}${p.type==='chantier'?' · '+esc(label(p)):''} · ${p.debut} – ${p.fin||'en cours'}</p><div class="note-info" style="background:#FBEAEA;color:#8A2A2A">Les heures disparaissent des salaires et de la facturation. C'est définitif.</div>
  <div class="foot"><button class="btn ghost" data-a="pdet" data-o="${d.o}" data-d="${d.d}">Annuler</button><button class="btn danger" data-a="pdelok" data-id="${d.id}" data-o="${d.o}" data-d="${d.d}">Oui, supprimer</button></div>`)},
 pdelok:d=>run(async()=>{await API.deletePointages([+d.id]);D.pointages=D.pointages.filter(p=>p.id!==+d.id);S.bill=await API.billingSummary().catch(()=>S.bill);pdetModal(+d.o,d.d);toast('Pointage supprimé')}),
 chdel:d=>{const c=chan(+d.c);openModal('Supprimer le chantier ?',`<p>Supprimer <b>${esc(c.nom)}</b> ?</p><div class="note-info" style="background:#FBEAEA;color:#8A2A2A">Ses photos, notes, bons du jour et son historique de facturation sont supprimés. Les heures des ouvriers restent dans « Heures & absences » (sans nom de chantier) et les bons camions restent (sans chantier). C'est définitif.<br><br>Pour simplement l'arrêter, utilise plutôt « Clôturer le chantier » dans Facturation.</div>
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn danger" data-a="chdelok" data-c="${c.id}">Oui, supprimer</button></div>`)},
 chdelok:d=>run(async()=>{const id=+d.c;await API.deleteChantier(id);D.chantiers=D.chantiers.filter(c=>c.id!==id);D.medias=D.medias.filter(m=>m.chantier!==id);D.pointages.forEach(p=>{if(p.chantier===id)p.chantier=null});D.bc.forEach(b=>{if(b.chantier===id)b.chantier=null});S.modal=null;S.av='chantiers';S.bill=await API.billingSummary().catch(()=>S.bill);toast('Chantier supprimé')}),
 chclose:d=>openModal('Clôturer le chantier ?',`<p>Le chantier <b>${esc(chan(+d.c).nom)}</b> disparaîtra de l'app des ouvriers. Ses pointages restent ici pour la facturation.</p><div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn dark" data-a="chstatut" data-c="${d.c}" data-v="te">${ic('check','sm')} Clôturer</button></div>`),
 chreopen:d=>A.chstatut({c:d.c,v:'ec'}),
 chstatut:d=>run(async()=>{const c=await API.setStatut(+d.c,d.v);upsertById(D.chantiers,c);S.modal=null;toast(d.v==='te'?'Chantier clôturé':'Chantier rouvert : visible à nouveau par les ouvriers')}),
 pdet:d=>pdetModal(+d.o,d.d),
 fact:d=>run(async()=>{const c=await API.setFacture(+d.c,d.v==='1');upsertById(D.chantiers,c);toast(d.v==='1'?'Chantier marqué comme facturé':'Marqué « à facturer »')}),
 chform:d=>chForm(d.c?+d.c:null),
 chsave:d=>{const g=id=>document.getElementById(id).value.trim();if(!g('f_nom')){document.getElementById('f_nom').focus();return}
  const old=d.id?chan(+d.id):null;
  const c={id:d.id?+d.id:null,nom:g('f_nom'),client:g('f_client'),adresse:g('f_adr'),ville:g('f_ville'),debut:g('f_deb'),fin:g('f_fin'),statut:g('f_st'),consignes:g('f_cons'),soc:g('f_soc')};
  const team=[];
  run(async()=>{const saved=await API.saveChantier(c,old);upsertById(D.chantiers,saved);
   const start=saved.debut&&saved.debut>TODAY?saved.debut:TODAY;
   const days=workdaysBetween(start,saved.fin||(saved.debut&&saved.debut>TODAY?saved.debut:TODAY),130);
   if(team.length&&days.length){const rows=await API.addTeam(saved.id,team,days);rows.forEach(a=>{if(!D.aff.some(x=>x.id===a.id))D.aff.push(a)})}
   S.modal=null;S.ach=saved.id;S.av='chantier';S.achPts=S.achPts&&old?S.achPts:[];
   toast('Chantier enregistré'+(saved.lat==null&&(saved.adresse||saved.ville)?' · adresse non trouvée sur la carte':''));
   if(old)S.achPts=await API.chantierDetail(saved.id)})},
 cell:d=>{const o=+d.o,day=d.d,cur=planOf(o,day).map(c=>c.id);
  openModal(esc(fullName(ouv(o)))+' · '+dayShort(day),`<p class="muted" style="margin-top:-4px">Un ouvrier peut être affecté à plusieurs chantiers le même jour.</p>
  ${D.chantiers.filter(c=>(c.statut==='ec'&&c.soc!=='fr')||cur.includes(c.id)).map(c=>`<label class="chk"><input type="checkbox" class="p_ch" value="${c.id}" ${cur.includes(c.id)?'checked':''}><span style="flex:1"><b>${esc(c.nom)}</b> <span class="muted" style="font-size:13px">· ${esc(c.ville)}</span></span><span class="pill ${STATUTS[c.statut].p}">${STATUTS[c.statut].l}</span></label>`).join('')||'<div class="empty">Aucun chantier en cours.</div>'}
  <label class="chk mt12" style="background:var(--clair-2);border-color:transparent"><input type="checkbox" id="p_all"> Appliquer du lundi au vendredi de cette semaine</label>
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="cellsave" data-o="${o}" data-d="${day}">Enregistrer</button></div>`)},
 cellsave:d=>{const o=+d.o;const sel=[...document.querySelectorAll('.p_ch:checked')].map(x=>+x.value);const m=mondayOf(d.d);
  const days=document.getElementById('p_all').checked?[0,1,2,3,4].map(i=>addDays(m,i)):[d.d];
  run(async()=>{const rows=await API.setAffectations(o,days,sel);D.aff=D.aff.filter(a=>!(a.ouvrier===o&&days.includes(a.date))).concat(rows);S.modal=null;toast('Planning mis à jour')})},
 oform:d=>oForm(d.id?+d.id:null),
 osave:d=>{const g=id=>document.getElementById(id).value.trim();const pin=g('o_pin');
  if(!g('o_pre')||!g('o_nom')){document.getElementById('o_pre').focus();return}
  if(!/^\d{4}$/.test(pin)){document.getElementById('o_pin').style.borderColor='var(--red)';toast('Le code PIN doit faire 4 chiffres');return}
  const o={id:d.id?+d.id:null,prenom:g('o_pre'),nom:g('o_nom'),tel:g('o_tel'),actif:document.getElementById('o_act').checked,camion:document.getElementById('o_cam').checked,multi:document.getElementById('o_multi').checked,createur:document.getElementById('o_crea').checked};
  run(async()=>{const r=await API.saveOuvrier(o,pin);upsertById(D.ouvriers,r);S.pins=S.pins||{};S.pins[r.id]=pin;S.modal=null;toast('Fiche enregistrée · code PIN '+pin)})},
 showpin:d=>toast('Code PIN de '+ouv(+d.id).prenom+' : '+((S.pins||{})[+d.id]||'?')),
 odisc:d=>run(async()=>{await API.disconnectDevices(+d.id);if(S.devs)S.devs[+d.id]=0;S.modal=null;toast('Téléphones déconnectés : il devra retaper son code')}),
 aabs:d=>absForm(d.o?+d.o:null,d.d||TODAY),
 absdel:d=>run(async()=>{await API.deleteAbsence(+d.id);D.pointages=D.pointages.filter(p=>p.id!==+d.id);S.modal=null;toast('Absence supprimée')}),
 absok:()=>{const t=document.getElementById('ab_t').value,du=document.getElementById('ab_du').value,au=document.getElementById('ab_au').value||du,note=document.getElementById('ab_note').value.trim();
  const os=[...document.querySelectorAll('.ab_o:checked')].map(x=>+x.value);if(!os.length||!du||au<du){toast('Choisissez au moins un ouvrier et des dates valides');return}
  const days=workdaysBetween(du,au,70);if(!days.length){toast('Aucun jour ouvrable dans cette période');return}
  run(async()=>{const rows=await API.declareAbsence(os,days,t,note,TODAY,toHM(nowMin()));
   D.pointages=D.pointages.filter(p=>!(os.includes(p.ouvrier)&&days.includes(p.date)&&ABS.includes(p.type)));
   if(days.includes(TODAY))os.forEach(o=>{const op=D.pointages.find(p=>p.ouvrier===o&&p.date===TODAY&&!p.fin&&!ABS.includes(p.type));if(op)op.fin=toHM(nowMin())});
   D.pointages.push(...rows);S.modal=null;toast(`${TYPES[t].l} enregistrée : ${os.length} ouvrier(s) × ${days.length} jour(s) ouvrable(s) · 8h/jour`)})},
 exk:d=>exportModal(d.v),
 dlcsv:d=>download('heures-'+weekDays(S.hweek)[0]+(d.v==='det'?'-detail':'')+'.csv',csv(d.v)),
 copycsv:async()=>{try{await navigator.clipboard.writeText(document.getElementById('csvbox').textContent);toast('Copié — collez-le dans Excel')}catch(e){toast('Copie refusée : utilisez « Télécharger »')}},
 copyapp:async()=>{const u=location.origin+location.pathname;try{await navigator.clipboard.writeText(u);toast('Lien copié : colle-le dans le navigateur')}catch(e){prompt('Copie ce lien :',u)}},
 copylink:async()=>{try{await navigator.clipboard.writeText(document.getElementById('applink').value);toast('Lien copié')}catch(e){document.getElementById('applink').select()}},
 invite:()=>{const e=document.getElementById('inv_mail').value.trim();if(!/^\S+@\S+\.\S+$/.test(e)){toast('Adresse e-mail invalide');return}
  run(async()=>{await API.inviteAdmin(e);S.adm=await API.admins();toast('Invitation enregistrée pour '+e)})},
 invdel:d=>run(async()=>{await API.removeInvite(d.v);S.adm=await API.admins()}),
 admdel:d=>run(async()=>{await API.removeAdmin(d.id);S.adm=await API.admins();toast('Accès retiré')})
};

/* ======== ÉVÉNEMENTS ======== */
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;if(t.dataset.a==='ovclose'&&e.target!==t)return;if(t.tagName==='A')return;e.preventDefault();const f=A[t.dataset.a];if(f)f(t.dataset,t)});
document.addEventListener('input',e=>{
 const k=e.target.dataset.bc;if(k&&S.bcd){S.bcd[k]=e.target.value;if(S.bcd.err&&e.target.value.trim()){S.bcd.err=S.bcd.err.filter(x=>x!==k);e.target.classList.remove('bad')}}
 if(e.target.dataset.in==='chq'){const q=e.target.value.toLowerCase().trim();document.querySelectorAll('.card.ch[data-name]').forEach(el=>el.style.display=!q||el.dataset.name.includes(q)?'':'none')}
 if(e.target.dataset.in==='pnote'){const p=D.pointages.find(x=>x.id===+e.target.dataset.id);if(p){p.note=e.target.value;queueNote(p.id,p.note)}}
});
document.addEventListener('change',e=>{
 if(e.target.dataset.bc==='chantier'&&S.bcd){S.bcd.chantier=e.target.value;bcAutoClient();render()}
 if(e.target.dataset.bc==='client'&&S.bcd){S.bcd.client=e.target.value;if(S.bcd.err)S.bcd.err=S.bcd.err.filter(x=>x!=='client');render()}
 if(e.target.classList.contains('fchk')){S.fsel=S.fsel||new Set();if(e.target.checked)S.fsel.add(e.target.dataset.fd);else S.fsel.delete(e.target.dataset.fd);render()}
 if(e.target.dataset.sel==='bccl'){S.bccl=e.target.value?+e.target.value:null;render()}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&S.mode==='adminLogin'&&e.target.tagName==='INPUT')A.admsubmit()});
function initInputs(){
 document.getElementById('bcPhotoIn').addEventListener('change',async e=>{const fs=[...e.target.files];if(!fs.length||!S.bcd)return;
  S.busy='work';render();let n=0;for(const f of fs){try{S.bcd.photos.push(await compress(f,1600,.8));n++}catch(err){}}S.busy=null;render();toast(n+' photo(s) ajoutée(s)')});
 document.getElementById('photoIn').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;const c=e.target.dataset.c;
  let img;try{img=await compress(f,1600,.8)}catch(err){toast('Image illisible');return}
  S.pendingImg=img;openModal('Ajouter une photo',`<img src="${img}" style="width:100%;max-height:260px;object-fit:cover;border-radius:12px">
  <label class="f">Type</label><select class="in" id="ph_cat"><option>Avant</option><option>Pendant</option><option>Après</option><option>Problème</option></select>
  <label class="f">Légende (facultatif)</label><input class="in" id="ph_txt">
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="photosave" data-c="${c}">Enregistrer</button></div>`)});
 document.getElementById('bonIn').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;const cid=e.target.dataset.c;const isImg=f.type.startsWith('image/');
  let data=null;if(isImg){try{data=await compress(f,2000,.85)}catch(err){}}
  if(!isImg&&f.size>10*1024*1024){toast('Fichier trop lourd (10 Mo maximum)');return}
  S.pendingBon={name:f.name,data,file:f};openModal('Bon de livraison / d\'enlèvement',`${data?`<img src="${data}" style="width:100%;max-height:240px;object-fit:contain;border-radius:12px;background:#F4F6F1">`:`<div class="bonrow"><span class="bi">${ic('receipt')}</span><b>${esc(f.name)}</b></div>`}
  <label class="f">Type de bon</label><div class="socsw" style="margin-top:0" id="bon_sw"><button data-a="boncat" data-v="Livraison" class="on">Livraison fournisseur</button><button data-a="boncat" data-v="Enlèvement">Enlèvement</button></div><input type="hidden" id="bon_cat" value="Livraison">
  <label class="f">Fournisseur / contenu</label><input class="in" id="bon_nom" placeholder="ex. Pépinière — 24 arbustes">
  <div class="note-info">Une seule photo par chantier et par jour suffit : toute l'équipe et le bureau la voient.</div>
  <div class="foot"><button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="bonsave" data-c="${cid}">Enregistrer</button></div>`)});
}
window.addEventListener('online',()=>{S.offline=false;render();refresh(true)});
window.addEventListener('offline',()=>{S.offline=true;render()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Date.now()-S.lastLoad>30000&&canAutoRefresh())refresh(true)});
const canAutoRefresh=()=>!S.modal&&!S.bcd&&!S.busy&&!(document.activeElement&&['TEXTAREA','INPUT','SELECT'].includes(document.activeElement.tagName));
setInterval(()=>{if(!canAutoRefresh())return;
 if(nowDate()!==TODAY||Date.now()-S.lastLoad>(S.mode==='admin'?60000:120000))refresh(true);else render()},30000);

/* ======== DÉMARRAGE ======== */
async function route(){
 S.modal=null;
 let me=null;
 try{me=await API.whoami()}catch(e){console.warn(e)}
 S.me=me;
 try{
  if(me&&me.admin){S.mode='admin';S.busy='quiet';await loadData();S.busy=null;render();return}
  if(me&&me.ouvrier){S.mode='worker';S.user=me.ouvrier.id;S.busy='quiet';await loadData();S.busy=null;render();return}
  if(me&&!me.anonyme&&me.email){S.mode='claim';render();return}
 }catch(e){S.busy=null;toast(errMsg(e))}
 S.mode='login';S.loginErr='';
 try{S.loginList=await API.listeConnexion()}catch(e){S.loginErr=errMsg(e);S.loginList=[]}
 render();
}
async function boot(){
 initInputs();
 if(!API.configured()){S.mode='setup';render();return}
 render();
 try{await API.init()}catch(e){S.mode='login';S.loginErr=errMsg(e);render();return}
 API.onRecovery(()=>{S.mode='recovery';render()});
 await route();
 if(location.hash.includes('type=recovery'))S.mode='recovery',render();
}

boot();

function bcAutoClient(){const d=S.bcd;if(!d||d.client||!d.chantier)return;const c=chan(+d.chantier);if(!c||!c.client)return;const k=c.client.trim().toLowerCase();const m=D.clients.find(x=>x.nom.trim().toLowerCase()===k);if(m){d.client=String(m.id);if(d.err)d.err=d.err.filter(x=>x!=='client')}}
/* ======== CARTE FOURNISSEURS (version de test) ======== */
const FCAT={carriere:'Carrière',recyclage:'Recyclage / décharge',materiaux:'Matériaux',pepiniere:'Pépinière',bois:'Bois / copeaux',location:'Location de matériel',garage:'Garage / pneus',autre:'Autre'};
const FCOL={client:'#1F8A4C',non:'#E8833A',ref:'#2563EB',ch:'#7B857F'};
let MAP=null,MAPEL=null,LAYER=null,MAPKEY='';
const kmBetween=(a,b)=>{const R=6371,r=x=>x*Math.PI/180,dLa=r(b.lat-a.lat),dLo=r(b.lng-a.lng);const h=Math.sin(dLa/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const fmtKm=k=>k<1?Math.round(k*1000)+' m':(k<10?k.toFixed(1).replace('.',','):Math.round(k))+' km';
function cRef(){
 if(!S.cref){const op=!isAdmin()&&S.user?openOf(S.user):null;const c=op&&op.chantier?chan(op.chantier):null;S.cref=c&&c.lat!=null?String(c.id):'gps'}
 if(S.cref==='gps')return S.gps?{lat:S.gps.lat,lng:S.gps.lng,l:'Ma position'}:null;
 const c=chan(+S.cref);return c&&c.lat!=null?{lat:c.lat,lng:c.lng,l:c.nom}:null;
}
function fList(){
 const ref=cRef(),f=S.cf||'all',cat=S.ccat||'';
 return (S.fourn||[]).filter(x=>(f==='all'||(f==='client'?x.client:!x.client))&&(!cat||x.categorie===cat))
  .map(x=>({...x,km:ref&&x.lat!=null?kmBetween(ref,x):null})).sort((a,b)=>(a.km??1e9)-(b.km??1e9)||a.nom.localeCompare(b.nom));
}
function carteBody(admin){
 const ref=cRef(),list=fList();
 const chs=D.chantiers.filter(c=>c.statut==='ec'&&c.lat!=null).sort((a,b)=>a.nom.localeCompare(b.nom));
 const chip=(k,v,l)=>`<button data-a="cset" data-k="${k}" data-v="${v}" class="${(S[k]||(k==='cf'?'all':''))===v?'on':''}">${l}</button>`;
 return `<div class="cbar"><label class="f" style="margin:0">Je cherche autour de</label>
 <select class="in" data-csel="cref"><option value="gps" ${S.cref==='gps'?'selected':''}>Ma position actuelle</option>${chs.map(c=>`<option value="${c.id}" ${S.cref===String(c.id)?'selected':''}>Chantier · ${esc(c.nom)}</option>`).join('')}</select></div>
 ${S.cref==='gps'&&!S.gps?`<div class="note-info">${S.gpsErr?'Position introuvable. Autorise la localisation ou choisis un chantier dans la liste.':'Recherche de ta position…'}</div>`:''}
 <div class="clegend"><span><i style="background:${FCOL.client}"></i>Nous sommes clients</span><span><i style="background:${FCOL.non}"></i>Pas encore clients</span><span><i style="background:${FCOL.ref}"></i>${ref?esc(ref.l):'Point de départ'}</span></div>
 <div id="mapslot" class="${admin?'big':''}"></div>
 <div class="chipsel">${chip('cf','all','Tous')}${chip('cf','client','Clients')}${chip('cf','non','Pas clients')}</div>
 <div class="chipsel">${chip('ccat','','Toutes catégories')}${Object.entries(FCAT).map(([k,l])=>chip('ccat',k,l)).join('')}</div>
 ${admin?`<button class="btn prim mt12" data-a="fform">${ic('plus','sm')} Ajouter un fournisseur</button>`:''}
 <div class="sect">${list.length} fournisseur(s)${ref?' · du plus proche au plus loin':''}</div>
 ${S.fourn==null?'<div class="empty">Chargement…</div>':list.length?list.map(x=>fCard(x,ref,admin)).join(''):'<div class="card empty">Aucun fournisseur pour ce filtre.</div>'}
 <p class="muted" style="font-size:12px">Distances à vol d'oiseau. Version de test : ces données ne sont pas encore dans l'application officielle.</p>`;
}
function fCard(x,ref,admin){
 const dir=x.lat!=null?`https://www.google.com/maps/dir/?api=1${ref?`&origin=${ref.lat},${ref.lng}`:''}&destination=${x.lat},${x.lng}`:'';
 return `<div class="card fcard"><div class="fhead"><i class="fdot" style="background:${x.client?FCOL.client:FCOL.non}"></i><div style="flex:1"><b>${esc(x.nom)}</b><div class="muted" style="font-size:13px">${esc(FCAT[x.categorie]||'Autre')} · ${x.client?'<b style="color:'+FCOL.client+'">Client</b>':'<b style="color:'+FCOL.non+'">Pas client</b>'}</div></div><div class="fkm">${x.km!=null?fmtKm(x.km):(x.lat==null?'<span class="muted" style="font-size:12px">adresse à vérifier</span>':'')}</div></div>
 <div class="muted" style="font-size:13px;margin-top:4px">${esc([x.adresse,x.ville].filter(Boolean).join(', '))}${x.tel?` · ${esc(x.tel)}`:''}</div>${x.note?`<div style="font-size:13px;margin-top:4px">${esc(x.note)}</div>`:''}
 <div class="flex mt8">${dir?`<a class="btn sm ghost" href="${dir}" target="_blank" rel="noopener">${ic('nav','sm')} Itinéraire</a>`:''}${x.lat!=null?`<button class="btn sm ghost" data-a="cfocus" data-id="${x.id}">${ic('pin','sm')} Voir sur la carte</button>`:''}${x.tel?`<a class="btn sm ghost" href="tel:${esc(x.tel.replace(/\s/g,''))}">Appeler</a>`:''}${admin?`<button class="btn sm ghost" data-a="fform" data-id="${x.id}">${ic('edit','sm')} Modifier</button>`:''}</div></div>`;
}
function wCarte(){return `${whead('Fournisseurs proches')}<div class="wbody" style="margin-top:-20px"><div class="card">${carteBody(false)}</div></div>`}
function aCarte(){return `<div class="mhead"><div><h1>Carte des fournisseurs</h1><div class="sub" style="text-transform:none">Version de test · visible seulement sur la page de test</div></div></div>${carteBody(true)}`}
function drawMap(){
 if(!LAYER)return;const ref=cRef();const list=fList();
 const key=(ref?ref.lat+','+ref.lng:'')+'|'+list.map(x=>x.id).join(',');
 LAYER.clearLayers();
 D.chantiers.filter(c=>c.statut==='ec'&&c.lat!=null).forEach(c=>L.circleMarker([c.lat,c.lng],{radius:5,color:'#fff',weight:2,fillColor:FCOL.ch,fillOpacity:1}).bindPopup('<b>'+esc(c.nom)+'</b><br>Chantier').addTo(LAYER));
 list.filter(x=>x.lat!=null).forEach(x=>{const m=L.circleMarker([x.lat,x.lng],{radius:10,color:'#fff',weight:3,fillColor:x.client?FCOL.client:FCOL.non,fillOpacity:1});
  const dir=`https://www.google.com/maps/dir/?api=1${ref?`&origin=${ref.lat},${ref.lng}`:''}&destination=${x.lat},${x.lng}`;
  m.bindPopup(`<b>${esc(x.nom)}</b><br>${esc(FCAT[x.categorie]||'')} · ${x.client?'Client':'Pas client'}${x.km!=null?'<br>'+fmtKm(x.km):''}<br><a href="${dir}" target="_blank" rel="noopener">Itinéraire</a>`);m._fid=x.id;m.addTo(LAYER)});
 if(ref)L.circleMarker([ref.lat,ref.lng],{radius:9,color:'#fff',weight:3,fillColor:FCOL.ref,fillOpacity:1}).bindPopup(esc(ref.l)).addTo(LAYER);
 if(key!==MAPKEY){MAPKEY=key;const pts=[];if(ref)pts.push([ref.lat,ref.lng]);
  const near=list.filter(x=>x.lat!=null).slice(0,ref?5:50);near.forEach(x=>pts.push([x.lat,x.lng]));
  if(pts.length>1)MAP.fitBounds(pts,{padding:[30,30],maxZoom:13});else if(pts.length)MAP.setView(pts[0],12);else MAP.setView([50.58,5.75],10)}
}
function mountMap(){
 const slot=document.getElementById('mapslot');if(!slot)return;
 if(!window.L){slot.innerHTML='<div class="empty" style="padding:20px">Carte indisponible (pas de connexion).</div>';return}
 if(!MAPEL){MAPEL=document.createElement('div');MAPEL.style.cssText='width:100%;height:100%'}
 slot.appendChild(MAPEL);
 if(!MAP){MAP=L.map(MAPEL);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(MAP);LAYER=L.layerGroup().addTo(MAP);MAP.setView([50.58,5.75],10)}
 setTimeout(()=>{MAP.invalidateSize();drawMap()},0);
}
async function carteLoad(){
 if(S.floading)return;S.floading=true;
 try{S.fourn=await API.fournisseurs()}catch(e){S.fourn=[];toast('Fournisseurs : '+(e.message||e))}
 MAPKEY='';_render0();mountMap();
 if(!S.gps){const p=await getPos();if(p)S.gps=p;else S.gpsErr=true}
 S.floading=false;MAPKEY='';render();
}
const _render0=render;
render=function(){_render0();const on=(isAdmin()&&S.av==='carte')||(!isAdmin()&&S.mode!=='login'&&S.wv==='carte'&&!S.wch);
 if(on){if(S.fourn==null||(!S.gps&&!S.gpsErr))carteLoad();mountMap()}};
Object.assign(A,{
 cset:d=>{S[d.k]=d.v;render()},
 cfocus:d=>{const x=(S.fourn||[]).find(f=>f.id===+d.id);if(!x||!MAP)return;window.scrollTo({top:0,behavior:'smooth'});MAP.setView([x.lat,x.lng],14);LAYER.eachLayer(m=>{if(m._fid===x.id)m.openPopup()})},
 fform:d=>{const x=d&&d.id?(S.fourn||[]).find(f=>f.id===+d.id):{nom:'',categorie:'materiaux',adresse:'',ville:'',tel:'',client:false,note:''};
  openModal(d&&d.id?'Modifier le fournisseur':'Nouveau fournisseur',`<label class="f">Nom</label><input class="in" id="fo_nom" value="${esc(x.nom)}" placeholder="ex. Carrières de Retinne">
  <label class="f">Catégorie</label><select class="in" id="fo_cat">${Object.entries(FCAT).map(([k,l])=>`<option value="${k}" ${x.categorie===k?'selected':''}>${l}</option>`).join('')}</select>
  <label class="f">Adresse</label><input class="in" id="fo_adr" value="${esc(x.adresse)}" placeholder="rue et numéro">
  <label class="f">Code postal + commune</label><input class="in" id="fo_vil" value="${esc(x.ville)}" placeholder="ex. 4671 Blegny">
  <label class="f">Téléphone</label><input class="in" id="fo_tel" type="tel" value="${esc(x.tel)}">
  <label class="chk mt12"><input type="checkbox" id="fo_cli" ${x.client?'checked':''}> Nous sommes clients chez ce fournisseur</label>
  <label class="f">Remarque (ex. horaires, matières)</label><input class="in" id="fo_note" value="${esc(x.note)}">
  <div class="foot">${d&&d.id?`<button class="btn ghost" style="color:var(--red);margin-right:auto" data-a="fdel" data-id="${d.id}">Supprimer</button>`:''}<button class="btn ghost" data-a="mclose">Annuler</button><button class="btn prim" data-a="fsave" data-id="${d&&d.id||''}">Enregistrer</button></div>`)},
 fsave:d=>{const g=id=>document.getElementById(id).value.trim();if(!g('fo_nom')){document.getElementById('fo_nom').style.borderColor='var(--red)';return}
  const x={id:d.id?+d.id:null,nom:g('fo_nom'),categorie:g('fo_cat'),adresse:g('fo_adr'),ville:g('fo_vil'),tel:g('fo_tel'),note:g('fo_note'),client:document.getElementById('fo_cli').checked};
  run(async()=>{const r=await API.saveFournisseur(x);S.fourn=(S.fourn||[]).filter(f=>f.id!==r.id).concat([r]);S.modal=null;MAPKEY='';toast(r.lat==null?'Enregistré, mais adresse introuvable sur la carte : vérifie-la':'Fournisseur enregistré')})},
 fdel:d=>run(async()=>{await API.deleteFournisseur(+d.id);S.fourn=S.fourn.filter(f=>f.id!==+d.id);S.modal=null;MAPKEY='';toast('Fournisseur supprimé')}),
});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.csel==='cref'){S.cref=e.target.value;MAPKEY='';render()}});
