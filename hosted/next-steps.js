/* thic: Beeta's next steps, v2 (Dec 25). Loaded from GitHub by the dashboard, so it can change without a Squarespace paste.
   - 3-step tour: home screen (follow-along iPhone film), sign in with Google, tap the cloche.
   - The cloche opens her "Needs you" list in the HUD window: one task at a time, reward after each.
   - Tasks live on the 'asks' board. Answers save to the sheet and notify Jona.
   - Test mode: add ?test=beeta to the link. Runs her whole flow; nothing saves, nothing notifies. */
(function(){
  if(window.__thicNext2)return;window.__thicNext2=1;
  var URL='https://script.google.com/macros/s/AKfycbxxSk5ChY_2IOwKLvHsR5dAWggNEzihitlkmk6qtbLzAjQ3NU7S0I8xSpT4mXGAJygl9A/exec',KEY='thick-phase-one';
  var RAW='https://raw.githubusercontent.com/Jona-grey/thic/main/';
  var ACC='#FF4D1A';
  var TEST=/[?&]test=beeta/.test(location.search);
  var GUEST=/[?&]go=beeta(&|$)/.test(location.search),TRY=GUEST&&/[?&]try=1/.test(location.search); /* try=1: Jona's practice copy, nothing sends */ /* Beeta's no-sign-in link: just her list */
  function lsg(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lss(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
  var P=TEST?'thic-nt-test-':TRY?'thic-nt-try-':GUEST?'thic-nt-guest-':'thic-nt-';
  if(TEST&&!sessionStorage.getItem('thic-nt-test-reset')){try{sessionStorage.setItem('thic-nt-test-reset','1');Object.keys(localStorage).forEach(function(k){if(k.indexOf('thic-nt-test-')===0)localStorage.removeItem(k)});['thic-voice1','thic-voice1-signoff','thic-family1'].forEach(function(k){localStorage.removeItem(k)})}catch(e){}}
  function user(){if(GUEST)return {person:'Beeta',name:'Chef Beeta',role:'approver',username:'beeta-link'};try{return window.THIC_AUTH&&THIC_AUTH.user||null}catch(e){return null}}
  function isAdmin(){var u=user();return !!(u&&u.role==='admin'&&!window.THIC_VIEWAS)}
  var INV=/[?&]invite=/.test(location.search); /* Chef Beeta's own sign-up link */
  try{if(INV&&!(window.THIC_AUTH&&THIC_AUTH.user)){Object.keys(localStorage).forEach(function(k){if(/^thic-nt-(?!test-)/.test(k))localStorage.removeItem(k)})}}catch(e){} /* a sign-up link always starts the steps fresh */
  function isBeeta(){var u=user();return !!(u&&(u.role==='approver'||u.person==='Beeta'))}
  function isTester(){var u=user();return !!(u&&/^tokyo$/i.test(u.person||''))} /* Tokyo tests Beeta's list; her answers save on their own */
  function beetaMode(){return TEST||((isBeeta()||isTester())&&!isAdmin())}
  function nm(){return isTester()?'Tokyo':'Beeta'}
  var PREVIEW=false; /* set when Jona opens her list from the menu */
  function noSave(){if(GUEST)return TRY;return TEST||PREVIEW||isAdmin()||!!window.THIC_VIEWAS}
  function me(){var u=user();return (u&&u.person)||lsg('thic-me')||'Chef Beeta'}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function getB(n){return fetch(URL+'?key='+KEY+'&action=board&name='+n+'&t='+Date.now()).then(function(r){return r.json()}).then(function(d){return d&&d.ok&&d.data?JSON.parse(d.data):[]}).catch(function(){return null})}
  function save(item){if(noSave()||GUEST)return Promise.resolve({ok:true});if(isTester())item={id:'tokyo-'+item.id,x:true,tester:'Tokyo Lucy',task:item.id,tag:item.tag||'',title:item.title||item.q||'',answer:item.answer,by:'Tokyo',at:item.at,u:item.u};return fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:KEY,action:'merge',name:'asks',items:[item]})}).then(function(r){return r.json()}).then(function(d){if(!d||d.ok===false)throw 0;return d})}
  function note(title,detail){if(noSave())return;try{fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:KEY,action:'notify',who:me(),title:(isTester()?'Tokyo test: ':'')+title,detail:detail})})}catch(e){}}
  var phone=/iPhone|iPod|Android/i.test(navigator.userAgent)||Math.min(screen.width,screen.height)<560;
  var standalone=!!(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches));
  var chrome=/CriOS/.test(navigator.userAgent);

  /* ---------------- styles (scoped to #ntx) ---------------- */
  var css=[
  '#ntx,#ntx *{box-sizing:border-box}',
  '#ntx{font:16px/1.5 Inter,system-ui,-apple-system,"Helvetica Neue",sans-serif;color:#111;-webkit-font-smoothing:antialiased}',
  '#ntx .k{font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.16em;text-transform:uppercase;color:#6b6b6b}',
  '#ntx button{font:700 12px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;border:2px solid #111;background:#fff;color:#111;padding:14px 18px;cursor:pointer;border-radius:0;-webkit-tap-highlight-color:transparent;margin:0;line-height:1.2}',
  '#ntx button.go,#ntx button.acc{background:'+ACC+';border-color:'+ACC+';color:#fff}#ntx button[disabled]{opacity:.3;cursor:not-allowed}',
  '#ntx button.link{border:0;background:none;padding:6px 0;text-decoration:underline;color:#6b6b6b;letter-spacing:.1em}',
  '#ntx textarea,#ntx input{width:100%;border:2px solid #111;padding:10px;font:16px/1.45 Inter,system-ui,sans-serif;border-radius:0;-webkit-appearance:none;background:#fff;color:#111}',
  '#nt-test{position:fixed;top:0;left:0;right:0;z-index:2147483647;background:'+ACC+';color:#fff;text-align:center;font:700 10px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;padding:calc(4px + env(safe-area-inset-top,0px)) 6px 4px;pointer-events:none}',
  /* tour */
  '#nt-tour{position:fixed;inset:0;z-index:2147483650;background:#fff;overflow:auto;-webkit-overflow-scrolling:touch;transition:background .35s}',
  '#nt-tour .in{max-width:520px;margin:0 auto;padding:max(34px,calc(env(safe-area-inset-top,0px) + 26px)) 22px 26px;display:flex;flex-direction:column;min-height:100%}',
  '#nt-tour h1{font:900 30px/1.05 Inter,system-ui,sans-serif;letter-spacing:-.02em;margin:6px 0 8px;color:#111}#nt-tour p{color:#444;margin:0 0 12px;font-size:15px}',
  '#ntx .steps{display:flex;gap:6px;margin:0 0 14px}#ntx .steps i{flex:1;height:4px;background:#eee}#ntx .steps i.on{background:'+ACC+'}',
  '#ntx .sp{flex:1}#ntx .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}',
  '#nt-tour .in>*{transition:opacity .35s}#nt-tour.focus{background:#141414}#nt-tour.focus .in>*:not(.filmwrap){opacity:.08;pointer-events:none}',
  '#nt-tour.focus .pick,#nt-tour.focus .startrow{display:none}#nt-tour .fnav{display:none}#nt-tour.focus .fnav{display:flex}',
  '#nt-tour.focus .fnav .cap{color:#fff;font-size:13px}#nt-tour.focus .fnav button{background:transparent;border-color:#fff;color:#fff}#nt-tour.focus .fnav button.acc{background:'+ACC+';border-color:'+ACC+'}',
  '#ntx .pick{display:flex;justify-content:center;margin:0 0 12px}#ntx .pick button{padding:8px 14px;font-size:10.5px}#ntx .pick button.on{background:'+ACC+';border-color:'+ACC+';color:#fff}',
  '#ntx .film{position:relative;width:236px;margin:0 auto 12px;padding:10px;border-radius:44px;background:#1a1a1a;box-shadow:inset 0 0 0 2px #3a3a3a,0 0 0 1.5px #555,0 18px 40px rgba(0,0,0,.28);cursor:pointer}',
  '#ntx .film .scrw{position:relative;width:100%;aspect-ratio:393/852;border-radius:34px;overflow:hidden;background:#fff}',
  '#ntx .scr{position:absolute;top:0;left:0;width:393px;height:852px;transform-origin:0 0;font-family:-apple-system,"SF Pro Text",system-ui,sans-serif;color:#000;overflow:hidden}',
  '#ntx .scr .isl{position:absolute;top:11px;left:133px;width:126px;height:37px;background:#000;border-radius:20px;z-index:50}',
  '#ntx .scr .sbar{position:absolute;top:0;left:0;right:0;height:54px;display:flex;justify-content:space-between;align-items:center;padding:6px 34px 0 52px;font:600 17px -apple-system,system-ui;z-index:49}',
  '#ntx .scr .sbar .r{display:flex;gap:6px;align-items:center}#ntx .scr .sbar .bt{width:27px;height:13px;border:1.5px solid currentColor;border-radius:4px;position:relative}#ntx .scr .sbar .bt:after{content:"";position:absolute;inset:1.5px;right:5px;background:currentColor;border-radius:1.5px}',
  '#ntx .scr .sbar .sg{display:flex;gap:2px;align-items:flex-end}#ntx .scr .sbar .sg i{width:3px;background:currentColor;border-radius:1px}',
  '#ntx .scr .hbar{position:absolute;bottom:8px;left:126px;width:140px;height:5px;background:#000;border-radius:3px;z-index:50}',
  '#ntx .scr .page{position:absolute;inset:0;background:#fff}#ntx .scr .page .shot{position:absolute;left:0;right:0;top:54px;bottom:0;background:url('+RAW+'thic-bg-01-m.jpg) center/cover no-repeat}',
  '#ntx .scr .glass{background:rgba(255,255,255,.8);-webkit-backdrop-filter:blur(20px) saturate(1.6);backdrop-filter:blur(20px) saturate(1.6);box-shadow:0 4px 18px rgba(0,0,0,.16)}',
  '#ntx .scr .sfbar{position:absolute;left:16px;right:16px;bottom:34px;height:52px;display:flex;gap:10px;z-index:10}',
  '#ntx .scr .sfbar .rb{width:52px;height:52px;border-radius:26px;display:flex;align-items:center;justify-content:center;font:500 26px -apple-system,system-ui;flex:none}',
  '#ntx .scr .sfbar .ad{flex:1;border-radius:26px;display:flex;align-items:center;justify-content:center;font:400 17px -apple-system,system-ui;gap:6px}#ntx .scr .sfbar .ad svg{width:14px;height:14px}',
  '#ntx .scr .crtop{position:absolute;top:54px;left:0;right:0;height:58px;background:#f1f3f4;display:flex;align-items:center;padding:0 12px;z-index:10;border-bottom:1px solid #dadce0}',
  '#ntx .scr .crtop .om{flex:1;height:42px;border-radius:21px;background:#fff;display:flex;align-items:center;padding:0 14px;gap:8px;font:400 16px -apple-system,system-ui;color:#202124}#ntx .scr .crtop .om .s2{flex:1}#ntx .scr .crtop svg{width:20px;height:20px;stroke:#202124;fill:none;stroke-width:1.8}',
  '#ntx .scr .crbot{position:absolute;left:0;right:0;bottom:0;height:84px;background:#f1f3f4;border-top:1px solid #dadce0;display:flex;justify-content:space-around;padding-top:12px;z-index:10}#ntx .scr .crbot svg{width:24px;height:24px;stroke:#5f6368;fill:none;stroke-width:1.8}',
  '#ntx .scr.chrome .page .shot{top:112px;bottom:84px}',
  '#ntx .scr .menu{position:absolute;right:16px;bottom:100px;width:250px;border-radius:26px;overflow:hidden;z-index:20;opacity:0;transform:scale(.5);transform-origin:90% 100%;transition:all .25s cubic-bezier(.2,.9,.3,1.2)}',
  '#ntx .scr .menu div{display:flex;justify-content:space-between;align-items:center;height:48px;padding:0 18px;font:400 17px -apple-system,system-ui;border-bottom:.5px solid rgba(60,60,67,.2)}#ntx .scr svg.i{width:20px;height:20px;stroke:#000;fill:none;stroke-width:1.7}',
  '#ntx .scr .sheet{position:absolute;left:0;right:0;bottom:0;height:640px;background:#f2f2f7;border-radius:38px 38px 0 0;z-index:30;transform:translateY(102%);transition:transform .4s cubic-bezier(.2,.8,.2,1);overflow:hidden;box-shadow:0 -10px 40px rgba(0,0,0,.2)}',
  '#ntx .scr .sheet .grab{width:36px;height:5px;border-radius:3px;background:#c7c7cc;margin:8px auto 0}',
  '#ntx .scr .sheet .hd{position:relative;z-index:2;background:#f2f2f7;display:flex;gap:12px;align-items:center;padding:14px 18px}#ntx .scr .sheet .hd img{width:52px;height:52px;border-radius:12px}#ntx .scr .sheet .hd b{display:block;font:600 17px -apple-system,system-ui}#ntx .scr .sheet .hd span{font:400 14px -apple-system,system-ui;color:#8a8a8e}',
  '#ntx .scr .sheet .hd .x{margin-left:auto;width:32px;height:32px;border-radius:16px;background:#e3e3e8;display:flex;align-items:center;justify-content:center;color:#6b6b70;font:600 14px -apple-system}',
  '#ntx .scr .sheet .mv{transition:transform .9s ease}#ntx .scr .sheet .apps{display:flex;justify-content:space-between;padding:6px 20px 18px;border-bottom:.5px solid #c6c6c8}',
  '#ntx .scr .sheet .grp{background:#fff;border-radius:12px;margin:12px 16px 0;overflow:hidden}#ntx .scr .sheet .grp div{display:flex;justify-content:space-between;align-items:center;height:50px;padding:0 16px;font:400 17px -apple-system,system-ui;border-bottom:.5px solid #e5e5ea;transition:background .3s}#ntx .scr .sheet .grp div.hl{background:#ffd9cc}',
  '#ntx .scr .addv{position:absolute;inset:0;background:#f2f2f7;z-index:40;opacity:0;transition:opacity .3s;padding:62px 16px 0}',
  '#ntx .scr .addv .nv{display:flex;justify-content:space-between;align-items:center;font:400 17px -apple-system,system-ui;margin-bottom:24px}#ntx .scr .addv .nv .c{color:#0a84ff}#ntx .scr .addv .nv b{font-weight:600}#ntx .scr .addv .nv .a{color:#0a84ff;font-weight:600}',
  '#ntx .scr .addv .cd{background:#fff;border-radius:12px;padding:14px;display:flex;gap:14px;align-items:center;margin-bottom:16px}#ntx .scr .addv .cd img{width:64px;height:64px;border-radius:14px}#ntx .scr .addv .cd b{display:block;font:400 17px -apple-system,system-ui;border-bottom:.5px solid #e5e5ea;padding-bottom:8px;margin-bottom:8px}#ntx .scr .addv .cd span{font:400 14px -apple-system,system-ui;color:#8a8a8e}',
  '#ntx .scr .addv .tg{background:#fff;border-radius:12px;height:50px;padding:0 16px;display:flex;justify-content:space-between;align-items:center;font:400 17px -apple-system,system-ui}#ntx .scr .addv .tg i{width:51px;height:31px;border-radius:16px;background:#34c759;position:relative}#ntx .scr .addv .tg i:after{content:"";position:absolute;right:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff}',
  '#ntx .scr .addv p{font:400 13px -apple-system,system-ui;color:#8a8a8e;margin:8px 16px 0}',
  '#ntx .scr .home{position:absolute;inset:0;z-index:45;opacity:0;transition:opacity .4s;color:#fff;overflow:hidden}#ntx .scr .home:before{content:"";position:absolute;inset:-40px;background:url('+RAW+'thic-bg-12-m.jpg) center/cover;filter:blur(18px) saturate(1.2)}',
  '#ntx .scr .home .grid{position:absolute;top:74px;left:27px;right:27px;display:grid;grid-template-columns:repeat(4,64px);justify-content:space-between;row-gap:26px}',
  '#ntx .scr .app{text-align:center;font:500 12px -apple-system,system-ui;text-shadow:0 1px 2px rgba(0,0,0,.25);width:64px;position:relative}#ntx .scr .app i{display:flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:15px;margin-bottom:5px;font:600 28px -apple-system,system-ui;font-style:normal;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.18);overflow:hidden}#ntx .scr .app i img{width:100%;height:100%;display:block}',
  '#ntx .scr .home .new i{transform:scale(0);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}#ntx .scr .home.on .new i{transform:scale(1)}',
  '#ntx .scr .home .dock{position:absolute;left:12px;right:12px;bottom:22px;height:96px;border-radius:36px;background:rgba(255,255,255,.25);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);display:flex;justify-content:space-around;align-items:center;padding:0 10px}#ntx .scr .home .dock .app span{display:none}',
  '#ntx .scr .tap{position:absolute;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(255,77,26,.28);border:4px solid '+ACC+';z-index:60;opacity:0;transform:scale(.5);pointer-events:none}#ntx .scr .tap.go{animation:ntTap 1.2s ease-out}',
  '@keyframes ntTap{0%{opacity:0;transform:scale(.5)}25%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.4)}}',
  '#ntx .scr.s-menu .menu{opacity:1;transform:scale(1)}#ntx .scr.s-sheet .sheet,#ntx .scr.s-scroll .sheet{transform:none}#ntx .scr.s-scroll .sheet .mv{transform:translateY(-190px)}#ntx .scr.s-add .addv{opacity:1}#ntx .scr.s-home .home{opacity:1}',
  '#ntx .fnav{align-items:center;gap:8px;margin:0 0 12px}#ntx .fnav .cap{flex:1;margin:0;font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;line-height:1.4;text-align:center}#ntx .fnav .cap b{color:'+ACC+'}#ntx .fnav button{padding:10px 12px;font-size:10.5px;flex:none;width:84px}',
  '#ntx .startrow{display:flex;justify-content:center;margin:0 0 12px}#ntx .startrow button{padding:12px 26px}',
  /* step 2 badge on the sign-in box */
  '#nt-s2{display:block;margin:0 0 12px;padding:10px 12px;background:#111;color:#fff;font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase}#nt-s2 b{color:'+ACC+'}',
  /* coach */
  '#nt-coach{position:fixed;inset:0;z-index:2147483100;pointer-events:none}',
  '#nt-coach .hole{position:fixed;border-radius:50%;box-shadow:0 0 0 4000px rgba(0,0,0,.62)}',
  '#nt-coach .ring{position:fixed;border-radius:50%;border:3px solid '+ACC+';box-shadow:0 0 0 6px rgba(255,77,26,.25);animation:ntRing 1.1s infinite}',
  '#nt-coach .arr{position:fixed;font:900 54px/1 Inter,system-ui,sans-serif;color:'+ACC+';animation:ntBob 1s infinite}',
  '#nt-coach .say{position:fixed;left:5%;right:5%;max-width:460px;margin:0 auto;background:#fff;border:2px solid #111;padding:18px}#nt-coach .say h2{font:900 26px/1.1 Inter,system-ui,sans-serif;margin:4px 0 8px;color:#111}#nt-coach .say p{margin:0;color:#444;font-size:15px}',
  '@keyframes ntRing{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.08)}}@keyframes ntBob{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}',
  /* panel */
  '#nt-scrim{position:fixed;inset:0;background:rgba(0,0,0,.25);z-index:2147482400;opacity:0;pointer-events:none;transition:opacity .25s}#nt-scrim.on{opacity:1;pointer-events:auto}',
  '#nt-pan{position:fixed;z-index:2147482500;background:#fff;border:2px solid #111;display:flex;flex-direction:column;opacity:0;transform:scale(.92);transform-origin:85% 120%;transition:opacity .25s,transform .3s cubic-bezier(.2,.9,.3,1.15);pointer-events:none;overflow:hidden;left:4%;width:92%;top:max(23.4%,calc(env(safe-area-inset-top,0px) + 70px));bottom:calc(env(safe-area-inset-bottom,0px) + 112px)}',
  '@media(min-width:760px){#nt-pan{left:auto;right:28px;width:440px;top:auto;bottom:120px;height:min(640px,calc(100vh - 160px))}}',
  '#nt-pan.on{opacity:1;transform:none;pointer-events:auto}',
  '#nt-pan .ph{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:2px solid #111;flex:none}#nt-pan .ph .k{color:#111;flex:1}#nt-pan .ph .k b{color:'+ACC+'}#nt-pan .ph button{padding:4px 9px;font-size:14px;letter-spacing:0;border-width:1.5px}',
  '#nt-pan .pbar{height:4px;background:#eee;flex:none}#nt-pan .pbar i{display:block;height:100%;background:'+ACC+';transition:width .4s}',
  '#nt-pan .bd{flex:1;overflow:auto;padding:12px 14px 16px;-webkit-overflow-scrolling:touch;position:relative}',
  '#ntx .where{background:#F6F3EE;border:1.5px solid #111;padding:8px 10px;margin-bottom:12px;font-size:13px;line-height:1.4}',
  '#ntx .where .wt{display:block;width:100%;background:none;border:0;padding:2px 0;text-align:center;font:700 10px ui-monospace,Menlo,monospace;letter-spacing:.16em;color:#111}#ntx .where .wt i{font-style:normal;color:'+ACC+';margin-left:6px}',
  '#ntx .where .wb{display:none;margin-top:6px;border-top:1px solid #e0dbd2;padding-top:6px}#ntx .where.open .wb{display:block}',
  '#ntx .where .wb div{display:flex;gap:8px;padding:2px 0}#ntx .where .wb i{flex:none;width:9px;height:9px;margin-top:4px;border:1.5px solid #111}#ntx .where .wb i.j{background:#111}#ntx .where .wb i.y{background:'+ACC+';border-color:'+ACC+'}',
  '#ntx .card{transition:transform .35s ease,opacity .35s ease}#ntx .card.inr{transform:translateX(60px);opacity:0}#ntx .card.out{transform:translateX(-60px);opacity:0}',
  '#ntx .card .tag{display:inline-block;background:#111;color:#fff;font:700 9.5px ui-monospace,Menlo,monospace;letter-spacing:.16em;text-transform:uppercase;padding:3px 7px;margin-bottom:8px}',
  '#ntx .card h2{font:900 23px/1.1 Inter,system-ui,sans-serif;letter-spacing:-.015em;margin:0 0 6px;color:#111}#ntx .card p.s{color:#444;margin:0 0 10px;font-size:14.5px}',
  '#ntx .card .time{font:700 9.5px ui-monospace,Menlo,monospace;letter-spacing:.14em;color:#6b6b6b;text-transform:uppercase;margin-bottom:10px}',
  '#ntx .card textarea{min-height:96px}#ntx .card .big{width:100%;padding:15px;font-size:12.5px}',
  '#ntx .ex{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}#ntx .ex button{padding:9px 9px;font-size:10px}',
  '#ntx button.on{background:'+ACC+'!important;border-color:'+ACC+'!important;color:#fff!important}',
  '#ntx .lk{margin-top:8px}#ntx .st{font-size:12.5px;color:#6b6b6b;min-height:16px;margin-top:6px}',
  '#ntx .acc2{position:relative;border:2px solid #111;padding:10px;margin-bottom:8px}#ntx .acc2 b{display:block;font-size:15px}#ntx .acc2 small{display:block;color:#6b6b6b;font-size:12px}',
  '#ntx .acc2 .tg{display:flex;gap:6px;margin-top:8px;align-items:center}#ntx .acc2 .tg button{padding:8px 10px;font-size:10px}#ntx .acc2 textarea{min-height:56px;margin-top:8px;font-size:14px}#ntx .acc2.done{border-color:#bbb}',
  '#ntx .poke{display:inline-block;color:'+ACC+';font:900 18px/1 Inter,system-ui,sans-serif;animation:ntPoke .6s infinite;margin-right:2px}@keyframes ntPoke{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}',
  '#ntx .grp{margin:10px 0 6px}#ntx .nav{display:flex;justify-content:flex-end;margin-top:12px}#ntx .nav button{padding:8px 12px;font-size:10.5px}#ntx .more{margin-top:10px;text-align:center;display:flex;flex-direction:column;align-items:center}',
  '#ntx .exp{position:absolute;inset:0;background:rgba(17,17,17,.95);color:#fff;z-index:19;display:flex;flex-direction:column;justify-content:center;padding:22px}#ntx .exp h3{font:900 24px/1.1 Inter,system-ui,sans-serif;margin:0 0 10px;color:#fff}#ntx .exp p{margin:0 0 18px;font-size:15px;color:#eee}#ntx .exp button{background:'+ACC+';border-color:'+ACC+';color:#fff;align-self:flex-start}',
  '#ntx .rw{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;color:#fff;background:linear-gradient(120deg,#FF4D1A,#D9F03C,#8E2BD0,#FF4D1A,#D9F03C);background-size:500% 500%;animation:ntRingbg 6s ease-in-out infinite}',
  '@keyframes ntRingbg{0%{background-position:0% 50%}33%{background-position:50% 50%}66%{background-position:100% 50%}100%{background-position:0% 50%}}',
  '#ntx .rw .kk{font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.16em;text-transform:uppercase}#ntx .rw img{width:84px;height:auto;margin:16px auto 14px;animation:ntCup .6s cubic-bezier(.3,1.6,.5,1) both}@keyframes ntCup{from{transform:scale(0) rotate(-12deg)}to{transform:none}}',
  '#ntx .rw .big{font:900 44px/1 Inter,system-ui,sans-serif;letter-spacing:-.02em;margin:0 0 8px}#ntx .rw p{margin:0 0 18px;font-size:15px}',
  '#ntx .rw .cbtn{position:relative;min-width:220px;height:50px;padding:0 18px;background:'+ACC+';border:2px solid #fff;color:#fff;overflow:hidden}#ntx .rw .cbtn span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:10px;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s}',
  '#ntx .rw .cbtn .b{transform:translateY(100%);opacity:0}#ntx .rw .cbtn.flip .a{transform:translateY(-100%);opacity:0}#ntx .rw .cbtn.flip .b{transform:none;opacity:1}#ntx .rw .cbtn .b i{font-style:normal;display:inline-block;animation:ntNudge .8s infinite}@keyframes ntNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}',
  '#ntx .alldone .chk{width:46px;height:46px;background:'+ACC+';color:#fff;font:900 28px/46px Inter,system-ui,sans-serif;text-align:center;margin-bottom:10px}#ntx .alldone h2{font:900 26px/1.05 Inter,system-ui,sans-serif;margin:0 0 8px;color:#111}#ntx .alldone p{color:#444;margin:0 0 10px;font-size:14.5px}',
  /* reader */
  '#nt-rd{position:fixed;inset:0;z-index:2147483200;background:#fff;transform:translateX(100%);transition:transform .3s ease;display:flex;flex-direction:column}#nt-rd.on{transform:none}',
  '#nt-rd .top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 12px 8px;border-bottom:2px solid #111;background:#fff}#nt-rd .top button{padding:7px 10px;font-size:10.5px}#nt-rd .top b{font:800 14px Inter,system-ui,sans-serif;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '#nt-rd .fw{position:relative;flex:1}#nt-rd iframe{position:absolute;inset:0;border:0;width:100%;height:100%;background:#fff}',
  '#nt-rov{position:absolute;inset:0;background:rgba(40,40,40,.72);color:#fff;display:none;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:26px;z-index:2}#nt-rov.on{display:flex}#nt-rov h3{font:900 28px/1.1 Inter,system-ui,sans-serif;margin:0 0 10px;color:#fff}#nt-rov p{margin:0 0 18px;font-size:16px;color:#f2f2f2;max-width:30ch}',
  '#nt-rov .dnarr{position:absolute;left:25%;bottom:8px;transform:translateX(-50%);font:900 46px/1 Inter,system-ui,sans-serif;color:'+ACC+';animation:ntDb .8s infinite}@keyframes ntDb{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,10px)}}',
  '#nt-rd .bot{border-top:2px solid #111;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));background:#fff;position:relative;z-index:3}#nt-rd .bot .row button{flex:1}#nt-rd .bot textarea{min-height:84px;margin-bottom:8px}#nt-rd .bot .hint{font-size:13px;color:#444;margin:0 0 8px}',
  '@media(min-width:760px){#nt-rd .bot .row{max-width:560px;margin:0 auto}#nt-rd .bot textarea{max-width:560px;display:block;margin:0 auto 8px}}'
  ].join('\n');
  var ICON=RAW+'thic-app-icon.png';
  var CUPS=[1,2,3,4].map(function(n){return RAW+'Thic-Cup-Art-0'+n+'.png'}),CUPN=0;

  var root,st;
  function $(id){return document.getElementById(id)}
  function mount(){if(root)return;st=document.createElement('style');st.textContent=css;document.head.appendChild(st);root=document.createElement('div');root.id='ntx';document.body.appendChild(root);
    if(TEST||TRY){var tb=document.createElement('div');tb.id='nt-test';tb.textContent=TRY?'Practice copy · nothing sends':'Test mode · Beeta’s view · nothing saves';root.appendChild(tb)}}

  /* ---------------- tour step 1: home screen film ---------------- */
  function I(d){return '<svg class="i" viewBox="0 0 24 24">'+d+'</svg>'}
  var IC={share:I('<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11v9h12v-9"/>'),book:I('<path d="M6 4h12v16l-6-4-6 4z"/>'),star:I('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),find:I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'),plus:I('<path d="M12 5v14M5 12h14"/>'),copy:I('<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M5 16V5a1 1 0 011-1h9"/>'),read:I('<circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/>'),home:I('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>'),mark:I('<path d="M4 20l4-1 11-11-3-3L5 16z"/>'),print:I('<path d="M7 9V4h10v5M7 17H5v-7h14v7h-2M8 14h8v6H8z"/>')};
  function app(name,bg,glyph,extra){return '<div class="app'+(extra||'')+'"><i style="background:'+bg+'">'+glyph+'</i><span>'+name+'</span></div>'}
  var APPS=[['Calendar','#fff','<b style="color:#111;font:300 34px -apple-system">25</b>'],['Photos','conic-gradient(#ff9f0a,#ffd60a,#30d158,#64d2ff,#bf5af2,#ff375f,#ff9f0a)','<b style="width:22px;height:22px;border-radius:50%;background:#fff"></b>'],['Camera','linear-gradient(#d1d1d6,#8e8e93)','<b style="width:30px;height:30px;border-radius:50%;background:#1c1c1e;box-shadow:0 0 0 4px #636366"></b>'],['Weather','linear-gradient(#4aa8ff,#1d6fe0)','&#9728;'],['Notes','linear-gradient(#fff 28%,#ffd60a 28%)','<b style="color:#8a6d00;font:400 26px -apple-system">&#9776;</b>'],['Maps','linear-gradient(135deg,#7fd47a,#f6e7a8 60%,#6cb7ff)','<b style="color:#0a84ff">&#10148;</b>'],['Clock','#1c1c1e','&#9719;'],['Music','linear-gradient(#ff5e7a,#ff2d55)','&#9835;'],['Instagram','linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)','<b style="width:30px;height:30px;border:3.5px solid #fff;border-radius:9px"></b>'],['Square','#fff','<b style="width:30px;height:30px;border:5px solid #111;border-radius:6px"></b>'],['Gmail','#fff','<b style="color:#ea4335;font:700 30px -apple-system">M</b>'],['Settings','linear-gradient(#aeaeb2,#636366)','&#9881;']];
  var DOCK=[['Phone','linear-gradient(#5ef07a,#28c840)','&#9990;'],['Safari','linear-gradient(#fff,#e5e5ea)','<b style="color:#0a84ff;font:400 34px -apple-system">&#10022;</b>'],['Messages','linear-gradient(#5ef07a,#28c840)','&#9673;'],['Mail','linear-gradient(#55b7ff,#1e7bff)','&#9993;']];
  var SB='<div class="sbar"><span>9:41</span><span class="r"><span class="sg"><i style="height:5px"></i><i style="height:8px"></i><i style="height:11px"></i><i style="height:14px"></i></span><span class="bt"></span></span></div>';
  function homeHTML(){return '<div class="home" id="nt-hm"><div class="sbar" style="color:#fff;position:absolute"><span>9:41</span><span class="r"><span class="sg"><i style="height:5px"></i><i style="height:8px"></i><i style="height:11px"></i><i style="height:14px"></i></span><span class="bt"></span></span></div><div class="grid">'+APPS.map(function(a){return app(a[0],a[1],a[2])}).join('')+app('thic','#111','<img src="'+ICON+'" alt="">',' new')+'</div><div class="dock">'+DOCK.map(function(a){return app(a[0],a[1],a[2])}).join('')+'</div></div>'}
  function sheetHTML(){var mi=function(t,i,c){return '<div'+(c?' class="'+c+'"':'')+'>'+t+i+'</div>'};
    return '<div class="sheet"><div class="grab"></div><div class="hd"><img src="'+ICON+'" alt=""><div><b>thic</b><span>pdfprojects.com</span></div><div class="x">&#10005;</div></div><div class="mv"><div class="apps">'+app('AirDrop','linear-gradient(#5ac8fa,#0a84ff)','&#8853;')+app('Messages','linear-gradient(#5ef07a,#28c840)','&#9673;')+app('Mail','linear-gradient(#55b7ff,#1e7bff)','&#9993;')+app('Notes','linear-gradient(#fff 28%,#ffd60a 28%)','<b style="color:#8a6d00;font:400 26px -apple-system">&#9776;</b>')+'</div><div class="grp">'+mi('Copy',IC.copy)+'</div><div class="grp">'+mi('Add to Reading List',IC.read)+mi('Add Bookmark',IC.book)+mi('Add to Favorites',IC.star)+mi('Find on Page',IC.find)+mi('Add to Home Screen',IC.home,'ah')+mi('Markup',IC.mark)+mi('Print',IC.print)+'</div></div></div>'}
  function addHTML(sf){return '<div class="addv"><div class="nv"><span class="c">Cancel</span><b>Add to Home Screen</b><span class="a">Add</span></div><div class="cd"><img src="'+ICON+'" alt=""><div style="flex:1"><b>thic</b><span>pdfprojects.com/thic</span></div></div>'+(sf?'<div class="tg">Open as Web App<i></i></div><p>Leave this on.</p>':'')+'</div>'}
  var FS=null;
  function buildFilm(b){var sc=$('nt-scr'),sf=b==='safari';
    var bars=sf?'<div class="sfbar"><div class="rb glass">&#8249;</div><div class="ad glass"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>pdfprojects.com</div><div class="rb glass">&#183;&#183;&#183;</div></div><div class="menu glass">'+['Share|share','Add Bookmark|book','Add to Favorites|star','Find on Page|find','New Tab|plus'].map(function(x){x=x.split('|');return '<div>'+x[0]+IC[x[1]]+'</div>'}).join('')+'</div>'
      :'<div class="crtop"><div class="om"><svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 016 0v3"/></svg>pdfprojects.com<span class="s2"></span><svg viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11v9h12v-9"/></svg></div></div><div class="crbot"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="3"/></svg><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg></div>';
    sc.innerHTML='<div class="isl"></div>'+SB+'<div class="page"><div class="shot"></div></div>'+bars+sheetHTML()+addHTML(sf)+homeHTML()+'<div class="tap" id="nt-tp"></div><div class="hbar"></div>';
    var steps=sf?[{st:'',cap:'Tap the three dots',tap:'.sfbar .rb:last-child'},{st:'s-menu',cap:'Tap Share',tap:'.menu div:first-child'},{st:'s-sheet',cap:'Scroll down'},{st:'s-scroll',cap:'Tap Add to Home Screen',tap:'.ah',hl:1},{st:'s-add',cap:'Leave it on, tap Add',tap:'.addv .a'},{st:'s-home',cap:'Open thic. from your home screen',tap:'.home .new i'}]
      :[{st:'',cap:'Tap the share icon by the address',tap:'.crtop .om svg:last-child'},{st:'s-sheet',cap:'Scroll down'},{st:'s-scroll',cap:'Tap Add to Home Screen',tap:'.ah',hl:1},{st:'s-add',cap:'Tap Add',tap:'.addv .a'},{st:'s-home',cap:'Open thic. from your home screen',tap:'.home .new i'}];
    FS={steps:steps,i:0,sf:sf,g:(FS?FS.g:0)+1};scale();show(0);auto();
    root.querySelectorAll('#nt-pick button').forEach(function(x){x.classList.toggle('on',x.dataset.b===b)})}
  function scale(){var sc=$('nt-scr');if(!sc)return;var w=sc.parentNode.clientWidth||216;sc.style.transform='scale('+(w/393)+')'}
  function focused(){var t=$('nt-tour');return t&&t.classList.contains('focus')}
  function auto(){clearTimeout(window.__ntAu);if(focused()||!FS)return;var g=FS.g;window.__ntAu=setTimeout(function(){if(!FS||g!==FS.g||focused()||!$('nt-scr'))return;show((FS.i+1)%FS.steps.length);auto()},FS.i===FS.steps.length-1?4200:3200)}
  function show(i){var sc=$('nt-scr');if(!sc)return;var s=FS.steps[i];FS.i=i;var g=FS.g;
    sc.className='scr'+(FS.sf?'':' chrome')+(s.st?' '+s.st:'');$('nt-hm').classList.toggle('on',s.st==='s-home');
    sc.querySelector('.ah').classList.toggle('hl',!!s.hl);$('nt-cap').innerHTML='<b>'+(i+1)+' of '+FS.steps.length+'</b><br>'+s.cap;
    $('nt-fprev').disabled=i===0;$('nt-fnext').textContent=i===FS.steps.length-1?'Done':'Next';
    var tp=$('nt-tp');clearInterval(window.__ntTp);tp.classList.remove('go');
    if(s.tap)setTimeout(function(){if(!FS||g!==FS.g||FS.i!==i)return;var el=sc.querySelector(s.tap);if(!el)return;var r=el.getBoundingClientRect(),R=sc.getBoundingClientRect(),k=R.width/393;tp.style.left=((r.left+r.width/2-R.left)/k)+'px';tp.style.top=((r.top+r.height/2-R.top)/k)+'px';
      function pulse(){tp.classList.remove('go');void tp.offsetWidth;tp.classList.add('go')}pulse();window.__ntTp=setInterval(pulse,1400)},s.st==='s-scroll'?950:450)}
  function tourStep1(){mount();var t=document.createElement('div');t.id='nt-tour';
    t.innerHTML='<div class="in"><div class="steps"><i class="on"></i><i></i><i></i></div><span class="k">Step 1 of 3</span><h1>Put thic. on your home screen.</h1><p>Then it opens like an app. Watch once, then do the same.</p>'+
    '<div class="filmwrap"><div class="pick" id="nt-pick"><button data-b="safari">On Safari</button><button data-b="chrome">On Chrome</button></div><div class="film" id="nt-film"><div class="scrw"><div class="scr" id="nt-scr"></div></div></div>'+
    '<div class="fnav"><button id="nt-fprev">&#8592; Back</button><div class="cap" id="nt-cap"></div><button id="nt-fnext" class="acc">Next</button></div><div class="startrow"><button class="acc" id="nt-fstart">&#9654; Start</button></div></div>'+
    '<div class="sp"></div><div class="row"><button class="go" id="nt-t1done" style="flex:1">Done, it’s on my home screen</button></div><div class="row" style="justify-content:center;margin-top:8px"><button class="link" id="nt-t1skip">Skip for now</button></div></div>';
    root.appendChild(t);
    root.querySelectorAll('#nt-pick button').forEach(function(x){x.onclick=function(){buildFilm(x.dataset.b)}});
    $('nt-fprev').onclick=function(e){e.stopPropagation();if(FS.i>0)show(FS.i-1)};
    $('nt-fnext').onclick=function(e){if(e)e.stopPropagation();if(FS.i===FS.steps.length-1){t.classList.remove('focus');show(0);auto();return}show(FS.i+1)};
    $('nt-film').onclick=function(){if(focused())$('nt-fnext').onclick();else $('nt-fstart').onclick()};
    $('nt-fstart').onclick=function(){clearTimeout(window.__ntAu);t.classList.add('focus');show(0)};
    $('nt-t1done').onclick=function(){lss(P+'t1','done');openHomeNudge()};
    $('nt-t1skip').onclick=function(){lss(P+'t1','skip');closeTour();afterTour()};
    window.addEventListener('resize',scale);
    setTimeout(function(){buildFilm(chrome?'chrome':'safari')},30)}
  function openHomeNudge(){var t=$('nt-tour');FS=null;clearTimeout(window.__ntAu);clearInterval(window.__ntTp);
    t.classList.remove('focus');t.innerHTML='<div class="in"><div class="steps"><i class="on"></i><i class="on"></i><i></i></div><span class="k">Step 2 of 3</span><h1>Now open thic. from your home screen.</h1><p>Find the pink thic. icon, tap it, and sign in with Google. It remembers you after that.</p><p><img src="'+ICON+'" alt="" style="width:86px;height:86px;border-radius:20px;display:block;margin:18px 0;box-shadow:0 6px 18px rgba(0,0,0,.18)"></p><div class="sp"></div><div class="row" style="justify-content:center"><button class="link" id="nt-here">Keep going here instead</button></div></div>';
    $('nt-here').onclick=function(){closeTour();afterTour()}}
  function closeTour(){FS=null;clearTimeout(window.__ntAu);clearInterval(window.__ntTp);var t=$('nt-tour');if(t)t.remove()}

  /* ---------------- tour step 2: badge on the sign-in box ---------------- */
  function step2Badge(){if(!(TEST||INV))return;var a=$('thicAuth');if(!a||a.hidden||$('nt-s2'))return;var box=a.querySelector('.ta-body')||a.querySelector('.ta-box');if(!box)return;var b=document.createElement('div');b.id='nt-s2';b.innerHTML='<b>Step 2 of 3</b> · Sign in with Google';box.insertBefore(b,box.firstChild)}

  /* ---------------- tour step 3: coach on the cloche ---------------- */
  function readyForCoach(){if(GUEST)return !!$('nt-gfab');var a=$('thicAuth');return !!user()&&(!a||a.hidden)&&!document.querySelector('.sd-tour-card')}
  function coach(){if($('nt-coach')||!readyForCoach())return;var fab=FAB();if(!fab)return;mount();var c=document.createElement('div');c.id='nt-coach';
    c.innerHTML='<div class="hole"></div><div class="say">'+(GUEST?'<span class="k">Hi Beeta</span><h2>Tap the cloche.</h2><p>Everything that needs you is inside, one at a time. It takes about 10 minutes.</p>':'<div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i></div><span class="k">Step 3 of 3</span><h2>Tap the cloche.</h2><p>Every time Jona texts you a link, open thic. and tap the cloche. It shows what’s new and anything that needs you.</p>')+'</div><div class="arr">&#8595;</div><div class="ring"></div>';
    root.appendChild(c);place();window.addEventListener('resize',place);var pi=setInterval(function(){if(!c.parentNode){clearInterval(pi);return}place()},250);
    [c.querySelector('.ring'),c.querySelector('.hole')].forEach(function(x){x.style.pointerEvents='auto';x.style.cursor='pointer';x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();uncoach();openP()})});
    function place(){var r=fab.getBoundingClientRect(),pad=8,h=c.querySelector('.hole'),g=c.querySelector('.ring'),a=c.querySelector('.arr'),s=c.querySelector('.say');
      h.style.left=(r.left-pad)+'px';h.style.top=(r.top-pad)+'px';h.style.width=h.style.height=(r.width+pad*2)+'px';
      g.style.left=(r.left-pad)+'px';g.style.top=(r.top-pad)+'px';g.style.width=g.style.height=(r.width+pad*2)+'px';
      a.style.left=(r.left+r.width/2-16)+'px';a.style.top=(r.top-74)+'px';s.style.bottom=(window.innerHeight-r.top+90)+'px'}}
  function FAB(){return GUEST?$('nt-gfab'):$('czFab')}
  function uncoach(){var c=$('nt-coach');if(c)c.remove();lss(P+'coach','done')}

  /* ---------------- data ---------------- */
  var TASKS=[],STATUS=null,S={i:0,seen:{},wopen:false},ACCTS=null;
  var LOADED=false;
  function loadTasks(){if(GUEST)return Promise.resolve(guestTasks());return getB('asks').then(function(all){if(all===null){if(!LOADED)setTimeout(function(){loadTasks().then(function(){count();if($('nt-pan')&&$('nt-pan').classList.contains('on'))render()})},3000);return TASKS}LOADED=true;STATUS=all.filter(function(a){return a&&a.id==='_status'})[0]||null;
    TASKS=all.filter(function(a){return a&&!a.x&&a.v2&&a.id!=='_status'}).sort(function(a,b){return (a.order||0)-(b.order||0)});
    if(isTester()&&!TEST){var mine={};all.forEach(function(a){if(a&&a.tester&&a.task)mine[a.task]=1});TASKS=TASKS.concat([{id:'a-feedback',v2:1,order:99,extras:true,tag:'Your opinion',title:'What was confusing, slow or broken?',sub:'Anything you’d change before Beeta sees it. Be honest, it helps.',ph:'Type your thoughts',min:2}]).map(function(t){var c=Object.assign({},t);c.status=mine[t.id]?'answered':'open';return c})}
    if(TEST){TASKS=TASKS.map(function(t){var c=Object.assign({},t);var dk=lsg(P+'done-'+t.id);c.status=dk?'answered':'open';return c})}
    return TASKS})}
  function guestTasks(){LOADED=true;STATUS={x:true,jona:'your first design look, the BeetzEats logo and a quote for the café sign.',call:'Tue, Jan 5 at 2:30',next:'Jona brings your first design look to the next call, Tue, Jan 5. Nothing to prep.'};
    TASKS=[{id:'a-brief',kind:'review',doc:'thic-brief.html',mode:'approve',tag:'Your brand brief',title:'Approve your one-page brief.',sub:'We went over this on our call. One tap and it’s done.',btn:'Open it',min:1},
      {id:'a-voice',kind:'review',doc:'thic-voice-first-look.html',mode:'voice',tag:'How thic. talks',title:'Pick the lines that sound like thic.',sub:'Read the page, mark six short story lines, then tap Approved.',btn:'Start',min:4},
      {id:'a-sales',kind:'yesno',tag:'Your stores',title:'Are your stores and drop days still the same?',sub:'One tap if nothing’s changed. If a store was added, dropped or moved days, tell us.',ph:'What changed? Store name and what’s different.',min:1},
      {id:'a-beetz',tag:'BeetzEats',title:'In your words, what is BeetzEats now?',sub:'Just what it caters to. Type it, or paste a link.',ph:'Type or paste your answer',min:2},
      {id:'a-access',tag:'Access',title:'How do we get into JotForm and your vending portal?',sub:'Add Jona as a user, or tell us what’s easiest.',ph:'Type your answer',min:2},
      {id:'a-family',kind:'review',doc:'chef-beeta-brand-family.html',mode:'family',tag:'Your brand family',title:'See how your brands fit together.',q:'See how your brands fit together.',sub:'Chef Beeta, BeetzEats and thic. as one family, plus 6 quick questions.',btn:'Open it',min:4}
    ].map(function(t){t.v2=1;t.status=lsg(P+'done-'+t.id)?'answered':'open';return t});return TASKS}
  function open_(){return TASKS.filter(function(t){return t.status!=='answered'})}
  function total(){return TASKS.length}

  /* ---------------- cloche + badge ---------------- */
  var wired=false;
  function wireCloche(){if(wired)return;var fab=FAB();if(!fab)return;wired=true;
    fab.addEventListener('click',function(e){if(!beetaMode()||fab.__ntPass)return;e.stopImmediatePropagation();e.preventDefault();if($('nt-coach'))uncoach();if($('nt-pan')&&$('nt-pan').classList.contains('on'))closeP();else openP()},true);
    setInterval(badge,1500);badge()}
  function badge(){if(!beetaMode())return;var n=GUEST?$('nt-gN'):$('czN');if(!n)return;var k=open_().length;n.textContent=k||'';n.style.display=k?'flex':'none'}
  function legacyDrop(){var fab=FAB();closeP();fab.__ntPass=1;fab.click();fab.__ntPass=0}

  /* ---------------- panel ---------------- */
  function ensurePanel(){mount();if($('nt-pan'))return;var sc=document.createElement('div');sc.id='nt-scrim';root.appendChild(sc);
    var p=document.createElement('div');p.id='nt-pan';p.setAttribute('role','dialog');p.innerHTML='<div class="ph"><span class="k" id="nt-phk">Needs you</span><button id="nt-pclose" aria-label="Close">&#215;</button></div><div class="pbar"><i id="nt-pbar"></i></div><div class="bd" id="nt-pbd"></div>';root.appendChild(p);
    $('nt-pclose').onclick=closeP;sc.onclick=closeP;
    var r=document.createElement('div');r.id='nt-rd';r.innerHTML='<div class="top"><button id="nt-rback">&#8592; Back</button><b id="nt-rtitle"></b></div><div class="fw"><iframe id="nt-rframe" title="Document"></iframe><div id="nt-rov"></div></div><div class="bot" id="nt-rbot"></div>';root.appendChild(r);
    $('nt-rback').onclick=function(){closeR(false)}}
  function openP(){ensurePanel();render();if(isTester()&&!TEST&&!lsg(P+'tw'))setTimeout(function(){explain('tw','Hi Tokyo.','Thanks for testing this for us. This is the checklist Beeta will use. Go through it like you’re her. Nothing you do changes anything for Beeta, and your answers only go to Jona. We really appreciate your opinion.','Let’s start',function(){lss(P+'tw','1')})},50);loadTasks().then(function(){count();var r=document.querySelector('#nt-pan .rw,#nt-pan .exp,#nt-rd.on');if(!r&&$('nt-pan').classList.contains('on'))render()});$('nt-scrim').classList.add('on');$('nt-pan').classList.add('on')}
  function closeP(){if(!$('nt-pan'))return;$('nt-scrim').classList.remove('on');$('nt-pan').classList.remove('on')}
  function count(){badge();var n=total(),d=n-open_().length;if($('nt-pbar'))$('nt-pbar').style.width=(n?d/n*100:0)+'%'}
  function where(){var n=open_().length,o=S.wopen,s=STATUS||{};
    return '<div class="where'+(o?' open':'')+'" id="nt-where"><button class="wt" id="nt-wt">Status report <i>'+(o?'&#9650;':'&#9660;')+'</i></button><div class="wb">'+(s.jona?'<div><i class="j"></i><span>Jona is working on '+esc(s.jona)+'</span></div>':'')+(s.call?'<div><i></i><span>Next call: <b>'+esc(s.call)+'</b></span></div>':'')+'<div><i class="y"></i><span>'+(n?('You have <b>'+n+' quick thing'+(n>1?'s':'')+'</b>. About '+Math.max(5,n*3)+' min.'):'<b>Nothing needs you right now.</b>')+'</span></div></div></div>'}
  function wireWhere(){var w=$('nt-where');if(!w)return;$('nt-wt').onclick=function(){S.wopen=!S.wopen;w.classList.toggle('open',S.wopen);$('nt-wt').querySelector('i').innerHTML=S.wopen?'&#9650;':'&#9660;'}}
  function clearOver(){root.querySelectorAll('#nt-pan .rw,#nt-pan .exp').forEach(function(x){x.remove()})}
  function render(anim){var L=open_(),b=$('nt-pbd');count();clearOver();
    var foot='<div class="more"><button class="link" id="nt-seeall">Close and see the dashboard</button><button class="link" id="nt-drop">Drop something for Jona</button></div>';
    if(!LOADED){$('nt-phk').innerHTML='Needs you';b.innerHTML='<div class="card"><h2>Loading your list…</h2><p class="s">One second. If this stays, check your connection.</p></div>'+foot;wireFoot();return}
    if(!L.length){$('nt-phk').innerHTML='All caught up';b.innerHTML=where()+allDone()+foot;wireWhere();wireDone();wireFoot();return}
    if(S.i>=L.length)S.i=0;var t=L[S.i];
    $('nt-phk').innerHTML='Needs you · <b>'+(total()-L.length+1)+'</b> of '+total();
    b.innerHTML=where()+'<div class="card'+(anim?' inr':'')+'" id="nt-card">'+card(t)+'</div>'+(L.length>1?'<div class="nav"><button id="nt-next">Skip for now &#8594;</button></div>':'')+foot;
    b.scrollTop=0;requestAnimationFrame(function(){var c=$('nt-card');if(c){void c.offsetWidth;c.classList.remove('inr')}});
    if($('nt-next'))$('nt-next').onclick=function(){var c=$('nt-card');c.classList.add('out');setTimeout(function(){S.i=(S.i+1)%L.length;render(true)},250)};
    wireWhere();wireFoot();wire(t)}
  function wireFoot(){$('nt-seeall').onclick=closeP;$('nt-drop').onclick=legacyDrop;if(GUEST){$('nt-seeall').textContent='Close';$('nt-drop').style.display='none'}}
  function complete(t,answer){var it=Object.assign({},t,{status:'answered',answer:answer,by:me(),at:new Date().toISOString(),u:Date.now()});
    return save(it).then(function(){note('Answered: '+(t.title||t.q),esc(answer).replace(/\n/g,'<br>'));if(TEST||GUEST)lss(P+'done-'+t.id,'1');
      TASKS=TASKS.map(function(x){return x.id===t.id?it:x});reward(t)}).catch(function(){alert('Couldn’t save just now. Check your connection and try again.')})}
  function reward(t){openP();count();clearOver();var r=document.createElement('div');r.className='rw';
    r.innerHTML='<span class="kk">'+esc(t.tag||'')+'</span><img src="'+CUPS[CUPN++%CUPS.length]+'" alt=""><div class="big">Great job.</div><p>'+(open_().length?'That’s one more off your list.':'That was the last one.')+'</p><button class="cbtn" id="nt-cbtn"><span class="a">&#10003; Task complete</span><span class="b">Continue <i>&#8594;</i></span></button>';
    $('nt-pan').appendChild(r);setTimeout(function(){var c=$('nt-cbtn');if(c)c.classList.add('flip')},1300);
    $('nt-cbtn').onclick=function(){r.remove();if(S.i>=open_().length)S.i=0;render(true)}}
  function explain(id,h,p,btn,then){if(S.seen[id]){then&&then();return}var e=document.createElement('div');e.className='exp';e.innerHTML='<h3>'+h+'</h3><p>'+p+'</p><button>'+(btn||'Continue')+' &#8594;</button>';$('nt-pan').appendChild(e);
    e.querySelector('button').onclick=function(){S.seen[id]=1;e.remove();then&&then()}}

  /* ---------------- cards ---------------- */
  function card(t){var h='<span class="tag">'+esc(t.tag||'')+'</span><h2>'+esc(t.title||t.q)+'</h2>'+(t.sub?'<p class="s">'+esc(t.sub)+'</p>':'')+(t.min?'<div class="time">About '+t.min+' min</div>':'');
    if(t.kind==='review')return h+'<button class="go big" id="nt-openr">'+esc(t.btn||'Open it')+' &#8594;</button>';
    if(t.kind==='yesno')return h+'<button class="go big" id="nt-yes">Yes, nothing’s changed</button><button class="big" id="nt-no" style="width:100%;margin-top:10px">Something changed</button><div id="nt-yn" style="display:none;margin-top:14px"><textarea id="nt-ta" placeholder="'+esc(t.ph||'')+'"></textarea><div class="ex"><button data-x="text">I’ll text Jona</button></div><div class="st" id="nt-st"></div><button class="go big" id="nt-sub" disabled style="margin-top:10px">Send</button></div>';
    if(t.kind==='stores')return h+'<div id="nt-stores"><p class="s">Loading your stores…</p></div><textarea id="nt-miss" style="min-height:60px;margin-top:4px" placeholder="Missing a store? Tell us here."></textarea><div class="st" id="nt-st"></div><button class="go big" id="nt-sub" disabled style="margin-top:8px">Send</button>';
    var ex=t.extras?'<div class="ex"><button data-x="voice">&#9679; Record a voice note</button><button data-x="link">+ Add a link</button><button data-x="text">I’ll text Jona</button></div><input class="lk" id="nt-lk" placeholder="Paste a link" style="display:none">':'<div class="ex"><button data-x="text">I’ll text Jona</button></div>';
    return h+'<textarea id="nt-ta" placeholder="'+esc(t.ph||'Type your answer')+'">'+esc(lsg(P+'draft-'+t.id)||'')+'</textarea>'+ex+'<div class="st" id="nt-st"></div><button class="go big" id="nt-sub" disabled style="margin-top:10px">Send</button>'}
  function wire(t){if(t.kind==='review'){$('nt-openr').onclick=function(){reader(t)};return}
    if(t.kind==='yesno'){$('nt-yes').onclick=function(){this.disabled=true;complete(t,'Looks right, nothing changed.')};
      $('nt-no').onclick=function(){$('nt-yn').style.display='';this.style.display='none';$('nt-yes').style.display='none';$('nt-ta').focus()}}
    if(t.kind==='stores')return wireStores(t);
    var ta=$('nt-ta'),sub=$('nt-sub'),stx=$('nt-st'),lk=$('nt-lk'),X={tj:false,voice:'',link:''};
    function chk(){sub.disabled=!(ta.value.trim().length>=2||X.tj||X.voice||(lk&&lk.value.trim().length>5))}
    ta.oninput=function(){lss(P+'draft-'+t.id,ta.value);chk()};if(lk)lk.oninput=function(){X.link=lk.value.trim();chk()};
    root.querySelectorAll('#nt-card .ex button').forEach(function(b){b.onclick=function(){var x=b.dataset.x;
      if(x==='text'){X.tj=!X.tj;b.classList.toggle('on',X.tj);stx.textContent=X.tj?'Perfect. Text Jona whenever, then tap Send so this comes off your list.':''}
      if(x==='link'){lk.style.display='';lk.focus();b.classList.add('on')}
      if(x==='voice')record(b);chk()}});
    var rec=null,chunks=[];
    function record(b){if(rec&&rec.state==='recording'){rec.stop();return}
      if(!navigator.mediaDevices||!window.MediaRecorder){stx.textContent='Voice notes don’t work in this browser. Use the mic on your keyboard, or text Jona.';return}
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(sm){var mt=['audio/mp4','audio/webm'].filter(function(x){return MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x)})[0]||'';
        rec=new MediaRecorder(sm,mt?{mimeType:mt}:undefined);chunks=[];rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
        rec.onstop=function(){sm.getTracks().forEach(function(x){x.stop()});b.classList.remove('on');b.innerHTML='&#9679; Record again';var bl=new Blob(chunks,{type:rec.mimeType||'audio/mp4'});
          if(noSave()){X.voice='(test, not saved)';stx.textContent='Voice note recorded ✓ (test)';chk();return}
          stx.textContent='Saving your voice note…';var fr=new FileReader();fr.onload=function(){fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:KEY,action:'upload',data:String(fr.result).split(',')[1],mime:bl.type,name:'Voice note - '+(t.tag||t.id)+'.'+(/webm/.test(bl.type)?'webm':'m4a')})}).then(function(r){return r.json()}).then(function(d){if(!d||!d.ok)throw 0;X.voice=d.url;stx.textContent='Voice note saved ✓ Tap Send.';chk()}).catch(function(){stx.textContent='Couldn’t save the voice note. Try again, or text Jona.'})};fr.readAsDataURL(bl)};
        rec.start();b.classList.add('on');b.innerHTML='&#9632; Stop recording';stx.textContent='Recording… tap Stop when you’re done.'}).catch(function(){stx.textContent='No microphone access. Use the mic on your keyboard, or text Jona.'})}
    chk();sub.onclick=function(){sub.disabled=true;var parts=[ta.value.trim()];if(X.tj)parts.push('Texting it to Jona.');if(X.voice)parts.push('Voice note: '+X.voice);if(X.link)parts.push('Link: '+X.link);
      complete(t,parts.filter(Boolean).join('\n')).then(function(){lss(P+'draft-'+t.id,null)})}}
  function wireStores(t){var sub=$('nt-sub'),stx=$('nt-st'),wrap=$('nt-stores'),v={},notes={};
    (ACCTS&&ACCTS[0]&&ACCTS[0].length?Promise.resolve(ACCTS):Promise.all([getB('accounts'),getB('drops')]).then(function(r){if(r[0]&&r[0].length)ACCTS=r;return r})).then(function(r){
      if(!r[0]||!r[0].filter(function(x){return x&&!x.x}).length){wrap.innerHTML='<p class="s">Couldn’t load your stores just now.</p><button class="go" id="nt-sretry">Try again</button>';sub.disabled=true;$('nt-sretry').onclick=function(){wrap.innerHTML='<p class="s">Loading your stores…</p>';wireStores(t)};return}
      var acc=(r[0]||[]).filter(function(x){return x&&!x.x&&x.active!==false}),dr=(r[1]||[]).filter(function(x){return x&&!x.x});
      function info(x){var L=dr.filter(function(d){return d.acct===x.id}).sort(function(p,q){return p.date<q.date?1:-1});if(!L.length)return 'No drops logged yet';var dt=new Date(L[0].date+'T12:00:00');return L.length+' drop'+(L.length>1?'s':'')+' · last one '+dt.toLocaleDateString([], {month:'short',day:'numeric'})}
      function row(x){var m=/machine/i.test(x.type||''),nm=String(x.name||'').replace(/^Machine\s*·\s*/,'');return '<div class="acc2" data-a="'+esc(x.id)+'" data-n="'+esc(nm)+'"><b>'+esc(nm)+'</b><small>'+esc(m?'Sales will come from the vending portal':info(x))+'</small><div class="tg"><button data-v="ok">Looks right</button><button data-v="fix">Fix it</button></div></div>'}
      var mach=acc.filter(function(x){return /machine/i.test(x.type||'')}),shops=acc.filter(function(x){return !/machine/i.test(x.type||'')});
      wrap.innerHTML=(shops.length?'<div class="grp k">Stores</div>'+shops.map(row).join(''):'')+(mach.length?'<div class="grp k">Vending machines · new names</div>'+mach.map(row).join(''):'');
      var rows=[].slice.call(wrap.querySelectorAll('.acc2'));
      function need(r){var id=r.dataset.a,ta=r.querySelector('textarea');return !v[id]||(v[id]==='fix'&&!(ta&&ta.value.trim()))}
      function poke(){root.querySelectorAll('#nt-pan .poke').forEach(function(p){p.remove()});var nx=rows.filter(need)[0];if(!nx)return;var p=document.createElement('span');p.className='poke';p.innerHTML='&#9654;';nx.querySelector('.tg').prepend(p);
        var cr=nx.getBoundingClientRect(),br=$('nt-pbd').getBoundingClientRect();if(cr.top<br.top+40||cr.bottom>br.bottom-10)$('nt-pbd').scrollBy({top:cr.top-br.top-90,behavior:'smooth'})}
      function chk(){var n=rows.filter(function(r){return !v[r.dataset.a]}).length,bad=rows.some(function(r){return v[r.dataset.a]==='fix'&&need(r)});sub.disabled=n>0||bad;stx.textContent=n?(n+' to go.'):(bad?'Tell us what’s off on the ones you marked Fix it.':'All set. Tap Send.')}
      rows.forEach(function(r){r.querySelectorAll('.tg button').forEach(function(b){b.onclick=function(){var id=r.dataset.a;v[id]=b.dataset.v;r.classList.add('done');r.querySelectorAll('.tg button').forEach(function(x){x.classList.toggle('on',x===b)});var ta=r.querySelector('textarea');
        if(b.dataset.v==='fix'&&!ta){ta=document.createElement('textarea');ta.placeholder='What’s off? Then tap the next one.';r.appendChild(ta);ta.oninput=function(){notes[id]=ta.value;chk()};ta.onblur=function(){if(ta.value.trim())poke()};ta.focus()}
        if(b.dataset.v==='ok'&&ta){ta.remove();delete notes[id]}chk();poke()}})});
      chk();explain('stores','Quick check on your stores.','These are your stores and vending machines. On each one, tap <b>Looks right</b> or <b>Fix it</b>. Takes a minute.','Continue',poke);
      sub.onclick=function(){sub.disabled=true;var L=rows.map(function(r){var id=r.dataset.a;return r.dataset.n+': '+(v[id]==='ok'?'looks right':'FIX: '+(notes[id]||''))});var ms=$('nt-miss').value.trim();if(ms)L.push('Missing: '+ms);complete(t,L.join('\n'))}})}

  /* ---------------- reader ---------------- */
  var cur=null,DOCCACHE={};
  function hook(){return '<style>.draft{display:none!important}#backbar,.bk{display:none!important}</style><script>try{var F=window.fetch;window.fetch=function(u,o){try{var j=JSON.parse(o&&o.body||"{}");if(j.action==="notify"){if(parent.__ntNoSave&&parent.__ntNoSave()){parent.postMessage({thicDone:1},"*");return Promise.resolve({json:function(){return {ok:true}}})}return F.apply(this,arguments).then(function(r){parent.postMessage({thicDone:1},"*");return r})}}catch(e){}return F.apply(this,arguments)}}catch(e){}<\/script>'}
  window.__ntNoSave=noSave;
  function loadDoc(f,tries){tries=tries||0;if(DOCCACHE[f])return Promise.resolve(DOCCACHE[f]);return fetch(RAW+f+'?t='+Math.floor(Date.now()/60000)+'-'+tries,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){DOCCACHE[f]=h;return h}).catch(function(e){if(tries<2)return new Promise(function(res){setTimeout(res,1500)}).then(function(){return loadDoc(f,tries+1)});throw e})}
  function ov(h,p,btn,cb){var o=$('nt-rov');o.innerHTML=(h?'<h3>'+h+'</h3>':'')+(p?'<p>'+p+'</p>':'')+(btn?'<button id="nt-ovb" class="acc">'+btn+'</button>':'');o.classList.add('on');if(btn)$('nt-ovb').onclick=function(){o.classList.remove('on');cb&&cb()}}
  function ovOff(){$('nt-rov').classList.remove('on')}
  function fwin(){try{return $('nt-rframe').contentWindow}catch(e){return null}}
  function autoscroll(ms,done){var w=fwin();if(!w){done();return}var d=w.document.documentElement,max=d.scrollHeight-w.innerHeight,t0=performance.now();(function step(now){var p=Math.min(1,(now-t0)/ms);w.scrollTo(0,max*(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2));if(p<1)requestAnimationFrame(step);else setTimeout(done,350)})(t0)}
  function approveBar(onApprove,onChanges){var bot=$('nt-rbot');bot.innerHTML='<textarea id="nt-rn" placeholder="What would you change?" style="display:none"></textarea><div class="row"><button class="acc" id="nt-rapp">Approve</button><button id="nt-rnotes">I have notes</button></div>';
    var rn=$('nt-rn');$('nt-rapp').onclick=function(){if(rn.value.trim())onChanges(rn.value.trim());else onApprove()};
    rn.oninput=function(){$('nt-rapp').textContent=rn.value.trim()?'Approve with changes':'Approve'};
    $('nt-rnotes').onclick=function(){ovOff();rn.style.display='';$('nt-rnotes').style.display='none';rn.focus()}}
  function reader(t){cur=t;closeP();$('nt-rtitle').textContent=t.tag||'';var fr=$('nt-rframe');fr.srcdoc='<p style="font:16px system-ui;padding:24px;color:#777">Loading…</p>';$('nt-rd').classList.add('on');$('nt-rbot').innerHTML='';
    loadDoc(t.doc).then(function(h){fr.srcdoc=h.replace(/<head>/i,'<head>'+hook())}).catch(function(){fr.srcdoc='<p style="font:16px system-ui;padding:24px">Couldn’t load this page. Check your connection and try again.</p>'});
    var m=t.mode;
    if(m==='approve'){ov('We already went over this.','Please tap Approve.');$('nt-rov').insertAdjacentHTML('beforeend','<div class="dnarr">&#8595;</div>');
      approveBar(function(){$('nt-rbot').innerHTML='<p class="hint" style="text-align:center;margin:6px 0">Approved. Thank you.</p>';ov('Approved.','Thank you, '+nm()+'.');autoscroll(3200,function(){finishR('Approved')})},function(n){finishR('Approved with changes:\n'+n)});setTimeout(function(){var a=root.querySelector('#nt-rov .dnarr'),b=$('nt-rapp');if(a&&b){var r=b.getBoundingClientRect(),R=$('nt-rov').getBoundingClientRect();a.style.left=(r.left+r.width/2-R.left)+'px'}},60)}
    else if(m==='voice'){$('nt-rbot').innerHTML='<div class="row"><button class="go" id="nt-jump">Take me to what’s left &#8595;</button></div>';
      $('nt-jump').onclick=function(){var w=fwin();if(w&&w.thicVoiceJump)w.thicVoiceJump()};
      ov('This is how thic. talks.','Please read this whole page and answer the questions at the bottom.','Got it',null)}
    else if(m==='family'){ov('This is your brand family.','Read through it, then answer 6 quick questions at the bottom.','Got it',null);
      var fj=function(){var w=fwin();return w&&w.thicFamJump&&w.thicFamJump()};var fa=function(){var w=fwin();return (w&&w.thicFamAnswers&&w.thicFamAnswers())||''};
      approveBar(function(){if(!fj())finishR('Approved\n'+fa())},function(n){if(!fj())finishR('Approved with changes:\n'+n+'\n'+fa())})}
    else approveBar(function(){finishR('Approved')},function(n){finishR('Approved with changes:\n'+n)})}
  function closeR(){$('nt-rd').classList.remove('on');ovOff();cur=null;openP()}
  function finishR(ans){var t=cur;$('nt-rd').classList.remove('on');ovOff();cur=null;if(t)setTimeout(function(){complete(t,ans)},300)}
  window.addEventListener('message',function(e){if(e.data&&e.data.thicDone&&cur&&cur.mode==='voice'){var w=fwin(),txt='Signed off on the voice page.';setTimeout(function(){finishR(txt)},700)}});

  /* ---------------- all done ---------------- */
  function allDone(){var s=STATUS||{};return '<div class="alldone"><div class="chk">&#10003;</div><h2>You’re all caught up.</h2><p>'+(isTester()?'Thank you, Tokyo. Your opinion really helps.':'Thank you, Beeta. Jona has what he needs.')+'</p>'+(s.next?'<p><b>What’s next:</b> '+esc(s.next)+'</p>':'')+'<button class="go big" id="nt-res" style="width:100%">See your results &#8594;</button><p style="color:#6b6b6b;font-size:13px;margin:12px 0 0">When something new needs you, the cloche shows a number. Just tap it.</p></div>'}
  function wireDone(){$('nt-res').onclick=function(){closeP();cur={doc:'thic-brief.html',mode:'read',tag:'Your results'};$('nt-rtitle').textContent='Your results';$('nt-rd').classList.add('on');ovOff();
    loadDoc('thic-brief.html').then(function(h){$('nt-rframe').srcdoc=h.replace(/<head>/i,'<head>'+hook())});$('nt-rbot').innerHTML='<div class="row"><button class="go" id="nt-rx">Back</button></div>';$('nt-rx').onclick=function(){closeR()}}}

  /* ---------------- boot ---------------- */
  function afterTour(){/* nothing else: the coach waits for sign-in */}
  window.thicNextSteps=function(){PREVIEW=!TEST;loadTasks().then(function(){wireCloche();openP()})};
  /* the old whole-dashboard tour no longer auto-starts for Beeta: the 3-step tour replaces it */
  (function quietOldTour(){var k=0;(function q(){k++;var u=user();if(u&&(isBeeta()||isTester())&&!isAdmin()&&u.username){lss('thic-wholetour-'+u.username,'done');return}if(k<400)setTimeout(q,100)})()})();
  function killOldTour(){var k=document.querySelector('.sd-tour-card');if(!k||!/Welcome to your thic dashboard|quick tour/i.test(k.textContent))return;var u=user();if(u&&u.username)lss('thic-wholetour-'+u.username,'done');var sk=k.querySelector('.sk');if(sk)sk.click();var k2=document.querySelector('.sd-tour-card');if(k2){document.querySelectorAll('.sd-tour-card,.sd-tour-dim,.sd-tour-hole').forEach(function(x){x.remove()})}}
  function guestBoot(){if(TRY){try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('thic-nt-try-')===0)localStorage.removeItem(k)})}catch(e){}}
