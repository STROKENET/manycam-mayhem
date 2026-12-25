// ==UserScript==
// @name         ManyCam Mayhem: Chaturbate + Top Camsites for Power Users
// @namespace    http://tampermonkey.net/
// @author       STROKENET
// @version      8.2
// @description  Chaturbate + top camsites for power users. Multicam viewer, highlight notifications, recorder, DVR rewind, 96 toggleable features — Stream intelligence (9): auto-revive, dead-air + idle recycling, highlight alerts, latency badges, bandwidth governor, auto-quality, duplicate + co-stream detection; Layout & viewing (12): focus mode, saved layouts, PiP, keyboard director, hover audio, blur, ambient glow, zoom lens, slow-mo, session restore, stealth, panic key; Discovery (9): fill-by-tag, new-face filter, schedule memory, cross-reference, rising radar, follow suggestions, prune, chat keywords, tip-goal badge; Recording (4): scheduled record, clip stitcher, screenshot burst, highlight export; Audio/chat/captions (4): audio mixer, speech captions, chat ticker, token tracker; Power user (7): hotkey macros, export/import, stats, phone remote, OBS bridge, multi-angle sync, browser notifications; Competitor catch-up (14): notes, blocklist, hover preview, snapshot, speed, chat translation, DVR rewind, segmented record, card size/sort, info badges, full-page video, bio peek, other-site links, CDN badge; GUI & theme (17): density, theater, sticky mini-player, full-width, font scale, accent, card pills, skeleton, focus ring, chat colors, reduced clutter, cursors, UI sounds, transitions, sidebar tools, personalized tags, tour; Navigation & discovery (10): infinite scroll, sticky filters, sort, seen dimming, watchlist row, recently-offline, command palette, global hotkeys, room surf, update checker; Room page (6): chat spam shield, tip-menu parser, goal ring, bio cleanup, private price, room health; Session & multicam viewer extras (4): session timer, bandwidth meter, snap presets, empty-state starter.
// @match        *://*.chaturbate.com/*
// @match        *://*.stripchat.com/*
// @match        *://*.bongacams.com/*
// @match        *://*.camsoda.com/*
// @match        *://*.myfreecams.com/*
// @match        *://*.livejasmin.com/*
// @match        *://*.xhamsterlive.com/*
// @match        *://*.streamate.com/*
// @match        *://*.flirt4free.com/*
// @match        *://*.imlive.com/*
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      *
// @run-at       document-idle
// ==/UserScript==
/*jshint esversion:11, -W117, -W098, -W014, -W033, -W030, -W047, -W058 */
(function(){
'use strict';
const settings=Object.assign({maxStreams:6,gridCols:3,bufferSeconds:60,cardSize:100,segmentMinutes:20},
  (()=>{try{return GM_getValue('cb_settings')||{}}catch{return{}}})());
const save=()=>{try{GM_setValue('cb_settings',settings)}catch{}};
let queue=[]; try{queue=GM_getValue('cb_mv_queue')||[]}catch{}
const persistQueue=()=>{try{GM_setValue('cb_mv_queue',queue)}catch{}};
queue=queue.map(q=>String(q).includes(':')?q:'chaturbate:'+q);
let collections={}; try{collections=GM_getValue('cb_mv_collections')||{}}catch{}
const persistCollections=()=>{try{GM_setValue('cb_mv_collections',collections)}catch{}};
let zoom=1,panX=0,panY=0,zoomVideo=null;
GM_addStyle(`
 .cb-btn{background:#f47321!important;color:#fff!important;border:0!important;padding:6px 8px!important;cursor:pointer!important;font:bold 11px sans-serif!important;border-radius:5px!important}.cb-btn:nth-child(2){background:#e91e63!important}.cb-btn:nth-child(3){background:#009688!important}.cb-btn:nth-child(4){background:#7b1fa2!important}.cb-btn:nth-child(5){background:#333!important}
 .cb-btn.rec{background:#f00!important;color:#fff!important}
 .cb-menu{position:fixed;background:#222;border:1px solid #555;border-radius:4px;z-index:2147483647;min-width:190px;padding:4px 0;font:13px sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.5)}
 .cb-menu div{padding:6px 12px;color:#fff;cursor:pointer}.cb-menu div:hover{background:#444}
 .cb-panel{position:fixed;right:14px;bottom:40px;z-index:2147483647;background:#1c1c1c;color:#fff;border:1px solid #555;border-radius:6px;padding:10px;font:13px sans-serif;min-width:240px}
 .cb-panel button,.cb-panel input{width:100%;margin:4px 0;padding:6px;box-sizing:border-box}
 .cb-add{position:absolute;bottom:6px;right:6px;z-index:50;opacity:0}
 *:hover>.cb-add{opacity:1}
 #cb-dock{background:#141419;color:#fff;border:1px solid #f47321;border-radius:12px;padding:12px;
  font:13px/1.45 system-ui,Segoe UI,Arial,sans-serif;width:100%;box-sizing:border-box;margin:8px 0}
 #cb-dock.cb-floating{position:fixed;right:10px;bottom:10px;width:250px;z-index:2147483646;
  max-height:88vh;overflow:auto;box-shadow:0 12px 40px rgba(0,0,0,0.65)}
 #cb-dock h4{margin:0 0 8px;font-size:14px} #cb-dock h4 span{color:#ffb27a;font-size:11px;letter-spacing:0.08em}
 #cb-dock select,#cb-dock input{width:100%;box-sizing:border-box;margin:4px 0;padding:8px;border-radius:8px;
  border:1px solid #555;background:#1e1e26;color:#fff;font-size:13px}
 #cb-taglist{max-height:220px;overflow-y:auto;display:flex;flex-wrap:wrap;gap:5px;padding:6px 2px;
  scrollbar-width:thin}
 .cb-tagchip{background:#26262f;color:#eee;border:1px solid #444;border-radius:20px;padding:3px 10px;
  cursor:pointer;font-size:12px} .cb-tagchip:hover{border-color:#f47321}
 .cb-tagchip.cb-foryou{background:linear-gradient(90deg,#f47321,#e91e63);color:#fff;border-color:transparent;font-weight:700}
 #cb-bar{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
 #cb-dock .cb-restore{background:transparent;color:#ffb27a;border:1px solid #555;border-radius:8px;
  width:100%;padding:6px;margin-top:8px;cursor:pointer;font-size:12px}
`);
const notify=m=>{const n=document.createElement('div');n.textContent=m;
 Object.assign(n.style,{position:'fixed',bottom:'20px',left:'50%',transform:'translateX(-50%)',background:'#333',color:'#fff',padding:'8px 14px',borderRadius:'5px',zIndex:2147483647,font:'13px sans-serif'});
 document.body.appendChild(n);setTimeout(()=>n.remove(),2400);};
// ===== v7 FEATURE REGISTRY (all 45 suggested features, toggleable) =====
// d=1 default ON (safe), d=0 default OFF. ob=1 obtrusive -> badged, always default OFF.
const FEATURE_GROUPS=[
 ['📡 Stream intelligence',[
  ['autoRevive','Auto-revive favorites','Watchlist performers join MULTICAM VIEWER automatically when they go live.',0,1],
  ['deadAir','Dead-air detector','Frozen/silent slot swaps in next live watchlist performer.',0,1],
  ['highlights','Highlight markers + alerts','Motion/audio spikes marked; browser notification when it is really going down.',0,1],
  ['latencyBadge','Latency + bitrate badges','Each MULTICAM VIEWER slot shows seconds behind live and quality.',0,0],
  ['bandwidthGov','Bandwidth governor','Background slots capped low quality; hovered/focused gets full.',0,1],
  ['idleRecycler','Idle slot recycler','Frozen-frame (away) slots refresh, then swap if still dead.',0,1],
  ['autoQualitySize','Auto-quality by slot size','Small slot = low res, big slot = high res, follows resizing.',0,0],
  ['duplicateGuard','Duplicate performer guard','Warns on near-identical usernames already in MULTICAM VIEWER.',0,0],
  ['coStream','Co-stream detector','Badges slots with near-identical titles/tags as same show. Best effort.',0,0],
 ]],
 ['🖥 Layout & viewing',[
  ['focusMode','Focus mode','Click a slot shield with F held / menu: grows to ~70%, others shrink.',0,0],
  ['savedLayouts','Saved layouts','Collections also save slot sizes, order and mute states.',1,0],
  ['pipMV','Picture-in-picture MULTICAM VIEWER','Whole grid into one floating PiP window (MULTICAM VIEWER GUI button).',0,1],
  ['keyboardDirector','Keyboard director','MULTICAM VIEWER: 1-9 focus, M solo-mute, R record focused, arrows swap slots.',0,0],
  ['hoverAudio','Hover preview audio','Hover a slot 1s to hear only it; move away to re-mute.',0,1],
  ['blurHover','Blur until hover','Slots blurred until hovered. Shoulder-surf protection.',0,1],
  ['ambient','Ambient glow','MULTICAM VIEWER background glows with focused slot average color.',0,1],
  ['zoomLens','Slot zoom lens','Hold Z and hover a slot for magnified crop following mouse.',0,0],
  ['slowMo','Slow-mo replay','Replay last recorded buffer clip at 0.25x in a player overlay.',0,0],
  ['sessionRestore','Session restore','MULTICAM VIEWER slots/sizes/mutes/scroll restored automatically on reopen.',1,0],
  ['stealth','Stealth mode','MULTICAM VIEWER window title disguised as "Dashboard".',0,1],
  ['panicKey','Panic key','Press ` (backtick): mute all, blur MULTICAM VIEWER, retitle window instantly.',0,1],
 ]],
 ['🔎 Discovery',[
  ['similarFill','Similar / fill grid by tag','Fill MULTICAM VIEWER from live rooms matching a tag you enter. Best effort scrape.',0,0],
  ['newFace','New-face filter','Hide front-page rooms seen/added in last 7 days.',0,1],
  ['scheduleMemory','Schedule memory','Learns when favorites go live; shown in Features panel.',0,0],
  ['crossRef','Username cross-reference','Slot badges link same handle search on OF/Fansly/X/IG. Links only, not verified.',0,0],
  ['risingRadar','Rising rooms radar','Tracks front-page viewer counts, lists fastest-rising rooms.',0,0],
  ['followSuggest','Follow-graph suggestions','Suggests rooms from tags/links on current room page. Best effort.',0,0],
  ['offlinePrune','Offline collection prune','Flag collection performers not seen live in 30 days; prune button.',0,0],
  ['chatKeyword','Chat keyword watch','Ping + notification when chosen words appear in room chat.',0,1],
  ['tipGoal','Tip-goal badge','Best-effort parse of room goal text into a badge.',0,0],
 ]],
 ['⏺ Recording',[
  ['scheduledRecord','Scheduled record when live','Watchlist performer goes live -> open room and auto-record.',0,1],
  ['clipStitcher','Clip stitcher','Lists saved buffer clips from session; exports stitch manifest. Browsers cannot merge webm natively.',0,0],
  ['screenshotBurst','Screenshot burst','Hotkey/button grabs every MULTICAM VIEWER slot into one contact sheet.',0,0],
  ['highlightExport','Highlight export','Export highlight timestamps list as text file.',0,0],
 ]],
 ['🎛 Audio, chat & captions',[
  ['audioMixer','Audio mixer board','Per-slot volume sliders + solo/mute + master in MULTICAM VIEWER GUI.',0,0],
  ['captions','Speech captions','Browser speech recognition captions for focused slot. Mic/Chrome dependent, best effort.',0,1],
  ['chatOverlay','Chat overlay ticker','Translucent chat ticker over MULTICAM VIEWER slot. Needs room chat data; best effort.',0,1],
  ['tokenTracker','Token spend tracker','Best-effort parse of token balance/spend text on page.',0,0],
 ]],
 ['⚙ Power user',[
  ['hotkeyMacros','Hotkey macros','Shift+1..3 run saved action sequences you define as text.',0,0],
  ['exportImport','Export / import collections','Collections + settings as JSON file, share between machines.',1,0],
  ['statsDash','Stats dashboard','Local watch time, adds, records, highlights. Nothing leaves browser.',0,0],
  ['remoteControl','Phone remote control','Shows control codes; true LAN remote needs a local server, so this is a limited in-page remote panel.',0,1],
  ['obsBridge','OBS bridge','Copies MULTICAM VIEWER layout JSON + instructions for OBS browser source. MULTICAM VIEWER is a popup, not a hosted URL.',0,0],
  ['multiAngleSync','Multi-angle sync','Aligns duplicate slots playback offset to live edge together.',0,0],
  ['notifications','Browser notifications','Master switch for highlight/keyword/live alerts. Permission asked on enable.',0,1],
 ]],
 ['🏆 Competitor catch-up (v7.3)',[
  ['performerNotes','Per-performer notes','Your private note badge on thumbnails; edit via right-click. Stored locally only.',0,0],
  ['blocklist','Blocklist / hide rooms','Hide rooms you never want to see; manage/unhide in Features actions.',0,0],
  ['hoverPreview','Hover live preview','Hover a thumbnail ~0.6s for muted live preview. Uses bandwidth.',0,1],
  ['snapshot','Snapshot button','Save current player frame as PNG; also per-slot 📷 in MULTICAM VIEWER.',0,0],
  ['playbackSpeed','Playback speed control','Cycle 0.5x-2x on player / MULTICAM VIEWER slots. Live edge will drift at slow speeds.',0,0],
  ['chatTranslate','Chat translation','Best-effort auto-translate chat lines to English (free MyMemory API, rate-limited).',0,1],
  ['dvrRewind','DVR rewind (buffer)','Seekable replay of your rolling buffer. Only what you buffered, not server DVR.',0,1],
  ['segmentedRecord','Segmented auto-save recording','Auto-save + restart recording every N minutes (Settings). Crash-safe chunks.',0,1],
  ['cardSizeSort','Card size + sort by viewers','Slider for thumbnail card size; sort front page by viewer count.',0,0],
  ['infoBadges','Age / location / price badges','Best-effort badges parsed from card text when the site shows it.',0,0],
  ['fullPageVideo','Full-page video','Player fills the whole page (Esc exits). Bigger than theater, not fullscreen.',0,1],
  ['bioPeek','Bio peek','Read a performer bio panel without entering the room/chat.',0,0],
  ['otherSiteLinks','Other-site search links','Search same handle on Stripchat / Camsoda / BongaCams. Links only.',0,0],
  ['cdnBadge','CDN / host badge','Shows which CDN edge host is serving the current stream.',0,0],
 ]],
 ['🎨 GUI & theme (v8)',[
  ['density','Density: compact / comfortable','Toggle in Features actions. Compact fits more rooms; comfortable adds breathing room.',0,0],
  ['theater','Theater room layout','Player max-width, chat as collapsible sidebar feel.',0,1],
  ['stickyMini','Sticky mini-player','Scroll room page: player shrinks to corner and follows.',0,1],
  ['fullWidth','Hide sidebar / full-width','Reclaim horizontal space for the room grid.',0,1],
  ['fontScale','Font-size slider','UI/chat scale via Features actions (80-140%).',0,0],
  ['accent','Accent color picker','Orange / pink / teal / purple accent via Features actions.',0,0],
  ['cardPills','Card info overlay pills','Viewer/HD/tag pills overlaid on thumbnails.',0,0],
  ['skeleton','Skeleton loading shimmer','Shimmer placeholders while thumbnails load.',0,0],
  ['focusRing','Keyboard focus ring','Visible focus outline for keyboard navigation.',0,0],
  ['chatColors','Chat username colors + tip glow','Colored usernames; big tips glow gold.',0,0],
  ['reducedClutter','Reduced clutter mode','Hide counts/tags/social noise; video + chat only.',0,1],
  ['cursorStates','Cursor states','Grab/zoom/record cursor feedback.',0,0],
  ['uiSounds','UI sound pack','Soft clicks/pings. Volume in Features actions.',0,1],
  ['transitions','Animated transitions','Panels/slots slide and fade instead of popping.',0,0],
  ['sidebarTools','Sidebar tools (replace tags section)','Tools live in the right tags-sidebar void instead of overlaying thumbnails/player. Off restores the site tags section + floating bar.',1,0],
  ['personalizedTags','Personalized tags (For you)','Tags from your Discover/suggested accounts highlighted first in the tags dropdown. Dynamic per user, cached 6h, best-effort scrape.',1,0],
  ['onboarding','Onboarding tour','First-run 4-step tour, on by default once. Replay in Features actions.',1,0],
 ]],
 ['🧭 Navigation & discovery (v8)',[
  ['infiniteScroll','Infinite scroll','Front page loads next pages as you scroll. No pagination clicks.',0,1],
  ['stickyFilters','Sticky filter presets','Filter bar pinned top; presets saved locally.',0,0],
  ['sortRooms','Sort rooms client-side','Sort visible cards: viewers / name / seen. Features actions.',0,0],
  ['seenDim','Seen-room dimming','Rooms visited this session dimmed; fresh rooms pop.',0,0],
  ['watchlistRow','Watchlist live row','Favorites live now pinned atop front page.',0,0],
  ['recentOffline','Recently-offline favorites','Favorites seen live recently but not now, with notify hint.',0,0],
  ['commandPalette','Command palette (Ctrl+K)','Type performer/feature/action and jump.',0,0],
  ['globalHotkeys','Global hotkeys','M mute, F fullscreen, arrows next/prev room, / search. Ignores typing.',0,1],
  ['roomSurf','Next-room surf','Arrow keys hop live rooms, next preloaded.',0,1],
  ['updateChecker','Update checker','Checks GreasyFork version (set URL constant) and toasts if newer.',0,0],
 ]],
 ['💬 Room page (v8)',[
  ['chatShield','Chat spam shield','Collapse repeated messages and caps walls.',0,0],
  ['tipMenu','Tip-menu parser','Room tip menu as clean table overlay.',0,0],
  ['goalRing','Goal progress ring','Circular goal progress badge on player. Best-effort parse.',0,0],
  ['bioCleanup','Bio cleanup','Social links as icon buttons; long bio collapsed.',0,0],
  ['privatePrice','Private price badge','Private/spy rates badge when site exposes them.',0,0],
  ['roomHealth','Room health traffic light','Bitrate/fps/latency dot on player.',0,0],
 ]],
 ['⏱ Session & MULTICAM VIEWER extras (v8)',[
  ['sessionTimer','Session timer + break reminder','Gentle nudge after set hours. Features actions set interval.',0,1],
  ['bandwidthMeter','Bandwidth meter','Session data estimate in bar (resource timing).',0,0],
  ['mvSnap','MULTICAM VIEWER snap presets','Snap MULTICAM VIEWER popup left/right/ultrawide strip. Features actions.',0,0],
  ['mvEmpty','MULTICAM VIEWER empty-state starter','Helpful starter panel instead of black void when MULTICAM VIEWER empty.',0,0],
 ]],
];
const FEAT_DEFAULTS={}; FEATURE_GROUPS.forEach(([,items])=>items.forEach(([k,,,d])=>FEAT_DEFAULTS[k]=!!d));
let features=Object.assign({},FEAT_DEFAULTS);
try{Object.assign(features,GM_getValue('cb_features')||{})}catch{}
const persistFeatures=()=>{try{GM_setValue('cb_features',features)}catch{}};
const feat=k=>!!features[k];
let watchlist=[]; try{watchlist=GM_getValue('cb_watchlist')||[]}catch{}
const persistWatch=()=>{try{GM_setValue('cb_watchlist',watchlist)}catch{}};
let seenRooms={}; try{seenRooms=GM_getValue('cb_seen')||{}}catch{}
let liveHistory={}; try{liveHistory=GM_getValue('cb_live_hist')||{}}catch{}
let stats={watchSec:0,adds:0,records:0,highlights:0};
try{Object.assign(stats,GM_getValue('cb_stats')||{})}catch{}
const persistStats=()=>{try{GM_setValue('cb_stats',stats)}catch{}};
let clipLog=[]; try{clipLog=GM_getValue('cb_clips')||[]}catch{}
function browserNotify(title,body){
 if(!feat('notifications')&&!feat('highlights')&&!feat('chatKeyword'))return;
 try{
  if(Notification.permission==='granted') new Notification(title,{body});
  else if(Notification.permission!=='denied') Notification.requestPermission();
 }catch{}
 notify(title+(body?': '+body:''));
}
// ===== Support / affiliate =====
// Paste YOUR Chaturbate affiliate link here (chaturbate.com/affiliates -> create link code).
// Leave empty and no support button shows. Transparent, optional, never hijacks site links.
const AFFILIATE_LINK='https://chaturbate.com/in/?tour=LQps&campaign=hXDFK&track=manycam-mayhem&room=unfortunatelydayruiner'; // e.g. 'https://chaturbate.com/in/?tour=XXXX&campaign=YYYY&track=userscript'
const SUPPORT_TEXT='Free script, no paid tier. Performers do the work and deserve more of what they earn. Platform profits from fetishized exploitation, cuts first, I take a smaller cut and know it. No account and intended to join? Link costs nothing extra. Have one? Ignore it. Tip performers directly, respect their boundaries.';
// ===== Elegant Features panel =====
GM_addStyle(`
 #cb-features{position:fixed;right:14px;bottom:56px;width:min(430px,94vw);max-height:82vh;z-index:2147483647;
  background:#171717;color:#eee;border:1px solid #f47321;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,0.65);
  font:13px/1.35 -apple-system,Segoe UI,sans-serif;display:flex;flex-direction:column;overflow:hidden}
 #cb-features header{padding:14px 16px 10px;background:linear-gradient(135deg,#f47321,#e91e63);color:#fff}
 #cb-features header h3{margin:0;font-size:16px}#cb-features header p{margin:3px 0 0;opacity:0.92;font-size:12px}
 #cb-features .search{padding:10px 14px;border-bottom:1px solid #333}
 #cb-features .search input{width:100%;box-sizing:border-box;background:#222;color:#fff;border:1px solid #444;
  border-radius:8px;padding:9px 11px;outline:none}
 #cb-features .search input:focus{border-color:#f47321}
 #cb-features .body{overflow-y:auto;padding:6px 14px 14px;scrollbar-width:thin}
 #cb-features h4{margin:16px 0 6px;color:#ffb27a;font-size:13px;letter-spacing:0.02em}
 .cb-feat{display:flex;gap:10px;align-items:flex-start;padding:8px;border-radius:9px}
 .cb-feat:hover{background:#222}.cb-feat .txt{flex:1;min-width:0}
 .cb-feat .name{font-weight:600}.cb-feat .desc{color:#aaa;font-size:12px;margin-top:1px}
 .cb-badge{display:inline-block;font-size:10px;font-weight:700;border-radius:20px;padding:1px 7px;margin-left:6px;vertical-align:1px}
 .cb-badge.def{background:#263238;color:#9ad}.cb-badge.ob{background:#4a2c00;color:#ffb74d}
 .cb-switch{position:relative;width:42px;height:23px;flex:0 0 auto;margin-top:2px}
 .cb-switch input{opacity:0;width:0;height:0}
 .cb-switch span{position:absolute;inset:0;background:#444;border-radius:23px;cursor:pointer;transition:0.18s}
 .cb-switch span:before{content:"";position:absolute;width:17px;height:17px;left:3px;top:3px;background:#fff;border-radius:50%;transition:0.18s}
 .cb-switch input:checked+span{background:#f47321}
 .cb-switch input:checked+span:before{transform:translateX(19px)}
 #cb-features .actions{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px;border-top:1px solid #333}
 #cb-features .actions button{background:#2a2a2a;color:#fff;border:1px solid #444;border-radius:8px;
  padding:7px 10px;cursor:pointer;font-size:12px}
 #cb-features .actions button:hover{border-color:#f47321;background:#333}
 #cb-features .note{color:#999;font-size:12px;padding:8px;background:#1e1e1e;border-radius:8px;margin-top:8px;white-space:pre-wrap}
`);
function openFeatures(){
 document.getElementById('cb-features')?.remove();
 const p=document.createElement('div');p.id='cb-features';
 p.innerHTML='<header><h3>🎥 ManyCam Mayhem — ✨ Features</h3><p>Chaturbate-first, top-10 camsites for Power Users. Every option is toggleable. Obtrusive ones are badged and OFF by default.</p></header>'+
  '<div class="search"><input type="search" placeholder="🔎 Search features… (try: record, blur, notify)"></div>'+
  '<div class="body"></div><div class="actions"></div>';
 document.body.appendChild(p);
 const body=p.querySelector('.body'),actions=p.querySelector('.actions');
 const note=document.createElement('div');note.className='note';note.style.display='none';
 const showNote=t=>{note.textContent=t;note.style.display='block';note.scrollIntoView&&note.scrollIntoView({behavior:'smooth'});};
 FEATURE_GROUPS.forEach(([group,items])=>{
  const h=document.createElement('h4');h.textContent=group;h.dataset.group=group;body.appendChild(h);
  items.forEach(([key,label,desc,def,ob])=>{
   const row=document.createElement('label');row.className='cb-feat';
   row.dataset.search=(label+' '+desc+' '+group).toLowerCase();
   row.innerHTML='<div class="txt"><div class="name"></div><div class="desc"></div></div>'+
    '<span class="cb-switch"><input type="checkbox"><span></span></span>';
   const name=row.querySelector('.name');name.textContent=label;
   const badge=document.createElement('span');
   badge.className='cb-badge '+(ob?'ob':'def');
   badge.textContent=ob?'⚠ OFF by default':(def?'default ON':'default OFF');
   name.appendChild(badge);
   row.querySelector('.desc').textContent=desc;
   const input=row.querySelector('input');input.checked=feat(key);
   input.onchange=async()=>{
    features[key]=input.checked;persistFeatures();
    if(input.checked&&(key==='notifications'||key==='highlights'||key==='chatKeyword')){
      try{const perm=await Notification.requestPermission();
        showNote('Browser notifications: '+perm+(perm==='granted'?' — highlight alerts will pop outside the tab.':' — enable in browser site settings to get alerts.'));
      }catch{showNote('Notifications not available in this browser context.');}
    }
    if(key==='newFace')applyNewFace();
    if(window.__cbMV&&!window.__cbMV.closed)
      showNote('Saved. Reopen MULTICAM VIEWER window to apply MULTICAM VIEWER-side feature changes.');
    else notify(label+' '+(input.checked?'ON':'OFF'));
   };
   body.appendChild(row);
  });
 });
 body.appendChild(note);
 const search=p.querySelector('.search input');
 search.oninput=()=>{
  const q=search.value.trim().toLowerCase();
  body.querySelectorAll('.cb-feat').forEach(r=>r.style.display=!q||r.dataset.search.includes(q)?'flex':'none');
  body.querySelectorAll('h4').forEach(h=>{
   let el=h.nextElementSibling,any=false;
   while(el&&el.tagName!=='H4'){if(el.classList.contains('cb-feat')&&el.style.display!=='none')any=true;el=el.nextElementSibling;}
   h.style.display=any?'block':'none';});
 };
 const act=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>fn(showNote);actions.appendChild(b);};
 act('⭐ Watchlist',show=>{const v=prompt('Watchlist usernames, comma separated:',watchlist.join(', '));
   if(v!==null){watchlist=v.split(',').map(x=>x.trim()).filter(Boolean);persistWatch();
     show('Watchlist ('+watchlist.length+'): '+watchlist.join(', ')+'\nAuto-revive / scheduled record use this list.');}});
 act('🧲 Fill grid by tag',async show=>{const tag=prompt('Tag to fill MULTICAM VIEWER with live rooms:');if(!tag)return;
   const slugs=await scrapeRooms('https://chaturbate.com/tag/'+encodeURIComponent(tag)+'/');
   slugs.slice(0,12).forEach(s=>{if(!queue.includes(s))queue.push(s);});persistQueue();
   show('Added '+Math.min(12,slugs.length)+' rooms tagged "'+tag+'". Open MULTICAM VIEWER to view.');});
 act('📈 Rising radar',async show=>{const rows=await risingRooms();
   show(rows.length?rows.map(r=>r.slug+': '+r.viewers+' viewers'+(r.delta?' ('+(r.delta>0?'+':'')+r.delta+')':'')).join('\n')
     :'No viewer counts scraped from this page. Open front page and retry.');});
 act('📊 Stats',show=>show('Watch time: '+Math.round(stats.watchSec/60)+' min\nAdded to MULTICAM VIEWER: '+stats.adds+
   '\nRecordings: '+stats.records+'\nHighlights: '+stats.highlights+
   '\nSchedule memory:\n'+(Object.entries(liveHistory).map(([s,h])=>s+': usually ~'+
     new Date(h.last).toLocaleTimeString([],{hour:'numeric'})+' ('+h.count+'x seen live)').join('\n')||'none yet')));
 act('💾 Export',()=>{downloadText(JSON.stringify({collections,features,watchlist,settings},null,2),'cb-ultimate-export.json');});
 act('📂 Import',show=>{const v=prompt('Paste exported JSON:');if(!v)return;
   try{const d=JSON.parse(v);if(d.collections)collections=d.collections;
     if(d.features)Object.assign(features,d.features);if(d.watchlist)watchlist=d.watchlist;
     persistCollections();persistFeatures();persistWatch();show('Imported. Reopen panel/MV to apply.');}
   catch(e){show('Import failed: '+e.message);}});
 act('🧹 Prune offline',show=>{let removed=0;const cut=Date.now()-30*864e5;
   Object.keys(collections).forEach(name=>{const c=collections[name];
     const slugs=Array.isArray(c)?c:(c.slugs||[]);
     const kept=slugs.filter(s=>!liveHistory[s]||liveHistory[s].last>cut);
     removed+=slugs.length-kept.length;
     collections[name]=Array.isArray(c)?kept:Object.assign({},c,{slugs:kept});});
   persistCollections();show('Pruned '+removed+' performers not seen live in 30 days (unknowns kept).');});
 act('🔗 Cross-ref',()=>{const r=currentRoom();if(r)googleUser(r);else notify('Open a room first');});
 act('📝 Notes',show=>{const n=Object.entries(performerNotes);
   show(n.length?n.map(([k,v])=>k+': '+v).join('\n'):'No notes yet. Right-click a thumbnail → Edit note.');});
 act('🚫 Blocklist',show=>{show(blockedRooms.length?'Blocked: '+blockedRooms.join(', ')+'\nUse Unhide all to clear.':'Blocklist empty. Right-click thumbnail → Block / hide room.');
   });
 act('↩ Unhide all',show=>{blockedRooms=[];persistBlocked();applyCardMods();show('Blocklist cleared.');});
 act('📐 Card size / sort',show=>{openCardTools();show('Card tools opened (bottom panel).');});
 act('📸 Snapshot',()=>snapshotVideo(mainVideo(),currentRoom()||'cb'));
 act('⏩ Speed',show=>show('Playback speed: '+cycleSpeed()+'x'));
 act('⏪ DVR rewind',()=>openDvr());
 act('⛶ Full-page video',()=>toggleFullPage());
 act('👤 Bio peek',()=>bioPeek(currentRoom()));
 act('🎨 Density/Font/Accent',show=>{v8cfg.density=v8cfg.density==='compact'?'comfortable':'compact';
   const f=prompt('Font % (80-140):',v8cfg.font);if(f)v8cfg.font=Math.min(140,Math.max(80,+f||100));
   const a=prompt('Accent: orange/pink/teal/purple',v8cfg.accent);
   v8cfg.accent={orange:'#f47321',pink:'#e91e63',teal:'#009688',purple:'#7b1fa2'}[(a||'').toLowerCase()]||v8cfg.accent;
   persistV8();applyV8();show('Density '+v8cfg.density+', font '+v8cfg.font+'%, accent '+v8cfg.accent);});
 act('🧭 Sort rooms',show=>{const m=prompt('Sort: viewers / name','viewers');if(m)sortVisibleCards(m);});
 act('🧾 Tip menu',()=>showTipMenu());
 act('⌨️ Command palette',()=>commandPalette());
 act('🎓 Replay tour',()=>startTour());
 act('🖥 MULTICAM VIEWER snap',show=>{const w=window.__cbMV;
   if(!w||w.closed)return show('Open MULTICAM VIEWER first.');
   const m=prompt('Snap: left / right / strip','left');
   try{if(m==='right')w.moveTo(screen.availWidth/2,0),w.resizeTo(screen.availWidth/2,screen.availHeight);
    else if(m==='strip')w.moveTo(0,screen.availHeight-320),w.resizeTo(screen.availWidth,320);
    else w.moveTo(0,0),w.resizeTo(screen.availWidth/2,screen.availHeight);
    show('MULTICAM VIEWER snapped '+m);}catch(e){show('Snap blocked by browser: '+e.message);}});
 act('⏱ Break interval',show=>{const h=prompt('Break reminder after hours:',v8cfg.breakHrs);
   if(h)v8cfg.breakHrs=Math.max(0.25,+h||2),persistV8(),show('Break every '+v8cfg.breakHrs+'h');});
 act('🔊 Sound volume',show=>{const v=prompt('UI sound volume 0-100:',Math.round(v8cfg.soundVol*100));
   if(v!==null)v8cfg.soundVol=Math.min(1,Math.max(0,(+v||0)/100)),persistV8(),uiBeep(),show('Volume '+v+'%');});
 act('✕ Close',()=>p.remove());
 if(AFFILIATE_LINK){
  const sup=document.createElement('div');
  sup.style.cssText='padding:10px 14px;border-top:1px solid #333;background:#1b1208;font-size:12px;color:#ccc';
  sup.innerHTML='<b style="color:#ffb27a">❤️ Support development</b><br>'+SUPPORT_TEXT+'<br>'+
   '<a target="_blank" rel="noopener sponsored" style="display:inline-block;margin-top:6px;background:linear-gradient(135deg,#f47321,#e91e63);'+
   'color:#fff;font-weight:700;text-decoration:none;padding:7px 12px;border-radius:8px">Create free account →</a>'+
   '<div style="color:#888;margin-top:5px">Affiliate link — I may earn a commission. Existing users: nothing changes, keep your account.</div>';
  sup.querySelector('a').href=AFFILIATE_LINK;
  p.appendChild(sup);
 }
 search.focus();
}
function downloadText(text,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
async function scrapeRooms(url){
 try{const html=await gmFetch(url);const doc=new DOMParser().parseFromString(html,'text/html');
  const out=new Set();
  doc.querySelectorAll('a[href]').forEach(a=>{const s=slugFromUrl(a.getAttribute('href'));if(s)out.add(s);});
  return [...out];}catch{return[]}
}
let viewerSnapshot={}; try{viewerSnapshot=GM_getValue('cb_viewers')||{}}catch{}
async function risingRooms(){
 const rows=[];
 document.querySelectorAll('a[href]').forEach(a=>{
  const slug=slugFromUrl(a.href);if(!slug)return;
  const card=a.closest('li,div,article')||a.parentElement;
  const m=(card?.textContent||'').match(/([\d,]+(?:\.\d+)?[kK]?)\s*(viewers?|watching)/i);
  if(m&&!rows.some(r=>r.slug===slug))rows.push({slug,viewers:Math.round(parseFloat(m[1].replace(/,/g,''))*(/[kK]$/.test(m[1])?1000:1))});
 });
 rows.forEach(r=>{r.delta=viewerSnapshot[r.slug]!=null?r.viewers-viewerSnapshot[r.slug]:0;
   viewerSnapshot[r.slug]=r.viewers;});
 try{GM_setValue('cb_viewers',viewerSnapshot)}catch{}
 return rows.sort((a,b)=>b.delta-a.delta||b.viewers-a.viewers).slice(0,15);
}
// ===== Main-page feature engines (all gated) =====
function markSeen(slug){ if(!slug)return; seenRooms[slug]=Date.now();
 try{GM_setValue('cb_seen',seenRooms)}catch{} }
function applyNewFace(){
 const cut=Date.now()-7*864e5;
 document.querySelectorAll('a[href]').forEach(a=>{
  const slug=slugFromUrl(a.href);if(!slug)return;
  const card=a.closest('li,article')||a.parentElement;
  if(card)card.style.display=(feat('newFace')&&seenRooms[slug]>cut)?'none':'';
 });
}
setInterval(()=>{ // watchlist poll: auto-revive, scheduled record, schedule memory
 if(!feat('autoRevive')&&!feat('scheduledRecord')&&!feat('scheduleMemory'))return;
 watchlist.forEach(async slug=>{
  const url=await roomHls(slug); if(!url)return;
  liveHistory[slug]={last:Date.now(),count:(liveHistory[slug]?.count||0)+1};
  try{GM_setValue('cb_live_hist',liveHistory)}catch{}
  if(feat('autoRevive')&&!queue.includes(slug)){addRoom(slug);
    browserNotify('⭐ '+slug+' is live','Added to MULTICAM VIEWER');}
  if(feat('scheduledRecord')&&!window.__cbSchedRec?.[slug]){
    window.__cbSchedRec=window.__cbSchedRec||{};window.__cbSchedRec[slug]=true;
    window.open(roomUrl(slug)+'/#cb-record','_blank');}
 });
},90000);
setInterval(()=>{stats.watchSec+=30;persistStats();},30000);
let lastChatText='';
setInterval(()=>{ // chat keyword + tip goal + token tracker, best-effort text scan
 const text=document.body?.innerText||'';
 if(feat('chatKeyword')){
  const words=(localStorage.getItem('cb_chat_words')||'goal,show').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
  const fresh=text.slice(-4000);
  if(fresh!==lastChatText){lastChatText=fresh;
   words.forEach(w=>{if(fresh.toLowerCase().includes(w))
     browserNotify('💬 Keyword "'+w+'" in chat',currentRoom()||'');});}
 }
 if(feat('tipGoal')||feat('tokenTracker')){
  let badge=document.getElementById('cb-goal-badge');
  const goal=text.match(/Tip Received[^\d]*([\d,]+)[^\d]*Goal[^\d]*([\d,]+)/i)||text.match(/(goal[^\n]{0,60}\d+\s*\/\s*\d+|\d+\s*\/\s*\d+\s*tokens?)/i);
  const bal=text.match(/([\d,]+)\s*tokens?\b/i);
  const label=[feat('tipGoal')&&goal?('🎯 '+goal[1]):'',feat('tokenTracker')&&bal?('🪙 '+bal[1]+' tokens'):''].filter(Boolean).join('  ');
  if(label){ if(!badge){badge=document.createElement('div');badge.id='cb-goal-badge';
     badge.style.cssText='position:fixed;left:10px;bottom:10px;z-index:2147483646;background:rgba(20,20,20,0.88);color:#ffb27a;border:1px solid #f47321;border-radius:8px;padding:6px 10px;font:bold 12px sans-serif';
     document.body.appendChild(badge);}
    badge.textContent=label; }
  else badge?.remove();
 }
 if(feat('newFace'))applyNewFace();
},5000);
document.addEventListener('keydown',e=>{ // macros Shift+1..3, panic handled in MULTICAM VIEWER too
 if(feat('panicKey')&&e.key==='`'){
  document.querySelectorAll('video').forEach(v=>v.muted=true);
  document.title='Dashboard'; notify('🤫 Panic: muted'); }
 if(feat('hotkeyMacros')&&e.shiftKey&&['!','@','#'].includes(e.key)){
  const idx='!@#'.indexOf(e.key);
  const macro=(localStorage.getItem('cb_macro_'+idx)||'').trim();
  if(!macro){const v=prompt('Macro '+(idx+1)+' actions, comma list: add:NAME, multi, record, mute, buffer');
    if(v)localStorage.setItem('cb_macro_'+idx,v);return;}
  macro.split(',').map(x=>x.trim()).forEach(a=>{
   if(a.startsWith('add:'))addRoom(a.slice(4));
   else if(a==='multi')openMulti();
   else if(a==='record')toggleRecord();
   else if(a==='buffer')toggleBuffer();
   else if(a==='mute')document.querySelectorAll('video').forEach(v=>v.muted=true);});
 }
});

const mainVideo=()=>[...document.querySelectorAll('video')]
 .sort((a,b)=>b.clientWidth*b.clientHeight-a.clientWidth*a.clientHeight)[0]||null;
// ===== Multi-site adapter layer (top 10 camsites) =====
const SITES={
 chaturbate:{host:/chaturbate\.com$/,room:s=>'https://chaturbate.com/'+encodeURIComponent(s)+'/'},
 stripchat:{host:/stripchat\.com$/,room:s=>'https://stripchat.com/'+encodeURIComponent(s)},
 bongacams:{host:/bongacams\.com$/,room:s=>'https://bongacams.com/'+encodeURIComponent(s)},
 camsoda:{host:/camsoda\.com$/,room:s=>'https://www.camsoda.com/'+encodeURIComponent(s)},
 myfreecams:{host:/myfreecams\.com$/,room:s=>'https://www.myfreecams.com/#'+encodeURIComponent(s)},
 livejasmin:{host:/livejasmin\.com$/,room:s=>'https://www.livejasmin.com/en/chat/'+encodeURIComponent(s)},
 xhamsterlive:{host:/xhamsterlive\.com$/,room:s=>'https://xhamsterlive.com/'+encodeURIComponent(s)},
 streamate:{host:/streamate\.com$/,room:s=>'https://www.streamate.com/cam/'+encodeURIComponent(s)+'/'},
 flirt4free:{host:/flirt4free\.com$/,room:s=>'https://www.flirt4free.com/'+encodeURIComponent(s)+'/'},
 imlive:{host:/imlive\.com$/,room:s=>'https://www.imlive.com/'+encodeURIComponent(s)}
};
const siteOfHost=h=>Object.keys(SITES).find(k=>SITES[k].host.test(h||''))||'chaturbate';
const SITE=siteOfHost(location.hostname);
const parseEntry=e=>{const t=String(e||'');const i=t.indexOf(':');
 return i>0&&SITES[t.slice(0,i)]?{site:t.slice(0,i),slug:t.slice(i+1)}:{site:SITE,slug:t};};
const entryOf=(slug,site)=>slug?(String(slug).includes(':')?slug:(site||SITE)+':'+slug):null;
const slugOnly=e=>parseEntry(e).slug;
const roomUrl=e=>{const{site,slug}=parseEntry(e);return SITES[site].room(slug);};
const escHtml=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugFromUrl=u=>{try{const url=new URL(u,location.href);
 const site=siteOfHost(url.hostname);
 const p=url.pathname.split('/').filter(Boolean).map(x=>decodeURIComponent(x));
 const skip=new Set(['tags','tag','female','male','couple','trans','spy','search','login','signup','api','embed','in','b','p','accounts','support','terms','privacy','en','chat','cam','profile','models','model','live','category','categories','girls','men','couples','transsexual','videos','photos','premium','free','signup','register','help','about','contact','affiliates','broadcast','performer','performers','room','rooms','watch','show','shows','home','index.html']);
 let slug=null;
 if(site==='myfreecams'&&url.hash.length>1)slug=url.hash.slice(1).split(/[/?]/)[0];
 else if((site==='streamate'||site==='livejasmin')&&p.length>=2)slug=p[p.length-1];
 else if(p.length===1)slug=p[0];
 else if(p.length===2&&skip.has(p[0].toLowerCase()))slug=p[1];
 if(!slug||skip.has(slug.toLowerCase())||!/^[\w.-]{2,64}$/.test(slug))return null;
 return site+':'+slug;}catch{return null}};
const currentRoom=()=>{const e=slugFromUrl(location.href);return e?slugOnly(e):null;};
const currentEntry=()=>slugFromUrl(location.href);
function addRoom(raw){
 if(!raw) return notify('No room found');
 const slug=entryOf(raw);
 if(queue.includes(slug)) return notify(slug+' already in multi');
 if(feat('duplicateGuard')){
   const norm=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'');
   const near=queue.find(q=>norm(q)===norm(slug)||norm(q).startsWith(norm(slug))||norm(slug).startsWith(norm(q)));
   if(near&&!confirm('Possible duplicate of '+near+'. Add '+slug+' anyway?'))return;
 }
 markSeen(slug);stats.adds++;persistStats();
 queue.push(slug); persistQueue();
 notify(`Added ${slug} (${queue.length})`);
 if(window.__cbMV&&!window.__cbMV.closed&&window.__cbMV.__addSlug)
   window.__cbMV.__addSlug(slug);
}
const gmFetch=url=>new Promise((res,rej)=>{
 GM_xmlhttpRequest({method:'GET',url,headers:{Referer:location.origin+'/'},
  onload:r=>r.status>=200&&r.status<300?res(r.responseText):rej(new Error('HTTP '+r.status)),
  onerror:()=>rej(new Error('fetch failed'))});});
async function roomHls(entry){
 const{site,slug}=parseEntry(entry);
 if(site!=='chaturbate'){ // generic best-effort HLS scrape (many sites use signed/DRM streams; honest null if none)
   try{const html=await gmFetch(roomUrl(entry));
     const urls=[...html.matchAll(/https?:\\?\/\\?\/[^"'\\\s<>]+?\.m3u8(?:\?[^"'\\\s<>]*)?/gi)]
       .map(m=>m[0].replace(/\\\//g,'/').replace(/&amp;/g,'&'));
     return urls[0]||null;}catch{return null;} }
 // 1) CB AJAX endpoint (how the site player itself gets the stream)
 try{
   const csrf=(document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/)||[])[1]||'';
   const body=new URLSearchParams({room_slug:slug,bandwidth:'high'});
   const text=await new Promise((res,rej)=>{
     GM_xmlhttpRequest({method:'POST',
       url:'https://chaturbate.com/get_edge_hls_url_ajax/',
       data:body.toString(),
       headers:{'Content-Type':'application/x-www-form-urlencoded',
         'X-CSRFToken':decodeURIComponent(csrf),'X-Requested-With':'XMLHttpRequest',
         Referer:`https://chaturbate.com/${encodeURIComponent(slug)}/`},
       onload:r=>r.status>=200&&r.status<300?res(r.responseText):rej(new Error('HTTP '+r.status)),
       onerror:()=>rej(new Error('ajax failed'))});});
   const json=JSON.parse(text);
   const url=json.url||json.hls_url||json.stream_url||'';
   if(url&&url.includes('.m3u8')) return url;
   console.warn('[ManyCam Mayhem] ajax no url',slug,json);
 }catch(e){ console.warn('[ManyCam Mayhem] ajax',slug,e); }
 // 2) fallback: scrape room page HTML
 try{
   const html=await gmFetch(`https://chaturbate.com/${encodeURIComponent(slug)}/`);
   const urls=[...html.matchAll(/https?:\\?\/\\?\/[^"'\\\s<>]+?\.m3u8(?:\?[^"'\\\s<>]*)?/gi)]
     .map(m=>m[0].replace(/\\\//g,'/'));
   return urls[0]||null;
 }catch{ return null; }
}
function mvExtra(F){
 const grid=document.getElementById('grid'); if(!grid)return;
 const slots=()=>[...grid.querySelectorAll('.slot')];
 const vid=s=>s.querySelector('video');
 const style=document.createElement('style');style.textContent=
  '.badge{position:absolute;left:4px;bottom:4px;z-index:4;background:rgba(0,0,0,0.7);color:#ffb27a;'+
  'font-size:10px;padding:2px 6px;border-radius:3px;pointer-events:none}'+
  '.slot.focused{flex:1 1 68%!important;height:92vh!important}'+
  '.slot.blurred video{filter:blur(18px)}.slot.blurred:hover video{filter:none}'+
  '.slot.hl{outline:3px solid #e91e63;outline-offset:-3px}'+
  '#mixer{position:fixed;right:10px;bottom:58px;z-index:99;background:rgba(20,20,20,0.92);color:#fff;'+
  'border:1px solid #f47321;border-radius:10px;padding:10px;font:12px sans-serif;max-height:60vh;overflow:auto}'+
  '#mixer label{display:flex;gap:6px;align-items:center;margin:4px 0}'+
  '#captions{position:fixed;left:50%;transform:translateX(-50%);bottom:64px;z-index:99;background:rgba(0,0,0,0.8);'+
  'color:#fff;padding:8px 14px;border-radius:8px;font:16px sans-serif;max-width:80vw;text-align:center}'+
  '#ticker{position:fixed;left:0;right:0;bottom:0;z-index:98;background:rgba(0,0,0,0.55);color:#ddd;'+
  'font:12px sans-serif;padding:4px 10px;white-space:nowrap;overflow:hidden}';
 document.head.appendChild(style);
 if(F.stealth)document.title='Dashboard';
 // GUI extra buttons
 const gui=document.getElementById('gui');
 const gbtn=(label,title,fn,cls)=>{const b=document.createElement('button');b.textContent=label;
   b.title=title;b.className=cls||'dark';b.onclick=fn;gui.appendChild(b);return b;};
 let focused=null;
 function setFocus(slot){focused=slot;slots().forEach(s=>s.classList.toggle('focused',F.focusMode&&s===slot));}
 // PiP MULTICAM VIEWER via canvas composite
 if(F.pipMV)gbtn('🗔 PiP','Whole MULTICAM VIEWER in picture-in-picture',async()=>{
   const canvas=document.createElement('canvas');canvas.width=960;canvas.height=540;
   const ctx=canvas.getContext('2d');
   const v=document.createElement('video');v.muted=true;v.srcObject=canvas.captureStream(30);
   document.body.appendChild(v);await v.play();
   const draw=()=>{const ss=slots().filter(s=>vid(s));
     const cols=Math.ceil(Math.sqrt(ss.length||1)),rows=Math.ceil(ss.length/cols);
     ctx.fillStyle='#000';ctx.fillRect(0,0,960,540);
     ss.forEach((s,i)=>{const vv=vid(s);if(vv.readyState>=2)
       ctx.drawImage(vv,(i%cols)*960/cols,Math.floor(i/cols)*540/rows,960/cols,540/rows);});
     if(document.pictureInPictureElement===v)requestAnimationFrame(draw);};
   try{await v.requestPictureInPicture();draw();}
   catch(e){alert('PiP failed: '+e.message);v.remove();}
 },'teal');
 if(F.screenshotBurst)gbtn('📸 Shots','Screenshot every slot as contact sheet',()=>{
   const ss=slots().filter(s=>vid(s)&&vid(s).readyState>=2);
   const cols=Math.ceil(Math.sqrt(ss.length||1)),rows=Math.ceil(ss.length/cols);
   const c=document.createElement('canvas');c.width=cols*480;c.height=rows*270;
   const ctx=c.getContext('2d');
   ss.forEach((s,i)=>{const v=vid(s),x=(i%cols)*480,y=Math.floor(i/cols)*270;
     ctx.drawImage(v,x,y,480,270);ctx.fillStyle='rgba(0,0,0,0.65)';ctx.fillRect(x,y,180,20);
     ctx.fillStyle='#fff';ctx.font='13px sans-serif';ctx.fillText(s.dataset.slug||'',x+6,y+15);});
   const a=document.createElement('a');a.href=c.toDataURL('image/png');
   a.download='mv-contact-sheet-'+Date.now()+'.png';a.click();
 },'purple');
 if(F.audioMixer)gbtn('🎚 Mixer','Per-slot volume mixer',()=>{
   document.getElementById('mixer')?.remove();
   const m=document.createElement('div');m.id='mixer';m.innerHTML='<b>🎚 Mixer</b>';
   slots().forEach(s=>{const v=vid(s);if(!v)return;
     const l=document.createElement('label');l.textContent=s.dataset.slug;
     const r=document.createElement('input');r.type='range';r.min=0;r.max=100;
     r.value=v.muted?0:Math.round(v.volume*100);
     r.oninput=()=>{v.volume=r.value/100;v.muted=r.value==0;};
     const solo=document.createElement('button');solo.textContent='S';solo.title='Solo';
     solo.onclick=()=>slots().forEach(x=>{const xv=vid(x);if(xv)xv.muted=x!==s;});
     l.append(r,solo);m.appendChild(l);});
   const master=document.createElement('label');master.textContent='Master';
   const mr=document.createElement('input');mr.type='range';mr.min=0;mr.max=100;mr.value=100;
   mr.oninput=()=>slots().forEach(s=>{const v=vid(s);if(v)v.volume=mr.value/100;});
   master.appendChild(mr);m.appendChild(master);
   document.body.appendChild(m);
 },'orange');
 // highlights: motion diff + audio peak, notification, markers
 const highlights=[];window.__highlights=highlights;
 if(F.highlights||F.highlightExport){
   gbtn('💦 Highlights','Export highlight timestamps',()=>{
     const text=highlights.map(h=>new Date(h.t).toLocaleTimeString()+'  '+h.slug+'  score '+h.score.toFixed(2)).join('\n')
       ||'No highlights marked yet this session.';
     const a=document.createElement('a');
     a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
     a.download='mv-highlights.txt';a.click();
   },'pink');
 }
 const motionCanvas=document.createElement('canvas');motionCanvas.width=64;motionCanvas.height=36;
 const mctx=motionCanvas.getContext('2d',{willReadFrequently:true});
 function motionScore(slot){
   const v=vid(slot);if(!v||v.readyState<2)return 0;
   try{mctx.drawImage(v,0,0,64,36);
     const d=mctx.getImageData(0,0,64,36).data;
     let sum=0;for(let i=0;i<d.length;i+=16)sum+=d[i]+d[i+1]+d[i+2];
     const avg=sum/(d.length/16);
     const prev=slot._frameAvg;slot._frameAvg=avg;
     return prev==null?0:Math.abs(avg-prev)/255;
   }catch{return 0}
 }
 function audioScore(slot){
   const v=vid(slot);if(!v)return 0;
   try{
     if(!slot._analyser){
       const stream=v.captureStream?v.captureStream():null;
       if(!stream||!stream.getAudioTracks().length)return 0;
       const ac=new AudioContext();const src=ac.createMediaStreamSource(stream);
       const an=ac.createAnalyser();an.fftSize=256;src.connect(an);slot._analyser=an;
     }
     const arr=new Uint8Array(slot._analyser.frequencyBinCount);
     slot._analyser.getByteFrequencyData(arr);
     return arr.reduce((a,b)=>a+b,0)/arr.length/255;
   }catch{return 0}
 }
 setInterval(()=>{
   slots().forEach(slot=>{
     const v=vid(slot);if(!v)return;
     // badges
     if(F.latencyBadge||F.tipGoal||F.crossRef){
       let b=slot.querySelector('.badge');
       if(!b){b=document.createElement('div');b.className='badge';slot.appendChild(b);}
       let lag='';try{const e=v.seekable.length?v.seekable.end(v.seekable.length-1):0;
         if(e)lag=Math.max(0,e-v.currentTime).toFixed(0)+'s behind';}catch{}
       b.textContent=[F.latencyBadge?lag:'',F.latencyBadge&&v.videoHeight?v.videoHeight+'p':'',
         F.crossRef?'🔗 search handle':''].filter(Boolean).join(' · ');
       if(F.crossRef)b.style.pointerEvents='auto',b.style.cursor='pointer',
         b.onclick=()=>window.open('https://www.google.com/search?q='+
           encodeURIComponent('"'+slot.dataset.slug+'" onlyfans OR fansly OR twitter'),' _blank'.trim());
     }
     // quality caps
     const h=window.__hlsMap&&window.__hlsMap.get(v);
     if(h&&h.levels&&h.levels.length){
       if(F.bandwidthGov){
         const active=slot===focused||slot.matches(':hover');
         h.autoLevelCapping=active?-1:Math.min(1,h.levels.length-1);
       }else if(F.autoQualitySize){
         const target=slot.offsetWidth;
         let best=0;h.levels.forEach((l,i)=>{if(l.width<=target*1.2)best=i;});
         h.autoLevelCapping=best;
       }
     }
     // dead-air / idle recycler: frozen frame
     if(F.deadAir||F.idleRecycler){
       const ms=motionScore(slot);
       slot._frozen=ms<0.002?(slot._frozen||0)+1:0;
       if(slot._frozen>=6){slot._frozen=0;
         if(window.__refreshSlot)window.__refreshSlot(slot);
         if(F.deadAir&&window.opener&&window.opener.__cbNextWatchlist)
           window.opener.__cbNextWatchlist(slot.dataset.slug).then(next=>{
             if(next&&window.__addSlug)window.__addSlug(next);});
       }
     }
     // highlights
     if(F.highlights){
       const score=motionScore(slot)*2+audioScore(slot);
       slot._hlAvg=slot._hlAvg==null?score:slot._hlAvg*0.9+score*0.1;
       const now=Date.now();
       if(score>0.55&&score>slot._hlAvg*1.8&&now-(slot._hlLast||0)>60000){
         slot._hlLast=now;highlights.push({t:now,slug:slot.dataset.slug,score});
         slot.classList.add('hl');setTimeout(()=>slot.classList.remove('hl'),4000);
         try{if(window.opener&&window.opener.__cbHighlight)window.opener.__cbHighlight(slot.dataset.slug);}catch{}
         if(F.notifications&&Notification.permission==='granted')
           new Notification("💦 IT'S GOING DOWN! "+slot.dataset.slug,
             {body:'Highlight spike detected in MULTICAM VIEWER at '+new Date(now).toLocaleTimeString()});
       }
     }
     if(F.blurHover)slot.classList.add('blurred');
     if(F.multiAngleSync){
       const dup=slots().filter(s=>s.dataset.slug===slot.dataset.slug);
       if(dup.length>1)dup.forEach(s=>{const dv=vid(s);if(dv&&dv.paused)dv.play().catch(()=>{});});
     }
   });
   if(F.ambient&&focused&&vid(focused)&&vid(focused).readyState>=2){
     try{mctx.drawImage(vid(focused),0,0,64,36);
       const d=mctx.getImageData(0,32,64,4).data;let r=0,g=0,b=0,n=0;
       for(let i=0;i<d.length;i+=16){r+=d[i];g+=d[i+1];b+=d[i+2];n++;}
       document.body.style.background='rgb('+(r/n|0)+','+(g/n|0)+','+(b/n|0)+')';
     }catch{}
   }
   if(F.sessionRestore){
     try{localStorage.setItem('cb_mv_session',JSON.stringify(slots().map(s=>({
       slug:s.dataset.slug,flex:s.style.flex,height:s.style.height,
       muted:vid(s)?vid(s).muted:true}))));}catch{}
   }
 },3000);
 // hover audio / focus / zoom lens
 let hoverTimer=null;
 grid.addEventListener('mouseover',e=>{
   const slot=e.target.closest('.slot');if(!slot)return;
   if(F.hoverAudio){clearTimeout(hoverTimer);hoverTimer=setTimeout(()=>{
     slots().forEach(s=>{const v=vid(s);if(v)v.muted=s!==slot;});},1000);}
 });
 grid.addEventListener('mouseout',e=>{
   if(F.hoverAudio&&!grid.contains(e.relatedTarget))
     slots().forEach(s=>{const v=vid(s);if(v)v.muted=true;});
 });
 grid.addEventListener('click',e=>{
   const slot=e.target.closest('.slot');if(!slot)return;
   setFocus(focused===slot?null:slot);
 });
 let zDown=false;
 document.addEventListener('keydown',e=>{
   if(e.key==='z'||e.key==='Z')zDown=true;
   if(F.panicKey&&e.key==='`'){slots().forEach(s=>{const v=vid(s);if(v)v.muted=true;
     s.classList.add('blurred');});document.title='Dashboard';}
   if(!F.keyboardDirector)return;
   const ss=slots();
   if(/^[1-9]$/.test(e.key)&&ss[+e.key-1]){setFocus(ss[+e.key-1]);
     ss[+e.key-1].scrollIntoView({behavior:'smooth'});}
   else if((e.key==='m'||e.key==='M')&&focused)
     ss.forEach(s=>{const v=vid(s);if(v)v.muted=s!==focused;});
   else if((e.key==='r'||e.key==='R')&&focused)
     focused.querySelector('.rec')?.click();
   else if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&focused){
     const i=ss.indexOf(focused),j=i+(e.key==='ArrowLeft'?-1:1);
     if(ss[j]){grid.insertBefore(focused,e.key==='ArrowLeft'?ss[j]:ss[j].nextSibling);}
   }
 });
 document.addEventListener('keyup',e=>{if(e.key==='z'||e.key==='Z'){zDown=false;
   slots().forEach(s=>{const v=vid(s);if(v)v.style.transform='';});}});
 grid.addEventListener('mousemove',e=>{
   if(!F.zoomLens||!zDown)return;
   const slot=e.target.closest('.slot');if(!slot)return;
   const v=vid(slot);if(!v)return;const r=slot.getBoundingClientRect();
   v.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';
   v.style.transform='scale(2.2)';
 });
 // captions (best effort)
 if(F.captions){
   const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
   const cap=document.createElement('div');cap.id='captions';
   cap.textContent=SR?'🎤 Captions listening (focused slot audio must be audible)…'
     :'Captions not supported in this browser.';
   document.body.appendChild(cap);
   if(SR){const rec=new SR();rec.continuous=true;rec.interimResults=true;
     rec.onresult=e=>{cap.textContent=[...e.results].map(r=>r[0].transcript).join(' ');};
     rec.onend=()=>{try{rec.start()}catch{}};try{rec.start()}catch{}}
 }
 if(F.chatOverlay){
   const t=document.createElement('div');t.id='ticker';
   t.textContent='💬 Chat overlay: open a room tab with chat keyword watch; MULTICAM VIEWER has no direct chat feed (site limitation).';
   document.body.appendChild(t);
 }
 if(F.snapshot)gbtn('📸 Snap','Snapshot focused/first slot',()=>{
   const s=focused||slots().find(x=>vid(x)&&vid(x).readyState>=2);if(!s)return;
   const v=vid(s),c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;
   c.getContext('2d').drawImage(v,0,0);const a=document.createElement('a');
   a.href=c.toDataURL('image/png');a.download=(s.dataset.slug||'mv')+'-snap-'+Date.now()+'.png';a.click();
 },'teal');
 if(F.playbackSpeed)gbtn('⏩ Speed','Cycle MULTICAM VIEWER playback speed',e=>{
   const rates=[0.5,0.75,1,1.25,1.5,2];const cur=vid(slots()[0])?.playbackRate||1;
   const next=rates[(rates.indexOf(cur)+1)%rates.length]||1;
   slots().forEach(s=>{const v=vid(s);if(v)v.playbackRate=next;});
   e.target.textContent='⏩ '+next+'x';},'dark');
 if(F.snapshot||F.playbackSpeed)setInterval(()=>slots().forEach(s=>{
   if(F.snapshot&&!s.querySelector('.snapbtn')){const b=document.createElement('button');
     b.className='sbtn snapbtn';b.textContent='📷';b.title='Snapshot this stream';
     b.style.cssText='position:absolute;top:34px;right:4px;z-index:4;border:0;border-radius:50%;width:26px;height:26px;cursor:pointer;background:rgba(0,0,0,0.6)';
     b.onclick=ev=>{ev.stopPropagation();const v=vid(s);if(!v||v.readyState<2)return;
       const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;
       c.getContext('2d').drawImage(v,0,0);const a=document.createElement('a');
       a.href=c.toDataURL('image/png');a.download=(s.dataset.slug||'mv')+'-snap-'+Date.now()+'.png';a.click();};
     s.appendChild(b);}
 }),2000);
 if(F.slowMo)gbtn('🐌 Slow-mo','Replay guidance',()=>{
   alert('Slow-mo: record/buffer a clip, then open it and use player speed 0.25x. '+
     'Live HLS cannot rewind reliably in-browser, so this is buffer-based.');},'dark');
 if(F.remoteControl)gbtn('📱 Remote','In-page remote panel',()=>{
   alert('Remote: use keyboard director (1-9 focus, M solo, R record) or this GUI. '+
     'True phone/LAN remote needs a local server outside a userscript.');},'teal');
 if(F.obsBridge)gbtn('🎥 OBS','Copy OBS setup info',()=>{
   const info='OBS: add Window Capture of the Multi-Cam popup, crop to grid. '+
     'Layout: '+slots().map(s=>s.dataset.slug).join(', ');
   navigator.clipboard?.writeText(info);alert(info);},'purple');
 if(F.clipStitcher)gbtn('🧵 Clips','Clip stitch manifest',()=>{
   const text='Saved clips this session are downloaded .webm files.\n'+
     'Stitch with: ffmpeg -f concat -safe 0 -i list.txt -c copy stitched.webm\n'+
     'Highlights: '+highlights.length;
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
   a.download='clip-stitch-manifest.txt';a.click();},'dark');
 // restore session layout
 if(F.sessionRestore){
   try{const saved=JSON.parse(localStorage.getItem('cb_mv_session')||'[]');
     saved.forEach(item=>{const s=grid.querySelector('[data-slug="'+CSS.escape(item.slug)+'"]');
       if(s){if(item.flex)s.style.flex=item.flex;if(item.height)s.style.height=item.height;
         const v=vid(s);if(v)v.muted=item.muted!==false;}});}catch{}
 }
 // bind extras to slots added later
 new MutationObserver(()=>slots().forEach(s=>{if(F.blurHover)s.classList.add('blurred');}))
   .observe(grid,{childList:true});
}

async function openMulti(){
 if(window.__cbMV&&!window.__cbMV.closed){window.__cbMV.focus();return;}
 if(!queue.length){const r=currentEntry(); if(r){queue.push(r);persistQueue();}}
 // pop out as a real window, not a tab
 const w=window.open('','cbMultiViewer',
   'popup=yes,width=1400,height=900,menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes');
 if(!w) return notify('Popup blocked — allow popups for this site');
 window.__cbMV=w;
 w.document.write('<title>ManyCam Mayhem</title><body style="background:#000;color:#888;font-family:sans-serif">Loading streams…</body>');
 const items=[];
 for(const slug of queue) items.push({slug,hls:await roomHls(slug)});
 const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const slotHtml=({slug,hls})=>`<div class="slot" data-slug="${esc(slug)}" draggable="false">
   ${hls?`<video autoplay muted playsinline disablepictureinpicture data-hls="${esc(hls)}"></video>`
        :`<div class="e">${esc(slug)}<br>stream not found</div>`}
   <div class="shield"></div>
   <div class="tag">${esc(slug)}</div>
   <button class="sbtn rec" title="Record this stream">⏺</button>
   <button class="sbtn mute" title="Mute/unmute">🔇</button>
   <button class="sbtn kill" title="Remove">✕</button>
   <div class="drag" title="Drag to resize"></div></div>`;
 const slots=items.length?items.map(slotHtml).join(''):
  (feat('mvEmpty')?'<div style="color:#ccc;font:16px sans-serif;text-align:center;padding:18vh 24px">'+
   '<h2 style="color:#f47321">🎥 ManyCam Mayhem</h2><p>No performers yet.</p>'+
   '<p>Use <b>+ Add</b> below, or right-click a thumbnail on Chaturbate → Add to Multi.</p>'+
   '<p style="color:#888">Your lineup is permanent — it will be here next session.</p></div>':'');
 w.document.open(); w.document.write(`<!DOCTYPE html><html><head><meta charset=utf-8><title>Multi-Cam</title>
 <style>
  html,body{margin:0;padding:0;background:#000;height:100%;overflow:auto;font-family:sans-serif}
  #grid{display:flex;flex-wrap:wrap;height:100vh;align-content:flex-start;overflow-y:auto;overflow-x:hidden}
  .slot{background:#000;position:relative;overflow:hidden;flex:1 1 ${100/settings.gridCols}%;
    min-width:160px;min-height:120px;height:50vh;box-sizing:border-box;border:1px solid #111}
  .slot.over{outline:3px solid #f47321;outline-offset:-3px}
  .slot video{width:100%;height:100%;object-fit:cover;background:#000;display:block;pointer-events:none}
  .shield{position:absolute;inset:0;z-index:2;cursor:grab}
  .shield:active{cursor:grabbing}
  .tag{position:absolute;top:4px;left:4px;z-index:3;background:rgba(0,0,0,0.65);color:#fff;
    font-size:11px;padding:2px 6px;border-radius:3px;pointer-events:none}
  .sbtn{position:absolute;top:4px;z-index:4;border:0;border-radius:50%;width:26px;height:26px;
    cursor:pointer;font-size:12px;color:#fff;background:rgba(0,0,0,0.6)}
  .sbtn:hover{background:#f47321}.sbtn.rec{right:64px}.sbtn.mute{right:34px}.sbtn.kill{right:4px}
  .sbtn.on{background:#d00}
  .e{color:#888;text-align:center;padding-top:20%}
  .drag{position:absolute;right:0;bottom:0;width:24px;height:24px;cursor:nwse-resize;z-index:5;
    background:linear-gradient(135deg,transparent 50%,rgba(244,115,33,0.9) 50%)}
  /* mini GUI bottom-right, CB colour scheme */
  #gui{position:fixed;right:10px;bottom:10px;z-index:99;display:flex;gap:4px;align-items:center;
    background:rgba(20,20,20,0.88);border:1px solid #f47321;border-radius:8px;padding:5px;
    box-shadow:0 4px 16px rgba(0,0,0,0.6)}
  #gui button{border:0;border-radius:5px;padding:6px 9px;cursor:pointer;font:bold 11px sans-serif;color:#fff}
  #gui .orange{background:#f47321}#gui .pink{background:#e91e63}#gui .teal{background:#009688}
  #gui .purple{background:#7b1fa2}#gui .dark{background:#333}
  #gui button.on{background:#d00}
  #gui select{background:#222;color:#fff;border:1px solid #555;border-radius:5px;padding:5px;max-width:130px}
 </style></head><body><div id=grid>${slots}</div>
 <div id=gui>
   <button class="orange" id=g-refresh title="Refresh all streams">↻ Refresh</button>
   <button class="pink" id=g-recall title="Record whole MULTICAM VIEWER">⏺ Record MULTICAM VIEWER</button>
   <button class="teal" id=g-add title="Add performer by name">+ Add</button>
   <select id=g-col title="Collections"></select>
   <button class="purple" id=g-save title="Save collection">💾 Save</button>
   <button class="dark" id=g-load title="Load collection">📂 Load</button>
 </div>
 <script src="https://cdn.jsdelivr.net/npm/hls.js@1"><\/script>
 <script>
  const grid=document.getElementById('grid');
  const hlsMap=new WeakMap();window.__hlsMap=hlsMap;
  function attachHls(v,url){
    const old=hlsMap.get(v); if(old){try{old.destroy()}catch{}}
    if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=url;}
    else if(window.Hls&&Hls.isSupported()){
      const h=new Hls({liveSyncDurationCount:3,maxBufferLength:20,
        liveMaxLatencyDurationCount:6,enableWorker:true});
      h.loadSource(url);h.attachMedia(v);hlsMap.set(v,h);
      h.on(Hls.Events.ERROR,(e,d)=>{
        if(!d.fatal)return;
        if(d.type===Hls.ErrorTypes.NETWORK_ERROR)h.startLoad();
        else if(d.type===Hls.ErrorTypes.MEDIA_ERROR)h.recoverMediaError();
        else refreshSlot(v.closest('.slot'));
      });
    } else v.src=url;
    v.play().catch(()=>{});
  }
  async function refreshSlot(slot){
    if(!slot)return;
    const slug=slot.dataset.slug; if(!slug)return;
    let url=null;
    try{ const f=(window.opener&&window.opener.__cbRoomHls)||window.__cbRoomHls; if(f)url=await f(slug); }catch{}
    let v=slot.querySelector('video');
    if(!v&&url){ slot.querySelector('.e')?.remove();
      v=document.createElement('video');v.autoplay=true;v.muted=true;v.playsInline=true;
      slot.prepend(v); }
    if(v&&url){ v.dataset.hls=url; attachHls(v,url); }
    else if(v){ v.play().catch(()=>{}); }
  }
  window.__refreshSlot=refreshSlot;
  document.querySelectorAll('video[data-hls]').forEach(v=>attachHls(v,v.dataset.hls));
  // watchdog: silent auto-refresh, keep up with live edge like main room page
  setInterval(()=>{
    document.querySelectorAll('.slot').forEach(slot=>{
      const v=slot.querySelector('video'); if(!v)return;
      const now=Date.now();
      if(v.paused&&!slot._userPaused){ v.play().catch(()=>{}); }
      if(v.readyState<3){ slot._stall=(slot._stall||0)+1; } else slot._stall=0;
      if(slot._stall>=3){ slot._stall=0; refreshSlot(slot); } // ~15s buffering -> fresh stream URL
      // drifted far behind live edge -> jump forward
      try{ const end=v.seekable&&v.seekable.length?v.seekable.end(v.seekable.length-1):0;
        if(end&&end-v.currentTime>20) v.currentTime=end-3; }catch{}
      // periodic silent refresh every 5 min, staggered per slot
      if(!slot._born)slot._born=now+Math.random()*60000;
      if(now-slot._born>300000){ slot._born=now; refreshSlot(slot); }
    });
  },5000);
  // per-slot buttons + shield (no click-to-pause: shield swallows clicks, drag reorders)
  function bindSlot(slot){
    if(slot._bound)return; slot._bound=true;
    const shield=slot.querySelector('.shield');
    shield.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();});
    shield.addEventListener('dblclick',e=>{e.preventDefault();
      slot.requestFullscreen&&slot.requestFullscreen();});
    // drag-drop reorder: drag shield onto another slot
    shield.draggable=true;
    shield.addEventListener('dragstart',e=>{window._dragSlot=slot;
      e.dataTransfer.effectAllowed='move';});
    slot.addEventListener('dragover',e=>{e.preventDefault();slot.classList.add('over');});
    slot.addEventListener('dragleave',()=>slot.classList.remove('over'));
    slot.addEventListener('drop',e=>{e.preventDefault();slot.classList.remove('over');
      const src=window._dragSlot; if(!src||src===slot)return;
      const rect=slot.getBoundingClientRect();
      const after=(e.clientX-rect.left)>rect.width/2;
      grid.insertBefore(src,after?slot.nextSibling:slot);
      syncQueue();});
    slot.querySelector('.kill').onclick=()=>{
      const v=slot.querySelector('video');
      if(v){const h=hlsMap.get(v);if(h)try{h.destroy()}catch{} v.pause();}
      slot.remove(); syncQueue(); };
    slot.querySelector('.mute').onclick=e=>{const v=slot.querySelector('video');
      if(v){v.muted=!v.muted;e.target.textContent=v.muted?'🔇':'🔊';}};
    slot.querySelector('.rec').onclick=e=>recordSlot(slot,e.target);
    const handle=slot.querySelector('.drag');
    handle.addEventListener('mousedown',e=>{e.preventDefault();e.stopPropagation();
      const sx=e.clientX,sy=e.clientY,sw=slot.offsetWidth,sh=slot.offsetHeight;
      const move=ev=>{slot.style.flex='0 0 '+Math.max(160,sw+(ev.clientX-sx))+'px';
        slot.style.height=Math.max(120,sh+(ev.clientY-sy))+'px';};
      const up=()=>{document.removeEventListener('mousemove',move);
        document.removeEventListener('mouseup',up);};
      document.addEventListener('mousemove',move);document.addEventListener('mouseup',up);});
    handle.addEventListener('dblclick',()=>{slot.style.flex='';slot.style.height='';});
    slot.addEventListener('contextmenu',e=>{e.preventDefault();showMenu(slot,e.clientX,e.clientY);});
  }
  function syncQueue(){
    const slugs=[...grid.querySelectorAll('.slot')].map(s=>s.dataset.slug).filter(Boolean);
    try{ const f=(window.opener&&window.opener.__cbSyncQueue)||window.__cbSyncQueue; if(f)f(slugs); }catch{}
  }
  window.__addSlug=async slug=>{
    if(grid.querySelector('[data-slug="'+CSS.escape(slug)+'"]'))return;
    let url=null;
    try{ const f=(window.opener&&window.opener.__cbRoomHls)||window.__cbRoomHls; if(f)url=await f(slug); }catch{}
    const div=document.createElement('div');
    const es=slug.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const eu=String(url||'').replace(/"/g,'&quot;');
    div.innerHTML='<div class="slot" data-slug="'+es+'">'+
      (url?'<video autoplay muted playsinline disablepictureinpicture data-hls="'+eu+'"></video>'
          :'<div class="e">'+es+'<br>stream not found</div>')+
      '<div class="shield"></div><div class="tag">'+es+'</div>'+
      '<button class="sbtn rec">⏺</button><button class="sbtn mute">🔇</button>'+
      '<button class="sbtn kill">✕</button><div class="drag"></div></div>';
    const slot=div.firstChild; grid.appendChild(slot); // past limit: appends to bottom, grid scrolls
    bindSlot(slot);
    const v=slot.querySelector('video'); if(v)attachHls(v,url);
    slot.scrollIntoView&&slot.scrollIntoView({behavior:'smooth',block:'end'});
    syncQueue();
  };
  document.querySelectorAll('.slot').forEach(bindSlot);
  // recording
  const recState=new Map(); let mvRec=null;
  const saveBlobMV=(blob,name)=>{const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);a.download=name;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);};
  const pickMime=()=>['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']
    .find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));
  function recordSlot(slot,btn){
    const v=slot.querySelector('video'); if(!v)return;
    if(recState.has(slot)){recState.get(slot).stop();recState.delete(slot);
      btn.classList.remove('on');slot.style.outline='';return;}
    try{
      const stream=v.captureStream?v.captureStream():v.mozCaptureStream();
      const mime=pickMime(),chunks=[];
      const rec=new MediaRecorder(stream,{mimeType:mime});
      rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
      rec.onstop=()=>saveBlobMV(new Blob(chunks,{type:mime||'video/webm'}),
        (slot.dataset.slug||'stream')+'-rec-'+Date.now()+'.webm');
      rec.start(1000);recState.set(slot,rec);
      btn.classList.add('on');slot.style.outline='2px solid red';
    }catch(e){alert('Record failed: '+e.message);}
  }
  const srcCache=new WeakMap(); let sharedAC=null;
  function recordWholeMV(btn){
    if(mvRec){mvRec.stop();return;}
    const slots=[...grid.querySelectorAll('.slot')].filter(s=>s.querySelector('video'));
    if(!slots.length)return;
    const cols=Math.ceil(Math.sqrt(slots.length)),rows=Math.ceil(slots.length/cols);
    const cw=640,ch=360,canvas=document.createElement('canvas');
    canvas.width=cols*cw;canvas.height=rows*ch;
    const ctx=canvas.getContext('2d'),stream=canvas.captureStream(30);
    const restore=[];
    try{
      sharedAC=sharedAC||new AudioContext();
      const dest=sharedAC.createMediaStreamDestination();
      slots.forEach(s=>{const v=s.querySelector('video');
        let src=srcCache.get(v);
        if(!src){src=sharedAC.createMediaElementSource(v);srcCache.set(v,src);}
        try{src.disconnect()}catch{}
        src.connect(dest);
        if(!v.muted)src.connect(sharedAC.destination);
        else{restore.push(v);v.muted=false;}
      });
      dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
    }catch(e){console.warn('MULTICAM VIEWER audio mix failed',e);}
    const mime=pickMime(),chunks=[];
    mvRec=new MediaRecorder(stream,{mimeType:mime});
    mvRec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    let raf; const draw=()=>{ctx.fillStyle='#000';ctx.fillRect(0,0,canvas.width,canvas.height);
      slots.forEach((s,i)=>{const v=s.querySelector('video');if(v.readyState<2)return;
        const x=(i%cols)*cw,y=Math.floor(i/cols)*ch;
        const scale=Math.max(cw/v.videoWidth,ch/v.videoHeight);
        const dw=v.videoWidth*scale,dh=v.videoHeight*scale;
        ctx.drawImage(v,x+(cw-dw)/2,y+(ch-dh)/2,dw,dh);});
      raf=requestAnimationFrame(draw);}; draw();
    mvRec.onstop=()=>{cancelAnimationFrame(raf);
      restore.forEach(v=>v.muted=true);
      saveBlobMV(new Blob(chunks,{type:mime||'video/webm'}),'multi-cam-'+Date.now()+'.webm');
      mvRec=null;btn.classList.remove('on');btn.textContent='⏺ Record MULTICAM VIEWER';};
    mvRec.start(1000);btn.classList.add('on');btn.textContent='⏹ Stop MULTICAM VIEWER';
  }
  // right-click menu
  function showMenu(slot,x,y){
    document.querySelectorAll('.mv-menu').forEach(m=>m.remove());
    const menu=document.createElement('div');menu.className='mv-menu';
    menu.style.cssText='position:fixed;z-index:100;background:#222;border:1px solid #f47321;'+
      'border-radius:4px;font:13px sans-serif;min-width:210px;padding:4px 0;box-shadow:0 4px 12px rgba(0,0,0,0.5)';
    menu.style.left=Math.min(x,innerWidth-220)+'px';
    menu.style.top=Math.min(y,innerHeight-280)+'px';
    const item=(label,fn)=>{const d=document.createElement('div');d.textContent=label;
      d.style.cssText='padding:6px 12px;color:#fff;cursor:pointer';
      d.onmouseenter=()=>d.style.background='#f47321';d.onmouseleave=()=>d.style.background='';
      d.onclick=()=>{menu.remove();fn();};menu.appendChild(d);};
    const head=document.createElement('div');head.textContent=slot.dataset.slug||'';
    head.style.cssText='padding:6px 12px;color:#f47321;font-weight:bold';menu.appendChild(head);
    item('↻ Refresh This Stream',()=>refreshSlot(slot));
    item('↻ Refresh All Streams',()=>document.querySelectorAll('.slot').forEach(refreshSlot));
    item(recState.has(slot)?'⏹ Stop Record This':'⏺ Record This Stream',
      ()=>recordSlot(slot,slot.querySelector('.rec')));
    item(mvRec?'⏹ Stop Record Whole MULTICAM VIEWER':'⏺ Record Whole MULTICAM VIEWER',
      ()=>recordWholeMV(document.getElementById('g-recall')));
    item('🔇 Mute / Unmute',()=>slot.querySelector('.mute').click());
    item('⛶ Fullscreen',()=>slot.requestFullscreen&&slot.requestFullscreen());
    item('✕ Remove Stream',()=>slot.querySelector('.kill').click());
    document.body.appendChild(menu);
    const close=ev=>{if(!menu.contains(ev.target)){menu.remove();
      document.removeEventListener('mousedown',close,true);}};
    setTimeout(()=>document.addEventListener('mousedown',close,true),50);
  }
  // GUI wiring
  document.getElementById('g-refresh').onclick=()=>
    document.querySelectorAll('.slot').forEach(refreshSlot);
  document.getElementById('g-recall').onclick=e=>recordWholeMV(e.target);
  document.getElementById('g-add').onclick=()=>{
    const name=prompt('Performer username to add:'); if(name)window.__addSlug(name.trim()); };
  const colSel=document.getElementById('g-col');
  function refreshCollections(){
    let cols={}; try{cols=JSON.parse(localStorage.getItem('cb_mv_collections')||'{}')}catch{}
    colSel.innerHTML='<option value="">Collections…</option>'+
      Object.keys(cols).map(n=>'<option>'+n.replace(/</g,'&lt;')+'</option>').join('');
    return cols;
  }
  refreshCollections();
  document.getElementById('g-save').onclick=()=>{
    const name=prompt('Save current performers as collection named:'); if(!name)return;
    const cols=refreshCollections();
    cols[name]=[...grid.querySelectorAll('.slot')].map(s=>s.dataset.slug).filter(Boolean);
    localStorage.setItem('cb_mv_collections',JSON.stringify(cols));
    try{if(window.opener&&window.opener.__cbSaveCollection)
      window.opener.__cbSaveCollection(name,cols[name]);}catch{}
    refreshCollections(); colSel.value=name;
  };
  document.getElementById('g-load').onclick=async()=>{
    const cols=refreshCollections(); const name=colSel.value;
    if(!name||!cols[name])return;
    grid.innerHTML='';
    for(const slug of cols[name]) await window.__addSlug(slug);
    syncQueue();
  };
 <\/script></body></html>`);
 w.document.close();
 // bridges back to opener (same-origin popup)
 w.__cbRoomHls=roomHls;
 window.__cbRoomHls=roomHls;
 window.__cbSyncQueue=slugs=>{queue=slugs.map(x=>entryOf(x));persistQueue();}; w.__cbSyncQueue=window.__cbSyncQueue;
 window.__cbSaveCollection=(name,slugs)=>{collections[name]=slugs;persistCollections();};
 window.__cbHighlight=slug=>{stats.highlights++;persistStats();};
 window.__cbNextWatchlist=async exclude=>{
   for(const slug of watchlist){if(slug!==exclude&&!queue.includes(slug)){
     if(await roomHls(slug))return slug;}}
   return null;};
 try{const sc=w.document.createElement('script');
   sc.textContent='('+mvExtra.toString()+')('+JSON.stringify(features)+')';
   w.document.body.appendChild(sc);}catch(e){console.warn('[ManyCam Mayhem] MULTICAM VIEWER features',e);}
}
// --- rolling buffer + record via captureStream ---
let recorder=null,chunks=[],recording=false,bufferTimer=null;
function streamOf(video){
 if(video.captureStream) return video.captureStream();
 if(video.mozCaptureStream) return video.mozCaptureStream();
 throw new Error('captureStream not supported on this player');
}
function startRecorder(video,keepSeconds){
 const stream=streamOf(video);
 const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']
   .find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));
 if(!mime) throw new Error('MediaRecorder not supported');
 chunks=[]; recorder=new MediaRecorder(stream,{mimeType:mime});
 recorder.ondataavailable=e=>{ if(e.data.size) chunks.push({t:Date.now(),data:e.data});
   if(keepSeconds){ const cut=Date.now()-keepSeconds*1000;
     while(chunks.length>1&&chunks[0].t<cut) chunks.shift(); } };
 recorder.start(1000); recording=true;
}
function saveChunks(name){
 if(!chunks.length) return notify('Nothing recorded yet');
 const blob=new Blob(chunks.map(c=>c.data),{type:chunks[0].data.type||'video/webm'});
 const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
 a.download=`${name}-${Date.now()}.webm`; a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
let bufferOn=false;
function toggleBuffer(){
 const v=mainVideo(); if(!v) return notify('No video');
 if(!bufferOn){
   try{ startRecorder(v,settings.bufferSeconds); bufferOn=true;
     notify(`Rolling buffer ON — last ${settings.bufferSeconds}s kept. Save Clip anytime.`); }
   catch(e){ notify('Buffer failed: '+e.message); }
 } else { recorder?.stop(); bufferOn=false; recording=false; notify('Buffer OFF'); }
 updateBar();
}
function saveClip(){
 if(!bufferOn) return notify('Turn buffer ON first, wait, then Save Clip');
 saveChunks((currentRoom()||'cb')+'-clip'); notify('Clip saved (last '+settings.bufferSeconds+'s)');
}
let manualRec=false;
function toggleRecord(){
 const v=mainVideo(); if(!v) return notify('No video');
 if(!manualRec){
   if(bufferOn) return notify('Buffer is using recorder — Save Clip instead, or turn buffer off');
   try{ startRecorder(v,0); manualRec=true; notify('Recording…'); }
   catch(e){ notify('Record failed: '+e.message); }
 } else {
   recorder.onstop=()=>saveChunks((currentRoom()||'cb')+'-rec');
   recorder.stop(); manualRec=false; recording=false; notify('Recording saved');
 }
 updateBar();
}
// --- zoom ---
function applyZoom(v){ zoomVideo=v;
 v.style.setProperty('transform',`scale(${zoom}) translate(${panX}px,${panY}px)`,'important');
 v.style.setProperty('transform-origin','center','important'); notify(`Zoom ${zoom.toFixed(1)}x`); }
document.addEventListener('wheel',e=>{ if(!e.ctrlKey) return; const v=mainVideo(); if(!v) return;
 e.preventDefault(); zoom=Math.max(1,Math.min(4,zoom+(e.deltaY<0?0.2:-0.2)));
 if(zoom===1)panX=panY=0; applyZoom(v); },{passive:false});
document.addEventListener('keydown',e=>{
 if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')||document.activeElement?.isContentEditable) return;
 if(!['+','=','-','_','0'].includes(e.key)) return; const v=zoomVideo||mainVideo(); if(!v) return;
 e.preventDefault();
 if(e.key==='+'||e.key==='=')zoom=Math.min(4,zoom+0.2);
 else if(e.key==='-'||e.key==='_')zoom=Math.max(1,zoom-0.2); else zoom=1;
 if(zoom===1)panX=panY=0; applyZoom(v); });
let drag=null;
document.addEventListener('mousedown',e=>{ if(zoom>1&&e.button===0&&zoomVideo) drag={x:e.clientX,y:e.clientY,panX,panY}; });
document.addEventListener('mousemove',e=>{ if(!drag||!zoomVideo)return;
 panX=drag.panX+(e.clientX-drag.x)/zoom; panY=drag.panY+(e.clientY-drag.y)/zoom;
 zoomVideo.style.setProperty('transform',`scale(${zoom}) translate(${panX}px,${panY}px)`,'important'); });
document.addEventListener('mouseup',()=>drag=null);
// --- voice boost (same EQ as Tube suite, CORS-guarded) ---
let audioCtx=null,nodes=null,audioVideo=null; const voice={on:false,boost:8,music:50};
async function ensureAudio(video){
 if(audioVideo===video&&nodes) return true;
 if(audioVideo&&audioVideo!==video){notify('Voice already bound to another video — reload to switch');return false;}
 const src=video.currentSrc||video.src||'';
 if(src&&!src.startsWith('blob:')){
   try{ if(new URL(src).origin!==location.origin&&!video.crossOrigin){
     await fetch(src,{method:'HEAD',mode:'cors'}); } }
   catch{ notify('⚠ Cross-origin stream: WebAudio would mute it. Voice boost skipped.'); return false; }
 }
 try{
  audioCtx=new window.AudioContext();
  const s=audioCtx.createMediaElementSource(video);
  const mk=(type,f,q)=>{const n=audioCtx.createBiquadFilter();n.type=type;n.frequency.value=f;if(q)n.Q.value=q;return n;};
  const low=mk('lowshelf',200),peak=mk('peaking',1800,0.7),pres=mk('peaking',3500,0.9),high=mk('highshelf',8000);
  const comp=audioCtx.createDynamicsCompressor();
  comp.threshold.value=-24;comp.ratio.value=4;comp.attack.value=0.003;comp.release.value=0.25;
  s.connect(low);low.connect(peak);peak.connect(pres);pres.connect(high);high.connect(comp);comp.connect(audioCtx.destination);
  nodes={low,peak,pres,high};audioVideo=video;return true;
 }catch(e){notify('Voice failed: '+e.message);return false;}
}
function applyVoice(){ if(!nodes)return; const cut=(100-voice.music)/100;
 nodes.peak.gain.value=voice.on?voice.boost:0;
 nodes.pres.gain.value=voice.on?voice.boost*0.6:0;
 nodes.low.gain.value=voice.on?-18*cut:0;
 nodes.high.gain.value=voice.on?-10*cut:0; }
function panel(id,title){ document.getElementById(id)?.remove();
 const p=document.createElement('div');p.className='cb-panel';p.id=id;
 const h=document.createElement('div');h.textContent=title;h.style.fontWeight='bold';p.appendChild(h);
 const c=document.createElement('button');c.textContent='Close';c.onclick=()=>p.remove();p.appendChild(c);
 document.body.appendChild(p);return p; }
function openVoice(){ const p=panel('cb-voice','🎙 Voice boost / music lowering'); const v=mainVideo();
 if(!v){p.insertBefore(document.createTextNode('No video'),p.lastChild);return;}
 const slider=(label,min,max,val,fmt,fn)=>{const w=document.createElement('div');
  const l=document.createElement('div');l.textContent=`${label}: ${fmt(val)}`;
  const r=document.createElement('input');r.type='range';r.min=min;r.max=max;r.value=val;
  r.oninput=()=>{l.textContent=`${label}: ${fmt(+r.value)}`;fn(+r.value);};
  w.append(l,r);p.insertBefore(w,p.lastChild);};
 slider('Voice boost',0,18,voice.boost,x=>`+${x} dB`,x=>{voice.boost=x;applyVoice();});
 slider('Music level',0,100,voice.music,x=>`${x}%`,x=>{voice.music=x;applyVoice();});
 const t=document.createElement('button');
 const paint=()=>t.textContent=voice.on?'⏸ Turn OFF':'▶ Turn ON';paint();
 t.onclick=async()=>{ if(!voice.on){ if(!(await ensureAudio(v)))return; await audioCtx.resume(); voice.on=true; }
  else voice.on=false; applyVoice();paint(); };
 p.insertBefore(t,p.lastChild); }
function openSettings(){ const p=panel('cb-settings','⚙️ Settings');
 const row=(label,key,min,max)=>{const w=document.createElement('div');
  const l=document.createElement('div');l.textContent=label;
  const i=document.createElement('input');i.type='number';i.min=min;i.max=max;i.value=settings[key];
  i.onchange=()=>{settings[key]=Math.max(min,Math.min(max,+i.value||settings[key]));save();notify('Saved');};
  w.append(l,i);p.insertBefore(w,p.lastChild);};
 row('Max streams','maxStreams',1,12); row('Grid columns','gridCols',1,4);
 row('Buffer seconds','bufferSeconds',10,600);
 row('Card size %','cardSize',60,160);
 row('Segment minutes','segmentMinutes',1,120); }

// --- force highest resolution ---
let forceHD=true,lastHD=0;
function forceHighestRes(){
 if(!forceHD||Date.now()-lastHD<3000) return;
 const score=t=>{ t=String(t).toLowerCase();
   if(/source|original|ultra/.test(t)) return 9999;
   const m=t.match(/(2160|1440|1080|720|480|360|240)\s*p?/); return m?+m[1]:0; };
 let best=null,bestScore=0;
 document.querySelectorAll('button,li,div,span,option,[role="menuitem"],[role="option"]').forEach(el=>{
   if(el.children.length>2) return;
   const t=(el.textContent||'').trim(); if(t.length>30) return;
   const sc=score(t);
   // only quality-menu shaped items, not room titles/tags
   if(sc>bestScore&&/(p\b|source|original|ultra|hd|quality)/i.test(t)){best=el;bestScore=sc;}
 });
 // open settings/quality gear first if no quality items visible
 if(!best){
   const gear=[...document.querySelectorAll('button,[role="button"]')]
     .find(el=>/quality|settings|resolution/i.test(el.getAttribute('aria-label')||el.title||''));
   if(gear){ gear.click(); lastHD=Date.now(); setTimeout(()=>{lastHD=0;forceHighestRes();},600); }
   return;
 }
 const v=mainVideo();
 const current=v?Math.min(v.videoHeight||0,2160):0;
 if(bestScore>current||bestScore>=9999){
   if(best.tagName==='OPTION'){ best.parentElement.value=best.value;
     best.parentElement.dispatchEvent(new Event('change',{bubbles:true})); }
   else best.click();
   lastHD=Date.now();
   if(bestScore<9999) notify(`Forced ${bestScore}p`);
 }
}
setInterval(forceHighestRes,5000);



function keepMenu(menu){
 menu.addEventListener('click',e=>e.stopPropagation());
 menu.addEventListener('mousedown',e=>e.stopPropagation());
 menu.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation();});
 const close=e=>{
   if(e.type==='keydown'&&e.key!=='Escape') return;
   if(e.type==='mousedown'&&menu.contains(e.target)) return;
   menu.remove();
   document.removeEventListener('mousedown',close,true);
   document.removeEventListener('keydown',close,true);
 };
 setTimeout(()=>{ document.addEventListener('mousedown',close,true);
   document.addEventListener('keydown',close,true); },50);
}
const googleUser=slug=>window.open('https://www.google.com/search?q='+
 encodeURIComponent(`"${slug}" chaturbate OR onlyfans OR fansly OR twitter OR instagram`),'_blank');


// ===== v7.3 competitor catch-up =====
let performerNotes={}; try{performerNotes=GM_getValue('cb_notes')||{}}catch{}
const persistNotes=()=>{try{GM_setValue('cb_notes',performerNotes)}catch{}};
let blockedRooms=[]; try{blockedRooms=GM_getValue('cb_blocked')||[]}catch{}
const persistBlocked=()=>{try{GM_setValue('cb_blocked',blockedRooms)}catch{}};
function editNote(raw){ if(!raw)return; const slug=entryOf(raw);
 const v=prompt('Private note for '+slug+' (blank deletes):',performerNotes[slug]||'');
 if(v===null)return; if(v.trim())performerNotes[slug]=v.trim(); else delete performerNotes[slug];
 persistNotes();applyCardMods();notify('Note '+(v.trim()?'saved':'deleted')+' for '+slug); }
function toggleBlock(raw){ if(!raw)return; const slug=entryOf(raw);
 if(blockedRooms.includes(slug)){blockedRooms=blockedRooms.filter(x=>x!==slug);notify('Unhid '+slug);}
 else{blockedRooms.push(slug);notify('Blocked/hid '+slug);}
 persistBlocked();applyCardMods(); }
function snapshotVideo(v,name){ if(!v||v.readyState<2)return notify('No video frame yet');
 try{const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;
  c.getContext('2d').drawImage(v,0,0);const a=document.createElement('a');
  a.href=c.toDataURL('image/png');a.download=(name||'cb')+'-snap-'+Date.now()+'.png';a.click();
  notify('Snapshot saved');}catch(e){notify('Snapshot failed (canvas tainted?): '+e.message);} }
let speedIdx=2; const SPEEDS=[0.5,0.75,1,1.25,1.5,2];
function cycleSpeed(){ speedIdx=(speedIdx+1)%SPEEDS.length;const r=SPEEDS[speedIdx];
 document.querySelectorAll('video').forEach(v=>v.playbackRate=r);
 notify('Playback speed '+r+'x'+(r<1?' (drifting behind live)':''));return r; }
let fullPageOn=false;
function toggleFullPage(){ const v=mainVideo();if(!v)return notify('No video');
 fullPageOn=!fullPageOn;
 if(fullPageOn){v.dataset.cbPrevStyle=v.getAttribute('style')||'';
  v.style.cssText+=';position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;z-index:2147483645!important;background:#000;object-fit:contain';
  notify('Full-page video — Esc exits');}
 else{v.setAttribute('style',v.dataset.cbPrevStyle||'');notify('Full-page off');} }
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fullPageOn)toggleFullPage();});
function openDvr(){ const p=panel('cb-dvr','⏪ DVR rewind (rolling buffer)');
 const info=document.createElement('div');
 if(!bufferOn||!chunks.length){info.textContent='Turn Buffer ON first and let it accumulate — DVR here replays only your local rolling buffer (last '+settings.bufferSeconds+'s), it is not server-side timeshift.';
  p.insertBefore(info,p.lastChild);return;}
 const blob=new Blob(chunks.map(c=>c.data),{type:chunks[0].data.type||'video/webm'});
 const v=document.createElement('video');v.controls=true;v.style.width='420px';v.style.maxWidth='90vw';
 v.src=URL.createObjectURL(blob);
 const note=document.createElement('div');
 note.textContent='Seekable replay of last ~'+settings.bufferSeconds+'s. Live stream keeps playing underneath.';
 const speeds=document.createElement('div');
 SPEEDS.forEach(r=>{const b=document.createElement('button');b.textContent=r+'x';b.style.width='auto';
  b.onclick=()=>v.playbackRate=r;speeds.appendChild(b);});
 p.insertBefore(note,p.lastChild);p.insertBefore(v,p.lastChild);p.insertBefore(speeds,p.lastChild);
 v.play().catch(()=>{}); }
async function bioPeek(slug){ if(SITE!=='chaturbate'){window.open(roomUrl(entryOf(slug)),'_blank');return;} slug=slug||prompt('Username for bio peek:');if(!slug)return;
 const p=panel('cb-bio','👤 Bio: '+slug);const body=document.createElement('div');
 body.textContent='Loading…';body.style.cssText='max-width:420px;max-height:50vh;overflow:auto;white-space:pre-wrap';
 p.insertBefore(body,p.lastChild);
 try{const html=await gmFetch('https://chaturbate.com/'+encodeURIComponent(slug)+'/');
  const doc=new DOMParser().parseFromString(html,'text/html');
  const cand=[...doc.querySelectorAll('[class*="bio"],[id*="bio"],[class*="about"],[class*="profile"]')]
    .map(el=>(el.textContent||'').trim()).filter(t=>t.length>40).sort((a,b)=>b.length-a.length)[0];
  const meta=doc.querySelector('meta[name="description"]')?.content||'';
  body.textContent=(cand||meta||'No bio text found on public page (may require entering room / login).').slice(0,3000);
 }catch(e){body.textContent='Bio fetch failed: '+e.message;} }
function otherSiteLinks(raw){const slug=slugOnly(raw); const p=panel('cb-other','🌐 '+slug+' on other sites');
 [['Stripchat','https://stripchat.com/search/'+encodeURIComponent(slug)],
  ['Camsoda','https://www.camsoda.com/search?q='+encodeURIComponent(slug)],
  ['BongaCams','https://bongacams.com/search?q='+encodeURIComponent(slug)],
  ['Google handle','https://www.google.com/search?q='+encodeURIComponent('"'+slug+'" cam OR onlyfans OR fansly')]
 ].forEach(([label,url])=>{const b=document.createElement('button');b.textContent=label+' ↗';
  b.onclick=()=>window.open(url,'_blank');p.insertBefore(b,p.lastChild);});
 const n=document.createElement('div');n.textContent='Search links only — same handle does not prove same person.';
 p.insertBefore(n,p.lastChild); }
function openCardTools(){ const p=panel('cb-cards','📐 Card size / sort');
 const l=document.createElement('div');l.textContent='Card size: '+settings.cardSize+'%';
 const r=document.createElement('input');r.type='range';r.min=60;r.max=160;r.value=settings.cardSize;
 r.oninput=()=>{settings.cardSize=+r.value;save();l.textContent='Card size: '+r.value+'%';applyCardMods();};
 const sort=document.createElement('button');sort.textContent='Sort visible cards by viewers ↓';
 sort.onclick=()=>sortByViewers();
 p.insertBefore(l,p.lastChild);p.insertBefore(r,p.lastChild);p.insertBefore(sort,p.lastChild); }
function cardOf(a){return a.closest('li,article,[class*="room"]')||a.parentElement;}
function viewersOf(card){const m=(card?.textContent||'').match(/([\d,]+(?:\.\d+)?[kK]?)\s*(viewers?|watching)/i);
 return m?Math.round(parseFloat(m[1].replace(/,/g,''))*(/[kK]$/.test(m[1])?1000:1)):0;}
function sortByViewers(){ const cards=new Map();
 document.querySelectorAll('a[href]').forEach(a=>{const slug=slugFromUrl(a.href);if(!slug)return;
  const c=cardOf(a);if(c&&!cards.has(c))cards.set(c,viewersOf(c));});
 const byParent=new Map();
 [...cards.keys()].forEach(c=>{const par=c.parentElement;if(!par)return;
  if(!byParent.has(par))byParent.set(par,[]);byParent.get(par).push(c);});
 let moved=0;byParent.forEach(list=>{if(list.length<2)return;
  list.sort((a,b)=>cards.get(b)-cards.get(a)).forEach(c=>{c.parentElement.appendChild(c);moved++;});});
 notify(moved?'Sorted '+moved+' cards by viewers':'No sortable cards found'); }
function applyCardMods(){
 document.querySelectorAll('a[href]').forEach(a=>{const slug=slugFromUrl(a.href);if(!slug)return;
  const card=cardOf(a);if(!card)return;
  if(feat('blocklist'))card.style.display=blockedRooms.includes(slug)?'none':'';
  if(feat('cardSizeSort')&&settings.cardSize!==100){
    card.style.width=settings.cardSize+'%';card.style.maxWidth=settings.cardSize+'%';}
  // notes + info badges (one badge element per card)
  let badge=card.querySelector(':scope > .cb-card-badge');
  const parts=[];
  if(feat('performerNotes')&&performerNotes[slug])parts.push('📝 '+performerNotes[slug]);
  if(feat('infoBadges')){const t=card.textContent||'';
    const age=t.match(/\b(1[89]|[2-6]\d|70)\s*(y\.?o\.?|years? old)\b/i)||t.match(/(?:^|\s)(1[89]|[2-6]\d|70)(?=\s*(?:·|,|Female|Male|Couple|Trans|$))/);
    const price=t.match(/(\d+)\s*(tokens?\/min|tk\/min|tkn)/i);
    const loc=t.match(/\b(USA|United States|Colombia|Romania|Russia|Ukraine|Philippines|Canada|UK|Germany|France|Spain|Italy|Brazil|Mexico)\b/);
    if(age)parts.push(age[1]+'yo'); if(loc)parts.push('📍'+loc[1]); if(price)parts.push('🪙'+price[1]+'/min');}
  if(parts.length){ if(!badge){badge=document.createElement('div');badge.className='cb-card-badge';
     badge.style.cssText='position:relative;z-index:5;background:rgba(0,0,0,0.75);color:#ffb27a;font-size:11px;padding:2px 6px;border-radius:4px;margin:2px';
     card.prepend(badge);}
    badge.textContent=parts.join(' · '); }
  else if(badge)badge.remove();
  if(feat('hoverPreview')&&!card._cbHover){card._cbHover=true;
    let timer=null,prev=null;
    card.addEventListener('mouseenter',()=>{timer=setTimeout(async()=>{
      const url=await roomHls(slug);if(!url||!card.matches(':hover'))return;
      prev=document.createElement('video');prev.muted=true;prev.autoplay=true;prev.playsInline=true;
      prev.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:4;pointer-events:none;background:#000';
      if(getComputedStyle(card).position==='static')card.style.position='relative';
      card.appendChild(prev);
      if(prev.canPlayType('application/vnd.apple.mpegurl'))prev.src=url;
      else{ if(!window.Hls){await new Promise(res=>{const sc=document.createElement('script');
          sc.src='https://cdn.jsdelivr.net/npm/hls.js@1';sc.onload=res;sc.onerror=res;document.head.appendChild(sc);});}
        if(window.Hls&&Hls.isSupported()){const h=new Hls({maxBufferLength:10});
          h.loadSource(url);h.attachMedia(prev);prev._hls=h;} else prev.src=url; }
      prev.play().catch(()=>{});
    },600);});
    card.addEventListener('mouseleave',()=>{clearTimeout(timer);
      if(prev){try{prev._hls?.destroy()}catch{} prev.pause();prev.remove();prev=null;}});
  }
 });
 // CDN badge
 let cdn=document.getElementById('cb-cdn-badge');
 if(feat('cdnBadge')){const v=mainVideo();let host='';
   try{const src=v?.currentSrc||v?.src||'';
     host=src&&!src.startsWith('blob:')?new URL(src).host:'';}catch{}
   if(!host){const res=performance.getEntriesByType('resource')
     .filter(r=>/\.m3u8/.test(r.name)).pop();
     try{host=res?new URL(res.name).host:'';}catch{}}
   if(host){if(!cdn){cdn=document.createElement('div');cdn.id='cb-cdn-badge';
      cdn.style.cssText='position:fixed;left:10px;bottom:10px;z-index:2147483646;background:rgba(0,0,0,0.8);color:#9ad;font:11px sans-serif;padding:4px 8px;border-radius:5px;border:1px solid #345';
      document.body.appendChild(cdn);}
     cdn.textContent='CDN: '+host;}
 } else if(cdn)cdn.remove();
}
setInterval(applyCardMods,3000);
// chat translation (best effort, MyMemory free API)
const translateCache=new Map();
async function translateLine(text){ if(translateCache.has(text))return translateCache.get(text);
 const url='https://api.mymemory.translated.net/get?q='+encodeURIComponent(text.slice(0,400))+'&langpair=autodetect|en';
 const out=await new Promise((res,rej)=>GM_xmlhttpRequest({method:'GET',url,
   onload:r=>{try{res(JSON.parse(r.responseText)?.responseData?.translatedText||'')}catch{res('')}},
   onerror:()=>rej(new Error('translate failed'))}));
 translateCache.set(text,out);return out; }
setInterval(()=>{ if(!feat('chatTranslate'))return;
 document.querySelectorAll('[class*="chat"] [class*="message"],[class*="chat-message"]').forEach(async el=>{
  if(el._cbTr||el.querySelector('.cb-tr'))return;el._cbTr=true;
  const t=(el.textContent||'').trim();if(t.length<4||/^[\x00-\x7F]+$/.test(t))return;
  try{const tr=await translateLine(t);if(tr&&tr.toLowerCase()!==t.toLowerCase()){
    const s=document.createElement('span');s.className='cb-tr';
    s.style.cssText='display:block;color:#9ad;font-size:11px';s.textContent='🌐 '+tr;el.appendChild(s);}}
  catch{}
 });
},4000);
// segmented recording watcher
let recStartedAt=0;
setInterval(async()=>{ if(manualRec&&!recStartedAt)recStartedAt=Date.now();
 if(!manualRec){recStartedAt=0;return;}
 if(!feat('segmentedRecord'))return;
 const mins=Math.max(1,settings.segmentMinutes||20);
 if(Date.now()-recStartedAt>=mins*60000){recStartedAt=Date.now();
   notify('Segment saved ('+mins+' min) — restarting recording');
   toggleRecord(); setTimeout(()=>{if(!manualRec)toggleRecord();},800);} },5000);

// --- right-click thumbnail (front page) ---
document.addEventListener('contextmenu',e=>{
 const a=e.target.closest('a[href]'); if(!a) return;
 const slug=slugFromUrl(a.href); if(!slug||slug===currentRoom()) return;
 e.preventDefault();e.stopPropagation();
 document.querySelectorAll('.cb-menu').forEach(m=>m.remove());
 const menu=document.createElement('div');menu.className='cb-menu';
 menu.style.left=Math.min(e.clientX,innerWidth-210)+'px';
 menu.style.top=Math.min(e.clientY,innerHeight-340)+'px';
 const item=(label,fn)=>{const d=document.createElement('div');d.textContent=label;
  d.onclick=()=>{menu.remove();fn();};menu.appendChild(d);};
 const head=document.createElement('div');head.textContent=slug;head.style.opacity='.6';head.style.cursor='default';
 menu.appendChild(head);
 item('➕ Add to Multi',()=>addRoom(slug));
 item('👥 Add + Open Multi',()=>{addRoom(slug);openMulti();});
 item('⏺ Record Immediately',()=>window.open(roomUrl(slug)+'/#cb-record','_blank'));
 item('🔎 Google Username (other presence)',()=>googleUser(slug));
 item('💾 Buffer Immediately',()=>window.open(roomUrl(slug)+'/#cb-buffer','_blank'));
 item('📝 Edit note',()=>editNote(slug));
 item(blockedRooms.includes(slug)?'↩ Unhide room':'🚫 Block / hide room',()=>toggleBlock(slug));
 item('👤 Bio peek (no enter)',()=>bioPeek(slug));
 item('🌐 Other sites (Stripchat/Camsoda/Bonga)',()=>otherSiteLinks(slug));
 document.body.appendChild(menu);
 keepMenu(menu);
},true);
// auto-start from thumbnail Record/Buffer
if(location.hash==='#cb-record'||location.hash==='#cb-buffer'){
 const want=location.hash; history.replaceState(null,'',location.pathname);
 let tries=0; const iv=setInterval(()=>{ const v=mainVideo();
   if(v&&v.readyState>=2&&v.videoWidth){ clearInterval(iv);
     if(want==='#cb-record'&&!manualRec) toggleRecord();
     if(want==='#cb-buffer'&&!bufferOn) toggleBuffer(); }
   if(++tries>30){clearInterval(iv);notify('Auto-record: player never became ready');}
 },1000);
}



// --- Pretty Mode: sweeping theme, toggleable, persisted ---
let prettyMode=true;
try{const v=GM_getValue('cb_pretty'); if(v!==undefined)prettyMode=!!v;}catch{}
const prettyCSS=`
 /* warm off-white theme: no black homepage/separators, orange/pink accents kept */
 html.cb-pretty{--cb-bg:#f4f1ec;--cb-card:#fffdf9;--cb-line:#e3dacc;--cb-txt:#26221d;
  --cb-dim:#6b5f4f;--cb-orange:#f47321;--cb-pink:#e91e63;scrollbar-color:#cbbfa9 #f4f1ec}
 html.cb-pretty body{background:var(--cb-bg)!important;color:var(--cb-txt)!important;
  font-family:-apple-system,"Segoe UI",Inter,Roboto,sans-serif!important;-webkit-font-smoothing:antialiased}
 html.cb-pretty a{color:#b44a08} html.cb-pretty a:hover{color:var(--cb-pink)}
 html.cb-pretty hr{border-color:var(--cb-line)!important;background:var(--cb-line)!important}
 /* header / nav */
 html.cb-pretty header,html.cb-pretty nav,html.cb-pretty [class*="header"],html.cb-pretty [class*="topbar"]{
  background:linear-gradient(180deg,#fffdf9,#f7f2ea)!important;color:var(--cb-txt)!important;
  border-bottom:1px solid var(--cb-line)!important;box-shadow:0 4px 24px rgba(90,70,40,0.12)!important}
 /* room cards / thumbnails: white cards on off-white, soft separators */
 html.cb-pretty [class*="room"],html.cb-pretty [class*="thumb"],html.cb-pretty li[class*="room"]{
  background:var(--cb-card)!important;color:var(--cb-txt)!important;border-radius:14px!important;
  border:1px solid var(--cb-line)!important;box-shadow:0 2px 10px rgba(90,70,40,0.08)!important}
 html.cb-pretty aside,html.cb-pretty [class*="sidebar"]{background:transparent!important;color:var(--cb-txt)!important}
 html.cb-pretty img{border-radius:12px}
 html.cb-pretty [class*="room"] img,html.cb-pretty a[href*="/"] img{
  transition:transform 0.25s ease,box-shadow 0.25s ease}
 html.cb-pretty [class*="room"]:hover img{transform:scale(1.03);
  box-shadow:0 12px 32px rgba(90,70,40,0.28),0 0 0 2px var(--cb-orange)}
 /* buttons */
 html.cb-pretty button,html.cb-pretty input[type="submit"],html.cb-pretty [class*="btn"]{
  border-radius:9px!important;transition:filter 0.15s,transform 0.1s}
 html.cb-pretty button:hover,html.cb-pretty [class*="btn"]:hover{filter:brightness(1.06)}
 html.cb-pretty button:active{transform:scale(0.97)}
 /* inputs */
 html.cb-pretty input,html.cb-pretty textarea,html.cb-pretty select{
  background:#fff!important;color:var(--cb-txt)!important;border:1px solid var(--cb-line)!important;
  border-radius:9px!important;padding:7px 10px!important;outline:none!important}
 html.cb-pretty input:focus,html.cb-pretty textarea:focus{
  border-color:var(--cb-orange)!important;box-shadow:0 0 0 3px rgba(244,115,33,0.25)!important}
 /* chat */
 html.cb-pretty [class*="chat"]{background:#faf7f1!important;color:var(--cb-txt)!important}
 html.cb-pretty [class*="chat"] [class*="message"],html.cb-pretty [class*="chat-message"]{
  border-radius:10px;padding:3px 8px;margin:2px 4px}
 html.cb-pretty [class*="chat"] [class*="message"]:hover{background:#f0e8dc}
 /* panels / menus / dialogs */
 html.cb-pretty [class*="modal"],html.cb-pretty [class*="dialog"],html.cb-pretty [class*="dropdown"],
 html.cb-pretty [class*="popup"],html.cb-pretty [role="dialog"]{
  background:var(--cb-card)!important;color:var(--cb-txt)!important;border:1px solid var(--cb-line)!important;
  border-radius:14px!important;box-shadow:0 16px 48px rgba(90,70,40,0.25)!important}
 html.cb-pretty table{background:transparent!important;color:var(--cb-txt)!important}
 html.cb-pretty [class*="tag"]{border-radius:20px!important;padding:2px 10px!important}
 html.cb-pretty ::selection{background:var(--cb-orange);color:#fff}
 html.cb-pretty ::-webkit-scrollbar{width:10px;height:10px}
 html.cb-pretty ::-webkit-scrollbar-track{background:#f4f1ec}
 html.cb-pretty ::-webkit-scrollbar-thumb{background:#cbbfa9;border-radius:6px;border:2px solid #f4f1ec}
 html.cb-pretty ::-webkit-scrollbar-thumb:hover{background:var(--cb-orange)}
 /* our own GUI on off-white: dock + Features panel light, tour stays dark-on-dim for contrast */
 html.cb-pretty #cb-dock{background:var(--cb-card);color:var(--cb-txt);border-color:var(--cb-orange);
  box-shadow:0 4px 20px rgba(90,70,40,0.15)}
 html.cb-pretty #cb-dock h4 span{color:#b44a08}
 html.cb-pretty #cb-dock select,html.cb-pretty #cb-dock input{background:#fff;color:var(--cb-txt);border-color:var(--cb-line)}
 html.cb-pretty .cb-tagchip{background:#f7f2ea;color:var(--cb-txt);border-color:var(--cb-line)}
 html.cb-pretty .cb-tagchip.cb-foryou{background:linear-gradient(90deg,var(--cb-orange),var(--cb-pink));color:#fff}
 html.cb-pretty #cb-dock .cb-restore{color:#b44a08;border-color:var(--cb-line)}
 html.cb-pretty #cb-features{background:var(--cb-card);color:var(--cb-txt)}
 html.cb-pretty #cb-features .search{border-bottom-color:var(--cb-line)}
 html.cb-pretty #cb-features .search input{background:#fff;color:var(--cb-txt);border-color:var(--cb-line)}
 html.cb-pretty #cb-features h4{color:#b44a08}
 html.cb-pretty .cb-feat:hover{background:#f7f2ea}
 html.cb-pretty .cb-feat .desc{color:var(--cb-dim)}
 html.cb-pretty #cb-features .actions{border-top-color:var(--cb-line)}
 html.cb-pretty #cb-features .actions button{background:#f7f2ea;color:var(--cb-txt);border-color:var(--cb-line)}
 html.cb-pretty #cb-features .note{background:#f7f2ea;color:var(--cb-dim)}
 /* bold text under usernames: subject, stats, card meta */
 html.cb-pretty [class*="room"] a,html.cb-pretty [class*="room"] div,html.cb-pretty [class*="room"] span,
 html.cb-pretty [class*="thumb"] div,html.cb-pretty [class*="subject"],html.cb-pretty [class*="title"]{
  font-weight:700!important}
 html.cb-pretty #cb-titlebar{font-weight:900}
 @media (prefers-reduced-motion:reduce){html.cb-pretty *{transition:none!important}}
`;
try{GM_addStyle(prettyCSS)}catch{const st=document.createElement('style');st.textContent=prettyCSS;document.head.appendChild(st);}
function applyPretty(){document.documentElement.classList.toggle('cb-pretty',prettyMode);}
applyPretty();
function addTitlebar(){if(document.getElementById('cb-titlebar'))return;
 const d=document.createElement('div');d.id='cb-titlebar';
 d.textContent='💦 ManyCam Mayhem 💦 — by STROKENET';
 d.style.cssText='position:sticky;top:0;z-index:2147483644;text-align:center;padding:10px;'+
  'font:900 26px/1.2 system-ui,Segoe UI,Arial,sans-serif;letter-spacing:0.02em;'+
  'background:linear-gradient(90deg,#f47321,#e91e63);color:#fff;box-shadow:0 4px 20px rgba(0,0,0,0.25)';
 (document.body||document.documentElement).prepend(d);}
setTimeout(addTitlebar,300);setInterval(addTitlebar,3000);
function togglePretty(){prettyMode=!prettyMode;try{GM_setValue('cb_pretty',prettyMode)}catch{}
 applyPretty();notify('🎨 Pretty Mode '+(prettyMode?'ON':'OFF'));}

// --- clean UI: remove annoying original-interface parts ---
let cleanUI=true;
const cleanCSS=`
 html.cb-clean [class*="advert"],html.cb-clean [id*="advert"],html.cb-clean [class*="banner-ad"],
 html.cb-clean iframe[src*="ads"],html.cb-clean iframe[src*="doubleclick"],html.cb-clean iframe[src*="exoclick"],
 html.cb-clean [class*="promo"],html.cb-clean [class*="upsell"],html.cb-clean [class*="nag"],
 html.cb-clean [class*="cookie"],html.cb-clean [id*="cookie"],html.cb-clean [class*="consent"],
 html.cb-clean [class*="signup-banner"],html.cb-clean [class*="join-banner"],
 html.cb-clean [class*="app-banner"],html.cb-clean [class*="download-app"],
 html.cb-clean [class*="newsletter"],html.cb-clean [class*="notification-prompt"],
 html.cb-clean footer,html.cb-clean [class*="site-footer"]{display:none!important}
`;
try{GM_addStyle(cleanCSS)}catch{const st=document.createElement('style');st.textContent=cleanCSS;document.head.appendChild(st);}
function applyClean(){
 document.documentElement.classList.toggle('cb-clean',cleanUI);
 if(!cleanUI) return;
 // text-based nags/popups the CSS can't catch; never touch player/chat/menu/panels
 document.querySelectorAll('div,section,aside').forEach(el=>{
   if(el.closest('.cb-menu,.cb-panel,#cb-bar,video')) return;
   if(el.querySelector('video,textarea,input[type="text"]')) return;
   const t=(el.textContent||'').trim();
   if(t.length>220) return;
   if(/^(sign up (free|now)|join (free|now)|create (a )?free account|enable notifications|allow notifications|download (our|the) app|get the app|we use cookies|accept cookies)/i.test(t)
      && el.children.length<=6){
     const r=el.getBoundingClientRect();
     if(r.width>0&&r.height>0&&r.height<260) el.style.setProperty('display','none','important');
   }
 });
 // auto-dismiss cookie/consent buttons
 document.querySelectorAll('button').forEach(b=>{
   if(/^(accept( all)? cookies?|got it|i agree|allow all)$/i.test((b.textContent||'').trim())
      && b.closest('[class*="cookie"],[id*="cookie"],[class*="consent"]')) b.click();
 });
}
setInterval(applyClean,3000);


function openCollections(){
 const p=panel('cb-collections','💾 MULTICAM VIEWER Collections');
 const names=Object.keys(collections);
 const info=document.createElement('div');
 info.textContent=names.length?'Saved collections (click to load into MULTICAM VIEWER):':'No collections yet — save from MULTICAM VIEWER window GUI.';
 p.insertBefore(info,p.lastChild);
 names.forEach(name=>{
   const row=document.createElement('div');row.style.display='flex';row.style.gap='4px';
   const load=document.createElement('button');const _slugs=Array.isArray(collections[name])?collections[name]:(collections[name].slugs||[]);load.textContent=`📂 ${name} (${_slugs.length})`;
   load.onclick=()=>{queue=[..._slugs];persistQueue();
     if(window.__cbMV&&!window.__cbMV.closed){window.__cbMV.close();window.__cbMV=null;}
     openMulti();};
   const del=document.createElement('button');del.textContent='✕';del.style.width='36px';
   del.onclick=()=>{delete collections[name];persistCollections();openCollections();};
   row.append(load,del);p.insertBefore(row,p.lastChild);
 });
 const saveBtn=document.createElement('button');
 saveBtn.textContent='💾 Save current queue as collection';
 saveBtn.onclick=()=>{const name=prompt('Collection name:');if(!name)return;
   collections[name]=[...queue];persistCollections();openCollections();notify('Saved '+name);};
 p.insertBefore(saveBtn,p.lastChild);
}

// --- thumbnail add buttons (generic room links) ---
function addThumbButtons(){ document.querySelectorAll('.cb-add').forEach(b=>b.remove()); }
// --- right-click menu + tiny overlay ---
document.addEventListener('contextmenu',e=>{
 const v=mainVideo(); if(!v) return;
 const r=v.getBoundingClientRect();
 if(!(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)) return;
 e.preventDefault();e.stopPropagation();
 document.querySelectorAll('.cb-menu').forEach(m=>m.remove());
 const menu=document.createElement('div');menu.className='cb-menu';
 menu.style.left=Math.min(e.clientX,innerWidth-200)+'px';
 menu.style.top=Math.min(e.clientY,innerHeight-300)+'px';
 const item=(label,fn)=>{const d=document.createElement('div');d.textContent=label;
  d.onclick=()=>{menu.remove();fn();};menu.appendChild(d);};
 item('➕ Add User to Multi',()=>addRoom(currentRoom()));
 item('🔎 Google Username (other presence)',()=>{const r=currentRoom(); if(r)googleUser(r); else notify('No username on this page');});
 item('👥 Open Multi-Cam (own page)',openMulti);
 item(bufferOn?'⏹ Buffer OFF':'💾 Buffer ON (rolling)',toggleBuffer);
 item('✂️ Save Clip (buffer)',saveClip);
 item(manualRec?'⏹ Stop Record':'⏺ Record',toggleRecord);
 item('🎙 Voice Boost / Music',openVoice);
 item('＋ Zoom In',()=>{zoom=Math.min(4,zoom+0.2);applyZoom(v);});
 item('－ Zoom Out',()=>{zoom=Math.max(1,zoom-0.2);if(zoom===1)panX=panY=0;applyZoom(v);});
 item('↺ Reset Zoom',()=>{zoom=1;panX=panY=0;v.style.transform='';});
 item(forceHD?'📺 Force Highest Res: ON':'📺 Force Highest Res: OFF',()=>{forceHD=!forceHD;lastHD=0;if(forceHD)forceHighestRes();notify('Force highest res '+(forceHD?'ON':'OFF'));});
 item(cleanUI?'🧹 Clean UI: ON':'🧹 Clean UI: OFF',()=>{cleanUI=!cleanUI;applyClean();notify('Clean UI '+(cleanUI?'ON':'OFF'));});
 item('📸 Snapshot',()=>snapshotVideo(v,currentRoom()||'cb'));
 item('⏩ Playback speed ('+SPEEDS[speedIdx]+'x)',()=>cycleSpeed());
 item('⏪ DVR rewind (buffer)',openDvr);
 item(fullPageOn?'⛶ Full-page video: ON':'⛶ Full-page video: OFF',toggleFullPage);
 item('📝 Edit note',()=>editNote(currentRoom()));
 item('👤 Bio peek',()=>bioPeek(currentRoom()));
 item('🌐 Other sites',()=>{const r=currentRoom();if(r)otherSiteLinks(r);});
 item('✨ Features (96 toggles)',openFeatures);
 item(prettyMode?'🎨 Pretty Mode: ON':'🎨 Pretty Mode: OFF',togglePretty);
 item('⚙️ Settings',openSettings);
 document.body.appendChild(menu);
 keepMenu(menu);
},true);
function updateBar(){ const bar=document.getElementById('cb-bar'); if(!bar)return;
 bar.querySelector('[data-k=buf]').classList.toggle('rec',bufferOn);
 bar.querySelector('[data-k=rec]').classList.toggle('rec',manualRec); }

// ===== v8.2 Sidebar tools: GUI in the tags-section void + personalized tags =====
let cbTagData={forYou:[],categories:{},all:[]};
try{const c=GM_getValue('cb_tagcache');if(c&&Date.now()-c.ts<6*3600e3)cbTagData=c.data||cbTagData;}catch{}
const cbTagHref=t=>t.href||('https://chaturbate.com/tag/'+encodeURIComponent(t.slug)+'/');
function cbCollectTags(root){
 const out=new Map();
 (root||document).querySelectorAll('a[href*="/tag/"]').forEach(a=>{
  const m=(a.getAttribute('href')||'').match(/\/tag\/([^/?#]+)/);if(!m)return;
  const slug=decodeURIComponent(m[1]).toLowerCase();
  if(!out.has(slug))out.set(slug,{slug,label:(a.textContent||slug).trim().replace(/^#/,'')||slug,href:a.href});
 });
 return [...out.values()];
}
function cbSuggestedTags(root){
 // tags inside suggested/recommended/for-you/discover sections = personalized for this user
 const out=new Map();
 (root||document).querySelectorAll('section,aside,div').forEach(el=>{
  const head=el.querySelector(':scope > h1,:scope > h2,:scope > h3,:scope > h4');
  const label=((head&&head.textContent)||el.getAttribute('aria-label')||'');
  if(!/suggest|recommend|for you|discover|similar|because you/i.test(label))return;
  cbCollectTags(el).forEach(t=>out.set(t.slug,t));
 });
 return [...out.values()];
}
function cbCategorize(root){
 const cats={};
 (root||document).querySelectorAll('h1,h2,h3,h4').forEach(h=>{
  const name=(h.textContent||'').trim();if(!name||name.length>60)return;
  let el=h.nextElementSibling,tags=[];
  for(let i=0;el&&i<4;i++,el=el.nextElementSibling){
   if(/^H[1-4]$/.test(el.tagName))break;
   tags=tags.concat(cbCollectTags(el));
  }
  if(tags.length)cats[name]=[...new Map(tags.map(t=>[t.slug,t])).values()];
 });
 return cats;
}
async function cbRefreshTags(){
 const pageAll=cbCollectTags(document);
 const pageForYou=feat('personalizedTags')?cbSuggestedTags(document):[];
 let cats=cbCategorize(document),forYou=pageForYou,all=pageAll;
 if(feat('personalizedTags')&&SITE==='chaturbate'){
  try{ // Discover page is personalized per logged-in user; scrape its categories + suggested tags
   const html=await gmFetch('https://chaturbate.com/discover/');
   const doc=new DOMParser().parseFromString(html,'text/html');
   const dCats=cbCategorize(doc),dFor=cbSuggestedTags(doc),dAll=cbCollectTags(doc);
   if(Object.keys(dCats).length)cats=Object.assign({},cats,dCats);
   forYou=[...new Map(forYou.concat(dFor).map(t=>[t.slug,t])).values()];
   all=[...new Map(all.concat(dAll).map(t=>[t.slug,t])).values()];
  }catch(e){/* honest fallback: page tags only */}
 }
 if(all.length||forYou.length){
  cbTagData={forYou,categories:cats,all:all.sort((a,b)=>a.slug.localeCompare(b.slug))};
  try{GM_setValue('cb_tagcache',{ts:Date.now(),data:cbTagData})}catch{}
  cbRenderTags();
 }
}
function cbRenderTags(){
 const sel=document.getElementById('cb-tagsel'),list=document.getElementById('cb-taglist');
 if(!sel||!list)return;
 const q=(document.getElementById('cb-tagsearch')?.value||'').toLowerCase();
 const forYouSlugs=new Set(cbTagData.forYou.map(t=>t.slug));
 const match=t=>!q||t.slug.includes(q)||t.label.toLowerCase().includes(q);
 sel.innerHTML='<option value="">🏷 Tags — pick one…</option>';
 const group=(label,tags)=>{const ts=tags.filter(match);if(!ts.length)return;
  const g=document.createElement('optgroup');g.label=label;
  ts.forEach(t=>{const o=document.createElement('option');o.value=cbTagHref(t);
   o.textContent=(forYouSlugs.has(t.slug)?'★ ':'#')+t.label;g.appendChild(o);});
  sel.appendChild(g);};
 if(cbTagData.forYou.length)group('★ For you — from your suggested accounts',cbTagData.forYou);
 Object.entries(cbTagData.categories).forEach(([name,tags])=>group(name,tags));
 group('All tags A–Z',cbTagData.all);
 list.innerHTML='';
 const seen=new Set();
 cbTagData.forYou.concat(cbTagData.all).filter(match).forEach(t=>{
  if(seen.has(t.slug))return;seen.add(t.slug);
  const b=document.createElement('button');
  b.className='cb-tagchip'+(forYouSlugs.has(t.slug)?' cb-foryou':'');
  b.textContent=(forYouSlugs.has(t.slug)?'★ #':'#')+t.label;
  b.title=forYouSlugs.has(t.slug)?'From your suggested accounts':'Tag: '+t.label;
  b.onclick=()=>{location.href=cbTagHref(t);};
  list.appendChild(b);
 });
 if(!seen.size)list.innerHTML='<span style="color:#999;font-size:12px">No tags found on this page yet.</span>';
}
function cbFindTagsSection(){
 // right-side section dense with tag links, not the main grid/player
 let best=null,bestScore=0;
 document.querySelectorAll('aside,section,div').forEach(el=>{
  if(el.id==='cb-dock'||el.closest('#cb-dock')||el.querySelector('video'))return;
  const tags=el.querySelectorAll('a[href*="/tag/"]').length;
  if(tags<5)return;
  const r=el.getBoundingClientRect();
  if(r.width<120||r.width>560||r.height<80)return;
  let score=tags;
  if(r.left>innerWidth*0.55)score+=20;               // right side preferred
  if(/tag|sidebar|filter|categor/i.test(el.className+' '+el.id))score+=10;
  if(el.querySelectorAll('img').length>tags)score-=15; // thumbnail grid, not tags rail
  if(score>bestScore){bestScore=score;best=el;}
 });
 return best;
}

function attachBar(){
 if(document.getElementById('cb-dock'))return;
 const dock=document.createElement('div');dock.id='cb-dock';
 dock.innerHTML='<h4>🎥 ManyCam Mayhem <span>STROKENET</span></h4>'+
  '<select id="cb-tagsel" title="Tags: For you first, then Discover categories, then A-Z"></select>'+
  '<input id="cb-tagsearch" placeholder="Search tags…">'+
  '<div id="cb-taglist"></div><div id="cb-bar"></div>'+
  '<button class="cb-restore" id="cb-restore-tags">↩ Restore site tags section</button>';
 const bar=dock.querySelector('#cb-bar');
 const mk=(k,txt,title,fn)=>{const b=document.createElement('button');b.className='cb-btn';b.dataset.k=k;
  b.textContent=txt;b.title=title;b.onclick=fn;return b;};
 bar.append(mk('multi','👥 MULTICAM VIEWER','Open MULTICAM VIEWER popup',openMulti),
  mk('buf','💾','Rolling buffer on/off',toggleBuffer),
  mk('clip','✂️','Save clip from buffer',saveClip),
  mk('rec','⏺','Record',toggleRecord),
  mk('voice','🎙','Voice boost',openVoice),
  mk('zin','+','Zoom in',()=>{const v=mainVideo();if(v){zoom=Math.min(4,zoom+0.2);applyZoom(v);}}),
  mk('zout','−','Zoom out',()=>{const v=mainVideo();if(v){zoom=Math.max(1,zoom-0.2);applyZoom(v);}}),
  mk('hd','HD','Force highest resolution on/off',()=>{forceHD=!forceHD;lastHD=0;if(forceHD)forceHighestRes();notify('Force highest res '+(forceHD?'ON':'OFF'));}),
  mk('col','💾','MULTICAM VIEWER collections',openCollections),
  mk('feat','✨','Features (96 toggles)',openFeatures),
  mk('pretty','🎨','Pretty Mode on/off',togglePretty),
  mk('set','⚙️','Settings',openSettings));
 dock.querySelector('#cb-tagsel').onchange=e=>{if(e.target.value)location.href=e.target.value;};
 dock.querySelector('#cb-tagsearch').oninput=cbRenderTags;
 const host=feat('sidebarTools')?cbFindTagsSection():null;
 if(host){ // live in the void the tags section occupied; no overlay on real estate
  host.dataset.cbHidden='1';host.style.display='none';
  host.parentElement.insertBefore(dock,host);
 }else{
  dock.classList.add('cb-floating');
  (document.body||document.documentElement).appendChild(dock);
 }
 dock.querySelector('#cb-restore-tags').onclick=()=>{
  document.querySelectorAll('[data-cb-hidden]').forEach(el=>{el.style.display='';delete el.dataset.cbHidden;});
  dock.classList.add('cb-floating');document.body.appendChild(dock);
  notify('Site tags section restored — tools floating. Toggle Sidebar tools in Features to change default.');
 };
 cbRenderTags();updateBar();
 if(!attachBar._tagsFetched){attachBar._tagsFetched=true;setTimeout(cbRefreshTags,600);}
}
// ===== v8 GUI/UX module (all gated by toggles; no polling when off) =====
const UPDATE_URL=''; // paste GreasyFork script page URL to enable update checker
let v8cfg={density:'comfortable',font:100,accent:'#f47321',soundVol:0.3,breakHrs:2,filterPresets:[]};
try{Object.assign(v8cfg,GM_getValue('cb_v8cfg')||{})}catch{}
const persistV8=()=>{try{GM_setValue('cb_v8cfg',v8cfg)}catch{}};
GM_addStyle(`
 html.cb-v8-density-compact [class*="room"]{margin:2px!important;padding:2px!important}
 html.cb-v8-density-comfortable [class*="room"]{margin:10px!important}
 html.cb-v8-theater video{max-width:100%!important;width:100%!important}
 html.cb-v8-theater [class*="chat"]{max-height:100vh}
 html.cb-v8-fullwidth aside,html.cb-v8-fullwidth [class*="sidebar"]{display:none!important}
 html.cb-v8-fullwidth main,html.cb-v8-fullwidth [class*="content"]{max-width:100%!important;width:100%!important}
 html.cb-v8-clutter [class*="social"],html.cb-v8-clutter [class*="tag-list"],html.cb-v8-clutter [class*="viewer-count"]{display:none!important}
 html.cb-v8-focus :focus-visible{outline:3px solid var(--cb-accent,#f47321)!important;outline-offset:2px}
 html.cb-v8-cursor video{cursor:grab} html.cb-v8-cursor video:active{cursor:grabbing}
 html.cb-v8-trans *{transition:opacity 0.2s,transform 0.2s}
 .cb-pill{position:absolute;top:6px;left:6px;z-index:60;background:rgba(0,0,0,0.7);color:#fff;
  font:11px sans-serif;padding:2px 8px;border-radius:20px;pointer-events:none}
 .cb-seen-dim{opacity:0.45;filter:grayscale(0.6)}
 .cb-shimmer{background:linear-gradient(100deg,#222 40%,#333 50%,#222 60%);background-size:200% 100%;
  animation:cbsh 1.2s infinite}@keyframes cbsh{to{background-position:-200% 0}}
 .cb-health{position:absolute;top:8px;right:8px;z-index:61;width:14px;height:14px;border-radius:50%;
  border:2px solid #fff;box-shadow:0 1px 6px rgba(0,0,0,0.6)}
 .cb-goalring{position:absolute;bottom:44px;right:10px;z-index:61;background:rgba(0,0,0,0.7);color:#fff;
  font:11px sans-serif;padding:5px 9px;border-radius:20px}
 #cb-palette{position:fixed;top:12vh;left:50%;transform:translateX(-50%);z-index:2147483647;width:min(520px,92vw);
  background:#1a1a20;border:1px solid var(--cb-accent,#f47321);border-radius:14px;padding:10px;
  box-shadow:0 20px 60px rgba(0,0,0,0.75);font:14px sans-serif;color:#fff}
 #cb-palette input{width:100%;box-sizing:border-box;padding:10px;border-radius:9px;border:1px solid #444;background:#111;color:#fff}
 #cb-palette div{padding:8px 10px;cursor:pointer;border-radius:8px}#cb-palette div:hover{background:#2a2a33}
 .cb-tipglow{background:rgba(255,193,7,0.18)!important;border-left:3px solid gold}
 .cb-chatshield-hidden{display:none!important}
`);
const v8on=k=>feat(k);
let v8timers=[],v8obs=[];
function v8clear(){v8timers.forEach(clearInterval);v8timers=[];v8obs.forEach(o=>o.disconnect());v8obs=[];
 document.querySelectorAll('.cb-pill,.cb-health,.cb-goalring,#cb-watchrow,#cb-bw').forEach(e=>e.remove());}
function uiBeep(f=880){if(!v8on('uiSounds'))return;try{const ac=uiBeep.ac||(uiBeep.ac=new AudioContext());
 const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=v8cfg.soundVol*0.15;
 o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+0.08);}catch{}}
function roomCards(){const seen=new Set(),out=[];
 document.querySelectorAll('a[href]').forEach(a=>{const slug=slugFromUrl(a.href);if(!slug||seen.has(slug))return;
  const img=a.querySelector('img');
  const ok=img&&(img.alt===slugOnly(slug)||/thumb\.live\.mmcdn\.com/.test(img.src||'')||a.getBoundingClientRect().width>80);
  if(ok||a.getBoundingClientRect().width>80){seen.add(slug);out.push(a);}});
 return out;}

function applyV8(){
 v8clear();
 const H=document.documentElement;
 H.classList.toggle('cb-v8-density-compact',v8on('density')&&v8cfg.density==='compact');
 H.classList.toggle('cb-v8-density-comfortable',v8on('density')&&v8cfg.density!=='compact');
 H.classList.toggle('cb-v8-theater',v8on('theater'));
 H.classList.toggle('cb-v8-fullwidth',v8on('fullWidth'));
 H.classList.toggle('cb-v8-clutter',v8on('reducedClutter'));
 H.classList.toggle('cb-v8-focus',v8on('focusRing'));
 H.classList.toggle('cb-v8-cursor',v8on('cursorStates'));
 H.classList.toggle('cb-v8-trans',v8on('transitions'));
 H.style.setProperty('--cb-accent',v8on('accent')?v8cfg.accent:'#f47321');
 if(document.body)document.body.style.fontSize=v8on('fontScale')?(v8cfg.font/100*16)+'px':'';
 if(v8on('cardPills')||v8on('seenDim')||v8on('skeleton')){
  const scan=()=>roomCards().forEach(a=>{const slug=slugFromUrl(a.href);if(!slug)return;
   a.style.position=a.style.position||'relative';
   if(v8on('skeleton'))a.classList.add('cb-shimmer');
   if(v8on('seenDim')&&seenRooms&&seenRooms[slug])a.classList.add('cb-seen-dim');
   if(v8on('cardPills')&&!a.querySelector('.cb-pill')){
    const t=(a.textContent||'').replace(/\s+/g,' ');
    const viewers=(t.match(/([\d,.]+[kK]?)\s*(viewers?|watching)/i)||[])[1];
    if(viewers){const pill=document.createElement('span');pill.className='cb-pill';
     pill.textContent='👁 '+viewers;a.appendChild(pill);}}});
  scan();v8timers.push(setInterval(scan,4000));}
 if(v8on('infiniteScroll')&&!currentRoom()){
  let page=1,loading=false;
  const onScroll=async()=>{if(loading)return;
   if(innerHeight+scrollY<document.body.scrollHeight-1200)return;
   loading=true;page++;
   try{const html=await gmFetch(location.origin+location.pathname+'?page='+page);
    const doc=new DOMParser().parseFromString(html,'text/html');
    const grid=roomCards()[0]?.parentElement;
    if(grid)doc.querySelectorAll('a[href] img').forEach(img=>{
     const a=img.closest('a');if(a&&slugFromUrl(a.href))grid.appendChild(document.importNode(a,true));});
   }catch{} loading=false;};
  addEventListener('scroll',onScroll,{passive:true});
  v8obs.push({disconnect:()=>removeEventListener('scroll',onScroll)});}
 if((v8on('watchlistRow')||v8on('recentOffline'))&&watchlist.length&&!currentRoom()){
  (async()=>{const live=[],off=[];
   for(const slug of watchlist){if(await roomHls(entryOf(slug)))live.push(slug);
    else if(liveHistory[slug]||liveHistory[entryOf(slug)])off.push(slug);}
   if(!live.length&&!off.length)return;
   const row=document.createElement('div');row.id='cb-watchrow';
   row.style.cssText='padding:10px 14px;background:#17171d;border-bottom:1px solid #333;font:13px sans-serif;color:#fff';
   row.innerHTML=(v8on('watchlistRow')&&live.length?'⭐ Live favorites: '+live.map(x=>
     `<a href="${roomUrl(entryOf(x))}" style="color:#ffb27a">${escHtml(x)}</a>`).join(' · '):'')+
    (v8on('recentOffline')&&off.length?'<br>🌙 Recently offline: '+off.map(escHtml).join(', '):'');
   document.body&&document.body.prepend(row);})();}
 if(v8on('chatShield')||v8on('chatColors')){
  const seen=new Map();
  const scan=()=>document.querySelectorAll('[class*="chat"] [class*="message"],[class*="chat-message"]').forEach(m=>{
   if(m.dataset.cbV8)return;m.dataset.cbV8='1';const t=(m.textContent||'').trim();
   if(v8on('chatShield')){const caps=t.length>12&&t===t.toUpperCase();
    const n=(seen.get(t)||0)+1;seen.set(t,n);
    if(caps||n>2)m.classList.add('cb-chatshield-hidden');}
   if(v8on('chatColors')&&/tipped|tip of/i.test(t))m.classList.add('cb-tipglow');});
  scan();v8timers.push(setInterval(scan,2000));}
 if(v8on('roomHealth')||v8on('goalRing')||v8on('privatePrice')){
  const tick=()=>{const v=mainVideo();if(!v||!v.parentElement)return;
   if(v8on('roomHealth')&&!v.parentElement.querySelector('.cb-health')){
    const h=document.createElement('span');h.className='cb-health';
    h.style.background=v.readyState>=3?'#2ecc71':'#e74c3c';h.title='Room health';
    v.parentElement.style.position=v.parentElement.style.position||'relative';
    v.parentElement.appendChild(h);}
   if((v8on('goalRing')||v8on('privatePrice'))&&!v.parentElement.querySelector('.cb-goalring')){
    const t=document.body.innerText||'';
    const goal=t.match(/Tip Received[^\d]*([\d,]+)[^\d]*Goal[^\d]*([\d,]+)/i);
    const price=t.match(/private[^\d]{0,20}(\d+)\s*tokens?/i);
    if(goal||price){const b=document.createElement('span');b.className='cb-goalring';
     b.textContent=[goal?`🎯 ${Math.round(100*parseInt(goal[1].replace(/,/g,''))/Math.max(1,parseInt(goal[2].replace(/,/g,''))))}%`:'',
      price?'🔒 '+price[1]+' tok':''].filter(Boolean).join('  ');
     v.parentElement.appendChild(b);}}};
  tick();v8timers.push(setInterval(tick,3000));}
 if(v8on('sessionTimer')){
  const start=Date.now();
  v8timers.push(setInterval(()=>{const hrs=(Date.now()-start)/36e5;
   if(hrs>=v8cfg.breakHrs)notify('⏱ '+hrs.toFixed(1)+'h session — break?');},300000));}
 if(v8on('bandwidthMeter')){
  const tick=()=>{let el=document.getElementById('cb-bw');
   if(!el){el=document.createElement('div');el.id='cb-bw';
    el.style.cssText='position:fixed;left:10px;bottom:44px;z-index:2147483646;background:rgba(0,0,0,0.8);color:#9ad;font:11px sans-serif;padding:4px 8px;border-radius:5px';
    document.body&&document.body.appendChild(el);}
   const bytes=performance.getEntriesByType('resource').reduce((a,r)=>a+(r.transferSize||0),0);
   el.textContent='📊 ~'+(bytes/1048576).toFixed(1)+' MB';};
  tick();v8timers.push(setInterval(tick,5000));}
 if(v8on('updateChecker')&&UPDATE_URL){
  fetch(UPDATE_URL).then(r=>r.text()).then(t=>{
   const m=t.match(/@version\s+([\d.]+)/);
   if(m&&m[1]!=='8.2')notify('ManyCam Mayhem '+m[1]+' available');}).catch(()=>{});}
 if(!applyV8._toured){applyV8._toured=true;
  try{if(!GM_getValue('cb_onboarded'))setTimeout(startTour,1200);}catch{}}
}

function startTour(){
 const steps=[
  {h:'Add streams',t:'Right-click any thumbnail → Add to MULTICAM VIEWER. Queue builds in the sidebar.',sel:()=>document.querySelector('a[href] img')},
  {h:'Open MULTICAM VIEWER',t:'This opens your permanent popup grid. Streams auto-revive, never click-to-pause.',sel:()=>document.querySelector('#cb-bar [data-k=multi]')},
  {h:'Tune everything',t:'96 searchable toggles. Obtrusive stuff OFF until you enable it.',sel:()=>document.querySelector('#cb-bar [data-k=feat]')},
  {h:'Tools live here',t:'Sidebar dock replaces tags rail. Tags in dropdown, ★ For you first. Record, zoom, collections — nothing covering streams.',sel:()=>document.getElementById('cb-dock')}];
 let i=0;
 const dim=document.createElement('div');
 dim.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.72);z-index:2147483645';
 const ring=document.createElement('div');
 ring.style.cssText='position:fixed;z-index:2147483646;border:3px solid #f47321;border-radius:12px;'+
  'box-shadow:0 0 0 9999px rgba(0,0,0,0.45),0 0 28px #f47321;pointer-events:none;transition:all 0.35s';
 const box=document.createElement('div');
 box.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:2147483647;'+
  'background:#141419;color:#fff;border:2px solid #f47321;border-radius:16px;padding:24px 28px;'+
  'font:17px/1.65 system-ui,Segoe UI,Arial,sans-serif;width:min(540px,92vw);box-shadow:0 18px 60px rgba(0,0,0,0.8)';
 const place=()=>{const el=steps[i].sel();if(!el){ring.style.display='none';return;}
  el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();
  ring.style.display='block';ring.style.left=(r.left-6)+'px';ring.style.top=(r.top-6)+'px';
  ring.style.width=(r.width+12)+'px';ring.style.height=(r.height+12)+'px';};
 const show=()=>{box.innerHTML='<div style="font-size:21px;font-weight:800;margin-bottom:6px">'+steps[i].h+'</div>'+
  '<div style="color:#ffb27a;font-size:13px;font-weight:700;letter-spacing:0.08em">FIRST LAUNCH TOUR '+(i+1)+'/'+steps.length+'</div>'+
  '<p style="margin:12px 0 20px;font-size:17px;line-height:1.65">'+steps[i].t+'</p>'+
  '<button id="cb-tour-next" style="background:#f47321;color:#fff;border:0;border-radius:10px;padding:12px 26px;font-size:16px;font-weight:700;cursor:pointer">'+
  (i<steps.length-1?'Next':'Start watching')+'</button>';
  box.querySelector('#cb-tour-next').onclick=()=>{i++;uiBeep();
   if(i>=steps.length){dim.remove();ring.remove();box.remove();
    try{GM_setValue('cb_onboarded',1)}catch{}}else{show();place();}};
  setTimeout(place,60);};
 document.body.append(dim,ring,box);show();
}
function commandPalette(){
 document.getElementById('cb-palette')?.remove();
 const pal=document.createElement('div');pal.id='cb-palette';
 pal.innerHTML='<input placeholder="Type performer, feature, or action… (Esc closes)"><div class="res"></div>';
 document.body.appendChild(pal);const input=pal.querySelector('input'),res=pal.querySelector('.res');
 input.focus();
 const actions=[['Open Multi-Cam',openMulti],['Features panel',openFeatures],['Collections',openCollections],
  ['Settings',openSettings],['Pretty Mode toggle',togglePretty],['Record toggle',toggleRecord],
  ['Buffer toggle',toggleBuffer],['Save clip',saveClip],['Voice boost',openVoice],
  ['Onboarding tour',startTour],['Tip menu',showTipMenu]];
 const render=q=>{res.innerHTML='';
  actions.filter(([n])=>n.toLowerCase().includes(q)).forEach(([n,fn])=>{
   const d=document.createElement('div');d.textContent='⚡ '+n;
   d.onclick=()=>{pal.remove();fn();};res.appendChild(d);});
  FEATURE_GROUPS.forEach(([,items])=>items.forEach(([k,label])=>{
   if(label.toLowerCase().includes(q)){const d=document.createElement('div');
    d.textContent=(feat(k)?'✅ ':'⬜ ')+label+' (toggle)';
    d.onclick=()=>{features[k]=!features[k];persistFeatures();applyV8();
     notify(label+' '+(features[k]?'ON':'OFF'));pal.remove();};res.appendChild(d);}}));
  if(q&&/^[a-z0-9_]+$/.test(q)){const d=document.createElement('div');
   d.textContent='👤 Go to room: '+q;d.onclick=()=>location.href='/'+q+'/';res.appendChild(d);
   const d2=document.createElement('div');d2.textContent='➕ Add to Multi: '+q;
   d2.onclick=()=>{addRoom(q);pal.remove();};res.appendChild(d2);}};
 render('');input.oninput=()=>render(input.value.trim().toLowerCase());
 input.onkeydown=e=>{if(e.key==='Escape')pal.remove();};
}
function showTipMenu(){
 const t=document.body.innerText||'';
 const rows=[...t.matchAll(/([^\n:]{2,60}):\s*([\d,]+)\s*tokens?/gi)].slice(0,40);
 const p=panel('cb-tipmenu','🧾 Tip menu');
 const div=document.createElement('div');
 div.innerHTML=rows.length?'<table style="width:100%">'+rows.map(m=>
  `<tr><td>${m[1].replace(/</g,'&lt;')}</td><td style="text-align:right">${m[2]} tok</td></tr>`).join('')+'</table>'
  :'No tip menu parsed on this page.';
 p.insertBefore(div,p.lastChild);
}
function sortVisibleCards(mode){
 const cards=roomCards();if(!cards.length)return notify('No cards to sort');
 const parent=cards[0].parentElement;
 const val=a=>{const t=a.textContent||'';
  if(mode==='viewers')return -(parseFloat((t.match(/([\d,.]+[kK]?)\s*(viewers?|watching)/i)||[])[1]?.replace(/,/g,'').replace(/k/i,'000')||0));
  return slugFromUrl(a.href)||'';};
 cards.sort((a,b)=>mode==='viewers'?val(a)-val(b):String(val(a)).localeCompare(String(val(b))))
  .forEach(a=>parent.appendChild(a));
 notify('Sorted by '+mode);
}
function bioCleanupApply(){
 if(!v8on('bioCleanup'))return;
 document.querySelectorAll('a[href*="twitter"],a[href*="instagram"],a[href*="onlyfans"],a[href*="fansly"]').forEach(a=>{
  a.style.cssText+=';display:inline-block;background:#2a2a33;border-radius:20px;padding:3px 10px;margin:2px';});
}
document.addEventListener('keydown',e=>{
 const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')||document.activeElement?.isContentEditable;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&v8on('commandPalette')){
  e.preventDefault();commandPalette();return;}
 if(typing)return;
 if(v8on('globalHotkeys')||v8on('roomSurf')){
  const v=mainVideo();
  if(e.key==='m'&&v){v.muted=!v.muted;notify(v.muted?'🔇 Muted':'🔊 Unmuted');}
  else if(e.key==='f'&&v){v.requestFullscreen?.();}
  else if(e.key==='/'){e.preventDefault();
   document.querySelector('input[type="search"],input[name="q"],input[placeholder*="earch"]')?.focus();}
  else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   const cards=roomCards().map(a=>slugFromUrl(a.href)).filter(Boolean);
   const cur=currentRoom();let idx=cards.indexOf(cur);
   if(cards.length){idx=(idx+(e.key==='ArrowRight'?1:-1)+cards.length)%cards.length;
    if(v8on('roomSurf')){const pre=document.createElement('link');
     pre.rel='prefetch';pre.href='/'+cards[(idx+1)%cards.length]+'/';document.head.appendChild(pre);}
    location.href='/'+cards[idx]+'/';}}
 }
});
let v8sig='';
setInterval(()=>{const sig=JSON.stringify([features,v8cfg]);
 if(sig!==v8sig){v8sig=sig;applyV8();bioCleanupApply();}},2000);
applyV8();bioCleanupApply();

GM_registerMenuCommand('Open Multi-Cam',openMulti);
GM_registerMenuCommand('Settings',openSettings);
GM_registerMenuCommand('✨ Features',openFeatures);
new MutationObserver(()=>{addThumbButtons();attachBar();})
 .observe(document.documentElement,{childList:true,subtree:true});
addThumbButtons();attachBar();applyClean();setInterval(()=>{addThumbButtons();attachBar();},2000);
console.log('[ManyCam Mayhem v8.2] loaded',location.href);
setTimeout(()=>notify('ManyCam Mayhem v8.2 loaded — ✨ Features in right-side tools panel'),800);
})();
