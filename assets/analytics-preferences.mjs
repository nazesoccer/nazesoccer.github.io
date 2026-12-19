import {preferenceKey, preferenceEvent} from './analytics-choice-events.mjs';

function readPreference(w) {
  try {
    const value = w.localStorage.getItem(preferenceKey);
    return {choice: value === 'grant' || value === 'deny' ? value : null, available: true};
  } catch {
    return {choice: null, available: false};
  }
}

export function mountAnalyticsPreferences(w = window, d = document) {
  const banner = d.querySelector('[data-analytics-banner]');
  const policy = d.querySelector('[data-analytics-policy]');
  if (!banner && !policy) return;
  const panel = banner || policy;
  const status = panel.querySelector('[data-analytics-status]');
  const buttons = [...panel.querySelectorAll('[data-analytics-choice]')];
  const blocked = w.navigator.globalPrivacyControl === true;
  const render = () => {
    const {choice, available} = readPreference(w);
    if (banner) {
      if (!banner.hidden && (choice || blocked || !available) && banner.contains(d.activeElement)) {
        const main = d.querySelector('main');
        if (main && !main.hasAttribute('tabindex')) main.tabIndex = -1;
        main?.focus({preventScroll: true});
      }
      banner.hidden = Boolean(choice) || blocked || !available;
    }
    if (!policy) return;
    for (const button of buttons) button.disabled = blocked || !available;
    status.textContent = blocked ? 'ブラウザーの Global Privacy Control により無効です。'
      : !available ? 'このブラウザーでは設定を保存できません。'
      : choice === 'grant' ? '現在の設定：許可'
      : choice === 'deny' ? '現在の設定：拒否'
      : '現在の設定：未選択';
  };
  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (blocked) return;
      const choice = button.dataset.analyticsChoice;
      if (choice !== 'grant' && choice !== 'deny') return;
      try {
        w.localStorage.setItem(preferenceKey, choice);
        if (w.localStorage.getItem(preferenceKey) !== choice) throw new Error();
      } catch {
        status.hidden = false;
        status.textContent = '設定を保存できませんでした。ブラウザーの設定をご確認ください。';
        return;
      }
      render();
      w.dispatchEvent(new CustomEvent(preferenceEvent, {detail: choice}));
    });
  }
  w.addEventListener('storage', e => {if (e.key === preferenceKey || e.key === null) render();});
  w.addEventListener('pageshow', render);
  render();
}

if (typeof window !== 'undefined') mountAnalyticsPreferences();
