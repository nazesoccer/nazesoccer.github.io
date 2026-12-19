import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {connectCloudflare} from '../assets/cloudflare-analytics.mjs';

const origin = 'https://nazesoccer.github.io';
const pref = 'nazesoccer.analytics.v1';
function mock(options = {}) {
  const scripts = [];
  const doc = new EventTarget();
  const win = new EventTarget();
  let saved = options.saved ?? null, reloads = 0;
  win.location = Object.assign(new URL(options.url ?? origin + '/'), {reload: () => reloads++});
  win.navigator = options.navigator ?? {};
  win.performance = {getEntriesByType: () => [{name: options.navigation ?? win.location.href}]};
  win.setTimeout = setTimeout;
  win.localStorage = {getItem(key) {
    assert.equal(key, pref);
    if (options.storageBlocked) throw Error('blocked');
    return saved;
  }};
  doc.readyState = options.readyState ?? 'complete';
  doc.referrer = options.referrer ?? '';
  doc.querySelector = selector => selector === 'script[data-cf-beacon]' ? scripts[0] : null;
  doc.createElement = tag => {
    assert.equal(tag, 'script');
    const script = {dataset:{}, remove() {const index = scripts.indexOf(this); if (index >= 0) scripts.splice(index, 1);}};
    return script;
  };
  doc.body = {append: script => scripts.push(script)};
  return {win, doc, scripts, get reloads() {return reloads;}, save(choice) {saved = choice;},
    start: () => connectCloudflare(win, doc), load: () => win.dispatchEvent(new Event('load')),
    denyOnPage() {
      saved = 'deny';
      win.dispatchEvent(Object.assign(new Event('nazesoccer:analytics-choice'), {detail: saved}));
    },
    async tick() {await new Promise(resolve => setTimeout(resolve, 0));},
    storageEvent(value) {
      saved = value;
      win.dispatchEvent(Object.assign(new Event('storage'), {key: pref, newValue: value}));
    }};
}
for (const file of ['index.html','dojo.html','people.html']) {
  const html = readFileSync(new URL('../'+file, import.meta.url), 'utf8');
  assert.equal((html.match(/\/assets\/cloudflare-analytics\.mjs\?v=3/g)??[]).length, 1, file);
  assert.equal((html.match(/data-analytics-banner/g)??[]).length, 1, file);
  assert.match(html, /href="\/privacy\.html"/, file);
}
const policy = readFileSync(new URL('../privacy.html', import.meta.url), 'utf8');
assert.match(policy, /data-analytics-policy/);
assert.match(policy, /analytics-preferences\.mjs/);
assert.doesNotMatch(policy, /<script[^>]+(?:ga4\.mjs|cloudflare-analytics\.mjs|googletagmanager|cloudflareinsights)/);

for (const pathname of ['/','/index.html','/dojo.html','/people.html','/#map','/dojo.html?utm_source=instagram&utm_medium=social&utm_campaign=dojo.reels-1&utm_id=win_26']) {
  const env = mock({url:origin+pathname});
  assert.equal(env.start(), true);
  env.start();
  assert.equal(env.scripts.length, 1, pathname);
  assert.equal(env.scripts[0].type, 'module');
  assert.equal(env.scripts[0].referrerPolicy, 'no-referrer');
  assert.equal(env.scripts[0].src, 'https://static.cloudflareinsights.com/beacon.min.js');
  const config = JSON.parse(env.scripts[0].dataset.cfBeacon);
  assert.match(config.token, /^[a-f0-9]{32}$/);
  assert.equal(config.spa, false);
}
for (const options of [
  {url: origin+'/checkout/'}, {url:origin+'/dojo.html?token=private'},
  {url:origin+'/dojo.html?utm_source=ig&email=x'}, {url:origin+'/dojo.html?utm_source=ig&token=private'},
  {url:origin+'/dojo.html?utm_source=ig&utm_source=ig'}, {url:origin+'/dojo.html?utm_source='},
  {url:origin+'/dojo.html?utm_campaign=x%40domain.test'}, {url:origin+'/dojo.html?utm_campaign='+'x'.repeat(65)},
  {navigation: origin+'/dojo.html?token=cleaned', url: origin+'/dojo.html?utm_source=ig'},
  {referrer:origin+'/dojo.html?utm_source=ig&token=private'},
  {navigation: origin+'/?person=example'}, {url:origin+'/#analytics-settings'}, {url:origin+'/#anything_else'},
  {url:'http://127.0.0.1:8000/dojo.html'}, {url:'https://elsewhere.example/dojo.html'},
  {referrer:'https://elsewhere.example/checkout'}, {referrer:origin+'/?token=private'},
  {referrer:origin+'/checkout/'}, {url:origin+'/privacy.html'}, {referrer:origin+'/privacy.html'}, {saved:'deny'}, {storageBlocked:true},
  {navigator:{globalPrivacyControl:true}}, {navigator:{doNotTrack:'1'}},
]) {
  const env = mock(options);
  assert.equal(env.start(), false, JSON.stringify(options));
  env.load();
  assert.equal(env.scripts.length, 0, JSON.stringify(options));
}
for (const [referrer,saved] of [['https://www.google.com/','grant'],[origin+'/people.html',null]]) {
  const env = mock({referrer,saved});
  assert.equal(env.start(),true);
  assert.equal(env.scripts.length,1);
}
{
  const env = mock({readyState:'loading'});
  env.start();
  env.denyOnPage();
  env.load();
  await env.tick();
  assert.equal(env.scripts.length,0);
  assert.equal(env.reloads,0);
}
{
  const env = mock();
  env.start();
  env.denyOnPage();
  await env.tick();
  assert.equal(env.scripts.length,0);
  assert.equal(env.reloads,1);
  assert.equal(env.start(),false);
}
{
  const env = mock();
  env.start();
  env.storageEvent('deny');
  assert.equal(env.scripts.length,0);
  assert.equal(env.reloads,1);
  assert.equal(env.start(),false);
}
console.log('Passed: three public entries, duplicate guard, preview, URL/referrer exclusions, denial, GPC/DNT and current/cross-tab opt-out.');
