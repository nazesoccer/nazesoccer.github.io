import assert from 'node:assert/strict';
import {bank,setup,shuffle} from '../assets/dojo.mjs';
import {connectAnalytics} from '../assets/ga4.mjs';
class Elem {
 constructor(){this.children=[];this.textContent='';this.attrs={};this.hidden=false;this.events={};this.classList={add:(c)=>this.mark=c};}
 get lastElementChild(){return this.children.at(-1)}
 setAttribute(k,v){this.attrs[k]=v}
 append(...items){this.children.push(...items)}
 replaceChildren(...items){this.children=items}
 addEventListener(key,fn){this.events[key]=fn}
 click(){this.events.click?.()}
 focus(){}
}
function storage(){
 const m=new Map();
 return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};
}
function open(store,random=()=>0){
 const elements=new Map(),id=k=>{if(!elements.has(k))elements.set(k,new Elem());return elements.get(k)};
 const mode=Object.fromEntries(['all','tactics','rules','ref','people'].map(x=>{
  const el=new Elem(); el.dataset={mode:x};return [x,el];
 }));
 for(const key of ['lanes','offside','var','third','goal','counterpress','throwfeet','indirectfk'])id('diagram-'+key).content={cloneNode:()=>new Elem()};
 const hit=[];
 setup({getElementById:id,createElement:()=>new Elem(),querySelectorAll:()=>Object.values(mode)},
 {storage:store,random,analytics:{recordDojo:(...args)=>hit.push(args)}});
 const title=()=>id('question-title').textContent;
 const options=()=>id('dojo-options').children.map(el=>el.children[1].textContent);
 const feedback=()=>id('quiz-feedback').children[0]?.textContent;
 const choose=n=>id('dojo-options').children[n].click();
 const q=()=>bank.find(q=>q[2]===title());
 return {id,mode,hit,title,options,feedback,choose,q};
}
assert.equal(bank.length,29);
assert.equal(new Set(bank.map(q=>q[0])).size,29);
for(const q of bank){assert.equal(q[3].length,4);assert.equal(new Set(q[3]).size,4);assert.ok(q[3][q[4]]);}
assert.deepEqual(shuffle([0,1,2,3],()=>0),[1,2,3,0]);
const one=open(storage(),()=>0), two=open(storage(),()=>.999);
assert.notEqual(one.title(),two.title());
assert.notDeepEqual(one.options(),one.q()[3]);
assert.deepEqual(two.options(),two.q()[3]);
const save=storage();
let ui=open(save,()=>.999);
const wrong=ui.options().findIndex(x=>x!==ui.q()[3][ui.q()[4]]);
const initial=[ui.title(),ui.options()];
ui.choose(wrong);
assert.equal(ui.feedback(),'× 不正解');
assert.equal(ui.id('question-number').textContent,'1 / 19 問');
assert.equal(ui.id('mini-lesson').hidden,false);
assert.deepEqual(ui.hit,[['dojo_first_answer','all']]);
ui=open(save);
assert.deepEqual([ui.title(),ui.options()],initial);
assert.equal(ui.feedback(),'× 不正解');
assert.match(ui.id('dojo-resume').textContent,/続きから/);
assert.equal(ui.id('quiz-progress').value,1);
ui.id('next-question').click();
const second=[ui.title(),ui.options()];
ui.mode.people.click();
assert.equal(ui.id('question-number').textContent,'1 / 10 問');
ui.choose(ui.options().findIndex(x=>x===ui.q()[3][ui.q()[4]]));
assert.equal(ui.feedback(),'○ 正解！');
assert.match(ui.id('quiz-source').href,/^https:\/\//);
ui.mode.all.click();
assert.deepEqual([ui.title(),ui.options()],second);
assert.equal(ui.feedback(),undefined);
for(let n=1;n<19;n++){
 ui.choose(ui.options().findIndex(x=>x===ui.q()[3][ui.q()[4]]));
 assert.equal(ui.feedback(),'○ 正解！');
 ui.id('next-question').click();
}
assert.equal(ui.id('summary-title').textContent,'19問中 18問正解');
assert.ok(ui.hit.some(([e,m])=>e==='dojo_complete'&&m==='all'));
ui=open(save);assert.equal(ui.id('summary-title').textContent,'19問中 18問正解');
ui.id('retry-missed').click();
assert.equal(ui.title(),initial[0]);
assert.equal(ui.id('question-number').textContent,'1 / 1 問');
ui=open(save);assert.equal(ui.title(),initial[0]);
ui.id('restart-quiz').click();
assert.equal(ui.id('question-number').textContent,'1 / 19 問');
const malformed=storage();
malformed.setItem('nazesoccer.dojo.v1','{wrong');assert.ok(open(malformed).title());
assert.ok(open({getItem(){throw Error('disabled')},setItem(){throw Error('disabled')}}).title());
const gaStorage=storage(), scripts=[];
const w={location:{origin:'https://nazesoccer.github.io',pathname:'/dojo.html',reload(){}},navigator:{},localStorage:gaStorage,addEventListener(){}};
const ga=connectAnalytics(w,{createElement:()=>({}),head:{append:s=>scripts.push(s)}});
assert.equal(ga.recordDojo('dojo_first_answer','people'),false);
assert.equal(scripts.length,0);
ga.set(true);
assert.equal(scripts.length,1);
assert.equal(ga.recordDojo('dojo_first_answer','people'),true);
assert.equal(ga.recordDojo('unknown','people'),false);
assert.equal(ga.recordDojo('dojo_complete','unknown'),false);
ga.set(false);assert.equal(ga.recordDojo('dojo_complete','people'),false);
assert.equal(w.dataLayer.filter(e=>e[1]==='dojo_first_answer').length,1);
const previous=storage();
previous.setItem('nazesoccer.dojo.v1',JSON.stringify({mode:'all',runs:{all:{order:[['var-role',[3,2,1,0]]],answers:[3],i:0,done:false,review:true}}}));
const old=open(previous);assert.equal(old.q()[0],'var-role');assert.equal(old.feedback(),'× 不正解');assert.match(old.id('dojo-resume').textContent,/続きから/);
const diagrams={tactics:'counter-press',rules:'throw-in-feet',ref:'indirect-fk-signal'};
for(const [mode,qid] of Object.entries(diagrams)){
 const run=open(storage(),()=>.999);run.mode[mode].click();
 const count=bank.filter(q=>q[1]===mode).length;
 for(let i=0;i<count;i++){
  const row=run.q(); assert.ok(row); const correct=row[3][row[4]];
  run.choose(run.options().indexOf(correct)); assert.equal(run.feedback(),'○ 正解！');
  if(row[0]===qid){assert.equal(run.id('mini-lesson').hidden,false);assert.match(run.id('quiz-source').href,/^https:\/\//);}
  run.id('next-question').click();
 }
 assert.equal(run.id('summary-title').textContent,count+"問中 "+count+"問正解");
}
const storyIds=['person-nakamura','person-lewandowski','person-sawa','person-neymar'];
for(const qid of storyIds){
 const row=bank.find(q=>q[0]===qid);
 assert.equal(row[1],'people');
 const only=storage();
 only.setItem('nazesoccer.dojo.v1',JSON.stringify({mode:'people',runs:{people:{order:[[qid,[2,0,3,1]]],answers:[],i:0,done:false,review:true}}}));
 const game=open(only);
 game.choose(game.options().indexOf(row[3][row[4]]));
 assert.equal(game.feedback(),'○ 正解！');
 assert.match(game.id('quiz-source').href,/^https:\/\//);
}

console.log('Passed: all 29 unique, both shuffles, per-mode resume through reload, scoring and review, consent guard.');

const doblete=bank.find(q=>q[0]==="doblete");
assert.equal(doblete[3][doblete[4]],"同じ試合でその選手が2得点した");
