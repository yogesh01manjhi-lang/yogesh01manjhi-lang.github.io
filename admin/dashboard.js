'use strict';
(()=>{
const $=s=>document.getElementById(s),apiRoot='/repos/yogesh01manjhi-lang/yogesh01manjhi-lang.github.io',filePath=apiRoot+'/contents/index.html',encoder=new TextEncoder(),note=t=>$('notice').textContent=t
if(window.self!==window.top)return;$('login').hidden=false
let token='',key,base,db,dirty=false,previewUrl
const networks=["LinkedIn","Dribbble","Motion","X","Behance","Instagram","YouTube","GitHub","Figma Community","Medium"],chapters=["Project overview","Problem statement","Project goals","My role and responsibilities","Duration and tools","User research","Research findings","User personas","Empathy mapping","User journey mapping","How might we?","Information architecture","Sitemap and user flows","Sketches and wireframes","Design system","High-fidelity designs","Interactive prototype","Usability testing and improvements","Final solution","Learnings and future improvements"],starter=[{"kind":"folder","id":"f-daily-ui-challenges","rev":0,"title":"Daily UI Challenges","slug":"daily-ui-challenges","description":"One prompt, one interface at a time.","ready":false,"featured":false,"date":"","fields":{"order":"1"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-mobile-app-ui","rev":0,"title":"Mobile App UI","slug":"mobile-app-ui","description":"Screens and flows for mobile apps.","ready":false,"featured":false,"date":"","fields":{"order":"2"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-website-ui","rev":0,"title":"Website UI","slug":"website-ui","description":"Desktop and responsive web layouts.","ready":false,"featured":false,"date":"","fields":{"order":"3"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-landing-pages","rev":0,"title":"Landing Pages","slug":"landing-pages","description":"Headlines, layouts and calls to action.","ready":false,"featured":false,"date":"","fields":{"order":"4"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-dashboard-designs","rev":0,"title":"Dashboard Designs","slug":"dashboard-designs","description":"Charts, tables and data views.","ready":false,"featured":false,"date":"","fields":{"order":"5"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-redesign-concepts","rev":0,"title":"Redesign Concepts","slug":"redesign-concepts","description":"New approaches to familiar interfaces.","ready":false,"featured":false,"date":"","fields":{"order":"6"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-wireframes","rev":0,"title":"Wireframes","slug":"wireframes","description":"Early sketches and layout ideas.","ready":false,"featured":false,"date":"","fields":{"order":"7"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-typography-experiments","rev":0,"title":"Typography Experiments","slug":"typography-experiments","description":"Type pairings, hierarchy and scale.","ready":false,"featured":false,"date":"","fields":{"order":"8"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-motion-design","rev":0,"title":"Motion Design","slug":"motion-design","description":"Showreels and animation studies.","ready":false,"featured":false,"date":"","fields":{"order":"9"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-microinteractions","rev":0,"title":"Microinteractions","slug":"microinteractions","description":"Small moments of feedback.","ready":false,"featured":false,"date":"","fields":{"order":"10"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-design-systems","rev":0,"title":"Design Systems","slug":"design-systems","description":"Reusable components and styles.","ready":false,"featured":false,"date":"","fields":{"order":"11"},"gallery":[],"links":[],"sections":[]},{"kind":"folder","id":"f-other-creative-experiments","rev":0,"title":"Other Creative Experiments","slug":"other-creative-experiments","description":"Visual ideas and personal explorations.","ready":false,"featured":false,"date":"","fields":{"order":"12"},"gallery":[],"links":[],"sections":[]}]
let all=[],template='',models={"project":{"kind":"project","id":"","rev":0,"title":"","slug":"","description":"","ready":false,"featured":false,"date":"","fields":{},"gallery":[],"links":[],"sections":[{"title":"Project overview","text":"","media":[]},{"title":"Problem statement","text":"","media":[]},{"title":"Project goals","text":"","media":[]},{"title":"My role and responsibilities","text":"","media":[]},{"title":"Duration and tools","text":"","media":[]},{"title":"User research","text":"","media":[]},{"title":"Research findings","text":"","media":[]},{"title":"User personas","text":"","media":[]},{"title":"Empathy mapping","text":"","media":[]},{"title":"User journey mapping","text":"","media":[]},{"title":"How might we?","text":"","media":[]},{"title":"Information architecture","text":"","media":[]},{"title":"Sitemap and user flows","text":"","media":[]},{"title":"Sketches and wireframes","text":"","media":[]},{"title":"Design system","text":"","media":[]},{"title":"High-fidelity designs","text":"","media":[]},{"title":"Interactive prototype","text":"","media":[]},{"title":"Usability testing and improvements","text":"","media":[]},{"title":"Final solution","text":"","media":[]},{"title":"Learnings and future improvements","text":"","media":[]}]},"folder":{"kind":"folder","id":"","rev":0,"title":"","slug":"","description":"","ready":false,"featured":false,"date":"","fields":{},"gallery":[],"links":[],"sections":[]},"work":{"kind":"work","id":"","rev":0,"title":"","slug":"","description":"","ready":false,"featured":false,"date":"","fields":{},"gallery":[],"links":[],"sections":[]}},tab='profile',active
async function api(path,body,raw=false){
 const r=await fetch('https://api.github.com'+path,{method:body?'PUT':'GET',redirect:'error',cache:'no-store',credentials:'omit',headers:{Authorization:'Bearer '+token,Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json',...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined})
 if(!r.ok)throw Error(r.status===409?'The website changed. Download a backup and sign in again before editing.':r.status===401?'Token expired or invalid. Check your GitHub token.':r.status===403||r.status===404?'Check repository access and Contents read and write permission.':'GitHub request failed ('+r.status+'). Please retry.')
 return raw?r.text():r.json()
}
function openDb(){return new Promise((ok,no)=>{let r=indexedDB.open('ym-drafts',1);r.onupgradeneeded=()=>r.result.createObjectStore('snapshots');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
let slot='latest';function snapshot(value){return new Promise((ok,no)=>{let tx=db.transaction('snapshots',value?'readwrite':'readonly'),s=tx.objectStore('snapshots'),r=value?s.put(value,slot):s.get(slot);tx.oncomplete=()=>ok(r.result);tx.onabort=()=>no(tx.error)})}
async function saveLocal(){
 const iv=crypto.getRandomValues(new Uint8Array(12)),plain=JSON.stringify({base,all}),bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,encoder.encode(plain))
 await snapshot({iv,bytes});dirty=JSON.stringify({base,all})!==plain
 note(dirty?'New edits still need saving.':'Draft saved on this browser. Download a backup before changing tokens.')
}
function prepare(entries){
 const p=entries.find(x=>x.kind==='profile')
 if(!p)throw Error('Missing profile.')
 for(const name of networks)if(!p.links.some(l=>l.name===name))p.links.push({name,url:''})
 for(const f of starter)if(!entries.some(x=>x.id===f.id||x.kind==='folder'&&x.slug===f.slug))entries.push(structuredClone(f))
 for(const e of entries.filter(x=>x.kind==='project'))for(const [i,title] of chapters.entries())if(!e.sections.some(s=>s.title===title))e.sections.splice(i,0,{title,text:'',media:[]})
 return entries
}
function parse(html){
 const tag='<script id=data type=application/json>',start=html.indexOf(tag)+tag.length,end=html.indexOf('</script>',start)
 if(start<tag.length||end<start)throw Error('Unexpected portfolio format. Publishing is disabled.')
 template=html.slice(0,start)+'DATAHERE'+html.slice(end)
 return prepare(JSON.parse(html.slice(start,end)))
}
$('auth').onsubmit=async ev=>{
 ev.preventDefault();if(window.self!==window.top)return
 const value=$('secret').value.trim();$('secret').value='';await openOwner(value)
}
async function openOwner(value,oauth=false){
 token=value;$('unlock').disabled=true;$('err').textContent='Verifying ownership…'
 try{
 if(!oauth&&!/^github_pat_[A-Za-z0-9_]+$/.test(token))throw Error('Use a fine-grained token for this repository.')
 const owner=await api('/user')
 if(owner.id!==368110556)throw Error('Only the portfolio owner can open this dashboard.')
 const repo=await api(apiRoot)
 if(repo.owner.id!==owner.id||!repo.permissions?.push)throw Error('Owner write access required.')
 const meta=await api(filePath+'?ref=main');base=meta.sha
 all=parse(await api(apiRoot+'/git/blobs/'+base,undefined,true))
 key=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',encoder.encode('ym-draft-v1:'+token)),'AES-GCM',false,['encrypt','decrypt'])
 db=await openDb();slot=oauth?'github-drafts':'latest'
 if(oauth){
 let localKey=await new Promise((ok,no)=>{const t=db.transaction('snapshots'),r=t.objectStore('snapshots').get('github-key');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})
 if(!localKey){
 localKey=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 await new Promise((ok,no)=>{const t=db.transaction('snapshots','readwrite');t.objectStore('snapshots').add(localKey,'github-key');t.oncomplete=()=>ok();t.onabort=()=>no(t.error)})
 }
 key=localKey
 }
 if($('quick'))$('quick').hidden=oauth
 let saved=await snapshot(),msg='Loaded the current portfolio from GitHub.'
 if(saved){try{let old=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:saved.iv},key,saved.bytes)))
 if(old.base===base){all=old.all;msg='Your saved browser draft is open.'}
 else if(confirm('GitHub changed since your last save. Open the older local draft for review? Publishing it will replace the current site.')){all=old.all;msg='Older draft loaded. Check your preview before publishing.'}
 }catch{msg='A different token protected your previous draft. Restore a backup before saving a new draft.'}}
 try{refreshHello()}catch{};show('profile');$('login').hidden=true;$('desk').hidden=false;note(msg)
 }catch(e){token='';$('err').textContent=e.message}finally{$('unlock').disabled=false}
}
function bytes64(text){const bytes=encoder.encode(text);let s='';for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));return btoa(s)}
async function publishSite(){
 let done=false
 try{
 const html=build()
 if(!confirm('Publish the visitor preview to GitHub? Included files, profile details and documents will be public and remain in Git history.'))return
 $('publish').disabled=true;note('Sending the visitor version to GitHub…')
 const next=await api(filePath,{branch:'main',sha:base,message:'Update portfolio from owner dashboard',content:bytes64(html)})
 base=next.content.sha;done=true
 await saveLocal();note('Published to GitHub. Pages may take a few minutes to update.')
 }catch(e){note(done?'Published, but local save failed. Download a backup.':e.message)}finally{$('publish').disabled=false}
}
const vault='ym.platform.v1',random=n=>crypto.getRandomValues(new Uint8Array(n))
function refreshHello(){
 const enrolled=!!localStorage.getItem(vault)
 $('hello').hidden=!enrolled
 $('forget').hidden=!enrolled
 $('enroll').hidden=enrolled||!token.startsWith('github_pat_')
}
async function platformKey(record){
 const assertion=await navigator.credentials.get({publicKey:{challenge:random(32),userVerification:'required',allowCredentials:[{id:new Uint8Array(record.id),type:'public-key',transports:['internal']}],extensions:{prf:{eval:{first:new Uint8Array(record.salt)}}},timeout:90000}})
 const result=assertion?.getClientExtensionResults()?.prf?.results?.first
 if(!result)throw Error('This passkey does not support PRF encryption. Use Windows Hello through Chrome Password Manager instead.')
 return crypto.subtle.importKey('raw',result,'AES-GCM',false,['encrypt','decrypt'])
}
function explain(e){
 return e.name==='NotAllowedError'?'Verification was cancelled or unavailable. You can still use the token field.':e.name==='OperationError'?'Unlock failed. Sign in with your token to reset quick access.':e.message
}
$('enroll').onclick=async()=>{
 if(!token.startsWith('github_pat_'))return
 $('enroll').disabled=true
 try{
 if(!window.PublicKeyCredential||!await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())throw Error('No compatible device authenticator found. Try Windows Hello through Chrome Password Manager.')
 const credential=await navigator.credentials.create({publicKey:{rp:{name:'YM Portfolio'},user:{id:random(32),name:'yogesh01manjhi-lang',displayName:'Yogesh Manjhi'},challenge:random(32),pubKeyCredParams:[-7,-257].map(alg=>({alg,type:'public-key'})),authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'},extensions:{prf:{}},timeout:90000}})
 if(!credential?.getClientExtensionResults()?.prf?.enabled)throw Error('This passkey lacks PRF support. No token was saved. Use Windows Hello through Chrome Password Manager instead.')
 const record={id:Array.from(new Uint8Array(credential.rawId)),salt:Array.from(random(32)),iv:Array.from(random(12))}
 note('Confirm your passkey once more to encrypt your token.')
 const wrapping=await platformKey(record)
 record.cipher=Array.from(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:new Uint8Array(record.iv)},wrapping,encoder.encode(token))))
 localStorage.setItem(vault,JSON.stringify(record));refreshHello();note('Quick unlock is ready in this browser. Keep your original token for recovery.')
 }catch(e){note(explain(e))}finally{$('enroll').disabled=false}
}
$('forget').onclick=()=>{
 if(!confirm('Remove the encrypted token from this browser? Keep your original token for drafts.'))return
 localStorage.removeItem(vault);refreshHello();note('Quick unlock removed. You can delete the passkey separately in your device settings.')
}
$('hello').onclick=async()=>{
 $('hello').disabled=true
 try{
 const record=JSON.parse(localStorage.getItem(vault)),wrapping=await platformKey(record)
 const secret=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(record.iv)},wrapping,new Uint8Array(record.cipher)))
 await openOwner(secret)
 }catch(e){$('err').textContent=explain(e)}finally{$('hello').disabled=false}
}
try{refreshHello()}catch{}
const client='Iv23liuDUudPi8vXtffT',exchange='https://ym-portfolio-login.yogesh01manjhi.workers.dev/exchange',callback='https://yogesh01manjhi-lang.github.io/admin/'
const url64=a=>btoa(String.fromCharCode(...a)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
if($('github'))$('github').onclick=async()=>{
 try{
 const verifier=url64(random(32)),state=url64(random(32)),challenge=url64(new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(verifier))))
 sessionStorage.setItem('ym.oauth',JSON.stringify({verifier,state,time:Date.now()}))
 location.assign('https://github.com/login/oauth/authorize?'+new URLSearchParams({client_id:client,redirect_uri:callback,state,code_challenge:challenge,code_challenge_method:'S256',allow_signup:'false',login:'yogesh01manjhi-lang'}))
 }catch{$('err').textContent='Allow session storage to use GitHub sign-in.'}
}
async function receive(){
 const params=new URLSearchParams(location.search)
 if(!params.has('code')&&!params.has('error'))return
 history.replaceState(null,'','/admin/')
 try{
 const request=JSON.parse(sessionStorage.getItem('ym.oauth'))
 sessionStorage.removeItem('ym.oauth')
 if(!request||request.state!==params.get('state')||Date.now()-request.time>600000||!params.get('code'))throw Error('Sign-in cancelled or expired. Try again.')
 $('err').textContent='Checking GitHub sign-in…'
 const r=await fetch(exchange,{method:'POST',credentials:'omit',redirect:'error',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:params.get('code'),verifier:request.verifier})})
 if(!r.ok){
 const {reason}=await r.json().catch(()=>({}))
 const msgs={owner:'Only the portfolio owner can sign in.',configuration:'Cloudflare is missing the GitHub app secret.',incorrect_client_credentials:'GitHub rejected the app credentials. Check the Cloudflare client secret.',identity:'GitHub could not return your identity.',input:'Invalid sign-in response.',bad_verification_code:'GitHub login expired. Please try again.',exchange:'GitHub declined the authorization exchange.',upstream:'GitHub authorization service is unavailable.',redirect_uri_mismatch:'The registered callback differs from the login URL.',incorrect_code_verifier:'The verification challenge failed.'}
 throw Error(msgs[reason]||'GitHub sign-in failed (HTTP '+r.status+').')
 }
 const result=await r.json()
 if(!result.token)throw Error('Missing GitHub authorization.')
 await openOwner(result.token,true)
 }catch(e){$('err').textContent=e.message}
}
receive()
const tabs=document.getElementById('tabs');const names={profile:'Profile & pages',project:'Projects',folder:'Practice folders',work:'Practice works'},el=(tag,parent,text)=>{let n=document.createElement(tag);if(parent)parent.append(n);if(text)n.textContent=text;return n},button=(p,t,fn)=>{let b=el('button',p,t);b.onclick=fn;return b},main=document.querySelector('main'),folders=()=>all.filter(x=>x.kind==='folder')
function field(parent,o,k,label=k,choices){let l=el('label',parent,label.replace(/([A-Z])/g,' $1')),bool=typeof o[k]==='boolean',a=el(choices?'select':bool||['slug','date','number','order','url','email'].includes(k)?'input':'textarea',l);if(choices)for(let [v,t]of choices)a.add(new Option(t,v));if(bool){a.type='checkbox';a.checked=o[k]}else{if(k==='date')a.type='date';a.value=o[k]||''}a.oninput=()=>o[k]=bool?a.checked:a.value.trimEnd() }
function upload(parent,o,k,label,type='image/*'){let box=el('details',parent);el('summary',box,label+(o[k]?' • '+o[k].name:''));if(o[k]){if(o[k].type.startsWith('image')){el('img',box).src=o[k].src;field(box,o[k],'alt','Image description')}button(box,'Remove',()=>{if(Array.isArray(o))o.splice(k,1);else delete o[k];edit(active)})}let i=el('input',box);i.type='file';i.accept=type;i.onchange=()=>{let file=i.files[0];if(!file)return;if(!file.type.match(type==='application/pdf'?/^application\/pdf$/:type==='image/*'?/^image\/(png|jpeg|webp|avif|gif)$/:/^(image\/(png|jpeg|webp|avif|gif)|video\/(webm|mp4))$/))return alert('Unsupported format. Use a web image, MP4, WebM or PDF as appropriate.');let r=new FileReader;r.onload=()=>{o[k]={src:r.result,name:file.name,type:file.type,alt:active.title};edit(active)};r.readAsDataURL(file)}}
function gallery(box,arr){for(let i=0;i<=arr.length;i++)upload(box,arr,i,arr[i]?'Media '+(i+1):'Add image or video','image/*,video/*')}
function show(t){tab=t;main.replaceChildren();tabs.replaceChildren();for(let k in names){let b=button(tabs,names[k],()=>show(k));if(k===t)b.className='go'}if(t==='project')el('p',main,'To publish a case study, fill at least one section, choose Complete and tick the inclusion box.');if(t==='work')el('p',main,'Choose a folder, add your design or a link, then tick the inclusion box.');if(t!=='profile')button(main,'+ New '+t,()=>{let e=structuredClone(models[t]);e.id=crypto.randomUUID();all.push(e);edit(e)});for(let e of all.filter(x=>x.kind===t)){let a=el('article',main);el('strong',a,e.title||'Untitled');el('small',a,t==='profile'?'Home, About, résumé, availability, contact and social links':t==='folder'?all.filter(w=>w.fields.folder===e.id).length+' entries • empty folders are hidden':e.ready?'Marked ready':'Draft');button(a,'Edit',()=>edit(e));if(t==='profile')quick(e,a);if(t!=='profile')button(a,'Delete',()=>{if(all.some(w=>w.fields.folder===e.id))return alert('Move the works first.');if(confirm('Delete this entry?')){all.splice(all.indexOf(e),1);show(t)}})}}
function edit(e){active=e;main.replaceChildren();button(main,'← Done',()=>show(tab));let a=el('article',main),f=e.fields,t=e.kind;field(a,e,'title',t==='profile'?'Full name':'Title');field(a,e,'description');if(t!=='profile')field(a,e,'slug','URL slug (optional)');upload(a,e,'cover',t==='profile'?'Portrait':'Cover')
if(t==='profile'){upload(a,e,'resume','Résumé PDF','application/pdf');upload(a,e,'cv','CV PDF','application/pdf');for(let k of new Set([...Object.keys(f),'certifications','experience','technical skills','languages','email','opportunities']))field(a,f,k)}
if(t==='folder')field(a,f,'order')
if(['project','work'].includes(t)){field(a,e,'ready','Include on the public website');field(a,e,'date');if(t==='project'){field(a,e,'featured');field(a,f,'category','Category',["Mobile App Design","Website Design","Responsive Design","Other Projects"].map(x=>[x,x]));f.category||=["Mobile App Design","Website Design","Responsive Design","Other Projects"][0];for(let k of ['number','role','duration','research'])field(a,f,k);field(a,f,'status','Status',[['','Draft'],['In progress','In progress'],['Planned','Planned'],['Complete','Complete']])}else{field(a,f,'folder','Folder',[['','Select folder'],...folders().map(x=>[x.id,x.title])]);field(a,f,'objective');field(a,f,'learning')}
for(let k of ['tools','prototype','projectUrl','video'])field(a,f,k);gallery(a,e.gallery)}
for(let s of e.sections){let d=el('details',a);el('summary',d,s.title);field(d,s,'title');field(d,s,'text');if(t==='project')gallery(d,s.media)}
if(t!=='folder'){el('h3',a,'Links • use https://');for(let l of e.links){let d=el('details',a);el('summary',d,l.name||'New link');field(d,l,'name');field(d,l,'url');button(d,'Remove',()=>{e.links.splice(e.links.indexOf(l),1);edit(e)})}button(a,'+ Link',()=>{e.links.push({name:'',url:''});edit(e)})}
button(main,'Done',()=>show(tab));scrollTo(0,0)}
function download(name,s){let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([s],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function save(){download('YM-backup.json',JSON.stringify(all))}
async function restore(i){try{let x=JSON.parse(await i.files[0].text());if(!Array.isArray(x)||!x.some(e=>e.kind==='profile'))throw Error();if(confirm('Replace the current session with this backup?')){all=x;show('profile')}}catch{alert('Choose a valid editor backup.')}}
// Keep project links at the top of every case study, including future projects.
function placeProjectActions(html){
 const start=html.indexOf('function detail(e){'),end=html.indexOf('\nfunction render()',start);
 if(start<0||end<0)throw Error('The project template changed. Publishing stopped to protect your content.');
 let detail=html.slice(start,end);
 if(detail.includes('ym-project-actions-v3'))return html;
 const versions=[["+(pr?'<div class=\"project-actions ym-project-actions-v2\" style=\"display:flex;flex-wrap:wrap;gap:12px;margin:18px 0\">'+ext(a.prototype,'Figma prototype')+ext(a.projectUrl,'View project')+map(e.links,l=>ext(l.url,l.name))+'</div>':'')+'<br>'+ (e.cover?media(e.cover):'')","+(pr?'':ext(a.prototype,'Figma prototype'))+ext(a.video,'Watch video')+(pr?'':ext(a.projectUrl,'View project')+map(e.links,l=>ext(l.url,l.name)))"],["+(pr?'<div class=\"project-actions\" style=\"display:flex;flex-wrap:wrap;gap:12px;margin:18px 0\">'+(ext(a.projectUrl,'View case study')||(e.sections.length?'<button class=\"btn\" onclick=\"document.getElementById(\\'s0\\').scrollIntoView()\">View case study ↗</button>':''))+ext(a.prototype,'Prototype')+'</div>':'')+'<br>'+ (e.cover?media(e.cover):'')","+(pr?'':ext(a.prototype,'Figma prototype'))+ext(a.video,'Watch video')+(pr?'':ext(a.projectUrl,'View project'))+map(e.links,l=>ext(l.url,l.name))"],["+'<br>'+ (e.cover?media(e.cover):'')","+ext(a.prototype,'Figma prototype')+ext(a.video,'Watch video')+ext(a.projectUrl,'View project')+map(e.links,l=>ext(l.url,l.name))"]];
 const newHeader="+'<br>'+ (e.cover?media(e.cover):'')+(pr?'<div class=\"project-actions ym-project-actions-v3\" style=\"display:flex;flex-wrap:wrap;gap:12px;margin:18px 0\">'+ext(a.prototype,'Figma prototype')+ext(a.projectUrl,'View project')+map(e.links,l=>ext(l.url,l.name))+'</div>':'')",newFooter="+(pr?'':ext(a.prototype,'Figma prototype'))+ext(a.video,'Watch video')+(pr?'':ext(a.projectUrl,'View project')+map(e.links,l=>ext(l.url,l.name)))";
 const match=versions.find(([header,footer])=>detail.includes(header)&&detail.includes(footer));
 if(!match)throw Error('The project template changed. Publishing stopped to protect your content.');
 detail=detail.replace(match[0],()=>newHeader).replace(match[1],()=>newFooter);
 return html.slice(0,start)+detail+html.slice(end);
}
function build(){validate();
let data=structuredClone(all),used=new Set(),valid=u=>{try{return /^https?:\/\//i.test(u)&&new URL(u).hostname.includes('.')}catch{return false}}
for(let e of data){e.slug=(e.slug||e.title||e.id).toLowerCase().replace(/[^a-z0-9-]+/g,'-');e.links=e.links.filter(l=>l.name.trim()&&valid(l.url));e.sections=e.sections.filter(s=>s.text.trim()||s.media.length);if(!/^\S+@[^@ ]+\.\S+$/.test(e.fields.email||''))delete e.fields.email}
let live=data.filter(e=>e.ready&&e.title.trim()&&(e.kind==='project'?e.fields.status==='Complete'&&e.sections.length:e.kind==='work'&&folders().some(d=>d.id===e.fields.folder&&d.title.trim())&&(e.cover||e.gallery.length||valid(e.fields.video)||valid(e.fields.projectUrl)||valid(e.fields.prototype)||e.links.length)))
let out=data.filter(e=>e.kind==='profile'||live.includes(e)||e.kind==='folder'&&live.some(w=>w.fields.folder===e.id)).sort((a,b)=>b.date.localeCompare(a.date))
for(let e of out){let key=e.kind+'/'+e.slug;if(used.has(key))throw Error('Duplicate URL slug '+key);used.add(key)}
const rendered=placeProjectActions(template.replace('DATAHERE',()=>JSON.stringify(out).replaceAll('<','\\u003c')))
// Keep case study media comfortable to read, preserving its aspect ratio and zoom.
const imageStyles=`<style id="ym-case-study-image-sizing">
section[id^="s"] .zoom:has(> img){
 display:block!important;width:fit-content!important;max-width:min(100%,640px)!important;margin-inline:auto!important;
}
section[id^="s"] .zoom > img{
 display:block!important;width:auto!important;height:auto!important;max-width:100%!important;max-height:460px!important;object-fit:contain!important;margin-inline:auto!important;
}
@media (max-width:600px){
 section[id^="s"] .zoom > img{max-height:62vh!important}
}
</style>`
return rendered.includes('id="ym-case-study-image-sizing"')?rendered.replace(/<style id="ym-case-study-image-sizing">[\s\S]*?<\/style>/,()=>imageStyles):rendered.replace(/<\/head>/i,()=>imageStyles+'</head>')}
function validate(){
 for(const e of all){
 if(e.kind!=='profile'&&e.ready&&!e.slug)e.slug=e.title.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 for(const a of [e.cover,e.resume,e.cv,...e.gallery,...e.sections.flatMap(s=>s.media)].filter(Boolean))if(!/^data:(image\/(png|jpeg|webp|gif|avif)|video\/(mp4|webm)|application\/pdf);base64,[a-z0-9+/=]+$/i.test(a.src))throw Error('Use a PNG, JPEG, WebP, GIF, AVIF, MP4, WebM or PDF file.')
 if(e.kind==='work'&&e.ready&&(!e.title.trim()||!folders().some(x=>x.id===e.fields.folder&&x.title.trim())||!(e.cover||e.gallery.length||[e.fields.video,e.fields.projectUrl,e.fields.prototype,...e.links.map(x=>x.url)].some(u=>/^https?:\/\//.test(u)))))throw Error('A selected work needs a title, folder and media or a link.')
 if(e.kind==='project'&&e.ready&&(!e.title.trim()||e.fields.status!=='Complete'||!e.sections.some(s=>s.text.trim()||s.media.length)))throw Error('A selected project needs a title, Complete status and one filled section.')
 }
}
function quick(p,a){
 for(let [title,label] of [['Photo','Portrait'],['Résumé PDF','Résumé PDF'],['CV PDF','CV PDF'],['Social links','Links'],['Contact','email']])button(a,title,()=>{edit(p);const target=[...main.querySelectorAll('summary,h3,label')].find(x=>x.textContent.startsWith(label));if(target){if(target.tagName==='SUMMARY')target.parentNode.open=true;target.scrollIntoView({block:'center'})}})
}
function preview(){
 try{
 if(previewUrl)URL.revokeObjectURL(previewUrl)
 previewUrl=URL.createObjectURL(new Blob([build()],{type:'text/html'}))
 document.querySelector('iframe').src=previewUrl;document.querySelector('dialog').showModal()
 }catch(e){note(e.message)}
}
$('close').onclick=()=>document.querySelector('dialog').close()
$('preview').onclick=preview
$('publish').onclick=publishSite
$('draft').onclick=()=>saveLocal().catch(()=>note('Browser save failed. Download a backup.'))
$('backup').onclick=save
$('import').onchange=async e=>{await restore(e.target);dirty=true;e.target.value=''}
$('export').onclick=()=>{try{download('index.html',build())}catch(e){note(e.message)}}
function flag(){dirty=true;note('Unsaved changes. Save a draft or publish.')}
document.querySelector('main').addEventListener('input',flag)
document.querySelector('main').addEventListener('click',e=>{if(e.target.matches('button')&&/^(Delete|Remove|\+)/.test(e.target.textContent))flag()})
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=true}}
$('logout').onclick=()=>{if(dirty&&!confirm('Discard unsaved edits and sign out?'))return;dirty=false;token='';key=null;all=[];location.reload()}
window.addEventListener('pagehide',()=>{token='';key=null;document.body.hidden=true})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
})()
