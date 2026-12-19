import {analytics} from './ga4.mjs?v=2';
export const questions = Object.freeze([["five-lanes","tactics","ファイブレーンとは？",["ピッチを攻撃方向に沿った5つの縦の帯として見る考え方","ピッチを横に5等分して試合を進めるルール","守備を必ず5人で並べるフォーメーション","ゴール前の5か所を順番に通る練習"],0,"大外2つ、内側2つ、中央の5レーン。立ち位置やパスコースを考えるための区分で、競技規則ではありません。","lanes"],["offside-timing","rules","オフサイドの位置を判断するのは、いつ？",["パスを受けた瞬間","味方がそのボールをプレーした瞬間","受け手が走り出した瞬間","副審が旗を上げた瞬間"],1,"位置を見るのは味方がボールをプレーした瞬間。その位置にいただけでは反則ではなく、その後のプレーへの関与も見ます。","offside"],["var-role","ref","VARの役割は？",["監督に代わって交代を管理する","試合後に採点して順位を決める","映像を使い、対象となる判定について主審を補助する","すべての判定を主審の代わりに決める"],2,"VARは Video Assistant Referee（ビデオ・アシスタント・レフェリー）の略。映像で主審を補助します。すべての判定をやり直す制度ではなく、最終判断は主審です。","var"],["half-space","tactics","ファイブレーンで「ハーフスペース」はどこ？",["ハーフウェーラインの上","タッチラインにいちばん近い帯","中央の帯そのもの","大外と中央の間にある左右2つの帯"],3,"左から、大外・ハーフスペース・中央・ハーフスペース・大外。ハーフウェーラインとは別の言葉です。","lanes"],["offside-home","rules","味方がパスを出した瞬間、受け手は全身が自陣にいた。その後、相手陣で受けた場合は？",["オフサイドにはならない","相手陣で受けた時点でオフサイド","相手のDFより前で受ければ必ずオフサイド","ボールが空中にあるときだけオフサイド"],0,"味方がプレーした瞬間に自陣にいたので、オフサイドポジションではありません。","offside"],["var-final","ref","VARが映像を確認したあと、最終判定を下すのは誰？",["VAR担当の審判","主審","両チームの主将","場内の運営責任者"],1,"VARは情報を伝えたり映像確認を勧めたりしますが、最終判定を下すのは主審です。","var"],["width","tactics","攻撃で「幅を取る」とは？",["前後に選手を広げる","全員でボールの近くに集まる","左右に選手が広がって、ピッチの横幅を使う","中央の帯を一人で守る"],2,"左右に広がって相手の守備も横へ広げられると、中央や大外の内側にスペースが生まれやすくなります。","lanes"],["out-of-play","rules","ボールがタッチラインを出たと判定されるのは？",["ボールの中心が線を越えたとき","ボールが線に初めて触れたとき","ボールが地面に着いたときだけ","地上でも空中でも、ボール全体が線を越えたとき"],3,"ボールの一部がライン上に残っていれば、ラインを越えたことにはなりません。空中でも同じです。","ball"],["var-missed","ref","VARが介入する場合の原則に当てはまるのは？",["対象となる場面で、はっきりした誤りや重大な見逃しがあったとき","選手から抗議があったときはすべて","主審が吹いた笛を毎回確認して取り消すため","監督がタイムアウトを求めたとき"],0,"対象となる判定について、明白な誤りや重大な見逃しに対応するのが原則です。監督や選手の抗議が条件ではありません。","var"]]);
const extraQuestions = [["third-player","tactics","「3人目の動き」を使ったパス交換はどれ？",["AがBへパスし、Bが動き出したCへつなぐ","AがBへ出し、BがAへ返すだけ","Aがドリブルで相手を3人抜く","自陣で3人が横一列に並ぶ"],0,"AからCへ直接出しにくくても、Bを経由するとCが動きながら受けられます。","third"],["throw-in-offside","rules","味方のスローインを直接受けた。オフサイドの反則になる？",["相手陣なら常になる","直接受けたなら、オフサイドの反則にはならない","相手のゴールに近ければ必ずなる","投げたボールが地面に触れた場合だけならない"],1,"ゴールキック・スローイン・コーナーキックを直接受けた場合、オフサイドの反則にはなりません。その後に味方がパスを出せば、そのパスは別に判断します。","offside"],["advantage","ref","主審の「アドバンテージ」とは？",["反則してもカードが絶対に出なくなること","反則を受けた側の得点が2倍になること","反則を受けた側に有利なら、主審がプレーを続けさせること","先に得点した側が試合を止められること"],2,"反則を受けた側が攻撃を続ける方が有利なら、主審は流すことがあります。見込んだ利益がすぐに得られなければ、元の反則を取る場合があります。","referee"],["switch-play","tactics","攻撃の「サイドチェンジ」はどれ？",["前半と後半で攻める方向を変えること","センターバックとGKが役割を入れ替えること","ボールを持った選手だけが同じサイドを前進すること","ボールを片側から逆サイドへ移して攻め直すこと"],3,"相手がボール側に寄っているとき、逆サイドの空いた選手を使うのが一例。1本のロングパスとは限らず、数本つないで移してもサイドチェンジです。","switch"],["whole-ball-goal","rules","反則がないとき、ゴールと認められるのは？",["ボール全体が、ポストの間・バーの下でゴールラインを越えたとき","ボールの先端がゴールラインを越えたとき","ボールの中心がゴールラインを越えたとき","ネットが揺れたときだけ"],0,"ラインの向こう側へボール全体が出て初めてゴール。ボールがラインに少しでもかかっていれば、まだ得点ではありません。","goal"],["glt","ref","ゴールライン・テクノロジー（GLT）が主審に伝えるのは？",["攻撃側がオフサイドだったか","ボール全体がゴールラインを越え、ゴールが成立する位置に入ったか","相手選手のタックルが反則だったか","VARで審判が映像を見た回数"],1,"GLTはゴールラインを越えたかを判定するための技術です。オフサイドやファウルまで判断する仕組みではありません。","goal"]];

