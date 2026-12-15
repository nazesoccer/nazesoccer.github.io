const portraits={
 guardiola:{name:'ペップ・グアルディオラ',src:new URL('./guardiola-portrait.webp',import.meta.url).href},
 miyazawa:{name:'宮澤ひなた',src:new URL('./miyazawa-portrait.webp',import.meta.url).href},
 messi:{name:'リオネル・メッシ',src:new URL('./messi-portrait.webp',import.meta.url).href},
 xavi:{name:'シャビ',src:new URL('./xavi-portrait.webp',import.meta.url).href},
 iniesta:{name:'アンドレス・イニエスタ',src:new URL('./iniesta-portrait.webp',import.meta.url).href},
};
export function makePortrait(id){
 if(!Object.hasOwn(portraits,id))return null;
 const p=portraits[id];
 const figure=document.createElement('figure');figure.className='football-portrait';
 const img=document.createElement('img');img.src=p.src;img.alt=p.name+'をイメージしたオリジナルの水彩イラスト';img.width=640;img.height=640;img.decoding='async';
 img.addEventListener('error',()=>{img.remove();figure.classList.add('portrait-unavailable');},{once:true});
 const caption=document.createElement('figcaption');caption.textContent=p.name;
 figure.append(img,caption);return figure;
}
export function makeMidfieldPortraits(){
 const section=document.createElement('section');section.className='midfield-portraits';section.setAttribute('aria-label','シャビとイニエスタの肖像');
 const row=document.createElement('div');row.className='portrait-pair';row.append(makePortrait('xavi'),makePortrait('iniesta'));
 const note=document.createElement('p');note.className='portrait-disclaimer';note.textContent='人物をイメージしたオリジナルイラストです。報道写真ではありません。';
 section.append(row,note);return section;
}
