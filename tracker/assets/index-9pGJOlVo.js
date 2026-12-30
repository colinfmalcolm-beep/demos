(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var nn={phone:`<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-5.77-2.05 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-2.05-5.77A2 2 0 0 1 8.11 6h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L12.09 14a16 16 0 0 0 6 6l1.36-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>`,phoneOff:`<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-5.77-2.05 19.42 19.42 0 0 1-3.33-2.67"/><path d="M8.53 8.55A19.79 19.79 0 0 0 6.11 6 19.5 19.5 0 0 0 6.1 6"/><path d="M5.1 5.1A19.6 19.6 0 0 1 8.11 6h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11"/><path d="M2 2l20 20"/>`,message:`<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,door:`<path d="M3 21h18"/><path d="M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17"/><path d="M15 21h4V9h-4"/><path d="M9.5 12h.01"/>`,mail:`<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>`,at:`<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,minus:`<path d="M5 12h14"/>`,search:`<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>`,download:`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>`,upload:`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>`,arrowRight:`<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>`,arrowLeft:`<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>`,arrowUpRight:`<path d="M7 17 17 7"/><path d="M7 7h10v10"/>`,chevronDown:`<path d="m6 9 6 6 6-6"/>`,chevronRight:`<path d="m9 18 6-6-6-6"/>`,x:`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,check:`<path d="M20 6 9 17l-5-5"/>`,calendar:`<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>`,clock:`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,pin:`<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>`,globe:`<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>`,user:`<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,users:`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,hash:`<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>`,trash:`<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>`,edit:`<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>`,file:`<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>`,database:`<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>`,alert:`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>`,info:`<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>`,clipboard:`<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M8 11h8M8 16h5"/>`,tally:`<path d="M4 4v16M8 4v16M12 4v16M16 4v16M4 14l14-6"/>`,hourglass:`<path d="M5 22h14M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>`,reset:`<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>`,inbox:`<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>`,wifiOff:`<path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 12.86a10 10 0 0 1 4-2.6"/><path d="M15 10.26a10 10 0 0 1 4 2.6"/><path d="M2 8.82a15 15 0 0 1 4.17-2.73"/><path d="M10.5 5.09A15 15 0 0 1 22 8.82"/><path d="M12 20h.01"/>`,shield:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>`,copy:`<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,link:`<path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15"/><path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15"/>`};function P(e,t=20,n=``){let r=nn[e];return r?`<svg class="${n?`icon ${n}`:`icon`}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${r}</svg>`:``}var rn={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function F(e){return String(e??``).replace(/[&<>"']/g,e=>rn[e])}function i(e){return F(e)}var a=[{value:`colin`,label:`Colin`,short:`C`},{value:`pranav`,label:`Pranav`,short:`P`}],o=a.map(e=>e.value),s=Object.fromEntries(a.map(e=>[e.value,e.label]));Object.fromEntries(a.map(e=>[e.value,e.short]));var c=[{value:`new`,label:`New`},{value:`to_call`,label:`To call`},{value:`called`,label:`Called`},{value:`texted`,label:`Texted`},{value:`follow_up`,label:`Follow-up`},{value:`interested`,label:`Interested`},{value:`walk_in`,label:`Walk-in`},{value:`won`,label:`Won`},{value:`lost`,label:`Lost`}],l=c.map(e=>e.value),u=Object.fromEntries(c.map(e=>[e.value,e.label])),d=[{value:`call`,label:`Call`,icon:`phone`},{value:`text`,label:`Text`,icon:`message`},{value:`walk_in`,label:`Walk-in`,icon:`door`},{value:`email`,label:`Email`,icon:`mail`},{value:`dm`,label:`DM`,icon:`at`}],f=d.map(e=>e.value),p=Object.fromEntries(d.map(e=>[e.value,e.label])),m=Object.fromEntries(d.map(e=>[e.value,e.icon])),h=[{value:`no_answer`,label:`No answer`,tone:`neutral`},{value:`gatekeeper`,label:`Gatekeeper`,tone:`neutral`},{value:`not_interested`,label:`Not interested`,tone:`lost`},{value:`call_back_later`,label:`Call back later`,tone:`follow`},{value:`wants_link`,label:`Wants link`,tone:`warm`},{value:`interested`,label:`Interested`,tone:`warm`},{value:`won`,label:`Won`,tone:`won`}],g=h.map(e=>e.value),_=Object.fromEntries(h.map(e=>[e.value,e.label])),v=[{value:``,label:`Not checked`},{value:`none`,label:`No website`},{value:`dead`,label:`Dead site`},{value:`facebook`,label:`Facebook only`},{value:`live`,label:`Live site`}],ee=v.map(e=>e.value),te=Object.fromEntries(v.map(e=>[e.value,e.label])),y=[{value:`none`,label:`No demo`},{value:`building`,label:`Building`},{value:`live`,label:`Live demo`}],b=y.map(e=>e.value),x=Object.fromEntries(y.map(e=>[e.value,e.label])),S={colin:0,pranav:1},ne=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],C=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],re=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],w=[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`],T=864e5;function E(e){return String(e).padStart(2,`0`)}function D(e){if(typeof e!=`string`||!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[t,n,r]=e.split(`-`).map(Number),i=new Date(Date.UTC(t,n-1,r));return i.getUTCFullYear()===t&&i.getUTCMonth()===n-1&&i.getUTCDate()===r}function ie(e=new Date){return`${e.getFullYear()}-${E(e.getMonth()+1)}-${E(e.getDate())}`}function O(e=new Date){return ie(e)}function ae(e){let[t,n,r]=e.split(`-`).map(Number);return Date.UTC(t,n-1,r)}function oe(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r,12)}function k(e,t){let n=new Date(ae(e)+t*T);return`${n.getUTCFullYear()}-${E(n.getUTCMonth()+1)}-${E(n.getUTCDate())}`}function se(e,t){return Math.round((ae(e)-ae(t))/T)}function ce(e){return k(e,-((oe(e).getDay()+6)%7))}function A(e,t=!1){if(!D(e))return``;let n=oe(e),r=`${re[n.getDay()]} ${n.getDate()} ${ne[n.getMonth()]}`;return t?`${r} ${n.getFullYear()}`:r}function le(e=`id`){let t=Math.random().toString(36).slice(2,7);return`${e}-${Date.now().toString(36)}-${t}`}function j(e){return e==null?``:String(e)}function ue(e){let t=e&&typeof e==`object`?e:{},n=t.rating,r=n==null||n===``?null:Number(n),i=t.reviewCount,a=i==null||i===``?null:Number(i),s=Number(t.callOrder),c=Array.isArray(t.touches)?t.touches.filter(e=>e&&typeof e==`object`&&f.includes(e.type)&&g.includes(e.result)).map(e=>{let t=new Date(e.at);return{id:e.id?String(e.id):le(`t`),type:e.type,result:e.result,at:Number.isNaN(t.getTime())?new Date().toISOString():t.toISOString(),followUp:D(e.followUp)?e.followUp:``}}):[];return{id:j(t.id),name:j(t.name),trade:j(t.trade),phone:j(t.phone),address:j(t.address),town:j(t.town),rating:Number.isFinite(r)?Math.min(5,Math.max(0,r)):null,reviewCount:Number.isFinite(a)&&a>=0?Math.round(a):null,hours:j(t.hours),websiteStatus:ee.includes(t.websiteStatus)?t.websiteStatus:``,websiteNote:j(t.websiteNote),demoStatus:b.includes(t.demoStatus)?t.demoStatus:`none`,demoUrl:j(t.demoUrl),stage:l.includes(t.stage)?t.stage:`to_call`,owner:o.includes(t.owner)?t.owner:`colin`,nextFollowUp:D(t.nextFollowUp)?t.nextFollowUp:``,notes:j(t.notes),source:j(t.source),callOrder:Number.isFinite(s)&&s>0?Math.round(s):0,touches:c,createdAt:j(t.createdAt)||new Date().toISOString()}}function de(e){return e===`won`||e===`lost`}function M(e){return!de(e.stage)}function et(e){return e.stage===`interested`||e.touches.some(e=>e.result===`wants_link`||e.result===`interested`)}function tt(e){return M(e)&&et(e)}function nt(e){return e.stage===`won`}function rt(e){return M(e)&&(e.demoStatus===`live`||et(e))}function it(e,t,n,r=new Date){let i=e.stage,a={id:le(`t`),type:t,result:n,at:r.toISOString(),followUp:``};return e.touches.push(a),e.stage=n===`won`?`won`:n===`not_interested`?`lost`:n===`call_back_later`?`follow_up`:n===`wants_link`||n===`interested`?`interested`:e.stage===`new`||e.stage===`to_call`?t===`walk_in`?`walk_in`:t===`call`?`called`:`texted`:e.stage,e.nextFollowUp=``,{touch:a,previousStage:i,stageChanged:i!==e.stage}}function at(e,t){let n=e.callOrder>0,r=t.callOrder>0;if(n&&r&&e.callOrder!==t.callOrder)return e.callOrder-t.callOrder;if(n!==r)return n?-1:1;let i=(S[e.owner]??9)-(S[t.owner]??9);return i===0?e.name.localeCompare(t.name,`en-CA`,{sensitivity:`base`,numeric:!0}):i}function ot(e){return[...e].sort(at)}function st(e,t){let n=ot(e.filter(e=>M(e)&&e.nextFollowUp&&e.nextFollowUp<=t));return{all:n,overdue:n.filter(e=>e.nextFollowUp<t),due:n.filter(e=>e.nextFollowUp===t)}}function ct(e,t){let n=ce(t),r=k(n,6),i=st(e,t),a=0,o=0,s=0,c=0,l={colin:{dialsToday:0,dialsWeek:0},pranav:{dialsToday:0,dialsWeek:0}};for(let i of e){let e=l[i.owner]||l.colin;for(let l of i.touches){c+=1;let i=ie(new Date(l.at)),u=l.type===`call`;u&&i===t&&(a+=1,e.dialsToday+=1),u&&i>=n&&i<=r&&(o+=1,e.dialsWeek+=1),l.result!==`no_answer`&&(s+=1)}}let u=e.filter(tt),d=e.filter(nt),f=e.filter(rt),p=f.filter(e=>e.demoStatus===`live`).length,m={colin:0,pranav:0};for(let e of i.all)m[e.owner]=(m[e.owner]||0)+1;return{today:t,weekStart:n,weekEnd:r,dialsToday:a,dialsWeek:o,conversations:s,touchesTotal:c,byOwner:l,interested:u.length,won:d.length,pipelineLeads:f.length,pipelineValue:f.length*500,liveInPipeline:p,interestedOnlyInPipeline:f.length-p,callsLeft:i.all.length,callsLeftByOwner:m,overdueCount:i.overdue.length,dueTodayCount:i.due.length,waitingCount:e.filter(e=>M(e)&&!e.nextFollowUp).length}}function lt(e,t){if(!e.nextFollowUp)return{state:M(e)?`waiting`:`closed`,days:0};let n=se(e.nextFollowUp,t);return M(e)?n<0?{state:`overdue`,days:Math.abs(n),date:e.nextFollowUp}:n===0?{state:`today`,days:0,date:e.nextFollowUp}:{state:`upcoming`,days:n,date:e.nextFollowUp}:{state:`closed`,days:n,date:e.nextFollowUp}}function ut(e){if(!e)return``;let t=String(e).trim();if(t.startsWith(`+`))return`tel:+${t.slice(1).replace(/\D/g,``)}`;let n=t.replace(/\D/g,``);return n?n.length===10?`tel:+1${n}`:n.length===11&&n.startsWith(`1`)?`tel:+${n}`:`tel:${n}`:``}function dt(e,t){let n=/^cs-(\d+)$/.exec(e.id||``);if(n)return n[1];let r=t.findIndex(t=>t.id===e.id);return String(r>=0?r+1:1).padStart(3,`0`)}function N(e,t,n){return e===1?t:n}var en={interested:0,follow_up:1,called:2,texted:3,walk_in:4,to_call:5,new:6,won:7,lost:8};function tn(e,t){let n=(en[e.stage]??9)-(en[t.stage]??9);return n===0?at(e,t):n}function e(e){return{id:``,name:``,trade:``,phone:``,address:``,town:``,rating:null,reviewCount:null,hours:``,websiteStatus:``,websiteNote:``,demoStatus:`none`,demoUrl:``,stage:`to_call`,owner:`colin`,nextFollowUp:``,notes:``,source:``,callOrder:0,touches:[],createdAt:`2026-12-28T12:00:00.000Z`,...e}}var t=`Dec 28 is Boxing Day observed. Ask if they are open today, or call and see.`,n=`From Colin's earlier Guelph and area list. Not re-checked Dec 27; hours come from the Dec 27 Google check. Confirm hours on the call.`,r=`From Pranav's earlier list. Not re-checked Dec 27; hours come from the Dec 27 Google check. Confirm hours on the call.`,I=`Hours come from Google on Dec 28. New Year's Eve and New Year's Day may change hours.`,an=[e({id:`cs-001`,name:`Waterloo Garage Floors`,trade:`Garage floor coatings`,phone:`(226) 581-8785`,address:`123 Winifred St`,town:`Kitchener`,rating:5,reviewCount:21,hours:`Daily 9 am to 5 pm`,websiteStatus:`facebook`,websiteNote:`Facebook page only.`,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/waterloo-garage-floors/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:1,source:`Dec 28 call sheet: Colin`,notes:`Owner Tariq (named in reviews). Garage floor coatings in grey flake, plus garage walls, stairs and landings, front porches. Dec 28 is Boxing Day observed. Ask if they are open today.`}),e({id:`cs-002`,name:`Mike's Renovation & General Contracting`,trade:`Renovation and general contracting`,phone:`(226) 606-8019`,address:`190 Guelph Ave, N3C 1A6`,town:`Cambridge`,rating:5,reviewCount:7,hours:``,websiteStatus:`dead`,websiteNote:`mikesrgc.net is dead. Facebook page: facebook.com/mikesrgc.`,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/mikes-renovation/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:2,source:`Dec 28 call sheet: Colin`,notes:`Owner Mike Romanowicz. Decks, fences, railings, cedar pergolas, privacy screens, plus basement finishing, kitchens and bathrooms. Guelph Ave is a Cambridge street; he does not claim Guelph. Demo built, so this call is the pitch. Ask if they are open today.`}),e({id:`cs-003`,name:`Shearworkz / Suz Stylz`,trade:`Hair salon`,phone:`(519) 993-8277`,address:`355 Woolwich St`,town:`Guelph`,hours:``,websiteStatus:`facebook`,websiteNote:`Facebook page is now "Suz Stylz formerly ShearWorkz Hair studio".`,demoStatus:`none`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:3,source:`Dec 28 call sheet: Colin`,notes:`CAUTION: The 15 Surrey St W listing, (519) 836-6290, still shows open. The business Facebook page is now "Suz Stylz formerly ShearWorkz Hair studio" at 355 Woolwich St. A post says the owner closed ShearWorkz after 9 years. Call (519) 993-8277 first and ask which shop is open. Do not open with a ShearWorkz website pitch until that is clear. The salon was in the earlier list; hours were not re-checked.`}),e({id:`cs-004`,name:`Sona's Beauty`,trade:`Beauty salon`,phone:`(519) 362-0655`,hours:``,websiteStatus:``,websiteNote:``,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/sonas-beauty/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:4,source:`Dec 28 call sheet: Colin`,notes:n+` Demo built.`}),e({id:`cs-005`,name:`Complete Elite Flooring`,trade:`Flooring`,phone:`(519) 573-2997`,hours:``,websiteStatus:``,websiteNote:``,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/complete-elite/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:5,source:`Dec 28 call sheet: Colin`,notes:n+` Has the demo already, so this call is the pitch.`}),e({id:`cs-006`,name:`Sunrise Brothers`,trade:``,phone:`(226) 979-1314`,rating:5,reviewCount:51,hours:`Mon 7 am to 5 pm`,websiteStatus:`facebook`,websiteNote:`No website on Google; none found. Facebook page only.`,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/sunrise-brothers/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:6,source:`Dec 28 call sheet: Colin`,notes:`New lead checked on Google Dec 27. No website on Google; none found. Facebook page only. Demo built. `+t}),e({id:`cs-007`,name:`Renocontracting`,trade:`Renovation contracting`,phone:`(289) 700-4014`,rating:4.9,reviewCount:28,hours:`Mon 8:30 am to 5 pm`,websiteStatus:`dead`,websiteNote:`renocontracting.ca does not resolve. Facebook page only.`,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/renocontracting/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:7,source:`Dec 28 call sheet: Colin`,notes:`New lead checked on Google Dec 27. Old renocontracting.ca does not resolve. Facebook page only. Demo built. `+t}),e({id:`cs-008`,name:`JDR Home Finishes`,trade:`Home finishes`,phone:`(519) 993-5223`,rating:5,reviewCount:24,hours:`Mon 8 am to 5 pm`,websiteStatus:`facebook`,websiteNote:`No website on Google; none found. Facebook page only.`,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/jdr-home-finishes/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:8,source:`Dec 28 call sheet: Colin`,notes:`New lead checked on Google Dec 27. No website on Google; none found. Facebook page only. Demo built. `+t}),e({id:`cs-009`,name:`KAM Drywall Services Inc`,trade:`Drywall`,phone:`(905) 802-3366`,rating:5,reviewCount:23,hours:`Mon 7 am to 5:30 pm`,websiteStatus:`none`,websiteNote:`No website. Yelp profile only.`,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/kam-drywall/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:9,source:`Dec 28 call sheet: Colin`,notes:`New lead checked on Google Dec 27. No website, Yelp profile only. Demo built. `+t}),e({id:`cs-010`,name:`WALLFX Cabinet Refinishing & Interior Painting`,trade:`Cabinet refinishing and interior painting`,phone:`(519) 501-2630`,town:`Kitchener`,rating:4.8,reviewCount:36,hours:`Mon 8 am to 7 pm`,websiteStatus:`dead`,websiteNote:`wallfx.ca is a CanSpace parking page. Facebook page only.`,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/wallfx/`,owner:`colin`,nextFollowUp:`2026-12-28`,callOrder:10,source:`Dec 28 call sheet: Colin`,notes:`Owner Jeff Donkers. This is cabinet refinishing and interior painting, not wall finishing. Kitchener, not Guelph. wallfx.ca is a CanSpace parking page; Facebook page only. Demo built. `+t}),e({id:`cs-011`,name:`Craig Dool`,trade:``,phone:`(519) 362-0609`,websiteStatus:``,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:11,source:`Dec 28 call sheet: Pranav`,notes:r}),e({id:`cs-012`,name:`Carriera Flooring`,trade:`Flooring`,phone:`(416) 871-6676`,websiteStatus:``,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:12,source:`Dec 28 call sheet: Pranav`,notes:r}),e({id:`cs-013`,name:`Renew Renovation`,trade:`Renovation`,phone:`(519) 569-1144`,websiteStatus:``,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:13,source:`Dec 28 call sheet: Pranav`,notes:r}),e({id:`cs-014`,name:`Wolfs Flooring`,trade:`Flooring`,phone:`(519) 572-7517`,websiteStatus:``,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:14,source:`Dec 28 call sheet: Pranav`,notes:r}),e({id:`cs-015`,name:`Willy's flooring`,trade:`Flooring`,phone:`(519) 575-1484`,websiteStatus:``,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:15,source:`Dec 28 call sheet: Pranav`,notes:r}),e({id:`cs-016`,name:`Seona's African Braids`,trade:`African braids`,phone:`(519) 760-4835`,websiteStatus:``,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:16,source:`Dec 28 call sheet: Pranav`,notes:r}),e({id:`cs-017`,name:`Mr. PRO+ Contractor`,trade:`Kitchen and bathroom contracting`,phone:`(226) 789-8147`,town:`GTA`,rating:4.8,reviewCount:21,hours:`Mon 7 am to 9 pm`,websiteStatus:`none`,websiteNote:`No website on Google; no site or social page found.`,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:17,source:`Dec 28 call sheet: Pranav`,notes:`New lead checked on Google Dec 27. Kitchen and bathroom contractor in the GTA. No website on Google; no site or social page found. `+t}),e({id:`cs-018`,name:`Franklin Kitchen and Bath Decor`,trade:`Kitchen and bath`,phone:`(437) 438-7742`,rating:4.7,reviewCount:27,hours:`Mon 9 am to 6 pm`,websiteStatus:`dead`,websiteNote:`Old franklinkitchenandbathdecor.com is parked. No website on Google.`,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:18,source:`Dec 28 call sheet: Pranav`,notes:`New lead checked on Google Dec 27. Old franklinkitchenandbathdecor.com is parked. No website on Google. `+t}),e({id:`cs-019`,name:`Dave's Painting & Renovations`,trade:`Painting and renovations`,phone:`(905) 599-9399`,rating:5,reviewCount:66,hours:`Mon 7 am to 6 pm`,websiteStatus:`facebook`,websiteNote:`Facebook page only; no real website.`,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:19,source:`Dec 28 call sheet: Pranav`,notes:`New lead checked on Google Dec 27. Facebook page only; no real website. `+t}),e({id:`cs-020`,name:`Bawadi KHM Construction Inc`,trade:`Construction`,phone:`(647) 545-1994`,rating:5,reviewCount:25,hours:`Mon 8 am to 7:30 pm`,websiteStatus:`none`,websiteNote:`No website on Google; none found.`,demoStatus:`none`,owner:`pranav`,nextFollowUp:`2026-12-28`,callOrder:20,source:`Dec 28 call sheet: Pranav`,notes:`New lead checked on Google Dec 27. No website on Google; none found. `+t}),e({id:`cs-021`,name:`Platinum Improvements`,trade:``,phone:`(647) 885-0969`,rating:5,reviewCount:37,hours:`Mon 7 am to 7 pm`,websiteStatus:`facebook`,websiteNote:`Facebook page only.`,demoStatus:`none`,owner:`colin`,source:`Dec 28 call sheet: backup`,notes:`Backup from the Dec 28 call sheet, use if a call goes nowhere. Owner was not listed in the file; placed with Colin. Facebook page only.`}),e({id:`cs-022`,name:`Jeylen Handyman Services`,trade:`Handyman`,phone:`(647) 491-4235`,rating:4.9,reviewCount:34,hours:`Mon 7 am to 9 pm`,websiteStatus:`facebook`,websiteNote:`Facebook page only.`,demoStatus:`none`,owner:`colin`,source:`Dec 28 call sheet: backup`,notes:`Backup from the Dec 28 call sheet, use if a call goes nowhere. Owner was not listed in the file; placed with Colin. Facebook page only.`}),e({id:`cs-023`,name:`Valiant Enterprises`,trade:``,phone:`(647) 215-5400`,rating:5,reviewCount:20,hours:``,websiteStatus:`none`,websiteNote:`Instagram only.`,demoStatus:`none`,owner:`colin`,source:`Dec 28 call sheet: backup`,notes:`Backup from the Dec 28 call sheet, use if a call goes nowhere. Owner was not listed in the file; placed with Colin. Monday hours are not listed on Google; confirm before calling. Instagram only.`}),e({id:`cs-024`,name:`Backsplash Pros & Renovation`,trade:`Tile and bathroom renovation`,phone:`(647) 891-4575`,rating:5,reviewCount:98,hours:`Mon 8:30 am to 4 pm`,websiteStatus:`none`,websiteNote:`No site, directory pages only.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. No site, directory pages only. `+I}),e({id:`cs-025`,name:`WAAM Fencing`,trade:`Fencing`,phone:`(226) 600-1632`,rating:4.6,reviewCount:61,hours:`Mon 9 am to 5 pm`,websiteStatus:`dead`,websiteNote:`Listed site is a 404.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. Listed site is a 404. `+I}),e({id:`cs-026`,name:`Wheeldon Fencing`,trade:`Fencing`,phone:`(519) 830-0115`,rating:5,reviewCount:44,hours:`Mon 7 am to 6 pm`,websiteStatus:`facebook`,websiteNote:`No site; Facebook and Instagram only.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. No site; Facebook and Instagram only. `+I}),e({id:`cs-027`,name:`Eido's Quality`,trade:`Painting and renovation`,phone:`(519) 261-2626`,rating:5,reviewCount:21,hours:`Mon 7 am to 7 pm`,websiteStatus:`dead`,websiteNote:`Domain is dead.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. Domain is dead. `+I}),e({id:`cs-028`,name:`Royal City Outdoor Services`,trade:`Property maintenance and landscaping`,phone:`(226) 606-3152`,rating:4.8,reviewCount:21,hours:`Mon 8 am to 5 pm`,websiteStatus:`dead`,websiteNote:`Both domains are dead. Facebook only.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. Both domains are dead; Facebook only. `+I}),e({id:`cs-029`,name:`PAM Builders Ltd.`,trade:`Decks, fences and interior renovation`,phone:`(226) 899-2347`,rating:4.8,reviewCount:21,hours:`Mon 7 am to 9 pm`,websiteStatus:`none`,websiteNote:`No site; Instagram only.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. No site; Instagram only. `+I}),e({id:`cs-030`,name:`J&J Plumbing and Custom Contracting`,trade:`Plumbing and contracting`,phone:`(226) 201-3831`,rating:5,reviewCount:26,hours:`Mon 7 am to 5 pm`,websiteStatus:`facebook`,websiteNote:`No site; Facebook only.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. No site; Facebook only. `+I}),e({id:`cs-031`,name:`Redhawk Renovation`,trade:`Home renovation`,phone:`(647) 408-6861`,rating:4.5,reviewCount:22,hours:`Mon 8 am to 7 pm`,websiteStatus:`dead`,websiteNote:`redhawkreno.ca returns a 500 error. Recheck before calling.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. redhawkreno.ca returns a 500 error. Recheck before calling. `+I}),e({id:`cs-032`,name:`Lightheart Painting`,trade:`Painting`,phone:`(548) 881-8279`,rating:5,reviewCount:20,hours:`Mon 8 am to 9 pm`,websiteStatus:`none`,websiteNote:`No site.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. No site. `+I}),e({id:`cs-033`,name:`Beast Mode Builders`,trade:`Decks and basement finishing`,phone:`(289) 924-1944`,rating:4.8,reviewCount:25,hours:`Mon 9 am to 10 pm`,websiteStatus:`none`,websiteNote:`No site; Houzz and Instagram only.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1`,notes:`Batch 1 recommended. No site; Houzz and Instagram only. `+I}),e({id:`cs-034`,name:`QuickFix maintenance`,trade:`Property maintenance and landscaping`,phone:`(226) 971-9681`,rating:5,reviewCount:24,hours:`Open 24 hours (listed, unsure)`,websiteStatus:`none`,websiteNote:`None found.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1 backup`,notes:`Batch 1 backup. 24 hours listed, unsure. `+I}),e({id:`cs-035`,name:`Green Matter Contracting Inc.`,trade:`Fence and landscape`,phone:`(519) 635-3695`,rating:4.8,reviewCount:26,hours:`Mon 7 am to 7 pm (base unsure)`,websiteStatus:`none`,websiteNote:`None found.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1 backup`,notes:`Batch 1 backup. Base is unsure. `+I}),e({id:`cs-036`,name:`Picket Fence Co`,trade:`Fencing`,phone:`(905) 864-6922`,rating:4.7,reviewCount:75,hours:`Mon 9 am to 8 pm`,websiteStatus:``,websiteNote:`SSL error on the listed site; it may be live. Recheck and skip if it loads.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 1 backup`,notes:`Batch 1 backup. SSL error on the listed site; it may be live. Recheck and skip if it loads. `+I}),e({id:`cs-037`,name:`A-1 Tree Service, Kesselring M. H. & Son`,trade:`Tree service`,phone:`(226) 339-8301`,rating:5,reviewCount:189,hours:`Mon-Wed open 24 hours; Sat 6 am to 6 pm; Sun closed`,websiteStatus:`none`,websiteNote:`No site on Google.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 2`,notes:`Batch 2 recommended. Checked on Google Maps Dec 28, 2026. Holiday hours may differ Dec 31 and Jan 1; confirm on the call.`}),e({id:`cs-038`,name:`C&D Roofing`,trade:`Roofing`,phone:`(519) 501-8950`,rating:4.8,reviewCount:49,hours:`Open 24 hours (listed); Thu and Fri holiday`,websiteStatus:`none`,websiteNote:`No site on Google.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 2`,notes:`Batch 2 recommended. Checked on Google Maps Dec 28, 2026. Thu and Fri show holiday hours. Holiday hours may differ Dec 31 and Jan 1; confirm on the call.`}),e({id:`cs-039`,name:`Diamond Handyman services`,trade:`Handyman`,phone:`(647) 280-8806`,rating:5,reviewCount:33,hours:`Open 24 hours`,websiteStatus:`none`,websiteNote:`No site on Google.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 2`,notes:`Batch 2 recommended. Phone came from GuelphPros; check it. No site. Checked on Google Maps Dec 28, 2026. Holiday hours may differ Dec 31 and Jan 1.`}),e({id:`cs-040`,name:`Delta Solutions`,trade:`Insulation`,phone:`(226) 521-8874`,rating:4.7,reviewCount:24,hours:`Mon-Sat 8 am to 7 pm; Sun 9 am to 5 pm`,websiteStatus:`none`,websiteNote:`No site on Google.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 2`,notes:`Batch 2 recommended. Checked on Google Maps Dec 28, 2026. Holiday hours may differ Dec 31 and Jan 1; confirm on the call.`}),e({id:`cs-041`,name:`Melo Landscaping & Concrete Work Inc.`,trade:`Landscaping, concrete and interlock`,phone:`(519) 240-9217`,rating:5,reviewCount:21,hours:``,websiteStatus:`none`,websiteNote:`No site on Google.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 2`,notes:`Batch 2 recommended. Hours are unsure; GuelphPros says 7 am to 11 pm daily. Checked on Google Maps Dec 28, 2026. Holiday hours may differ Dec 31 and Jan 1.`}),e({id:`cs-042`,name:`JTG Drywall Taping & Renovations`,trade:`Drywall, taping and renovations`,phone:`(226) 501-1137`,rating:4.6,reviewCount:20,hours:`Mon-Fri 8 am to 6 pm; Sat-Sun 9 am to 5 pm`,websiteStatus:`none`,websiteNote:`No site; Instagram only.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 2`,notes:`Batch 2 recommended. No site; Instagram only. Checked on Google Maps Dec 28, 2026. Holiday hours may differ Dec 31 and Jan 1.`}),e({id:`cs-043`,name:`Ben's Chimney Care`,trade:`Chimney services`,phone:`(206) 316-1089`,rating:5,reviewCount:27,hours:``,websiteStatus:`none`,websiteNote:`No site.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 2 backup`,notes:`Batch 2 backup. US area code; test before calling. No site.`}),e({id:`cs-044`,name:`Gutters Up`,trade:`Eavestrough and gutters`,phone:`(647) 761-0208`,address:`7676 Leslie Rd W`,town:`Puslinch`,rating:4.9,reviewCount:53,hours:`Mon-Fri 7 am to 8 pm; Sat 7 am to 6 pm; Sun closed`,websiteStatus:`none`,websiteNote:`No site; Google shows "Add website".`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 3`,notes:`Batch 3 recommended. Checked on Google Maps Dec 28, 2026. Holiday hours may differ Dec 31 and Jan 1; confirm on the call.`}),e({id:`cs-045`,name:`Supreme Eavestrough & Exteriors`,trade:`Eavestrough, soffit, fascia and siding`,phone:`(519) 835-7679`,address:`32 Ferndale Ave`,town:`Guelph`,rating:4.5,reviewCount:33,hours:`Mon-Fri 8 am to 5 pm; Sat 8 am to 12 pm; Sun closed`,websiteStatus:`none`,websiteNote:`No site; Google shows "Add website".`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 3`,notes:`Batch 3 recommended. Checked on Google Maps Dec 28, 2026. Holiday hours may differ Dec 31 and Jan 1; confirm on the call.`}),e({id:`cs-046`,name:`Guelph Everyday Junk Removal Services`,trade:`Junk removal`,phone:`(888) 406-5537`,address:`43 Surrey St W`,town:`Guelph`,rating:5,reviewCount:44,hours:`Open 24 hours`,websiteStatus:`none`,websiteNote:`No site; Google shows "Add website".`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 3`,notes:`Batch 3 recommended. Not a core trade. Checked on Google Maps Dec 28, 2026. Holiday hours may differ Dec 31 and Jan 1.`}),e({id:`cs-047`,name:`Snow Brothers Contracting`,trade:`Excavating and driveway gravel`,phone:`(519) 833-9367`,address:`9581 Sideroad 17`,town:`Erin`,rating:4.8,reviewCount:29,hours:``,websiteStatus:`none`,websiteNote:`No site.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 3 backup`,notes:`Batch 3 backup. No site. Checked on Google Maps Dec 28, 2026.`}),e({id:`cs-048`,name:`T&C Renovation Corp`,trade:`Bathroom and basement renovation`,phone:`(647) 787-7278`,rating:5,reviewCount:25,hours:``,websiteStatus:`none`,websiteNote:`No site.`,demoStatus:`none`,owner:`pranav`,source:`Pranav week leads: batch 3 backup`,notes:`Batch 3 backup. Town was not shown. Reviews are 2 to 3 years old. No site.`}),e({id:`cs-049`,name:`D&J Hardwood`,trade:``,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/dj-hardwood/`,owner:`colin`,source:`Known demo list`,notes:`Demo built. This business was named in the demo list, but it is not in the Dec 28 lead files. Add the trade, phone, town and contact name.`}),e({id:`cs-050`,name:`Guelph Cellphones`,trade:``,demoStatus:`live`,demoUrl:`https://colinfmalcolm-beep.github.io/demos/exports/guelph-cellphones/`,owner:`colin`,source:`Known demo list`,notes:`Demo built. This business was named in the demo list, but it is not in the Dec 28 lead files. Add the trade, phone, town and contact name.`}),e({id:`cs-051`,name:`The Patch`,trade:``,demoStatus:`live`,owner:`colin`,source:`Known demo list`,notes:`Demo built. This business was named in the demo list, but it is not in the Dec 28 lead files. Add the trade, phone, town and contact name.`})],on=`callsheet.state.v1`;function sn(e){let t;try{t=JSON.parse(e)}catch{throw Error(`That file is not valid JSON. Choose a Call Sheet backup file.`)}if(!t||typeof t!=`object`||t.app!==`call-sheet`)throw Error(`That file is not a Call Sheet backup. Choose a file exported from this app.`);if(t.version!==1)throw Error(`That backup version is not supported. Export a new backup from this app.`);if(!Array.isArray(t.leads))throw Error(`That backup has no lead list. Choose a different Call Sheet backup.`);let n=new Set;return t.leads.map((e,t)=>{if(!e||typeof e!=`object`||!String(e.name||``).trim())throw Error(`Lead ${t+1} has no name. Fix the backup file and try again.`);let r=ue(e);return(!r.id||n.has(r.id))&&(r.id=le(`lead`)),n.add(r.id),r})}function L(e){return String(e??``).trim()}function cn(e){let t=function(e){if(e.rating==null)return``;let t=Number(e.rating).toFixed(1);return e.reviewCount==null?t:`${t} from ${e.reviewCount}`}(e),n=t?`I saw your reviews on Google, ${t}`:`I saw your business on Google`,r=``;return e.websiteStatus===`none`?r=`and no website`:e.websiteStatus===`facebook`?r=`and only a Facebook page, no website of your own`:e.websiteStatus===`dead`&&(r=`and your old site will not load`),r?`${n}, ${r}.`:`${n}.`}function R(e){let t=function(e){let t=String(e||``).trim();return t?/^https?:\/\//i.test(t)?t:`https://${t}`:``}(e&&e.demoUrl);return function(e){if(!e)return!1;try{let t=new URL(e);return(t.protocol===`http:`||t.protocol===`https:`)&&t.hostname.includes(`.`)&&!/\s/.test(e)}catch{return!1}}(t)?{href:t,isFallback:!1,label:`Demo link`}:{href:`https://colinfmalcolm-beep.github.io/demos/`,isFallback:!0,label:`General demo gallery`}}function ln(e){let t=L(e.name)||`your business`,n=L(e.trade),r=R(e),i=n?` that shows your ${n&&n.charAt(0).toLowerCase()+n.slice(1)}`:``;return r.isFallback?`Colin here, the one about the website. Here are some one-page sites I built for local trades: ${r.href}. That's the kind of thing I'd make for you.`:`Colin here, the one about the website. Here's the one-page site I built for ${t}${i}: ${r.href}. It opens straight on your phone. Have a look and tell me what you think.`}var un=document.getElementById(`app`),z=document.getElementById(`dialog`),dn=function(){let e=!1;try{let t=localStorage.getItem(on);if(t){let n=JSON.parse(t);if(n&&Array.isArray(n.leads))return{state:{version:1,leads:n.leads.map(ue).filter(e=>e.id&&e.name),updatedAt:n.updatedAt||new Date().toISOString()},corrupt:!1};e=!0}}catch{e=!0}let t={version:1,leads:an.map(e=>ue(JSON.parse(JSON.stringify(e)))),updatedAt:new Date().toISOString()};try{localStorage.setItem(on,JSON.stringify({version:1,leads:t.leads,updatedAt:t.updatedAt}))}catch{}return{state:t,corrupt:e}}(),B=dn.state,V={filters:{q:``,stage:`all`,owner:`all`,town:`all`},todayOwner:`all`,waitingExpanded:!1,dataMessage:null,dialog:null,leadFrom:`today`,dialogOpener:null,prevRoute:null,focusAfterRender:null,toastTimer:null},er=[{id:`today`,href:`#/today`,label:`Today`,icon:`clipboard`},{id:`leads`,href:`#/leads`,label:`Leads`,icon:`users`},{id:`numbers`,href:`#/numbers`,label:`Numbers`,icon:`tally`},{id:`data`,href:`#/data`,label:`Backup`,icon:`database`}];function H(e){return B.leads.find(t=>t.id===e)}function U(){let e=function(e){e.updatedAt=new Date().toISOString();try{return localStorage.setItem(on,JSON.stringify({version:1,leads:e.leads,updatedAt:e.updatedAt})),!0}catch{return!1}}(B);return e||K(`This browser did not save your last change. Export a backup now.`,`error`),e}function W(e){return String(e).padStart(2,`0`)}function tr(){return window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function nr(e){if(e.rating==null)return``;let t=Number(e.rating).toFixed(1);return e.reviewCount==null?`${t} on Google`:`${t} from ${e.reviewCount} ${N(e.reviewCount,`review`,`reviews`)}`}function G(e,t){return A(e,e.slice(0,4)!==t.slice(0,4))}function K(e,t=`ok`){let n=document.getElementById(`toast-root`);n&&(n.innerHTML=`<div class="toast toast--${t}">
    <span class="toast__icon">${P(t===`error`?`alert`:`check`,20)}</span>
    <span class="toast__text">${F(e)}</span>
  </div>`,window.clearTimeout(V.toastTimer),V.toastTimer=window.setTimeout(()=>{n.innerHTML=``},4200))}async function rr(e){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.top=`0`,t.style.left=`-9999px`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}async function ir(e){let t=H(e.dataset.id);if(!t)return;let n=e.dataset.action===`copy-link`,r=R(t);if(!await rr(n?r.href:ln(t))){K(`Copy did not work in this browser. Press and hold the link to copy it.`,`error`);return}K(n?r.isFallback?`General demo link copied.`:`Demo link copied.`:`Message copied.`);let i=e.querySelector(`[data-copy-label]`);if(i){let t=i.textContent;i.textContent=`Copied`,e.classList.add(`is-copied`),window.setTimeout(()=>{i.isConnected&&(i.textContent=t,e.classList.remove(`is-copied`))},1800)}}function ar(e){return o.includes(e)?e:`colin`}function or(e){return e===`won`?`won`:e===`lost`?`lost`:e===`interested`||e===`follow_up`?`callback`:e===`called`||e===`texted`||e===`walk_in`?`called`:`due`}function q(e,t=`plain`,{solid:n=!1}={}){return`<span class="state-chip state-chip--${i(t)}${n?` state-chip--solid`:``}">${F(e)}</span>`}function sr(e){return q(u[e]||e,or(e))}function cr({action:e,leadId:t=``,next:n=``,today:r}){let a=(n,a)=>{let o=k(r,n);return`<button type="button" class="quick-btn" data-action="${i(e)}" data-days="${n}"${t?` data-id="${i(t)}"`:``}>
      <span class="quick-btn__label">${a}</span>
      <span class="quick-btn__sub">${F(A(o,o.slice(0,4)!==r.slice(0,4)))}</span>
    </button>`};return`<div class="quick-dates">
    ${a(1,`Tomorrow`)}
    ${a(2,`In 2 days`)}
    ${a(5,`In 5 days`)}
    <label class="quick-btn quick-btn--pick">
      <span class="quick-btn__label">Pick a date</span>
      <span class="quick-btn__sub">${P(`calendar`,18)}</span>
      <input class="quick-btn__input" type="date" data-change="followup-pick" data-id="${i(t)}" data-context="${e===`dialog-followup`?`dialog`:`page`}" value="${i(n||``)}" min="${i(r)}" aria-label="Pick a follow-up date">
    </label>
  </div>`}function lr({kicker:e,title:t,lede:n=``,extra:r=``,titleExtra:i=``}){return`<header class="page-head">
    <div class="page-head__copy">
      ${e?`<p class="page-kicker">${F(e)}</p>`:``}
      <div class="page-title-row">
        <h1 class="page-title">${F(t)}</h1>
        ${i}
      </div>
      ${n?`<p class="page-lede">${n}</p>`:``}
    </div>
    ${r?`<div class="page-head__extra">${r}</div>`:``}
  </header>`}function ur(e){return e.name===`lead`?V.leadFrom===`leads`?`leads`:`today`:e.name}function dr(e,t){let n=e.nextFollowUp&&e.nextFollowUp<t&&M(e)?se(t,e.nextFollowUp):0,r=e.callOrder?`Call ${W(e.callOrder)}`:`Lead ${dt(e,B.leads)}`,a=n>0?q(`Overdue ${n} ${N(n,`day`,`days`)}`,`due`,{solid:!0}):q(`Due today`,`due`),o=ut(e.phone),c=o?`<a class="call-btn btn btn--primary" href="${i(o)}" aria-label="Call ${i(e.name)} at ${i(e.phone)}">${P(`phone`,22)}<span>Call ${F(e.phone)}</span></a>`:`<a class="call-btn call-btn--missing btn btn--quiet" href="#/lead/${encodeURIComponent(e.id)}" aria-label="Open ${i(e.name)} to add a phone number">${P(`phoneOff`,22)}<span>Add phone number</span></a>`,l=e.touches.length?e.touches[e.touches.length-1]:null,u=R(e),d=[a,e.stage===`to_call`?``:sr(e.stage),`<span class="row-meta">${F(s[ar(e.owner)])}</span>`,`<span class="row-meta">${F(r)}</span>`,u.isFallback?``:`<span class="row-meta row-meta--demo">Demo ready</span>`,l?`<span class="row-meta">Last: ${F(_[l.result])}</span>`:``].filter(Boolean).join(``);return`<article class="today-ticket call-row${n>0?` call-row--overdue`:``}" aria-labelledby="ticket-${i(e.id)}">
    <div class="call-row__head">
      <a class="call-row__body ticket__open" href="#/lead/${encodeURIComponent(e.id)}" aria-label="Open ${i(e.name)}">
        <span class="order-badge${n>0?` order-badge--overdue`:``}" aria-hidden="true">${e.callOrder?W(e.callOrder):dt(e,B.leads)}</span>
        <span class="call-row__identity">
          <h3 class="ticket__name" id="ticket-${i(e.id)}">${F(e.name)}</h3>
          <span class="ticket__trade"><span>${F(e.trade||`Trade not listed`)}</span><span class="dot" aria-hidden="true"> · </span><span>${F(e.town||`Town not listed`)}</span></span>
        </span>
        <span class="call-row__chev" aria-hidden="true">${P(`chevronRight`,20)}</span>
      </a>
    </div>
    <div class="call-row__meta">${d}</div>
    <div class="call-row__actions">
      ${c}
      <button type="button" class="btn btn--quiet ticket__log" data-action="log-touch" data-id="${i(e.id)}" aria-label="Log touch for ${i(e.name)}">
        ${P(`plus`,20)}<span>Log touch</span>
      </button>
    </div>
  </article>`}function ei(){return[...new Set(B.leads.map(e=>e.town.trim()).filter(Boolean))].sort((e,t)=>e.localeCompare(t,`en-CA`,{sensitivity:`base`}))}function ti(e){return!!(e.q.trim()||e.stage!==`all`||e.owner!==`all`||e.town!==`all`)}function ni(){let e=O(),t=function(e,t){let n=String(t.q||``).toLowerCase().trim().split(/\s+/).filter(Boolean);return e.filter(e=>{if(t.stage!==`all`&&e.stage!==t.stage||t.owner!==`all`&&e.owner!==t.owner)return!1;if(t.town!==`all`){if(t.town===`__none__`){if(e.town.trim()!==``)return!1}else if(e.town!==t.town)return!1}if(n.length){let t=[e.name,e.trade,e.phone,e.town,e.address,s[e.owner]].join(` `).toLowerCase();if(!n.every(e=>t.includes(e)))return!1}return!0}).sort(tn)}(B.leads,V.filters),n=B.leads.length,r=ti(V.filters),a=t.length===n?`All ${n} leads`:`${t.length} of ${n} leads`,o=t.length?`<div class="lead-list">${t.map(t=>function(e,t){let n=ar(e.owner),r=function(e,t){let n=lt(e,t);return n.state===`overdue`?{text:`Overdue ${n.days} ${N(n.days,`day`,`days`)}`,tone:`due`}:n.state===`today`?{text:`Due today`,tone:`due`}:n.state===`upcoming`?{text:`Next: ${G(n.date,t)}`,tone:`plain`}:n.state===`waiting`?{text:`Waiting`,tone:`plain`}:{text:`Closed`,tone:`plain`}}(e,t),a=ut(e.phone),o=`#/lead/${encodeURIComponent(e.id)}`,c=a?`<a class="icon-btn lead-row__call" href="${i(a)}" aria-label="Call ${i(e.name)} at ${i(e.phone)}">${P(`phone`,22)}</a>`:`<span class="icon-btn icon-btn--disabled" aria-label="No phone number" title="No phone number">${P(`phoneOff`,22)}</span>`;return`<article class="lead-row">
    <a class="lead-row__main" href="${o}" aria-label="Open ${i(e.name)}">
      <span class="owner-avatar" aria-hidden="true">${F(n===`pranav`?`P`:`C`)}</span>
      <span class="lead-row__identity">
        <span class="lead-row__name">${F(e.name)}</span>
        <span class="lead-row__sub"><span>${F(e.trade||`Trade not listed`)}</span><span class="dot" aria-hidden="true"> · </span><span>${F(e.town||`Town not listed`)}</span></span>
      </span>
      ${P(`chevronRight`,20,`lead-row__chevron`)}
      <span class="lead-row__status">
        ${sr(e.stage)}
        <span class="lead-row__nextline">
          <span class="lead-row__next lead-row__next--${r.tone}">${F(r.text)}</span>
          <span class="dot" aria-hidden="true"> · </span>
          <span>${F(s[n])}</span>
        </span>
      </span>
    </a>
    ${c}
  </article>`}(t,e)).join(``)}</div>`:`<div class="empty-ticket">
        <div class="empty-ticket__icon" aria-hidden="true">${P(`search`,28)}</div>
        <div class="empty-ticket__copy">
          <h3>No leads match</h3>
          <p>Try another word or clear the filters to see all ${n} leads.</p>
          <button type="button" class="btn btn--primary" data-action="clear-filters"><span>Clear filters</span>${P(`reset`,20)}</button>
        </div>
      </div>`;return`<div class="leads-results-head">
      <h2 class="results-count">${F(a)}</h2>
      <p class="results-hint">${r?`Filters are on.`:`Sorted by stage, then call order.`}</p>
    </div>
    ${o}`}function J(){let e=document.getElementById(`leads-results`),t=document.getElementById(`clear-filters`),n=ti(V.filters);t&&(t.hidden=!n),e&&(e.innerHTML=ni())}function ri(){V.filters={q:``,stage:`all`,owner:`all`,town:`all`};let e=document.getElementById(`leads-toolbar`);e&&e.querySelectorAll(`[data-filter]`).forEach(e=>{e.value=e.dataset.filter===`q`?``:`all`}),J();let t=document.getElementById(`lead-search`);t&&t.focus()}function Y(e,t,{wide:n=!1}={}){return`<div class="fact-block ${n?`fact-block--wide`:``}">
    <dt>${F(e)}</dt>
    <dd>${t}</dd>
  </div>`}function ii(e){return e.demoStatus===`live`?0:e.demoStatus===`building`?1:2}function X(e,t,n,{wide:r=!1,required:i=!1,hint:a=``}={}){return`<div class="field ${r?`field--wide`:``}">
    <label for="f-${e}">${F(t)}${i?` <span class="req" aria-hidden="true">*</span><span class="sr-only"> required</span>`:``}</label>
    ${n}
    ${a?`<p class="field-hint">${F(a)}</p>`:``}
    <p class="field-error" id="err-${e}" hidden></p>
  </div>`}function ai(){let e=V.dialog;return e?e.type===`log`?function(e){let t=H(e.leadId);if(!t)return``;if(e.step===`choose`){let n=d.map(t=>`<button type="button" class="choice choice--type ${e.touchType===t.value?`is-selected`:``}" data-action="log-type" data-type="${i(t.value)}" aria-pressed="${e.touchType===t.value}">
        ${P(t.icon,24)}<span>${F(t.label)}</span>
      </button>`).join(``),r=h.map(t=>`<button type="button" class="choice choice--result choice--result-${i(t.tone)}" data-action="log-result" data-result="${i(t.value)}" ${e.touchType?``:`disabled`}>${F(t.label)}</button>`).join(``);return`<div class="sheet sheet--log">
      <div class="sheet__head">
        <div class="sheet__head-copy">
          <p class="sheet__kicker">Log touch <span class="dot" aria-hidden="true"> · </span> ${F(t.name)}</p>
          <h2 id="dialog-title">What happened?</h2>
        </div>
        <button type="button" class="icon-btn sheet__close" data-action="dialog-close" aria-label="Close">${P(`x`,22)}</button>
      </div>
      <div class="sheet__body">
        <section class="log-step" aria-labelledby="type-label">
          <div class="log-step__head">
            <h3 id="type-label">How did you reach them?</h3>
          </div>
          <div class="choice-grid choice-grid--types" role="group" aria-labelledby="type-label">${n}</div>
        </section>
        <section class="log-step ${e.touchType?``:`log-step--locked`}" aria-labelledby="result-label">
          <div class="log-step__head">
            <h3 id="result-label">What was the result?</h3>
          </div>
          <div class="choice-grid choice-grid--results" role="group" aria-labelledby="result-label">${r}</div>
          ${e.touchType?``:`<p class="log-hint">${P(`info`,18)}<span>Pick how you reached them first. Then pick a result.</span></p>`}
        </section>
      </div>
    </div>`}let n=O();return`<div class="sheet sheet--log">
    <div class="sheet__head">
      <div class="sheet__head-copy">
        <p class="sheet__kicker">Touch logged <span class="dot" aria-hidden="true"> · </span> ${F(t.name)}</p>
        <h2 id="dialog-title">When is the next touch?</h2>
      </div>
      <button type="button" class="icon-btn sheet__close" data-action="dialog-close" aria-label="Close">${P(`x`,22)}</button>
    </div>
    <div class="sheet__body">
      <div class="logged-receipt">
        <span class="logged-receipt__check" aria-hidden="true">${P(`check`,22)}</span>
        <div>
          <p class="logged-receipt__title">${F(p[e.touchType])}: ${F(_[e.result])}</p>
          <p class="logged-receipt__sub">Saved to the log.${e.stageChanged?` Stage moved to ${F(u[t.stage])}.`:``}</p>
        </div>
      </div>
      <section class="log-step" aria-labelledby="follow-label">
        <div class="log-step__head">
          <h3 id="follow-label">Set the next follow-up</h3>
        </div>
        ${cr({action:`dialog-followup`,next:``,today:n})}
        <p class="log-hint">${P(`info`,18)}<span>One tap sets the date. Without a date, this lead moves to the waiting list.</span></p>
        <button type="button" class="btn btn--quiet btn--wide no-follow-btn" data-action="dialog-followup-none">
          ${P(`hourglass`,20)}<span>No follow-up now</span>
        </button>
      </section>
    </div>
  </div>`}(e):e.type===`lead-form`?function(e){let t=O(),n=e.mode===`edit`?H(e.leadId):null,r=n||{name:``,trade:``,phone:``,owner:`colin`,stage:`to_call`,town:``,address:``,rating:null,reviewCount:null,hours:``,websiteStatus:`none`,websiteNote:``,demoStatus:`none`,demoUrl:``,nextFollowUp:t,notes:``},o=ei(),s=e.mode===`edit`&&n?`Edit lead`:`Add a lead`,l=(e,t,{type:n=`text`,attrs:r=``}={})=>`<input class="input" id="f-${e}" name="${e}" type="${n}" value="${i(t??``)}" ${r}>`,u=(e,t,n,r=``)=>`<select class="select" id="f-${e}" name="${e}" ${r}>${t.map(e=>`<option value="${i(e.value)}" ${e.value===n?`selected`:``}>${F(e.label)}</option>`).join(``)}</select>`,d=e=>`<div class="select-wrap">${e}${P(`chevronDown`,18,`select-wrap__icon`)}</div>`;return`<form id="lead-form" class="lead-form sheet" novalidate>
    <div class="sheet__head">
      <div class="sheet__head-copy">
        <p class="sheet__kicker">${F(`Leads`)}</p>
        <h2 id="dialog-title">${F(s)}</h2>
      </div>
      <button type="button" class="icon-btn sheet__close" data-action="dialog-close" aria-label="Close form">${P(`x`,22)}</button>
    </div>
    <div class="sheet__body">
      <div id="form-errors" class="form-errors" role="alert" hidden></div>

      <div class="form-section">
        <h3 class="form-section__title">The business</h3>
        <div class="form-grid">
          ${X(`name`,`Business name`,l(`name`,r.name,{attrs:`required autocomplete="organization" placeholder="e.g. Waterloo Garage Floors"`}),{wide:!0,required:!0})}
          ${X(`trade`,`Trade`,l(`trade`,r.trade,{attrs:`placeholder="e.g. Flooring, drywall, painting"`}))}
          ${X(`phone`,`Phone`,l(`phone`,r.phone,{type:`tel`,attrs:`autocomplete="tel" inputmode="tel" placeholder="(519) 555-0123"${e.mode===`add`?` required`:``}`}),{required:e.mode===`add`})}
          ${X(`owner`,`Caller`,d(u(`owner`,a,r.owner)))}
          ${X(`stage`,`Stage`,d(u(`stage`,c,r.stage)))}
        </div>
      </div>

      <div class="form-section">
        <h3 class="form-section__title">Where they work</h3>
        <div class="form-grid">
          ${X(`town`,`Town`,l(`town`,r.town,{attrs:`list="town-list" autocomplete="address-level2" placeholder="e.g. Guelph"`}))}
          ${X(`address`,`Address`,l(`address`,r.address,{attrs:`autocomplete="street-address" placeholder="Street, unit or postcode"`}))}
        </div>
        <datalist id="town-list">${o.map(e=>`<option value="${i(e)}"></option>`).join(``)}</datalist>
      </div>

      <div class="form-section">
        <h3 class="form-section__title">Google listing</h3>
        <div class="form-grid">
          ${X(`rating`,`Rating (out of 5)`,l(`rating`,r.rating??``,{type:`number`,attrs:`min="0" max="5" step="0.1" inputmode="decimal" placeholder="e.g. 4.8"`}))}
          ${X(`reviewCount`,`Review count`,l(`reviewCount`,r.reviewCount??``,{type:`number`,attrs:`min="0" step="1" inputmode="numeric" placeholder="e.g. 24"`}))}
          ${X(`hours`,`Hours`,l(`hours`,r.hours,{attrs:`placeholder="e.g. Mon 8 am to 5 pm"`}),{wide:!0})}
        </div>
      </div>

      <div class="form-section">
        <h3 class="form-section__title">Website and demo</h3>
        <div class="form-grid">
          ${X(`websiteStatus`,`Website status`,d(u(`websiteStatus`,v,r.websiteStatus)))}
          ${X(`demoStatus`,`Demo status`,d(u(`demoStatus`,y,r.demoStatus)))}
          ${X(`websiteNote`,`Website note`,l(`websiteNote`,r.websiteNote,{attrs:`placeholder="e.g. Facebook page only, dead domain"`}),{wide:!0})}
          ${X(`demoUrl`,`Demo URL`,l(`demoUrl`,r.demoUrl,{attrs:`inputmode="url" placeholder="https://demo.example.com"`}),{wide:!0,hint:`Show this link on the lead page when a demo is building or live.`})}
        </div>
      </div>

      <div class="form-section">
        <h3 class="form-section__title">Next step</h3>
        <div class="form-grid">
          ${X(`nextFollowUp`,`Next follow-up date`,l(`nextFollowUp`,r.nextFollowUp,{type:`date`,attrs:``}),{hint:e.mode===`add`?`Defaults to today, so the lead lands on today's calls. Clear it to park the lead in the waiting list.`:`Change or clear the date to move the lead on Today.`})}
          ${X(`notes`,`Call notes`,`<textarea class="input textarea" id="f-notes" name="notes" rows="4" placeholder="Business owner, what they said, what to ask next">${F(r.notes)}</textarea>`,{wide:!0})}
        </div>
      </div>
    </div>
    <div class="sheet__foot">
      <button type="button" class="btn btn--quiet" data-action="dialog-close"><span>Cancel</span></button>
      <button type="submit" class="btn btn--primary">${P(`check`,20)}<span>${e.mode===`edit`?`Save changes`:`Add lead`}</span></button>
    </div>
  </form>`}(e):e.type===`delete`?function(e){let t=H(e.leadId);if(!t)return``;let n=t.touches.length;return`<div class="sheet sheet--small">
    <div class="sheet__head">
      <div class="sheet__head-copy">
        <p class="sheet__kicker">Delete lead</p>
        <h2 id="dialog-title">Remove this lead?</h2>
      </div>
      <button type="button" class="icon-btn sheet__close" data-action="dialog-close" aria-label="Close">${P(`x`,22)}</button>
    </div>
    <div class="sheet__body">
      <p class="confirm-lead-name">${F(t.name)}</p>
      <p class="confirm-copy">This deletes the lead and ${n} logged ${N(n,`touch`,`touches`)} from this device. Export a backup first if you may need it.</p>
    </div>
    <div class="sheet__foot">
      <button type="button" class="btn btn--quiet" data-action="dialog-close"><span>Cancel</span></button>
      <button type="button" class="btn btn--ink" data-action="confirm-delete">${P(`trash`,20)}<span>Delete lead</span></button>
    </div>
  </div>`}(e):e.type===`import`?function(e){let t=e.leads.reduce((e,t)=>e+t.touches.length,0),n=B.leads.length;return`<div class="sheet sheet--small">
    <div class="sheet__head">
      <div class="sheet__head-copy">
        <p class="sheet__kicker">Import backup <span class="dot" aria-hidden="true"> · </span> ${F(e.fileName)}</p>
        <h2 id="dialog-title">Replace this data?</h2>
      </div>
      <button type="button" class="icon-btn sheet__close" data-action="dialog-close" aria-label="Close">${P(`x`,22)}</button>
    </div>
    <div class="sheet__body">
      <div class="import-summary">
        <div><span class="import-summary__num">${e.leads.length}</span><span class="import-summary__label">leads in file</span></div>
        <div><span class="import-summary__num">${t}</span><span class="import-summary__label">touches in file</span></div>
      </div>
      <p class="confirm-copy">This replaces the ${n} ${N(n,`lead`,`leads`)} on this device with the ${e.leads.length} ${N(e.leads.length,`lead`,`leads`)} in the file. Touches, notes and follow-up dates come from the file.</p>
    </div>
    <div class="sheet__foot">
      <button type="button" class="btn btn--quiet" data-action="dialog-close"><span>Cancel</span></button>
      <button type="button" class="btn btn--primary" data-action="confirm-import">${P(`upload`,20)}<span>Replace data</span></button>
    </div>
  </div>`}(e):``:``}function oi(e=null){if(!z.open){let e=document.activeElement,t=e&&e.dataset?e.dataset.action:``,n=e&&e.dataset?e.dataset.id:``;V.dialogOpener=t?`[data-action="${CSS.escape(t)}"]${n?`[data-id="${CSS.escape(n)}"]`:``}`:null}z.innerHTML=ai(),z.open||z.showModal(),document.documentElement.classList.add(`has-dialog`),e&&window.requestAnimationFrame(()=>{let t=z.querySelector(e);t&&document.activeElement!==t&&t.focus({preventScroll:!0})})}function si(e=null){z.innerHTML=ai();let t=z.querySelector(`.sheet__body`);if(t&&(t.scrollTop=0),e){let t=z.querySelector(e);t&&t.focus({preventScroll:!0})}}function Z(){z.open?z.close():(document.documentElement.classList.remove(`has-dialog`),V.dialog=null)}function ci(e){H(e)&&(V.dialog={type:`log`,leadId:e,touchType:null,step:`choose`,touchId:null,result:null,stageChanged:!1},oi(`[data-action="log-type"][data-type="call"]`))}function li(e,t=null){(e!==`edit`||H(t))&&(V.dialog={type:`lead-form`,mode:e,leadId:t},oi(`#f-name`))}function ui(e){H(e)&&(V.dialog={type:`delete`,leadId:e},oi(null))}function di(e,t){V.dialog={type:`import`,leads:e,fileName:t},oi(null)}function ea(e,t){if(!D(t))return;let n=H(e);if(!n)return;n.nextFollowUp=t,U(),$();let r=O();K(t===r?`Follow-up set for today. Lead stays on the list.`:t===k(r,1)?`Follow-up set for tomorrow.`:`Follow-up set for ${A(t,t.slice(0,4)!==r.slice(0,4))}.`)}function ta(e){let t=H(e);t&&(t.nextFollowUp=``,U(),$(),K(`Follow-up date cleared. Lead moved to the waiting list.`))}function na(e){let t=V.dialog;if(!t||t.type!==`log`||t.step!==`follow-up`||!D(e))return;let n=H(t.leadId);if(!n){Z();return}n.nextFollowUp=e;let r=n.touches.find(e=>e.id===t.touchId);r&&(r.followUp=e),U(),Z();let i=O();K(e===i?`Follow-up set for today.`:e===k(i,1)?`Follow-up set for tomorrow.`:`Follow-up set for ${A(e,e.slice(0,4)!==i.slice(0,4))}.`)}function ra(e){let t=V.dialog;if(!t||t.type!==`log`||t.step!==`choose`||!t.touchType||!f.includes(t.touchType)||!h.some(t=>t.value===e))return;let n=H(t.leadId);if(!n){Z();return}let r=it(n,t.touchType,e);U();let i=`Touch logged: ${_[e]}.`;r.stageChanged&&(i+=` Stage set to ${u[n.stage]}.`),e===`won`||e===`not_interested`||!M(n)?(Z(),K(i)):(V.dialog={...t,step:`follow-up`,touchId:r.touch.id,result:e,stageChanged:r.stageChanged},$(),si(`[data-action="dialog-followup"]`))}function ia(){let e=V.dialog;if(!e||e.type!==`delete`)return;let t=H(e.leadId);if(!t){Z();return}let n=t.name,r=Q().name===`lead`&&Q().id===e.leadId;B.leads=B.leads.filter(t=>t.id!==e.leadId),U(),Z(),r&&ca(`#/leads`),K(`Deleted ${n}.`)}function aa(){let e=V.dialog;if(!e||e.type!==`import`)return;let t=e.leads.length;B.leads=e.leads,U(),V.filters={q:``,stage:`all`,owner:`all`,town:`all`},V.todayOwner=`all`,V.waitingExpanded=!1,V.dataMessage={tone:`ok`,text:`Imported ${t} ${N(t,`lead`,`leads`)} from ${e.fileName}.`},Z(),K(`Imported ${t} ${N(t,`lead`,`leads`)}.`)}function oa(){let e=O(),t=function(e){return{app:`call-sheet`,version:1,exportedAt:new Date().toISOString(),leads:e.leads}}(B),n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`call-sheet-backup-${e}.json`,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1500);let a=ct(B.leads,e);V.dataMessage={tone:`ok`,text:`Backup downloaded: ${B.leads.length} leads and ${a.touchesTotal} ${N(a.touchesTotal,`touch`,`touches`)}.`},$(),K(`Backup downloaded.`)}async function sa(e){let t=e.files&&e.files[0];if(t){e.value=``;try{if(t.size>0xa00000)throw Error(`That file is larger than 10 MB. Choose a Call Sheet backup.`);let e=sn(await t.text());V.dataMessage=null,di(e,t.name)}catch(e){V.dataMessage={tone:`error`,text:e&&e.message?e.message:`Could not read that file. Choose a Call Sheet backup.`},$(),K(`Import failed. Check the file and try again.`,`error`)}}}function Q(){let e=window.location.hash.replace(/^#\/?/,``).split(`?`)[0].split(`/`).filter(Boolean).map(e=>{try{return decodeURIComponent(e)}catch{return e}});return e[0]===`lead`&&e[1]?{name:`lead`,id:e[1]}:[`today`,`leads`,`numbers`,`data`].includes(e[0])?{name:e[0]}:{name:`today`}}function ca(e){window.location.hash===e?$():window.location.hash=e}function $(){let e=Q(),t=``,n=`Call Sheet`;if(e.name===`today`)t=function(){let e=O(),t=ct(B.leads,e),n=st(B.leads,e),r=function(e){return function(e){return[...e].sort((e,t)=>e.name.localeCompare(t.name,`en-CA`,{sensitivity:`base`,numeric:!0}))}(e.filter(e=>M(e)&&!e.nextFollowUp))}(B.leads),i={all:n.all.length,colin:n.all.filter(e=>e.owner===`colin`).length,pranav:n.all.filter(e=>e.owner===`pranav`).length},o=[`all`,`colin`,`pranav`].includes(V.todayOwner)?V.todayOwner:`all`,c=o===`all`?n.all:n.all.filter(e=>e.owner===o),l=c.filter(t=>t.nextFollowUp<e),u=c.filter(t=>t.nextFollowUp===e),d;n.all.length===0?d=t.dialsToday>0?`No calls left today. Today's calls are logged.`:`No calls are due today.`:(d=`${n.all.length} ${N(n.all.length,`call`,`calls`)} due today. ${i.colin} for Colin, ${i.pranav} for Pranav.`,n.overdue.length&&(d+=` Overdue calls are first.`));let f=``;if(c.length===0)f=n.all.length===0?function(e,t,n){let r=function(e,t){return ot(e.filter(e=>M(e)&&e.nextFollowUp>t)).sort((e,t)=>e.nextFollowUp===t.nextFollowUp?at(e,t):e.nextFollowUp<t.nextFollowUp?-1:1)}(B.leads,t)[0],i=e.dialsToday>0?`${e.dialsToday} ${N(e.dialsToday,`call`,`calls`)} logged today.`:`No calls are due today.`;return i+=r?` Next up: ${F(A(r.nextFollowUp,r.nextFollowUp.slice(0,4)!==t.slice(0,4)))}, ${F(r.name)}.`:` Nothing is booked ahead yet.`,`<section class="all-clear" aria-labelledby="clear-title">
    <div class="all-clear__mark" aria-hidden="true">${P(`check`,30)}</div>
    <div class="all-clear__copy">
      <h2 id="clear-title">All caught up</h2>
      <p>${i}</p>
      <div class="all-clear__actions">
        ${n.length?`<button type="button" class="btn btn--primary" data-action="scroll-waiting">${P(`hourglass`,20)}<span>Waiting (${n.length})</span></button>`:``}
        <a class="btn btn--quiet" href="#/leads"><span>View all leads</span>${P(`arrowRight`,20)}</a>
      </div>
    </div>
  </section>`}(t,e,r):function(e,t){let n=t===`colin`?`pranav`:`colin`,r=e.all.filter(e=>e.owner===n).length;return`<section class="all-clear all-clear--filter" aria-labelledby="filter-clear-title">
    <div class="all-clear__mark" aria-hidden="true">${P(`inbox`,30)}</div>
    <div class="all-clear__copy">
      <h2 id="filter-clear-title">No calls for ${F(s[t])}</h2>
      <p>${F(s[n])} has ${r} ${N(r,`call`,`calls`)} on the list.</p>
      <div class="all-clear__actions">
        <button type="button" class="btn btn--primary" data-action="today-owner" data-owner="all"><span>Show everyone</span>${P(`arrowRight`,20)}</button>
      </div>
    </div>
  </section>`}(n,o);else if(l.length&&(f+=`<section class="today-section today-section--overdue" aria-labelledby="overdue-title">
        <div class="group-head group-head--overdue">
          <div class="group-head__title">
            <span class="group-dot" aria-hidden="true"></span>
            <h2 id="overdue-title">Overdue</h2>
            <span class="group-count">${l.length}</span>
          </div>
          <p class="group-help">Call these before today's list.</p>
        </div>
        <div class="ticket-grid ticket-grid--overdue">
          ${l.map(t=>dr(t,e)).join(``)}
        </div>
      </section>`),u.length){let t=o===`all`?`Today`:`${s[o]}'s calls`;f+=`<section class="today-section" aria-labelledby="due-title">
        <div class="group-head">
          <div class="group-head__title">
            <h2 id="due-title">${F(t)}</h2>
            <span class="group-count">${u.length}</span>
          </div>
          <p class="group-help">In call order. Tap a name to open its script and demo.</p>
        </div>
        <div class="ticket-grid">
          ${u.map(t=>dr(t,e)).join(``)}
        </div>
      </section>`}let p=r.length?`<button type="button" class="waiting-jump today-waiting-jump" data-action="scroll-waiting" aria-label="Jump to the waiting list, ${r.length} ${N(r.length,`lead`,`leads`)}">${P(`hourglass`,18)}<span>Waiting</span><span class="waiting-jump__count">${r.length}</span></button>`:``;return`${lr({kicker:function(e){if(!D(e))return``;let t=oe(e);return`${w[t.getDay()]}, ${t.getDate()} ${C[t.getMonth()]} ${t.getFullYear()}`}(e),title:`Today`,lede:F(d),titleExtra:p})}
  <div class="today-layout">
    <section class="daily-count" aria-label="Calls today">
    <div class="daily-count__grid">
      <div class="daily-count__item">
        <span class="daily-count__label">Calls made</span>
        <span class="daily-count__num">${W(t.dialsToday)}</span>
      </div>
      <div class="daily-count__item daily-count__item--left">
        <span class="daily-count__label">Calls left</span>
        <span class="daily-count__num">${W(t.callsLeft)}</span>
      </div>
    </div>
    <p class="daily-count__owners">
      <span class="shift-board__owner">Colin ${W(t.callsLeftByOwner.colin)} left</span>
      <span class="shift-board__owner">Pranav ${W(t.callsLeftByOwner.pranav)} left</span>
    </p>
  </section>
    <div class="today-main">
      ${function(e,t){return`<div class="owner-tabs" role="group" aria-label="Show today's calls for">
    ${[{value:`all`,label:`All`},...a].map(n=>`<button type="button" class="owner-tab owner-tab--${n.value} ${e===n.value?`is-active`:``}" data-action="today-owner" data-owner="${n.value}" aria-pressed="${e===n.value}">
          <span class="owner-tab__label">${n.label}</span>
          <span class="owner-tab__count">${t[n.value]}</span>
        </button>`).join(``)}
  </div>`}(o,i)}
      ${f}
    </div>
    ${function(e){let t=(V.waitingExpanded?e:e.slice(0,5)).map(e=>`<a class="wait-row" href="#/lead/${encodeURIComponent(e.id)}">
        <span class="wait-row__main">
          <span class="wait-row__name">${F(e.name)}</span>
          <span class="wait-row__meta">${F(s[ar(e.owner)])}<span class="dot" aria-hidden="true"> · </span>${F(e.trade||`Trade not listed`)}</span>
        </span>
        ${P(`chevronRight`,20,`wait-row__arrow`)}
      </a>`).join(``),n=e.length>5?`<button type="button" class="waiting-more" data-action="toggle-waiting" aria-expanded="${V.waitingExpanded}">
          <span>${V.waitingExpanded?`Show first 5`:`Show all ${e.length}`}</span>
          ${P(`chevronDown`,20,V.waitingExpanded?`rotate-180`:``)}
        </button>`:``;return`<section class="waiting-panel" id="waiting-panel" aria-labelledby="waiting-title">
    <div class="waiting-panel__head">
      <h2 id="waiting-title">Waiting</h2>
      <span class="count-chip">${e.length}</span>
    </div>
    <p class="waiting-panel__hint">No next date yet. Open a lead to set one.</p>
    <div class="wait-list">
      ${t||`<p class="wait-empty">Nobody is waiting. Every open lead has a next date.</p>`}
    </div>
    ${n}
  </section>`}(r)}
  </div>`}(),n=`Today | Call Sheet`;else if(e.name===`leads`)t=function(){V.filters.stage!==`all`&&!l.includes(V.filters.stage)&&(V.filters.stage=`all`),V.filters.owner!==`all`&&!o.includes(V.filters.owner)&&(V.filters.owner=`all`);let e=ei();V.filters.town!==`all`&&V.filters.town!==`__none__`&&!e.includes(V.filters.town)&&(V.filters.town=`all`);let t=B.leads.some(e=>!e.town.trim()),n=ti(V.filters),r=`<option value="all" ${V.filters.stage===`all`?`selected`:``}>All stages</option>${c.map(e=>`<option value="${i(e.value)}" ${V.filters.stage===e.value?`selected`:``}>${F(e.label)}</option>`).join(``)}`,s=`<option value="all" ${V.filters.owner===`all`?`selected`:``}>Both callers</option>${a.map(e=>`<option value="${i(e.value)}" ${V.filters.owner===e.value?`selected`:``}>${F(e.label)}</option>`).join(``)}`,u=`<option value="all" ${V.filters.town===`all`?`selected`:``}>All towns</option>${e.map(e=>`<option value="${i(e)}" ${V.filters.town===e?`selected`:``}>${F(e)}</option>`).join(``)}${t?`<option value="__none__" ${V.filters.town===`__none__`?`selected`:``}>Town not set</option>`:``}`;return`${lr({kicker:`${B.leads.length} leads`,title:`Leads`,lede:`Search by name, trade, phone or town, then filter the list.`})}
  <section class="leads-toolbar" id="leads-toolbar" aria-label="Search and filter leads">
    <div class="field field--search">
      <label for="lead-search">Search</label>
      <div class="input-wrap">
        ${P(`search`,20,`input-wrap__icon`)}
        <input class="input input--with-icon" id="lead-search" type="search" data-filter="q" value="${i(V.filters.q)}" placeholder="Name, trade or town" autocomplete="off">
      </div>
    </div>
    <div class="field">
      <label for="filter-stage">Stage</label>
      <div class="select-wrap">
        <select class="select" id="filter-stage" data-filter="stage">${r}</select>
        ${P(`chevronDown`,18,`select-wrap__icon`)}
      </div>
    </div>
    <div class="field">
      <label for="filter-owner">Caller</label>
      <div class="select-wrap">
        <select class="select" id="filter-owner" data-filter="owner">${s}</select>
        ${P(`chevronDown`,18,`select-wrap__icon`)}
      </div>
    </div>
    <div class="field field--town">
      <label for="filter-town">Town</label>
      <div class="select-wrap">
        <select class="select" id="filter-town" data-filter="town">${u}</select>
        ${P(`chevronDown`,18,`select-wrap__icon`)}
      </div>
    </div>
    <button type="button" class="btn btn--quiet toolbar-clear" id="clear-filters" data-action="clear-filters" ${n?``:`hidden`}>
      ${P(`reset`,20)}<span>Clear filters</span>
    </button>
  </section>
  <div id="leads-results" class="leads-results" aria-live="polite">
    ${ni()}
  </div>`}(),n=`Leads | Call Sheet`;else if(e.name===`numbers`)t=function(){let e=O(),t=ct(B.leads,e),n=t.pipelineLeads?`${t.liveInPipeline} with a live demo, ${t.interestedOnlyInPipeline} with only a yes.`:`No leads qualify yet.`,r=B.leads.filter(e=>!R(e).isFallback),a=B.leads.filter(e=>R(e).isFallback).sort((e,t)=>ii(e)-ii(t)),o=a.filter(e=>e.demoStatus===`live`).length,s=`${o?`${o} ${N(o,`live demo has`,`live demos have`)} no saved link. `:``}Leads with no demo link use the general demo gallery.`,c=a.map(e=>`<li>
        <a class="demo-gap-row" href="#/lead/${encodeURIComponent(e.id)}" data-demo-gap="${i(e.id)}">
          <span class="demo-gap-row__name">${F(e.name)}</span>
          ${e.demoStatus===`live`?q(`Live demo, no link saved`,`due`):e.demoStatus===`building`?q(`Building, no link saved`,`due`):q(`No demo`,`plain`)}
        </a>
      </li>`).join(``),l=a.length?`<ul class="demo-gap-list">${c}</ul>`:`<p class="panel-note">Every lead has a saved demo link.</p>`,u=[{label:`Dials today`,value:t.dialsToday,helper:`Call touches logged today.`,tone:`dials`},{label:`Dials this week`,value:t.dialsWeek,helper:`Call touches since Monday.`,tone:`dials`},{label:`Conversations`,value:t.conversations,helper:`Every touch except No answer.`,tone:`talk`},{label:`Interested`,value:t.interested,helper:`Open leads that asked for the link or said yes.`,tone:`warm`},{label:`Won`,value:t.won,helper:`Leads marked won.`,tone:`won`}];return`${lr({kicker:function(e){let t=ce(e),n=k(t,6);return`${A(t,t.slice(0,4)!==e.slice(0,4))} to ${A(n)}`}(e),title:`Numbers`,lede:`Every count comes from the leads and touches saved in this browser.`})}

  <section class="pipeline-banner" aria-labelledby="pipeline-label">
    <div class="pipeline-banner__copy">
      <p class="pipeline-banner__label" id="pipeline-label">Open pipeline</p>
      <p class="pipeline-banner__hint">Open leads with a live demo or a yes. $500 each.</p>
      <p class="pipeline-banner__split">${F(n)}</p>
    </div>
    <p class="pipeline-banner__value">${F(function(e){return`$${Number(e||0).toLocaleString(`en-CA`)}`}(t.pipelineValue))}</p>
  </section>

  <div class="numbers-grid">
    <section class="tally-sheet" aria-labelledby="tally-title">
      <div class="panel-head">
        <h2 id="tally-title">The numbers</h2>
        <span>${t.touchesTotal} ${N(t.touchesTotal,`touch`,`touches`)}</span>
      </div>
      <div class="tally-rows">
        ${u.map(e=>`<div class="tally-row tally-row--${e.tone}">
              <span class="tally-row__num">${W(e.value)}</span>
              <div class="tally-row__copy">
                <h3>${F(e.label)}</h3>
                <p>${F(e.helper)}</p>
              </div>
            </div>`).join(``)}
      </div>
    </section>

    <div class="numbers-side">
      <section class="owner-ledger" aria-labelledby="owner-ledger-title">
        <div class="panel-head">
          <h2 id="owner-ledger-title">Dials by caller</h2>
          <span>Dials</span>
        </div>
        <table class="owner-table">
          <thead>
            <tr>
              <th scope="col">Caller</th>
              <th scope="col">Today</th>
              <th scope="col">This week</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Colin</th>
              <td>${W(t.byOwner.colin.dialsToday)}</td>
              <td>${W(t.byOwner.colin.dialsWeek)}</td>
            </tr>
            <tr>
              <th scope="row">Pranav</th>
              <td>${W(t.byOwner.pranav.dialsToday)}</td>
              <td>${W(t.byOwner.pranav.dialsWeek)}</td>
            </tr>
            <tr class="owner-table__total">
              <th scope="row">Total</th>
              <td>${W(t.dialsToday)}</td>
              <td>${W(t.dialsWeek)}</td>
            </tr>
          </tbody>
        </table>
        <p class="panel-note">Calls left: Colin ${t.callsLeftByOwner.colin}, Pranav ${t.callsLeftByOwner.pranav}.</p>
      </section>

      <section class="owner-ledger demo-ledger" aria-labelledby="demo-ledger-title">
        <div class="panel-head">
          <h2 id="demo-ledger-title">Demo links</h2>
          <span>${B.leads.length} leads</span>
        </div>
        <dl class="demo-counts">
          <div class="demo-count">
            <dt>With a live demo link</dt>
            <dd id="demo-with-link">${r.length}</dd>
          </div>
          <div class="demo-count">
            <dt>With no demo link</dt>
            <dd id="demo-no-link">${a.length}</dd>
          </div>
        </dl>
        <p class="panel-note">${F(s)}</p>
      </section>

      <section class="rules-sheet" aria-labelledby="rules-title">
        <div class="panel-head">
          <h2 id="rules-title">How the counts work</h2>
        </div>
        <ul class="rules-list">
          <li>Calls left counts open leads due today or overdue.</li>
          <li>Conversations counts every touch except No answer.</li>
          <li>Interested counts open leads that asked for the link or said yes.</li>
          <li>Open pipeline adds $500 for each open lead with a live demo or a yes.</li>
        </ul>
      </section>
    </div>
  </div>

  <section class="owner-ledger demo-gap-sheet" aria-labelledby="demo-gap-title">
    <div class="panel-head">
      <h2 id="demo-gap-title">Leads with no demo link</h2>
      <span id="demo-gap-count">${a.length} ${N(a.length,`lead`,`leads`)}</span>
    </div>
    ${l}
  </section>`}(),n=`Numbers | Call Sheet`;else if(e.name===`data`)t=function(){var e;let t=O(),n=ct(B.leads,t),r=(e=new Blob([JSON.stringify({version:1,leads:B.leads,updatedAt:B.updatedAt})]).size)<1024?`${e} B`:`${(e/1024).toFixed(1)} KB`,a=V.dataMessage?`<div class="data-message data-message--${i(V.dataMessage.tone)}" role="status">
        ${P(V.dataMessage.tone===`error`?`alert`:`check`,22)}
        <p>${F(V.dataMessage.text)}</p>
      </div>`:``;return`${lr({kicker:`Local to this browser`,title:`Backup`,lede:`Leads and touches live in this browser. Export a JSON backup to move devices or keep a copy.`})}
  <div class="data-grid">
    <section class="data-card data-ticket" aria-labelledby="export-title">
      <div class="data-card__icon" aria-hidden="true">${P(`download`,26)}</div>
      <h2 id="export-title">Download a backup</h2>
      <p>Downloads one JSON file with every lead, logged touch and follow-up date.</p>
      <p class="data-ticket__meta">${B.leads.length} leads <span class="dot" aria-hidden="true"> / </span> ${n.touchesTotal} ${N(n.touchesTotal,`touch`,`touches`)} <span class="dot" aria-hidden="true"> / </span> ${r}</p>
      <button type="button" class="btn btn--primary btn--wide" data-action="export">
        ${P(`download`,22)}<span>Download backup</span>
      </button>
      <p class="data-card__foot">File name: call-sheet-backup-${t}.json</p>
    </section>

    <section class="data-card data-ticket" aria-labelledby="import-title">
      <div class="data-card__icon data-card__icon--quiet" aria-hidden="true">${P(`upload`,26)}</div>
      <h2 id="import-title">Restore from a file</h2>
      <p>Choose a Call Sheet JSON file. You will confirm before it replaces the data on this device.</p>
      <button type="button" class="btn btn--ink btn--wide" data-action="pick-import">
        ${P(`upload`,22)}<span>Choose JSON file</span>
      </button>
      <input id="import-file" type="file" accept="application/json,.json" hidden>
      <p class="data-card__foot">The file replaces current leads, touches and dates after you confirm.</p>
    </section>
  </div>

  ${a}

  <div class="data-info-grid">
    <section class="info-card device-sheet" aria-labelledby="device-title">
      <div class="panel-head">
        <h2 id="device-title">On this device</h2>
        <span>Saved locally</span>
      </div>
      <dl class="device-facts">
        <div><dt>Leads saved</dt><dd>${B.leads.length}</dd></div>
        <div><dt>Touches logged</dt><dd>${n.touchesTotal}</dd></div>
        <div><dt>Storage used</dt><dd>${F(r)}</dd></div>
      </dl>
      <p class="offline-note">${P(`wifiOff`,22)}<span>After the first load, Call Sheet keeps working without a signal. The files and fonts are cached in this browser.</span></p>
    </section>

    <section class="info-card move-sheet" aria-labelledby="move-title">
      <div class="panel-head">
        <h2 id="move-title">Move to a new phone</h2>
      </div>
      <ol class="steps-list">
        <li>
          <span class="step-num">1</span>
          <div><strong>Export on the old phone.</strong><p>Tap Download backup and save the JSON file.</p></div>
        </li>
        <li>
          <span class="step-num">2</span>
          <div><strong>Send the file to the new phone.</strong><p>Email it to yourself or use a file transfer app.</p></div>
        </li>
        <li>
          <span class="step-num">3</span>
          <div><strong>Import on the new phone.</strong><p>Open Call Sheet, choose the JSON file and confirm.</p></div>
        </li>
      </ol>
    </section>
  </div>`}(),n=`Backup | Call Sheet`;else if(e.name===`lead`){let r=H(e.id);t=function(e){let t=H(e),n=O(),r=V.leadFrom===`leads`?{href:`#/leads`,label:`Leads`}:{href:`#/today`,label:`Today`};if(!t)return`<div class="lead-topbar">
        <a class="back-link" href="${r.href}">${P(`arrowLeft`,20)}<span>${r.label}</span></a>
      </div>
      <div class="empty-ticket empty-ticket--notfound">
        <div class="empty-ticket__icon" aria-hidden="true">${P(`file`,28)}</div>
        <div class="empty-ticket__copy">
          <h1>Lead not found</h1>
          <p>This lead is not in the current list. It may have been deleted or replaced by an import.</p>
          <a class="btn btn--primary" href="#/leads"><span>View all leads</span>${P(`arrowRight`,20)}</a>
        </div>
      </div>`;let a=ar(t.owner),o=lt(t,n),l=M(t),d=`Waiting`,f=`plain`,h=!1;o.state===`overdue`?(d=`Overdue ${o.days} ${N(o.days,`day`,`days`)}`,f=`due`,h=!0):o.state===`today`?(d=`Due today`,f=`due`):o.state===`upcoming`?d=`Next: ${G(t.nextFollowUp,n)}`:l||(d=u[t.stage]||`Closed`,f=or(t.stage));let g=ut(t.phone),v=t.phone?g?`<a class="text-link" href="${i(g)}">${F(t.phone)}</a>`:F(t.phone):`Not set`,ee=nr(t)||`Not checked`,y=[...t.touches].reverse(),b=R(t),S=function(e){let t=L(e.name)||`your business`,n=function(e){let t=L(e&&e.notes),n=/\bOwner:?\s+([A-Z][\p{L}'’-]+(?:\s+[A-Z][\p{L}'’-]+)?)/u.exec(t);return n?n[1].trim():``}(e),r=n?n.split(` `)[0]:``,i=!R(e).isFallback,a=[];return i?n?(a.push(`Hi, is this ${r}?`),a.push(`My name is Colin. I saw your business on Google and made you a one-page site to look at. Okay if I text you the link?`)):(a.push(`Hi, is the owner around?`),a.push(`My name is Colin. I saw your business on Google and made you a one-page site to look at. Okay if I text you the link? Could I get the owner's name for the page?`)):n?(a.push(`Hi, is this ${r}?`),a.push(`My name is Colin, I'm a local website developer.`),a.push(cn(e)),a.push(`I'm willing to build you a site, and I can show you an example of one I made for someone else in your trade. Want me to send you the link?`)):(a.push(`Hi, is the owner around?`),a.push(`My name is Colin, I'm a local website developer.`),a.push(cn(e)),a.push(`I'm willing to build you a site, and I can show you an example of one I made for someone else in your trade. Want me to send you the link? Could I get the owner's name for the page?`)),{business:t,ownerName:n,ownerLabel:n||`No owner name on file`,lines:a,priceLine:`If they ask the price: Five hundred flat for the first site. One page, done for you. After that, thirty a month if you want me to keep it online and make changes.`,spoken:a.join(` `)}}(t),C=F(ln(t)).replace(/https?:\/\/[^\s]+/g,e=>{let t=e.slice(0,e.indexOf(`//`)+2);return t+e.slice(t.length).replace(/([/._-])/g,`$1<wbr>`)}),w=`<section class="lead-card demo-card" id="demo-link" aria-labelledby="demo-title">
          <div class="card-head">
        <h2 id="demo-title">Demo link</h2>
        ${q(b.isFallback?`No demo yet`:`Ready to send`,b.isFallback?`plain`:`due`)}
      </div>
      ${b.isFallback?`<p class="demo-note">No demo page for this lead yet. Send the general demo gallery for now.</p>`:`<p class="demo-note">Send this sample to the owner.</p>`}
    <div class="demo-link-row">
      <a class="demo-url" href="${i(b.href)}" target="_blank" rel="noopener" aria-label="Open ${b.isFallback?`general demo gallery`:`demo`} for ${i(t.name)}">
        ${P(`globe`,20)}
        <span class="demo-url__text">${F(b.href)}</span>
        ${P(`arrowUpRight`,18)}
      </a>
      <button type="button" class="btn btn--primary btn--copy" data-action="copy-link" data-id="${i(t.id)}" aria-label="Copy ${b.isFallback?`general demo link`:`demo link`} for ${i(t.name)}">
        ${P(`copy`,20)}<span data-copy-label>Copy link</span>
      </button>
    </div>
  </section>`,T=`<section class="lead-card copy-card" id="copy-text" aria-labelledby="copy-title">
    <div class="card-head">
      <h2 id="copy-title">Outreach message</h2>
    </div>
    <p class="copy-preview">${C}</p>
    <button type="button" class="btn btn--primary btn--wide btn--copy" data-action="copy-text" data-id="${i(t.id)}" aria-label="Copy outreach text for ${i(t.name)}">
      ${P(`copy`,20)}<span data-copy-label>Copy text</span>
    </button>
  </section>`;return`<div class="lead-topbar">
      <a class="back-link" href="${r.href}">${P(`arrowLeft`,20)}<span>${r.label}</span></a>
      <button type="button" class="btn btn--quiet btn--compact" data-action="edit-lead" data-id="${i(t.id)}">
        ${P(`edit`,18)}<span>Edit lead</span>
      </button>
    </div>

    <article class="lead-card lead-ticket" aria-labelledby="lead-title">
      <div class="lead-card__topline">
        ${function(e){let t=c.map(t=>`<option value="${i(t.value)}" ${t.value===e.stage?`selected`:``}>${F(t.label)}</option>`).join(``);return`<label class="stage-control">
    <span class="sr-only">Stage</span>
    <select class="stage-select state--${i(or(e.stage))}" data-change="stage" data-id="${i(e.id)}" aria-label="Stage for ${i(e.name)}">${t}</select>
    ${P(`chevronDown`,18,`stage-control__icon`)}
  </label>`}(t)}
        <span class="lead-card__owner">${F(s[a])}</span>
        ${q(d,f,{solid:h})}
      </div>
      <h1 class="lead-card__name" id="lead-title">${F(t.name)}</h1>
      <p class="lead-card__trade"><span>${F(t.trade||`Trade not listed`)}</span><span class="dot" aria-hidden="true"> · </span><span>${F(t.town||`Town not listed`)}</span></p>
      ${function(e){let t=[],n=nr(e);return n&&t.push(n),e.hours&&t.push(e.hours),t.length?`<p class="facts-line">${t.map(F).join(`<span class="dot" aria-hidden="true"> · </span>`)}</p>`:``}(t)}
      <div class="lead-card__cta lead-ticket__cta">
        ${g?`<a class="call-btn btn btn--primary" href="${i(g)}" aria-label="Call ${i(t.name)} at ${i(t.phone)}">${P(`phone`,22)}<span>Call ${F(t.phone)}</span></a>`:`<button type="button" class="btn btn--quiet" data-action="edit-lead" data-id="${i(t.id)}">${P(`phoneOff`,22)}<span>Add a phone number</span></button>`}
        <button type="button" class="btn btn--quiet lead-card__log" data-action="log-touch" data-id="${i(t.id)}" aria-label="Log a touch for ${i(t.name)}">
          ${P(`plus`,20)}<span>Log touch</span>
        </button>
      </div>
    </article>

    <div class="lead-blocks">
      <section class="lead-card script-card" id="call-script" aria-labelledby="script-title">
        <div class="card-head">
          <h2 id="script-title">Call script</h2>
          <span class="script-owner">${S.ownerName?`Owner: ${F(S.ownerLabel)}`:F(S.ownerLabel)}</span>
        </div>
        <div class="script-lines">
          ${S.lines.map(e=>`<p class="script-line">${F(e)}</p>`).join(``)}
        </div>
        <p class="script-price">${P(`info`,18)}<span>${F(S.priceLine)}</span></p>
      </section>

      ${w}

      ${T}
    </div>

    <div class="lead-layout">
      <aside class="lead-aside" aria-label="Follow-up">
        ${function(e,t){let n=lt(e,t),r=M(e),a=`No date set`,o=r?`This lead sits in the waiting list.`:`This lead is ${(u[e.stage]||`closed`).toLowerCase()}.`,s=`is-muted`,c=`is-muted`;return n.state===`overdue`?(a=G(e.nextFollowUp,t),o=`${n.days} ${N(n.days,`day`,`days`)} overdue`,c=s=`is-overdue`):n.state===`today`?(a=G(e.nextFollowUp,t),o=`Due today`,s=`is-today`,c=``):n.state===`upcoming`&&(a=G(e.nextFollowUp,t),o=n.days===1?`Tomorrow`:`In ${n.days} days`,c=s=``),`<section class="lead-card next-panel" aria-labelledby="next-title">
    <div class="next-panel__head">
      <h2 id="next-title">Next follow-up</h2>
      ${P(`calendar`,22)}
    </div>
    <div class="next-panel__body">
      <p class="next-panel__date ${c}">${F(a)}</p>
      <p class="next-panel__rel ${s}">${F(o)}</p>
      ${r?`${cr({action:`set-followup`,leadId:e.id,next:e.nextFollowUp,today:t})}
             ${e.nextFollowUp?`<button type="button" class="clear-date" data-action="clear-followup" data-id="${i(e.id)}">${P(`x`,18)}<span>Clear the date</span></button>`:``}`:`<p class="next-panel__closed">Move the stage out of Won or Lost to schedule another touch.</p>`}
    </div>
  </section>`}(t,n)}
      </aside>
      <div class="lead-main">
        <section class="lead-card notes-sheet" aria-labelledby="notes-title">
          <div class="card-head">
            <h2 id="notes-title">Call notes</h2>
          </div>
          <div class="notes-sheet__body">
            ${t.notes?`<p>${F(t.notes)}</p>`:`<p class="is-muted">No notes yet. Add what you learn on the call.</p>`}
          </div>
        </section>

        <section class="lead-card file-sheet" aria-labelledby="file-title">
          <div class="card-head">
            <h2 id="file-title">Lead details</h2>
          </div>
          <dl class="fact-grid">
            ${Y(`Phone`,v)}
            ${Y(`Caller`,F(s[a]))}
            ${Y(`Town`,F(t.town||`Not set`))}
            ${Y(`Call order`,t.callOrder?`Call ${W(t.callOrder)}`:`Not set`)}
            ${Y(`Address`,F(t.address||`Not set`),{wide:!0})}
            ${Y(`Google rating`,F(ee))}
            ${Y(`Hours`,F(t.hours||`Not listed`))}
            ${Y(`Website`,function(e){let t=te[e.websiteStatus]||`Not checked`,n=String(e.websiteNote||``).trim(),r=t.toLowerCase(),i=n.toLowerCase(),a=n&&(i===r||i===`${r}.`||r===`facebook only`&&i===`facebook page only.`||r===`no website`&&i===`no website.`||r===`dead site`&&i===`dead site.`||r===`live site`&&i===`live site.`),o=`<span class="fact-value__label">${F(t)}</span>`;return n&&!a&&(o+=`<span class="fact-note">${F(n)}</span>`),!n&&!e.websiteStatus&&(o+=`<span class="fact-note">Website status has not been checked.</span>`),o}(t),{wide:!0})}
            ${Y(`Demo`,function(e){let t=R(e),n=x[e.demoStatus]||(t.isFallback?`No demo`:`Demo`);return t.isFallback?`<span class="fact-value__label">${F(n)}</span>
      <span class="fact-note">No demo page yet. The general demo gallery is used on this lead.</span>`:`<span class="fact-value__label">${F(n)}</span>
    <a class="text-link fact-demo-link" href="${i(t.href)}" target="_blank" rel="noopener">Open demo ${P(`arrowUpRight`,18)}</a>
    <span class="fact-url">${F(t.href)}</span>`}(t),{wide:!0})}
            ${Y(`Source`,F(t.source||`Not recorded`),{wide:!0})}
          </dl>
        </section>

        <section class="lead-card touch-log" aria-labelledby="log-title">
          <div class="card-head card-head--log">
            <h2 id="log-title">Touch log</h2>
            <span class="count-chip">${y.length}</span>
          </div>
          ${y.length?`<div class="log-list">${y.map(e=>function(e,t){let n=e.type,r=e.followUp?A(e.followUp,e.followUp.slice(0,4)!==t.slice(0,4)):``;return`<article class="log-entry">
    <div class="log-entry__icon log-entry__icon--${i(n)}" aria-hidden="true">${P(m[n]||`phone`,22)}</div>
    <div class="log-entry__body">
      <p class="log-entry__result">${F(_[e.result]||e.result)}</p>
      <p class="log-entry__meta">
        <span class="log-entry__type">${F(p[n]||n)}</span>
        <span class="dot" aria-hidden="true"> · </span>
        <span class="log-entry__time">${F(function(e){let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=t.getHours(),r=n%12==0?12:n%12,i=E(t.getMinutes()),a=n<12?`am`:`pm`;return`${re[t.getDay()]} ${t.getDate()} ${ne[t.getMonth()]}, ${r}:${i} ${a}`}(e.at))}</span>
      </p>
      ${r?`<p class="log-entry__follow">${P(`calendar`,18)} Follow-up set for ${F(r)}</p>`:``}
    </div>
  </article>`}(e,n)).join(``)}</div>`:`<div class="empty-ticket empty-ticket--log">
                  <div class="empty-ticket__icon" aria-hidden="true">${P(`clipboard`,28)}</div>
                  <div class="empty-ticket__copy">
                    <h3>No touches yet</h3>
                    <p>Log what happened after each call, text or visit. Follow-ups show up on Today.</p>
                    <button type="button" class="btn btn--primary" data-action="log-touch" data-id="${i(t.id)}" aria-label="Log the first touch for ${i(t.name)}">${P(`plus`,20)}<span>Log the first touch</span></button>
                  </div>
                </div>`}
        </section>

        <div class="danger-zone">
          <button type="button" class="btn btn--quiet danger-zone__btn" data-action="delete-lead" data-id="${i(t.id)}">
            ${P(`trash`,20)}<span>Delete lead</span>
          </button>
        </div>
      </div>
    </div>`}(e.id),n=`${r?r.name:`Lead not found`} | Call Sheet`}if(un.innerHTML=`${function(e){let t=ur(e),n=er.map(e=>`<a class="topnav__tab ${e.id===t?`is-active`:``}" href="${e.href}" ${e.id===t?`aria-current="page"`:``}>${e.label}</a>`).join(``);return`<header class="masthead">
    <div class="masthead__inner wrap">
      <a class="brand" href="#/today" aria-label="Call Sheet, today's calls">
        <span class="brand__mark">${P(`phone`,20)}</span>
        <span class="brand__words">Call Sheet</span>
      </a>
      <nav class="topnav" aria-label="Primary">${n}</nav>
      <button type="button" class="btn ${t===`leads`?`btn--primary`:`btn--quiet`} masthead__add" data-action="add-lead" aria-label="Add lead">
        ${P(`plus`,20)}<span>Add lead</span>
      </button>
    </div>
  </header>`}(e)}
    <main id="main-content" class="wrap page page--${i(e.name)}" tabindex="-1">${t}</main>
    ${function(e){let t=ur(e);return`<nav class="bottomnav" aria-label="Mobile primary">${er.map(e=>`<a class="bottomnav__item ${e.id===t?`is-active`:``}" href="${e.href}" ${e.id===t?`aria-current="page"`:``}>
        ${P(e.icon,22)}
        <span>${e.label}</span>
      </a>`).join(``)}</nav>`}(e)}`,document.title=n,V.focusAfterRender){let e=V.focusAfterRender;V.focusAfterRender=null,window.requestAnimationFrame(()=>{let t=document.querySelector(e);t&&t.focus({preventScroll:!0})})}}window.location.hash&&window.location.hash!==`#`&&window.location.hash!==`#/`||window.history.replaceState(null,``,`#/today`),V.prevRoute=Q(),$(),window.addEventListener(`hashchange`,function(){let e=Q(),t=V.prevRoute&&V.prevRoute.name;e.name===`lead`&&(t===`today`||t===`leads`)&&(V.leadFrom=t),z.open&&Z(),V.prevRoute=e,$(),window.scrollTo({top:0,left:0,behavior:`auto`});let n=document.getElementById(`main-content`);n&&n.focus({preventScroll:!0})}),document.addEventListener(`click`,function(e){let t=e.target.closest(`[data-action]`);if(t)switch(t.dataset.action){case`skip`:e.preventDefault();{let e=document.getElementById(`main-content`);e&&(e.classList.add(`is-skip-focus`),e.focus(),e.addEventListener(`blur`,()=>e.classList.remove(`is-skip-focus`),{once:!0}))}break;case`add-lead`:li(`add`);break;case`edit-lead`:li(`edit`,t.dataset.id);break;case`log-touch`:ci(t.dataset.id);break;case`copy-link`:case`copy-text`:ir(t);break;case`delete-lead`:ui(t.dataset.id);break;case`confirm-delete`:ia();break;case`dialog-close`:Z();break;case`log-type`:V.dialog&&V.dialog.type===`log`&&V.dialog.step===`choose`&&(V.dialog.touchType=t.dataset.type,si(`[data-action="log-result"]:not([disabled])`));break;case`log-result`:ra(t.dataset.result);break;case`dialog-followup`:{let e=Number(t.dataset.days);Number.isFinite(e)&&na(k(O(),e));break}case`dialog-followup-none`:Z(),K(`Saved to the waiting list with no next date.`);break;case`set-followup`:{let e=Number(t.dataset.days);Number.isFinite(e)&&ea(t.dataset.id,k(O(),e));break}case`clear-followup`:ta(t.dataset.id);break;case`today-owner`:V.todayOwner=[`all`,`colin`,`pranav`].includes(t.dataset.owner)?t.dataset.owner:`all`,V.focusAfterRender=`[data-action="today-owner"][data-owner="${V.todayOwner}"]`,$();break;case`toggle-waiting`:V.waitingExpanded=!V.waitingExpanded,V.focusAfterRender=`[data-action="toggle-waiting"]`,$();break;case`clear-filters`:ri();break;case`export`:oa();break;case`pick-import`:{let e=document.getElementById(`import-file`);e&&e.click();break}case`confirm-import`:aa();break;case`scroll-waiting`:{let e=document.getElementById(`waiting-panel`);e&&e.scrollIntoView({behavior:tr()?`auto`:`smooth`,block:`start`})}}}),document.addEventListener(`input`,function(e){let t=e.target;t&&t.matches&&t.matches(`[data-filter="q"]`)&&(V.filters.q=t.value,J())}),document.addEventListener(`change`,function(e){let t=e.target;if(t&&t.matches){if(t.matches(`[data-filter="stage"]`))V.filters.stage=t.value,J();else if(t.matches(`[data-filter="owner"]`))V.filters.owner=t.value,J();else if(t.matches(`[data-filter="town"]`))V.filters.town=t.value,J();else if(t.matches(`[data-change="stage"]`)){let e=H(t.dataset.id),n=t.value;if(!e||!l.includes(n)||e.stage===n)return;let r=de(n),i=!!e.nextFollowUp;e.stage=n,r&&(e.nextFollowUp=``),U(),$();let a=`Stage set to ${u[n]}.`;r&&i&&(a+=` Follow-up date cleared.`),K(a)}else if(t.matches(`[data-change="followup-pick"]`)){let e=t.value;if(!D(e))return;t.dataset.context===`dialog`?na(e):ea(t.dataset.id,e)}else t.id===`import-file`&&sa(t)}}),document.addEventListener(`submit`,function(e){let t=e.target;t instanceof HTMLFormElement&&t.id===`lead-form`&&(e.preventDefault(),function(e){let t=V.dialog;if(!t||t.type!==`lead-form`)return;let n=t.mode,r=new FormData(e);e.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`)),e.querySelectorAll(`.field-error`).forEach(e=>{e.textContent=``,e.hidden=!0});let i=e.querySelector(`#form-errors`);i.hidden=!0,i.textContent=``;let a=[],s=(t,n)=>{a.push(t),function(e,t,n){let r=e.elements[t];r&&r.setAttribute&&r.setAttribute(`aria-invalid`,`true`);let i=e.querySelector(`#err-${t}`);i&&(i.textContent=n,i.hidden=!1)}(e,t,n)},c=String(r.get(`name`)||``).trim(),u=String(r.get(`trade`)||``).trim(),d=String(r.get(`phone`)||``).trim(),f=String(r.get(`owner`)||`colin`),p=String(r.get(`stage`)||`to_call`),m=String(r.get(`town`)||``).trim(),h=String(r.get(`address`)||``).trim(),g=String(r.get(`hours`)||``).trim(),_=String(r.get(`websiteStatus`)||``),v=String(r.get(`websiteNote`)||``).trim(),te=String(r.get(`demoStatus`)||`none`),y=String(r.get(`demoUrl`)||``).trim(),x=String(r.get(`nextFollowUp`)||``).trim(),S=String(r.get(`notes`)||``).trim();c||s(`name`,`Enter the business name.`),n===`add`&&!d&&s(`phone`,`Enter a phone number.`),o.includes(f)||s(`owner`,`Choose Colin or Pranav.`),l.includes(p)||s(`stage`,`Choose a stage.`),ee.includes(_)||s(`websiteStatus`,`Choose a website status.`),b.includes(te)||s(`demoStatus`,`Choose a demo status.`);let ne=String(r.get(`rating`)||``).trim(),C=null;ne!==``&&(C=Number(ne),!Number.isFinite(C)||C<0||C>5)&&s(`rating`,`Use a number from 0 to 5, like 4.8.`);let re=String(r.get(`reviewCount`)||``).trim(),w=null;if(re!==``&&(w=Number(re),!Number.isFinite(w)||w<0||!Number.isInteger(w))&&s(`reviewCount`,`Use a whole number, like 24.`),x&&!D(x)&&s(`nextFollowUp`,`Pick a valid date, or clear the field.`),y&&!/^https?:\/\/\S+$/i.test(y)&&!/^[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(y)&&s(`demoUrl`,`Enter a link like https://demo.example.com, or leave it empty.`),a.length){i.hidden=!1,i.textContent=`Check the highlighted fields, then try again.`;let t=e.elements[a[0]];t&&t.focus&&(t.focus({preventScroll:!0}),t.scrollIntoView&&t.scrollIntoView({block:`center`,behavior:tr()?`auto`:`smooth`}));return}de(p)&&(x=``);let T={name:c,trade:u,phone:d,owner:f,stage:p,town:m,address:h,rating:C,reviewCount:w,hours:g,websiteStatus:_,websiteNote:v,demoStatus:te,demoUrl:y,nextFollowUp:x,notes:S};if(n===`edit`){let e=H(t.leadId);if(!e){Z();return}Object.assign(e,T),U(),Z(),K(`Lead saved.`);return}let E=ue({id:le(`lead`),...T,source:`Added in Call Sheet`,callOrder:0,touches:[],createdAt:new Date().toISOString()});B.leads.push(E),U(),Z();let ie=O();K(function(e,t){return e?e===t?`Lead added to today's calls.`:e===k(t,1)?`Lead added. Follow-up set for tomorrow.`:`Lead added. Follow-up set for ${A(e,e.slice(0,4)!==t.slice(0,4))}.`:`Lead added to the waiting list.`}(E.nextFollowUp,ie)),ca(`#/lead/${encodeURIComponent(E.id)}`)}(t))}),z.addEventListener(`click`,e=>{e.target===z&&Z()}),z.addEventListener(`close`,function(){document.documentElement.classList.remove(`has-dialog`);let e=V.dialogOpener;V.dialog=null,V.dialogOpener=null,$();let t=e&&document.querySelector(e)||document.getElementById(`main-content`);t&&t.focus({preventScroll:!0})}),dn.corrupt&&K(`Saved data could not be read. The Dec 28 seed list was loaded.`,`error`);