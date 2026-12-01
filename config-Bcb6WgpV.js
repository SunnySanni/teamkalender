import{C as e,S as t,b as n,p as r,t as i,x as a}from"./host-DL3Mq1cN.js";var o=document.getElementById(`root`),s,c=[];l();async function l(){try{s=await i()}catch(e){return p(e.message===`KONFIG_FEHLT`?`In config.js fehlt die Client-ID (Anleitung, Schritt 2).`:e.message===`KEINE_TEAMSITE`?`Diese App kann nur in Team-Kanälen verwendet werden.`:e.message)}try{await u()}catch(e){if(e.message===`ANMELDUNG_NOETIG`)return d();p(e.message)}}async function u(){await s.store.init(),c=await s.store.listCalendars(),f()}function d(){o.innerHTML=`
    <h1>Team-Kalender einrichten</h1>
    <p>Bitte einmal anmelden, damit die App die SharePoint-Website dieses Teams lesen kann.</p>
    <button class="btn primary" id="login">Anmelden</button>`,document.getElementById(`login`).onclick=async()=>{try{await n(!0),await u()}catch(e){p(e.message)}}}function f(){let n=s.context?.channel?.displayName;o.innerHTML=`
    <h1>Team-Kalender einrichten</h1>
    <p class="muted">Die Termine werden in einer Liste auf der SharePoint-Website dieses Teams gespeichert. Alle Mitglieder sehen und bearbeiten denselben Kalender.</p>
    ${c.length?`
    <label class="opt"><input type="radio" name="mode" value="existing" checked />
      <div><strong>Vorhandenen Kalender verwenden</strong>
        <select id="existing">${c.map(e=>`<option value="${r(e.id)}">${r(e.name)}</option>`).join(``)}</select>
      </div></label>`:``}
    <label class="opt"><input type="radio" name="mode" value="new" ${c.length?``:`checked`} />
      <div><strong>Neuen Kalender anlegen</strong>
        <input id="newName" type="text" maxlength="80" value="${r(n&&n!==`General`&&n!==`Allgemein`?`Kalender ${n}`:`Team-Kalender`)}" />
      </div></label>
    <p class="muted" id="status"></p>`;let i=()=>{let e=document.querySelector(`input[name=mode]:checked`)?.value,n=e===`existing`||e===`new`&&document.getElementById(`newName`).value.trim().length>0;t(!!n)};o.querySelectorAll(`input, select`).forEach(e=>e.addEventListener(`input`,i)),o.querySelectorAll(`input[name=mode]`).forEach(e=>e.addEventListener(`change`,i)),i(),a(async t=>{try{let n=document.querySelector(`input[name=mode]:checked`).value,r;if(n===`existing`){let e=document.getElementById(`existing`).value;r=c.find(t=>t.id===e)}else document.getElementById(`status`).textContent=`Kalender wird angelegt…`,r=await s.store.createCalendar(document.getElementById(`newName`).value.trim());let i=new URL(`./`,location.href).href;await e({entityId:`teamkalender-${r.id}`,contentUrl:`${i}index.html?list=${encodeURIComponent(r.id)}`,websiteUrl:`${i}index.html?list=${encodeURIComponent(r.id)}`,suggestedDisplayName:r.name}),t.notifySuccess()}catch(e){t.notifyFailure(e.message),p(e.message)}})}function p(e){o.innerHTML=`<h1>Team-Kalender einrichten</h1><p class="err">${r(e)}</p>`}