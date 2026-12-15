import {makePortrait} from './portraits.js?v=20261215allpeople';
import { selectEdition, normalizeSearch } from '../locales/editions.js?v=20261213pair';

const {locale, graph:{people}}=selectEdition(document.documentElement.lang);
const input=document.getElementById('people-search');
const clear=document.getElementById('people-clear');
const directory=document.getElementById('people-directory');
const status=document.getElementById('people-status');
const regions={world:'世界',japan:'日本'};
const normalize=text=>normalizeSearch(text,locale).replace(/[\s・･.'’ʼ_-]+/g,'');
function make(tag,className,text){
 const e=document.createElement(tag);
 if(className)e.className=className;
 if(text)e.textContent=text;
 return e;
}
function cardFor(person){
 const item=make('li'), link=make('a','people-card');
 link.href='./?'+new URLSearchParams({person:person.id})+'#node='+encodeURIComponent(person.anchor);
 const tags=make('span','people-tags');
 tags.append(make('span','people-region',regions[person.region]),make('span','people-role',person.role));
 const portrait=makePortrait(person.id);if(portrait)link.append(portrait);
 link.append(tags,make('h2','',person.name),make('p','',person.summary),make('span','people-card-cta','マップでたどる →'));
 if(portrait){const note=make('p','portrait-disclaimer','人物をイメージしたオリジナルイラストです。');link.append(note);}
 item.append(link);
 return item;
}
const entries=people.map(person=>({card:cardFor(person), index:[person.name,...person.aliases].map(normalize)}));
function render(){
 const words=input.value.trim().split(/\s+/).map(normalize).filter(Boolean);
 const matches=entries.filter(({index})=>words.every(word=>index.some(value=>value.includes(word))));
 directory.replaceChildren(...matches.map(({card})=>card));
 clear.hidden=!input.value;
 status.textContent=matches.length?matches.length+'人':'該当する人物が見つかりません。';
}
input.addEventListener('input',e=>{if(!e.isComposing)render()});
input.addEventListener('compositionend',render);
clear.addEventListener('click',()=>{input.value='';render();input.focus()});
render();