const category = {tactics:'戦術用語',rules:'競技規則',ref:'審判・VAR',people:'人物当て'};
const links = {lanes:['https://www.fifatrainingcentre.com/en/game/tournaments/olympic-football-tournament/moft/occupying-the-five-channels-in-the-opponents-half.php','FIFAの資料'],offside:['https://www.theifab.com/laws/latest/offside/','IFAB 第11条'],var:['https://www.theifab.com/laws/latest/video-assistant-referee-var-protocol/','IFAB VAR実施手順'],ball:['https://www.theifab.com/laws/latest/the-ball-in-and-out-of-play/','IFAB 第9条']};
Object.assign(links,{"third":["https://www.fifatrainingcentre.com/en/game/game-analysis/in-possession/third-player-combinations.php","FIFAの資料"],"switch":["https://www.fifatrainingcentre.com/en/practice/talent-coach-programme/position-specific-training/game-phases/developing-central-midfielders.php","FIFAの資料"],"referee":["https://www.theifab.com/laws/latest/the-referee/","IFAB 第5条"],"goal":["https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/","IFAB 第10条"]});

const personBank = [["person-messi","people","2014年と2022年の男子W杯で大会最優秀選手（ゴールデンボール）に選ばれたのは？",["リオネル・メッシ","キリアン・エムバペ","ルカ・モドリッチ","ネイマール"],0,"リオネル・メッシ。2014年は準優勝、2022年はアルゼンチンを優勝に導き、同じ賞を再び受けました。","messi"],["person-iniesta","people","2010年W杯決勝。延長戦でオランダから決勝点を奪い、スペインに初優勝をもたらしたのは？",["シャビ","アンドレス・イニエスタ","ダビド・ビジャ","フェルナンド・トーレス"],1,"アンドレス・イニエスタ。0対0のまま迎えた延長後半に、その試合唯一のゴールを決めました。","iniesta"],["person-xavi","people","スペインがドイツを破って優勝したEURO 2008で、大会最優秀選手に選ばれたのは？",["イケル・カシージャス","ダビド・ビジャ","シャビ","フェルナンド・トーレス"],2,"シャビ。決勝点を決めたのはトーレスですが、大会を通じた活躍で大会最優秀選手に選ばれたのはシャビです。","xavi"],["person-neuer","people","2014年W杯でドイツの優勝を支え、大会最優秀GK（ゴールデングローブ）に選ばれたのは？",["ジャンルイジ・ブッフォン","ティボー・クルトワ","セルヒオ・ロメロ","マヌエル・ノイアー"],3,"マヌエル・ノイアー。決勝ではドイツがアルゼンチンを延長戦の末に1対0で破り、ノイアーはゴールデングローブを受賞しました。","neuer"],["person-zidane","people","1998年W杯決勝。ブラジル相手にコーナーキックからヘディングで2点を決めたフランスの選手は？",["ジネディーヌ・ジダン","ティエリ・アンリ","ディディエ・デシャン","エマニュエル・プティ"],0,"ジネディーヌ・ジダン。前半に2点を挙げ、フランスは3対0でブラジルに勝って初優勝しました。","zidane"],["person-doan","people","2022年W杯のスペイン戦。伊東純也が頭で落としたボールを受け、日本の同点ゴールを決めたのは？",["田中碧","堂安律","前田大然","三笘薫"],1,"堂安律。後半開始直後に同点ゴールを決めました。その後、田中碧が逆転ゴールを決め、日本は2対1で勝ちました。","doan"]];
Object.assign(links,{"messi":["https://www.fifa.com/en/tournaments/mens/worldcup/qatar2022/articles/world-cup-2022-qatar-the-stats-behind-argentina-triumph","FIFA"],"iniesta":["https://inside.fifa.com/tournaments/mens/worldcup/2010south-africa/news/pride-for-africa-spain-strike-gold-2247372","FIFA"],"xavi":["https://www.uefa.com/uefaeuro/history/news/0253-0d7bf41f947c-89e2a774fb12-1000--xavi-emerges-as-euro-s-top-man/","UEFA"],"neuer":["https://www.fifa.com/en/tournaments/mens/worldcup/articles/neuer-germany-world-cup-journey","FIFA"],"zidane":["https://www.fifa.com/en/articles/zinedine-zidane-headers-1998-final","FIFA"],"doan":["https://www.jfa.jp/samuraiblue/worldcup_2022/news/00031164/","JFA"]});
const diagramQuestions = [["counter-press","tactics","「カウンタープレス」とは？",["ボールを奪われた直後に、相手へすぐ圧力をかけること","ボールを奪った直後に、自分たちが素早くゴールへ攻めること","ボールを奪われた直後に、全員が必ず自陣まで戻ること","相手のゴールキックのときだけ、前線から圧力をかけること"],0,"自分たちがボールを失った直後に、近い選手が相手へ寄せ、周りがパスコースを狭める守備の動きです。ボールを奪って速く攻める「カウンター」とは切り替えの向きが逆です。","counterpress"],["throw-in-feet","rules","スローインでボールを投げる瞬間、足の位置として正しいのは？",["両足とも、タッチラインよりピッチの内側に完全に入っていてよい","片足が地面から完全に浮いていてもよい","両足それぞれの一部が、タッチライン上かライン外側の地面についている","両足の裏全体が、必ずタッチラインの上に乗っている"],2,"両足それぞれの一部がライン上、またはラインの外の地面についていれば、足の位置の条件を満たします。例えば、つま先がピッチに入っても、かかとがラインに接していれば、その足の位置は問題ありません。","throwfeet"],["indirect-fk-signal","ref","主審が間接フリーキックを示す合図は？",["両手で四角形を描く","片腕を頭の上へ上げる","両腕を頭の上で交差する","指でセンターサークルを指す"],1,"主審は片腕を頭の上に上げて間接フリーキックを示します。ほかの選手に触れずに直接相手ゴールに入っても、得点にはなりません。","indirectfk"]];
Object.assign(links,{"counterpress":["https://www.fifatrainingcentre.com/en/practice/elite-sessions/transition-to-defending/counter-pressing.php","FIFAの資料"],"throwfeet":["https://www.theifab.com/laws/latest/the-throw-in/","IFAB 第15条"],"indirectfk":["https://www.theifab.com/laws/latest/free-kicks/","IFAB 第13条"]});
const storyPersonQuestions = [["person-nakamura","people","2006年、セルティックがマンチェスター・ユナイテッドに1対0で勝ち、初の欧州CL決勝トーナメント進出を決めた。直接フリーキックで決勝点を挙げた日本人選手は？",["中村俊輔","中田英寿","本田圭佑","香川真司"],0,"中村俊輔。試合終盤に直接フリーキックを決め、直後にはGKのボルツが相手のPKを止めて、セルティックが1対0で勝ちました。","nakamura"],["person-lewandowski","people","2015年のドイツ・ブンデスリーガ。バイエルンの選手がヴォルフスブルク戦の後半から入り、約9分間で5得点。誰の記録？",["トーマス・ミュラー","ロベルト・レヴァンドフスキ","アリエン・ロッベン","フランク・リベリー"],1,"ロベルト・レヴァンドフスキ。バイエルンは前半を0対1で折り返しましたが、途中出場した彼の5ゴールで5対1の逆転勝利を収めました。","lewandowski"],["person-sawa","people","日本が初優勝した2011年の女子W杯で、大会最優秀選手賞と得点王の両方を獲得したのは？",["宮間あや","丸山桂里奈","澤穂希","川澄奈穂美"],2,"澤穂希。大会で5得点を挙げ、アメリカとの決勝でも延長後半に同点ゴール。日本はPK戦を制しました。","sawa"],["person-neymar","people","2016年のリオ五輪・男子サッカー決勝。ドイツとのPK戦で最後のキックを決め、ブラジルに初の五輪金メダルをもたらしたのは？",["ガブリエウ・ジェズス","ガブリエウ・バルボーザ","ルアン","ネイマール"],3,"ネイマール。この試合では直接フリーキックで先制点も決め、1対1で迎えたPK戦ではブラジルの5人目として勝利を決めました。","neymar"]];
Object.assign(links,{"nakamura":["https://www.uefa.com/uefachampionsleague/news/01bb-0e6dbdc5e17f-a3c132ec7d82-1000--celtic-celebrate-first-qualification/","UEFA"],"lewandowski":["https://www.bundesliga.com/en/bundesliga/news/robert-lewandowski-five-goal-record-bayern-munich-wolfsburg-guardiola-24145","ブンデスリーガ"],"sawa":["https://inside.fifa.com/en/tournaments/womens/womensworldcup/france2019/news/classic-players--homare-sawa-2944420","FIFA"],"neymar":["https://inside.fifa.com/en/news/neymar-s-golden-penalty-sees-brazil-to-victory-2823069","FIFA"]});
const dobleteQuestion = ["doblete","tactics","試合後のスペイン語の記事に「この選手はドブレーテ（doblete）を決めた」とあります。どういう意味？",["同じ試合でその選手が2得点した","2人の選手が1点ずつ決めた","その選手が2試合連続で1点ずつ決めた","その選手が1得点・1アシストを記録した"],0,"試合の得点の話では、同じ選手が1試合で2ゴールを決めること。例えば、その選手が前半と後半に1点ずつ決めればドブレーテです。クラブのシーズン成績の話では「2冠」を指すこともあります。","doblete"];
links.doblete = ["https://www.laliga.com/noticias/un-doblete-de-record-una-jornada-de-bigoleadores-y-racha-triunfal-del-atheltic","ラ・リーガ公式記事（スペイン語）"];
export const bank = [...questions,...extraQuestions,...diagramQuestions,...personBank,...storyPersonQuestions,dobleteQuestion];
const byId = new Map(bank.map(q=>[q[0],q]));
const storageKey = 'nazesoccer.dojo.v1';
const own = (obj,key)=>Object.hasOwn(obj,key);
const indices = [0,1,2,3];
const eligible = mode=>bank.filter(q=>mode==='all'?q[1]!=='people':q[1]===mode);
export function shuffle(items, random=Math.random) {
 const result=[...items];
 for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
 return result;
}
const validMode = mode=>mode==='all'||own(category,mode);
function validRun(run,mode){
 if(!run||!Array.isArray(run.order)||!run.order.length||!Array.isArray(run.answers)||
   !Number.isInteger(run.i)||run.i<0||run.i>=run.order.length||typeof run.done!=='boolean'||typeof run.review!=='boolean')return false;
 const allowed=new Set(eligible(mode).map(q=>q[0])), ids=new Set();
 for(const entry of run.order){
  if(!Array.isArray(entry)||!allowed.has(entry[0])||ids.has(entry[0])||
     !Array.isArray(entry[1])||entry[1].length!==4||new Set(entry[1]).size!==4||!entry[1].every(x=>indices.includes(x)))return false;
  ids.add(entry[0]);
 }
 if(run.answers.length!==run.i&&run.answers.length!==run.i+1)return false;
 if(!run.answers.every(a=>indices.includes(a)))return false;
 return !run.done||run.answers.length===run.order.length;
}
function stored(storage){
 try{
  const saved=JSON.parse(storage?.getItem(storageKey)??'null');
  if(saved&&validMode(saved.mode)&&saved.runs&&typeof saved.runs==='object'){
   const runs=Object.create(null);
   for(const m of ['all',...Object.keys(category)])if(validRun(saved.runs[m],m))runs[m]=saved.runs[m];
   return {mode:saved.mode,runs};
  }
 }catch{}
 return {mode:'all',runs:Object.create(null)};
}
export function setup(doc, {storage,random=Math.random,analytics=null}={}) {
 const $=id=>doc.getElementById(id);
 const options=$('dojo-options'), feedback=$('quiz-feedback'), next=$('next-question'), modes=[...doc.querySelectorAll('[data-mode]')];
 const lesson=$('mini-lesson'), diagram=$('lesson-diagram'), heading=$('question-title'), resume=$('dojo-resume');
 const saved=stored(storage); let mode=saved.mode,run;
 function persist(){
  try{if(storage)storage.setItem(storageKey,JSON.stringify({mode,runs:saved.runs}));}
  catch{$('dojo-storage').textContent='このブラウザでは途中経過を保存できません。';}
 }
 const current=()=>byId.get(run.order[run.i][0]);
 const picked=()=>run.answers[run.i];
 function score(){
  let correct=0,streak=0; const missed=[];
  run.answers.forEach((choice,n)=>{
   const q=byId.get(run.order[n][0]);
   if(choice===q[4]){correct++;streak++;}else{streak=0;missed.push(q);}
  });
  return {correct,streak,missed};
 }
 function showStats(){
  const {correct,streak}=score();
  $('question-number').textContent=(run.i+1)+' / '+run.order.length+' 問';
  $('quiz-score').textContent='正解 '+correct+' 問';
  $('streak').textContent=streak>=2?'連続 '+streak+' 問':'';
  $('quiz-progress').max=run.order.length;
  $('quiz-progress').value=run.answers.length;
 }
 function render(focus=false){
  const q=current(); showStats();
  $('summary').hidden=true;$('quiz').hidden=false;
  $('question-category').textContent=category[q[1]]+(run.review?'・復習':'');heading.textContent=q[2];
  feedback.className='';feedback.replaceChildren();lesson.hidden=true;lesson.open=false;diagram.replaceChildren();$('quiz-actions').hidden=true;
  options.replaceChildren(...run.order[run.i][1].map((choiceIndex,slot)=>{
   const b=doc.createElement('button'), key=doc.createElement('b'), label=doc.createElement('span'), mark=doc.createElement('span');
   b.type='button';key.textContent=String(slot+1)+'.';key.setAttribute('aria-hidden','true');
   label.textContent=q[3][choiceIndex]; mark.className='pick-mark';
   b.append(key,label,mark);b.addEventListener('click',()=>answer(choiceIndex));return b;
  }));
  if(picked()!==undefined)showFeedback(false);
  if(focus) heading.focus();
 }
 function showFeedback(focus){
  const q=current(),index=picked(),isRight=index===q[4];
  [...options.children].forEach((b,n)=>{
   const choiceIndex=run.order[run.i][1][n];
   b.setAttribute('aria-disabled','true');b.tabIndex=-1;
   if(choiceIndex===q[4]){b.classList.add('answer-correct');b.lastElementChild.textContent='○ 正解';}
   else if(choiceIndex===index){b.classList.add('answer-wrong');b.lastElementChild.textContent='× あなたの回答';}
  });
  feedback.className='dojo-feedback '+(isRight?'ok':'ng');
  const title=doc.createElement('strong'), why=doc.createElement('p'); title.textContent=isRight?'○ 正解！':'× 不正解';
  why.textContent=(isRight?'':'正解：'+q[3][q[4]]+'。 ')+q[5];feedback.replaceChildren(title,why);
  const source=$('quiz-source');[source.href,source.textContent]=links[q[6]];
  const lessonId=({lanes:'lanes',offside:'offside',var:'var',third:'third',goal:'goal',counterpress:'counterpress',throwfeet:'throwfeet',indirectfk:'indirectfk'})[q[6]];
  const tmpl=lessonId&&$('diagram-'+lessonId);
  if(tmpl){diagram.replaceChildren(tmpl.content.cloneNode(true));lesson.hidden=false;}
  next.textContent=run.i===run.order.length-1?'結果を見る →':'次の問題 →';$('quiz-actions').hidden=false;
  if(focus) next.focus();
 }
 function answer(index){
  if(run.done||picked()!==undefined||!indices.includes(index))return;
  run.answers.push(index);persist();resume.hidden=true;showStats();showFeedback(true);
  if(run.answers.length===1&&!run.review)analytics?.recordDojo('dojo_first_answer',mode);
 }
 function results(focus=false){
  const {correct,missed}=score();
  $('quiz').hidden=true;$('summary').hidden=false;
  $('summary-title').textContent=run.order.length+'問中 '+correct+'問正解';
  $('summary-note').textContent=missed.length?'間違えた '+missed.length+' 問を、そのまま復習できます。':'全問正解！';
  $('retry-missed').hidden=!missed.length;
  if(focus)$('summary-title').focus();
 }
 function selectMode(nextMode,focus=false){
  mode=nextMode; modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  run=saved.runs[mode];
  if(!run){start(null,focus);return;}
  const resumed=!run.done && (run.answers.length>0||run.i>0);
  resume.hidden=!resumed;
  if(resumed)resume.textContent='続きから：'+(run.i+1)+'問目（'+run.answers.length+'問回答済み）';
  persist();if(run.done)results(focus);else render(focus);
  if(resumed)analytics?.recordDojo('dojo_resume',mode);
 }
 function start(list=null,focus=false){
  const order=shuffle(list??eligible(mode),random).map(q=>[q[0],shuffle(indices,random)]);
  run={order,answers:[],i:0,done:false,review:list!==null};
  saved.runs[mode]=run;persist();resume.hidden=true;render(focus);
 }
 next.addEventListener('click',()=>{
  if(run.done||picked()===undefined)return;
  resume.hidden=true;
  if(run.i<run.order.length-1){run.i++;persist();render(true);return;}
  run.done=true;persist();results(true);
  if(!run.review)analytics?.recordDojo('dojo_complete',mode);
 });
 for(const b of modes)b.addEventListener('click',()=>{if(mode!==b.dataset.mode)selectMode(b.dataset.mode,true);});
 $('retry-missed').addEventListener('click',()=>{const {missed}=score();if(missed.length)start(missed,true);});
 $('restart-quiz').addEventListener('click',()=>start(null,true));
 selectMode(mode);
}
if(typeof document!=='undefined'){
 let storage;try{storage=window.localStorage;}catch{}
 setup(document,{storage,analytics});
}
