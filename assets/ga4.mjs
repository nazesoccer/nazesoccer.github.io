// assets/ga4.js (ES module; only this site, no production ID yet).
export const settings = Object.freeze({origin: 'https://nazesoccer.github.io', measurementId: 'G-G7818GYPTE'});
const pref = 'nazesoccer.analytics.v1';
const allowedPages = new Map([['/', '/'], ['/index.html', '/'], ['/people.html', '/people.html'], ['/dojo.html', '/dojo.html']]);
const denied = {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
export function connectAnalytics(w=window, d=document, cfg=settings) {
  const {origin, measurementId:id} = cfg;
  const page = allowedPages.get(w.location.pathname) ?? (cfg.freeQuizPath && cfg.freeQuizPath === w.location.pathname && /^\/[a-z0-9][a-z0-9/-]*\.html$/.test(cfg.freeQuizPath) ? cfg.freeQuizPath : null);
  const noop = {ready:false,get:()=>false, set:()=>false, recordDojo:()=>false, newQuizRun:()=>({start(){},complete(){},buyClick(){}})};
  if (w.location.origin !== origin || !page || !/^G-[A-Z0-9]{6,20}$/.test(id)
      || w.gtag || w.dataLayer || w.navigator.globalPrivacyControl === true) return noop;
  let consent = false, loaded = false, epoch = 0;
  const location = origin+page;
  const tag = (...args) => w.gtag(...args);
  const emit = (name, attrs={}) => {
    if (!consent || !loaded) return false;
    tag('event', name, {send_to:id,page_location:location,page_referrer:'',...attrs}); return true;
  };
  function set(next, remember=true) {
    if (typeof next !== 'boolean') return false;
    let persisted = !remember;
    if (remember) {try {w.localStorage.setItem(pref,next?'grant':'deny');persisted=true;}catch{}}
    if (consent === next) return true;
    consent = next;
    epoch++;
    w['ga-disable-'+id] = !next;
    if (!next) {
      // Disable synchronously. No denied consent ping in Basic mode.
      // Reload an enabled document to unload the third-party tag.
      if (loaded && persisted) w.location.reload();
      return true;
    }
    if (loaded) return true;
    w.dataLayer = [];
    w.gtag = function(){w.dataLayer.push(arguments);};
    tag('consent','default',denied);
    tag('consent','update',{...denied,analytics_storage:'granted'});
    tag('js',new Date());
    tag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
      page_location:location,page_referrer:''});
    const script = d.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
    loaded = true;
    d.head.append(script);
    emit('page_view');
    return true;
  }
  try {if(w.localStorage.getItem(pref)==='grant') set(true,false);} catch{}
  w.addEventListener('storage',e=>{if(e.key===pref) set(e.newValue==='grant',false);});
  return {ready:true,get:()=>consent, set, recordDojo(name,mode){
    return page==='/dojo.html' && ['dojo_first_answer','dojo_resume','dojo_complete'].includes(name) && ['all','tactics','rules','ref','people'].includes(mode) && emit(name,{quiz_mode:mode});
  }, newQuizRun(quizId){
    const known = page === cfg.freeQuizPath && quizId === 'neuer-free';
    let startEpoch = -1, state = 0;
    return {
      start(){if(known && state===0 && emit('free_quiz_start',{quiz_id:quizId})){state=1;startEpoch=epoch;}},
      complete(){if(state===1 && startEpoch===epoch && emit('free_quiz_complete',{quiz_id:quizId}))state=2;},
      buyClick(){if(state===2 && startEpoch===epoch && emit('quiz_buy_click',{quiz_id:quizId,product_id:'tactics-vol-1'}))state=3;}
    };
  }};
}
export const analytics = typeof window === 'undefined' ? null : connectAnalytics();
if (analytics && typeof document !== 'undefined') {
  const panel = document.querySelector('[data-ga4-settings]');
  if (panel && !analytics.ready) {
    for (const button of panel.querySelectorAll('[data-ga4-allow], [data-ga4-reject]')) button.hidden = true;
  }
  if (panel && analytics.ready) {
    const allow=panel.querySelector('[data-ga4-allow]'), reject=panel.querySelector('[data-ga4-reject]');
    const status=panel.querySelector('[data-ga4-status]');
    const render=()=>{status.textContent=analytics.get()?'Google アナリティクス：許可しています':'Google アナリティクス：無効です';};
    allow.addEventListener('click',()=>{analytics.set(true);render();});
    reject.addEventListener('click',()=>{analytics.set(false);render();});
    window.addEventListener('storage',render);
    render();
  }
}
