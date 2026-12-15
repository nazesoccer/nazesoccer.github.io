import {makeMidfieldPortraits, makePortrait} from './portraits.js?v=20261215allpeople';
import {makeJapanCounter, makeTacticBoard} from './japan-counter.js?v=20261213pair';
import {boards} from '../data/tactic-boards.js?v=20261213pair';
import {selectEdition, normalizeSearch} from '../locales/editions.js?v=20261213pair';
const {locale, copy, graph: {types,nodes,edges,people}}=selectEdition(document.documentElement.lang);
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const svg=(tag,obj={})=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(obj))e.setAttribute(k,v);return e};
const surface=$('surface'),scene=$('scene'), detail=$('detail'),query=$('query');
const tacticStage=$('tactic-stage'), split=detail.closest('.split'), wideTactics=matchMedia('(min-width:941px)');
let activeBoard=null, boardSpot=null, boardJump=null;
const narrow=matchMedia('(max-width:760px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const data=new Map(nodes.map(n=>[n.id,n]));
const norm=s=>normalizeSearch(s,locale);
const key=s=>norm(s).trim().replace(/\s+/g,' ');
const peopleByAlias=new Map(people.flatMap(p=>[p.name,...p.aliases].map(name=>[key(name),p])));
const relatedByPerson=new Map(people.map(p=>[p.id,new Set([p.anchor,...p.related])]));
const japanNodes=nodes.filter(n=>n.region==='japan');
const allowedRegion=n=>region==='all'||n.region===region;
const found=n=>{
 const name=key(query.value), person=peopleByAlias.get(name);
 const text=norm([n.title,n.aliases,n.year,types[n.type]].join(' '));
 return allowedRegion(n)&&(category==='all'||category===n.type)&&(person?relatedByPerson.get(person.id).has(n.id):name.split(' ').every(w=>text.includes(w)));
};
let category='all', region='all', selected=null, k=1, left=0, top=0, gesture=null, suppress=0, returnOrigin=null;
const requestedPerson=people.find(p=>p.id===new URLSearchParams(location.search).get('person'));
if(requestedPerson)query.value=requestedPerson.name;
const bounds={w:960,h:510};
const mobileFixed=new Map([
 ['barcelona',[78,74]],['la-masia',[241,101]],['messi',[78,177]],['guardiola',[241,198]],
 ['midfield',[78,280]],['false-nine',[241,291]],['bernabeu-2009',[78,377]],['rome-2009',[241,397]],
 ['six-trophies',[78,476]],['wembley-2011',[241,487]],['pep-era',[78,567]],
 ['miyazawa',[238,647]],['japan-spain-2023',[78,657]],['japan-mid-block',[160,750]],['spain-beats-press-2024',[160,827]],
]);
const japanMobileFixed=new Map([
 ['miyazawa',[88,117]],['japan-spain-2023',[233,219]],['japan-mid-block',[88,321]],['spain-beats-press-2024',[233,407]],
]);
const japanDesktopFixed=new Map([
 ['miyazawa',[185,190]],['japan-spain-2023',[485,190]],['japan-mid-block',[785,190]],['spain-beats-press-2024',[850,284]],
]);
function expandPositions(fixed, group, grid) {
 const result=new Map(fixed);
 let extra=0;
 for(const {id} of group)if(!result.has(id))result.set(id,grid(extra++));
 return result;
}
const mobile=expandPositions(mobileFixed,nodes,i=>[i%2===0?82:238,914+Math.floor(i/2)*86]);
const japanMobile=expandPositions(japanMobileFixed,japanNodes,i=>[i%2===0?88:233,495+Math.floor(i/2)*90]);
const japanDesktop=expandPositions(japanDesktopFixed,japanNodes,i=>[[185,485,785][i%3],365+Math.floor(i/3)*87]);
const coordMap=()=>region==='japan'
 ? (narrow.matches?japanMobile:japanDesktop)
 : (narrow.matches?mobile:null);
const coords=n=>coordMap()?.get(n.id)??(narrow.matches?mobile.get(n.id):[n.x,n.y]);
const dims=()=>({w:surface.clientWidth,h:surface.clientHeight});
const base=()=>{const {w,h}=dims();return Math.min(w/bounds.w,h/bounds.h)};
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
function camera(animate=false){scene.style.transition=animate&&!reduced.matches?'transform 230ms ease-out':'none';scene.style.transform='translate('+left+'px,'+top+'px) scale('+k+')';}
function fit(){const {w,h}=dims();k=base();left=(w-k*bounds.w)/2;top=(h-k*bounds.h)/2;camera();} 
function center(n){const {w,h}=dims();k=clamp(Math.max(base(),narrow.matches?.93:.94),base(),2.9);const [x,y]=coords(n);left=w/2-x*k;top=h/2-y*k;camera(true)}
function screen(x,y){const r=surface.getBoundingClientRect();return [x-r.left,y-r.top]}
function at(x,y,next,xw=(x-left)/k,yw=(y-top)/k){k=clamp(next,base(),2.9);left=x-xw*k;top=y-yw*k;camera()}
function zoom(f){const {w,h}=dims();at(w/2,h/2,k*f)}
const pitch=svg('svg',{viewBox:'0 0 960 390',class:'pitch','aria-hidden':'true'});
const bg=svg('g',{fill:'none',stroke:'#95c2a4',opacity:'.34'});
bg.append(svg('rect',{x:14,y:33,width:932,height:330,rx:8}),svg('path',{d:'M480 33V363M14 129h114v138H14m932-138H832v138h114'}),svg('circle',{cx:480,cy:198,r:66}));pitch.append(bg);
const bands=[];
for(const [x,label] of [36,279,576,806].map((x,i)=>[x,copy.timeline[i]])){
 const t=svg('text',{x,y:26,fill:'#d9eddd','font-size':15,'font-weight':700});t.textContent=label;pitch.append(t);bands.push(t);
}
const japanBand=svg('text',{x:35,y:401,fill:'#d9eddd','font-size':15,'font-weight':700});
japanBand.textContent=copy.japanTimeline;
const divider=svg('path',{d:'M26 380H934',stroke:'#95c2a4','stroke-dasharray':'6 6',opacity:'.65'});
pitch.append(divider,japanBand);
const lines=edges.map(([a,b])=>{const x=data.get(a),y=data.get(b);const line=svg('line',{x1:x.x,y1:x.y,x2:y.x,y2:y.y,stroke:'#b7d5bf','stroke-width':'1.5'});pitch.append(line);return line});
scene.append(pitch);
const cards=new Map(nodes.map(n=>{const b=el('button',null,'dot');b.type='button';b.dataset.type=n.type;b.dataset.id=n.id;b.style.left=n.x+'px';b.style.top=n.y+'px';b.append(el('small',n.year),el('span',n.title));b.onclick=()=>{if(performance.now()>suppress)openNode(n.id,true,b)};b.onfocus=()=>{if(b.matches(':focus-visible')){const r=b.getBoundingClientRect(),s=surface.getBoundingClientRect(); surface.scrollTop=0;surface.scrollLeft=0;if(r.left<s.left||r.right>s.right||r.top<s.top||r.bottom>s.bottom)center(n)}};scene.append(b);return [n.id,b]}));
const chipButtons=new Map(Object.entries({all:copy.all,...types}).map(([id,name])=>{const b=el('button',name);b.type='button';b.onclick=()=>{category=id;updateFilters()};$('categories').append(b);return [id,b]}));
const regionButtons=new Map(Object.entries(copy.regions).map(([id,name])=>{const b=el('button',name);b.type='button';b.onclick=()=>{region=id;updateFilters(true)};$('regions').append(b);return [id,b]}));
function render(){
 const visible=nodes.filter(found);const ids=new Set(visible.map(n=>n.id));
 for(const [id,b] of chipButtons)b.setAttribute('aria-pressed',String(id===category));
 for(const [id,b] of regionButtons)b.setAttribute('aria-pressed',String(id===region));
 for(const [id,b] of cards){b.hidden=!ids.has(id);b.setAttribute('aria-pressed',String(id===selected))}
 for(const [i,e] of edges.entries()){const [a,b]=e;const focus=a===selected||b===selected;lines[i].style.display=(ids.has(a)&&ids.has(b))?'':'none';lines[i].setAttribute('stroke',focus?'#e4fc84':'#b7d5bf');lines[i].setAttribute('stroke-width',focus?'3':'1.5');lines[i].setAttribute('opacity',selected&&!focus?'.52':'1');}
 $('result').textContent=copy.results(visible.length,nodes.filter(allowedRegion).length);
 $('clear').hidden=!query.value;
 $('node-list').replaceChildren(...visible.map(n=>{const li=el('li'),a=el('a',n.title);a.href='#node='+n.id;a.dataset.id=n.id;a.onclick=e=>{e.preventDefault();openNode(n.id,true,a)};li.append(a);return li}));
}
function placeTacticBoard(){
 const move=Boolean(activeBoard)&&wideTactics.matches;
 tacticStage.hidden=!move;
 if(!activeBoard)return;
 boardJump.hidden=!move;
 if(move){
  if(activeBoard.parentNode!==tacticStage)tacticStage.append(activeBoard);
 }else if(activeBoard.parentNode!==detail)boardSpot.after(activeBoard);
}
wideTactics.addEventListener('change',placeTacticBoard);
function display(){
 activeBoard?.stopCounter();
 activeBoard?.remove();
 activeBoard=boardSpot=boardJump=null;
 split.classList.remove('has-tactic');
 tacticStage.hidden=true;
 const n=data.get(selected);
 if(!n){detail.replaceChildren(el('div',copy.introLabel,'kicker'),el('h2',copy.introTitle),el('p',copy.introBody));return;}
 detail.replaceChildren(el('div',n.year+' ｜ '+types[n.type],'kicker'),el('h2',n.title),el('p',n.intro,'intro'),el('p',n.text));
 if(n.id==='midfield')detail.append(makeMidfieldPortraits());
 else{
  const person=people.find(({anchor})=>anchor===n.id);
  const portrait=person&&makePortrait(person.id);
  if(portrait)detail.append(portrait,el('p','人物をイメージしたオリジナルイラストです。','portrait-disclaimer'));
 }
 activeBoard=n.id==='japan-mid-block'?makeJapanCounter():Object.hasOwn(boards,n.id)?makeTacticBoard(boards[n.id]):null;
 if(activeBoard){
  split.classList.add('has-tactic');
  activeBoard.tabIndex=-1;
  boardSpot=document.createComment('inline tactical board');
  boardJump=el('button','動く図を見る ↓','return tactic-jump');
  boardJump.type='button';
  boardJump.onclick=()=>{activeBoard.focus({preventScroll:true});activeBoard.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});};
  detail.append(boardJump,boardSpot);
  placeTacticBoard();
 }
 if(n.analysis?.length){
  const context=el('section',null,'tactic-context');
  context.append(el('h3',n.analysisTitle));
  for(const [heading,body] of n.analysis){
   const paragraph=el('p');
   paragraph.append(el('strong',heading+'。'),document.createTextNode(body));
   context.append(paragraph);
  }
  detail.append(context);
 }
 const rel=el('div',null,'related');for(const [a,b,label] of edges){if(a!==n.id&&b!==n.id)continue;const x=data.get(a===n.id?b:a);const btn=el('button',x.title);btn.type='button';btn.append(el('small',label));btn.onclick=()=>openNode(x.id,true,btn);rel.append(btn)}
 detail.append(el('h3',copy.related),rel,el('h3',copy.sources));
 const list=el('ul',null,'sources');for(const [href,label]of n.sources){const li=el('li'),a=el('a',label);a.href=href;li.append(a);list.append(li)}detail.append(list);
 const back=el('button',copy.back,'return');back.type='button';back.onclick=()=>{const origin=returnOrigin;const listLink=origin?.list&&$('index').open?[...$('node-list').querySelectorAll('a')].find(a=>a.dataset.id===origin.id):null;const dot=cards.get(origin?.id??n.id);const target=listLink||(dot&&!dot.hidden?dot:query);target.focus({preventScroll:true});target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'nearest'});};detail.append(back);
}
function openNode(id,user=false,trigger=null){
 const n=data.get(id);if(!n)return;
 if(!allowedRegion(n))region='all';
 if(!found(n)){query.value='';category='all'}
 selected=id;if(trigger&&!detail.contains(trigger))returnOrigin={id,list:trigger.closest('#node-list')!==null};else if(!trigger)returnOrigin=null;
 if(user&&location.hash!=='#node='+id)history.pushState(null,'','#node='+id);
 render();display();layout();
 if(user){detail.focus({preventScroll:true});if(narrow.matches)detail.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'})}
}
function fromHash(){const hit=location.hash.match(/^#node=([\w-]+)$/);if(hit&&data.has(hit[1]))openNode(hit[1],false);else{selected=null;render();display();layout()}}
window.addEventListener('hashchange',fromHash);
document.querySelector('.hero .primary').addEventListener('click',e=>{e.preventDefault();openNode('false-nine',true);if(!narrow.matches)$('map').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});});
const points=new Map();
function setGesture(){const p=[...points.values()];
 if(p.length===2){const [a,b]=p,x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;gesture={x,y,wx:(x-left)/k,wy:(y-top)/k,k,d:Math.hypot(a[0]-b[0],a[1]-b[1])||1};}
 else if(p.length===1)gesture={x:p[0][0],y:p[0][1],l:left,t:top};else gesture=null;
}
surface.addEventListener('pointerdown',e=>{if(e.button!==0)return;points.set(e.pointerId,screen(e.clientX,e.clientY));setGesture();});
surface.addEventListener('pointermove',e=>{if(!points.has(e.pointerId)||!gesture)return;
 const p=screen(e.clientX,e.clientY);points.set(e.pointerId,p);
 if(points.size===2){const [a,b]=points.values();at((a[0]+b[0])/2,(a[1]+b[1])/2,gesture.k*Math.hypot(a[0]-b[0],a[1]-b[1])/gesture.d,gesture.wx,gesture.wy);suppress=performance.now()+500;}
 else if(points.size===1&&Math.hypot(p[0]-gesture.x,p[1]-gesture.y)>4){surface.classList.add('drag');left=gesture.l+p[0]-gesture.x;top=gesture.t+p[1]-gesture.y;camera();suppress=performance.now()+500;}
});
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,e=>{if(points.delete(e.pointerId)){setGesture();surface.classList.remove('drag')}});
surface.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const [x,y]=screen(e.clientX,e.clientY);at(x,y,k*Math.exp(clamp(-e.deltaY*.012,-.6,.6)))},{passive:false});
let safari=null;
surface.addEventListener('gesturestart',e=>{e.preventDefault();const [x,y]=screen(e.clientX,e.clientY);safari={k,wx:(x-left)/k,wy:(y-top)/k}},{passive:false});
surface.addEventListener('gesturechange',e=>{e.preventDefault();if(points.size<2&&safari){const [x,y]=screen(e.clientX,e.clientY);at(x,y,safari.k*e.scale,safari.wx,safari.wy)}},{passive:false});
surface.addEventListener('gestureend',e=>{e.preventDefault();safari=null},{passive:false});
function updateFilters(hideOtherRegion=false){if(hideOtherRegion&&selected&&!allowedRegion(data.get(selected))){selected=null;display()}render();layout(false);const visible=nodes.filter(found);if(query.value.trim()&&visible.length===1)center(visible[0]);}
function updateSearch(){const u=new URL(location.href);if(u.searchParams.has('person')){u.searchParams.delete('person');history.replaceState(null,'',u)}updateFilters()}
query.addEventListener('input',e=>{if(!e.isComposing)updateSearch()});query.addEventListener('compositionend',updateSearch);
$('clear').onclick=()=>{query.value='';updateSearch();query.focus()};query.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing&&query.value){e.preventDefault();$('clear').click()}});
$('zoom-in').onclick=()=>zoom(1.24);$('zoom-out').onclick=()=>zoom(1/1.24);$('reset-view').onclick=fit;
function layout(centerSelection=true){
 const mobile=narrow.matches, onlyJapan=region==='japan';
 const visibleGroup=onlyJapan?japanNodes:nodes;
 const minH=mobile?(onlyJapan?480:875):(onlyJapan?390:600);
 const bottom=Math.max(0,...visibleGroup.map(n=>coords(n)[1]))+(mobile?52:50);
 Object.assign(bounds,{w:mobile?320:960,h:Math.max(minH,bottom)});
 scene.style.width=bounds.w+'px';scene.style.height=bounds.h+'px';pitch.setAttribute('viewBox','0 0 '+bounds.w+' '+bounds.h);
 bg.setAttribute('transform',mobile?(onlyJapan?'translate(0 3) scale(.3333 1.23)':'translate(0 3) scale(.3333 1.57)'):'');
 for(const t of bands)t.style.display=mobile||onlyJapan?'none':'';
 japanBand.style.display=mobile?'none':'';japanBand.setAttribute('y',onlyJapan?26:401);
 divider.style.display=mobile||onlyJapan?'none':'';
 for(const n of nodes){const [x,y]=coords(n),b=cards.get(n.id);b.style.left=x+'px';b.style.top=y+'px';}
 for(const [i,[a,b]] of edges.entries()){const [x1,y1]=coords(data.get(a)),[x2,y2]=coords(data.get(b));for(const [key,value] of Object.entries({x1,y1,x2,y2}))lines[i].setAttribute(key,value);}
 $('direction').textContent=onlyJapan?copy.japanOrder:copy.worldOrder;
 centerSelection&&selected&&found(data.get(selected))?center(data.get(selected)):fit();
}
narrow.addEventListener('change',()=>layout());
new ResizeObserver(()=>layout()).observe(surface);
layout();fromHash();