mount();var st2=document.createElement('style');st2.textContent='#thicAuth,#czFab,#czSheet{display:none!important}body>*:not(#ntx){visibility:hidden!important}html,body{overflow:hidden!important}'+
      '#nt-guest{position:fixed;inset:0;z-index:2147482000;background:#111 url('+RAW+'thic-bg-01-m.jpg) center/cover no-repeat;font-family:Inter,system-ui,sans-serif}'+
      '#nt-guest .top{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top) + '+(TRY?'50px':'18px')+') 22px 40px;background:linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,0));color:#fff}'+
      '#nt-guest .top img{width:44px;height:44px;border-radius:11px;vertical-align:middle;margin-right:10px}#nt-guest .top b{font:900 22px/1 Inter,system-ui,sans-serif;vertical-align:middle}'+
      '#ntx #nt-gfab{position:fixed;right:22px;bottom:calc(env(safe-area-inset-bottom) + 26px);width:76px;height:76px;border-radius:50%!important;background:#fff;border:2px solid #111;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2147483060;padding:0}'+
      '#nt-gfab svg{width:46px;height:46px}#nt-gN{position:absolute;top:-6px;right:-6px;min-width:26px;height:26px;border-radius:13px;background:'+ACC+';color:#fff;font:800 14px/26px Inter,system-ui,sans-serif;display:none;align-items:center;justify-content:center;border:2px solid #111}';
    document.head.appendChild(st2);
    var g=document.createElement('div');g.id='nt-guest';g.innerHTML='<div class="top"><img src="'+ICON+'" alt=""><b>thic.</b></div>';
    var f=document.createElement('button');f.id='nt-gfab';f.setAttribute('aria-label','Open your list');
    f.innerHTML='<svg viewBox="0 0 64 64" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 44h44M6 50h52"/><path d="M14 44a18 18 0 0 1 36 0"/><path d="M32 22v-4M28 18h8"/></svg><span id="nt-gN"></span>';
    root.appendChild(g);root.appendChild(f);
    loadTasks();wireCloche();count();open_().forEach(function(t){if(t.doc)loadDoc(t.doc).catch(function(){})});
    if(!lsg(P+'coach'))setTimeout(coach,400)}
  function boot(){
    if(GUEST){guestBoot();return}
    /* step 1: only on a phone, in the browser, before it’s been done */
    if(phone&&!standalone&&!lsg(P+'t1')&&(TEST||(INV&&!user()))){tourStep1()}
    var n=0,started=false;(function wait(){n++;step2Badge();if(beetaMode())killOldTour();
      if(beetaMode()&&$('czFab')&&document.querySelector('.sd-tabs .sd-t')){
        if(!started){started=true;loadTasks().then(function(){wireCloche();count();if(!ACCTS)Promise.all([getB('accounts'),getB('drops')]).then(function(r){if(r[0]&&r[0].length)ACCTS=r});open_().forEach(function(t){if(t.doc)loadDoc(t.doc).catch(function(){})});
          if(!$('nt-tour')&&!lsg(P+'coach'))coach();})}
        if(started&&!TASKS.length&&n%12===0)loadTasks().then(count);
        if(started&&!$('nt-tour')&&!lsg(P+'coach')&&!$('nt-coach')&&TASKS.length)coach()}
      if(n<1200)setTimeout(wait,350)})()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
