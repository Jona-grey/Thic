/* thic: "Your next steps" guided questions (Dec 23). Loaded by the dashboard from GitHub, so it can change without a Squarespace paste.
   Questions live on the 'asks' board. Each answer saves to the sheet right away, so it follows her to any device. */
(function(){
  if(window.__thicNext)return;window.__thicNext=1;
  var URL='https://script.google.com/macros/s/AKfycbxxSk5ChY_2IOwKLvHsR5dAWggNEzihitlkmk6qtbLzAjQ3NU7S0I8xSpT4mXGAJygl9A/exec',KEY='thick-phase-one';
  function me(){try{return (window.THIC_AUTH&&THIC_AUTH.user&&THIC_AUTH.user.person)||localStorage.getItem('thic-me')||'Chef Beeta'}catch(e){return 'Chef Beeta'}}
  function preview(){try{return !!window.THIC_VIEWAS||!!window.THIC_NEXT_DEMO}catch(e){return false}}
  function isJona(){try{return !window.THIC_VIEWAS&&THIC_AUTH.user.role==='admin'}catch(e){return false}}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function getB(n){return fetch(URL+'?key='+KEY+'&action=board&name='+n+'&t='+Date.now()).then(function(r){return r.json()}).then(function(d){return d&&d.ok&&d.data?JSON.parse(d.data):[]}).catch(function(){return []})}
  function getAsks(){return fetch(URL+'?key='+KEY+'&action=board&name=asks&t='+Date.now()).then(function(r){return r.json()}).then(function(d){return d&&d.ok&&d.data?JSON.parse(d.data):[]}).catch(function(){return null})}
  function save(item){if(preview())return Promise.resolve({ok:true});return fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:KEY,action:'merge',name:'asks',items:[item]})}).then(function(r){return r.json()}).then(function(d){if(!d||d.ok===false)throw 0;return d})}
  function note(title,detail){if(preview())return;try{fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:KEY,action:'notify',who:me(),title:title,detail:detail})})}catch(e){}}
  var DK='thic-next-draft';function drafts(){try{return JSON.parse(localStorage.getItem(DK)||'{}')}catch(e){return {}}}function setDraft(id,v){var d=drafts();d[id]=v;try{localStorage.setItem(DK,JSON.stringify(d))}catch(e){}}
  var css='#thx{position:fixed;inset:0;z-index:2147482000;background:#fff;color:#111;font:16px/1.55 Inter,system-ui,-apple-system,sans-serif;overflow:auto;-webkit-overflow-scrolling:touch}'+
  '#thx .in{box-sizing:border-box;max-width:640px;margin:0 auto;padding:max(28px,env(safe-area-inset-top)) 22px 40px;min-height:100%;display:flex;flex-direction:column}'+
  '#thx .k{font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.16em;text-transform:uppercase;color:#6b6b6b}'+
  '#thx .bar{height:4px;background:#eee;margin:14px 0 28px}#thx .bar i{display:block;height:100%;background:#FF4D1A;transition:width .3s}'+
  '#thx h1{font-size:clamp(30px,7vw,44px);line-height:1.05;letter-spacing:-.02em;margin:6px 0 12px}#thx p.h{color:#444;margin:0 0 18px}'+
  '#thx textarea{width:100%;min-height:150px;border:2px solid #111;padding:14px;font:17px/1.5 Inter,system-ui,sans-serif;box-sizing:border-box;border-radius:0;-webkit-appearance:none}'+
  '#thx .open{display:inline-block;margin:0 0 16px;border:2px solid #111;padding:10px 16px;font:700 12px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:#111;text-decoration:none}'+
  '#thx .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;align-items:center}'+
  '#thx button{font:700 12px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;border:2px solid #111;background:#fff;color:#111;padding:14px 20px;cursor:pointer;border-radius:0}'+
  '#thx button.go{background:#111;color:#fff}#thx button.go[disabled]{opacity:.3;cursor:not-allowed}#thx .later{border:0;padding:8px 0;text-decoration:underline;background:none;color:#6b6b6b}'+
  '#thx .acc{border:2px solid #111;padding:14px;margin:0 0 10px}#thx .acc b{display:block;font-size:17px}#thx .acc small{display:block;color:#6b6b6b;font-size:13px;margin-top:2px}#thx .acc .tg{display:flex;gap:8px;margin-top:10px}#thx .acc .tg button{padding:9px 12px;font-size:11px}#thx .acc .tg button.on{background:#111;color:#fff}#thx .acc textarea{min-height:70px;margin-top:10px;font-size:15px}#thx .grp{margin:18px 0 8px}'+'#thx .img{width:100%;display:block;margin:0 0 16px;border:1px solid #eee}#thx .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}#thx .two label{font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:#6b6b6b}#thx .two input{width:100%;box-sizing:border-box;border:2px solid #111;padding:14px;font:20px Inter,system-ui,sans-serif;border-radius:0;-webkit-appearance:none;margin-top:6px}#thx .mt{min-height:80px;margin-top:12px}'+'#thx .st{margin-top:10px;font-size:13px;color:#6b6b6b;min-height:18px}#thx .sp{flex:1}#thx .ok b{color:#FF4D1A}';
  function run(list){
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var box=document.createElement('div');box.id='thx';document.body.appendChild(box);var prevOv=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
    var i=0,total=list.length;
    function close(){box.remove();st.remove();document.documentElement.style.overflow=prevOv}
    function intro(){box.innerHTML=(preview()?'<div style="background:#FF4D1A;color:#fff;font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;padding:8px 14px;text-align:center">Preview as Chef Beeta · nothing saves</div>':'')+'<div class="in"><span class="k">thic. · your next steps</span><div class="bar"><i style="width:0"></i></div><h1>Hi Chef. '+total+' quick thing'+(total>1?'s':'')+' before you go in.</h1><p class="h">These keep thic. moving. Answer each one to unlock the next. Everything saves as you go, on any device.</p><div class="sp"></div><div class="row"><button class="go" id="thxs">Start</button></div></div>';box.querySelector('#thxs').onclick=show}
    function show(){var a=list[i];if(a.kind==='stores')return showStores(a);if(a.kind==='measure')return showMeasure(a);var d=drafts()[a.id];var val=d!=null?d:(a.status==='later'?'':(a.answer||''));
      box.innerHTML='<div class="in"><span class="k">'+(i+1)+' of '+total+(a.tag?' · '+esc(a.tag):'')+'</span><div class="bar"><i style="width:'+Math.round(i/total*100)+'%"></i></div>'+
      '<h1>'+esc(a.q)+'</h1>'+(a.help?'<p class="h">'+esc(a.help)+'</p>':'')+(a.link?'<a class="open" href="'+esc(a.link)+'" target="_blank">'+esc(a.linkLabel||'Open')+' ↗</a>':'')+
      '<textarea id="thxa" placeholder="'+esc(a.ph||'Type your answer')+'">'+esc(val)+'</textarea>'+
      '<div class="row"><button class="go" id="thxn" disabled>'+(i+1<total?'Save and next':'Save and finish')+'</button>'+(a.later===false?'':'<button class="later" id="thxl">Not yet, ask me next time</button>')+'</div><div class="st" id="thxt"></div><div class="sp"></div>'+(i?'<div class="row"><button class="later" id="thxb">← Back</button></div>':'')+'</div>';
      var ta=box.querySelector('#thxa'),nx=box.querySelector('#thxn'),tx=box.querySelector('#thxt');
      function chk(){nx.disabled=ta.value.trim().length<2}chk();ta.oninput=function(){setDraft(a.id,ta.value);chk()};
      function done(status){nx.disabled=true;tx.textContent='Saving…';var it=Object.assign({},a,{status:status,answer:status==='answered'?ta.value.trim():(a.answer||''),by:me(),at:new Date().toISOString(),u:Date.now()});
        save(it).then(function(){list[i]=it;setDraft(a.id,null);if(status==='answered')note('Answered: '+a.q,esc(it.answer).replace(/\n/g,'<br>'));i++;if(i<total)show();else fin()}).catch(function(){tx.textContent='Couldn’t save just now. Check your connection and tap again. Your answer is kept on this device.';chk()})}
      nx.onclick=function(){done('answered')};var l=box.querySelector('#thxl');if(l)l.onclick=function(){done('later')};var b=box.querySelector('#thxb');if(b)b.onclick=function(){i--;show()};
      setTimeout(function(){try{ta.focus({preventScroll:true})}catch(e){}},50)}

    function showStores(a){box.innerHTML='<div class="in"><span class="k">'+(i+1)+' of '+total+(a.tag?' · '+esc(a.tag):'')+'</span><div class="bar"><i style="width:'+Math.round(i/total*100)+'%"></i></div><h1>'+esc(a.q)+'</h1>'+(a.help?'<p class="h">'+esc(a.help)+'</p>':'')+'<div id="thxst"><p class="h">Loading your stores…</p></div><div class="row"><button class="go" id="thxn" disabled>'+(i+1<total?'Save and next':'Save and finish')+'</button>'+(a.later===false?'':'<button class="later" id="thxl">Not yet, ask me next time</button>')+'</div><div class="st" id="thxt"></div><div class="sp"></div>'+(i?'<div class="row"><button class="later" id="thxb">← Back</button></div>':'')+'</div>';
      var nx=box.querySelector('#thxn'),tx=box.querySelector('#thxt'),wrap=box.querySelector('#thxst');var b=box.querySelector('#thxb');if(b)b.onclick=function(){i--;show()};
      var S={};try{S=JSON.parse(drafts()[a.id]||'{}')}catch(e){S={}}
      Promise.all([getB('accounts'),getB('drops')]).then(function(r){var acc=(r[0]||[]).filter(function(x){return x&&!x.x&&x.active!==false}),dr=(r[1]||[]).filter(function(x){return x&&!x.x});
        function info(x){var L=dr.filter(function(d){return d.acct===x.id}).sort(function(p,q){return p.date<q.date?1:-1});if(!L.length)return 'No drops logged yet';var dt=new Date(L[0].date+'T12:00:00');return L.length+' drop'+(L.length>1?'s':'')+' logged · last '+dt.toLocaleDateString([], {month:'short',day:'numeric'})+(L[0].total?', '+L[0].total+' jars':'')}
        function card(x){var m=/machine/i.test(x.type||''),nm=String(x.name||'').replace(/^Machine\s*·\s*/,''),st=S[x.id]||{};
          return '<div class="acc" data-id="'+esc(x.id)+'"><b>'+esc(nm)+'</b><small>'+(m?'Vending machine'+(x.city?' · '+esc(x.city):''):esc(x.city||x.type||''))+'</small><small>'+esc(m?'Sales will come from the vending portal':info(x))+'</small><div class="tg"><button data-v="ok" class="'+(st.v==='ok'?'on':'')+'">Looks right</button><button data-v="fix" class="'+(st.v==='fix'?'on':'')+'">Fix it</button></div>'+(st.v==='fix'?'<textarea placeholder="What’s off? A name, a drop, a closed store…">'+esc(st.n||'')+'</textarea>':'')+'</div>'}
        var mach=acc.filter(function(x){return /machine/i.test(x.type||'')}),shops=acc.filter(function(x){return !/machine/i.test(x.type||'')});
        function draw(){wrap.innerHTML=(shops.length?'<div class="k grp">Stores</div>'+shops.map(card).join(''):'')+(mach.length?'<div class="k grp">Vending machines · new names</div>'+mach.map(card).join(''):'')+'<div class="k grp">Missing anything?</div><textarea id="thxmiss" placeholder="A store or machine we don’t have yet (optional)">'+esc(S._miss||'')+'</textarea>';
          wrap.querySelectorAll('.acc').forEach(function(el){var id=el.dataset.id;el.querySelectorAll('.tg button').forEach(function(bt){bt.onclick=function(){S[id]={v:bt.dataset.v,n:(S[id]||{}).n||''};keep();draw()}});var t=el.querySelector('textarea');if(t)t.oninput=function(){S[id].n=t.value;keep();chk()}});
          var ms=wrap.querySelector('#thxmiss');ms.oninput=function(){S._miss=ms.value;keep()};chk()}
        function keep(){setDraft(a.id,JSON.stringify(S))}
        function chk(){nx.disabled=!acc.every(function(x){var v=S[x.id];return v&&(v.v==='ok'||(v.v==='fix'&&String(v.n||'').trim().length>1))})}
        function text(){var L=acc.map(function(x){var v=S[x.id]||{};return String(x.name||'').replace(/^Machine\s*·\s*/,'')+': '+(v.v==='ok'?'looks right':'FIX: '+(v.n||''))});if(S._miss)L.push('Missing: '+S._miss);return L.join('\n')}
        function done(status){nx.disabled=true;tx.textContent='Saving…';var it=Object.assign({},a,{status:status,answer:status==='answered'?text():(a.answer||''),by:me(),at:new Date().toISOString(),u:Date.now()});
          save(it).then(function(){list[i]=it;setDraft(a.id,null);if(status==='answered')note('Answered: '+a.q,esc(it.answer).replace(/\n/g,'<br>'));i++;if(i<total)show();else fin()}).catch(function(){tx.textContent='Couldn’t save just now. Check your connection and tap again. Your answers are kept on this device.';chk()})}
        nx.onclick=function(){done('answered')};var l=box.querySelector('#thxl');if(l)l.onclick=function(){done('later')};draw()})}

    function showMeasure(a){var S={};try{S=JSON.parse(drafts()[a.id]||'{}')}catch(e){S={}}
      box.innerHTML='<div class="in"><span class="k">'+(i+1)+' of '+total+(a.tag?' · '+esc(a.tag):'')+'</span><div class="bar"><i style="width:'+Math.round(i/total*100)+'%"></i></div><h1>'+esc(a.q)+'</h1>'+(a.help?'<p class="h">'+esc(a.help)+'</p>':'')+(a.img?'<img class="img" src="'+esc(a.img)+'" alt="">':'')+
      '<div class="two"><div><label>Width</label><input id="thxw" inputmode="decimal" placeholder="inches" value="'+esc(S.w||'')+'"></div><div><label>Height</label><input id="thxh" inputmode="decimal" placeholder="inches" value="'+esc(S.h||'')+'"></div></div><textarea class="mt" id="thxa" placeholder="Anything else? Outlets, lights, anything in the way (optional)">'+esc(S.n||'')+'</textarea>'+
      '<div class="row"><button class="go" id="thxn" disabled>'+(i+1<total?'Save and next':'Save and finish')+'</button>'+(a.later===false?'':'<button class="later" id="thxl">Not yet, ask me next time</button>')+'</div><div class="st" id="thxt"></div><div class="sp"></div>'+(i?'<div class="row"><button class="later" id="thxb">← Back</button></div>':'')+'</div>';
      var w=box.querySelector('#thxw'),h=box.querySelector('#thxh'),n=box.querySelector('#thxa'),nx=box.querySelector('#thxn'),tx=box.querySelector('#thxt');
      function chk(){nx.disabled=!(w.value.trim()&&h.value.trim())}function keep(){S={w:w.value,h:h.value,n:n.value};setDraft(a.id,JSON.stringify(S));chk()}w.oninput=h.oninput=n.oninput=keep;chk();
      var b=box.querySelector('#thxb');if(b)b.onclick=function(){i--;show()};
      function done(status){nx.disabled=true;tx.textContent='Saving…';var ans='Width: '+w.value.trim()+' in · Height: '+h.value.trim()+' in'+(n.value.trim()?'\n'+n.value.trim():'');
        var it=Object.assign({},a,{status:status,answer:status==='answered'?ans:(a.answer||''),by:me(),at:new Date().toISOString(),u:Date.now()});
        save(it).then(function(){list[i]=it;setDraft(a.id,null);if(status==='answered')note('Answered: '+a.q,esc(ans).replace(/\n/g,'<br>'));i++;if(i<total)show();else fin()}).catch(function(){tx.textContent='Couldn’t save just now. Check your connection and tap again. Your answer is kept on this device.';chk()})}
      nx.onclick=function(){done('answered')};var l=box.querySelector('#thxl');if(l)l.onclick=function(){done('later')}}
    function fin(){var later=list.filter(function(x){return x.status==='later'}).length;
      box.innerHTML='<div class="in ok"><span class="k">thic. · your next steps</span><div class="bar"><i style="width:100%"></i></div><h1>That’s everything for now. <b>Thank you, Chef.</b></h1><p class="h">'+(later?'We’ll ask you the '+later+' you saved for later next time you open the dashboard. ':'')+'Jona has your answers.</p><div class="sp"></div><div class="row"><button class="go" id="thxd">Go to your dashboard</button></div></div>';box.querySelector('#thxd').onclick=close}
    intro()}
  function toured(){try{return localStorage.getItem('thic-wholetour-'+(localStorage.getItem('thic-me')||'me'))!=null}catch(e){return true}}
  function ready(){return window.THIC_AUTH&&THIC_AUTH.user&&toured()&&!document.querySelector('.sd-tour-card')&&document.querySelector('.sd-tabs .sd-t')}
  var n=0,calm=0;(function wait(){n++;if(ready()){calm++}else calm=0;
    if(calm>=3){if(isJona())return;getAsks().then(function(all){if(!all)return;var open=all.filter(function(a){return a&&!a.x&&a.status!=='answered'}).sort(function(a,b){return (a.order||0)-(b.order||0)});if(open.length)run(open)});return}
    if(n<240)setTimeout(wait,700)})();
  window.thicNextSteps=function(){getAsks().then(function(all){var open=(all||[]).filter(function(a){return a&&!a.x&&a.status!=='answered'});if(open.length)run(open)})};
})();
