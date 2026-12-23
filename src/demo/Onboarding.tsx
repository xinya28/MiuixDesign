import React, { useEffect, useState } from 'react';
import { Button, Switch, useMiuixTheme } from '../miuix';
import './onboarding.css';

type Stage = 'intro' | 0 | 1 | 2 | 3 | 4;

export interface OnboardingProps {
  onComplete: () => void;
}

const ArrowLeft: React.FC = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
const CloseIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
);
const CheckMark: React.FC = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.3 4.2L19 6.9" /></svg>
);
const LockIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none"/></svg>
);
const OfflineIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 11a16 16 0 0 0-16 0M17 14.5a10 10 0 0 0-10 0M13.5 18a4.3 4.3 0 0 0-3 0"/><circle cx="12" cy="20" r=".7" fill="currentColor" stroke="none"/><path d="M3 3l18 18"/></svg>
);
const ResetIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4v6h6M20 20v-6h-6"/><path d="M5.4 15a8 8 0 0 0 12.9 2.3L20 14M4 10l1.7-3.3A8 8 0 0 1 18.6 9"/></svg>
);

const ModeArt: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <div className={'ob-mode-art ' + (light ? 'is-light' : 'is-dark')} aria-hidden="true">
    <div className="ob-mode-art__top" />
    <div className="ob-mode-art__bottom" />
  </div>
);

const Splash: React.FC<{ isDark: boolean; onSkip: () => void }> = ({ isDark, onSkip }) => (
  <section className={'ob-root ob-splash' + (isDark ? ' ob-dark' : '')} role="status" aria-live="polite" aria-label="MiuixDesign 首次启动开屏动画">
    <div className="ob-aurora" aria-hidden="true">
      <span className="ob-stream" />
      <i className="ob-orb ob-orb--one" />
      <i className="ob-orb ob-orb--two" />
      <i className="ob-orb ob-orb--three" />
    </div>
    <button type="button" className="ob-splash__skip" onClick={onSkip}>跳过动画</button>
    <div className="ob-splash__center">
      <div className="ob-logo-wrap">
        <span className="ob-ring ob-ring--1" aria-hidden="true" />
        <span className="ob-ring ob-ring--2" aria-hidden="true" />
        <span className="ob-ring ob-ring--3" aria-hidden="true" />
        <img className="ob-logo" src="./favicon.svg" width="118" height="118" alt="MiuixDesign" />
      </div>
      <h1 className="ob-splash__title">MiuixDesign</h1>
      <p className="ob-splash__tagline">让第一次相遇，也有光。</p>
      <p className="ob-splash__status">正在准备你的首次体验…</p>
    </div>
    <div className="ob-progress-line" aria-hidden="true"><i /></div>
    <p className="ob-splash__foot">MiuixDesign · 首次启动引导</p>
  </section>
);

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const { isDark, setColorMode } = useMiuixTheme();
  const [stage, setStage] = useState<Stage>('intro');
  const [accepted, setAccepted] = useState(false);
  const [haptics, setHaptics] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    if (stage !== 'intro') return;
    const reduced = reduceMotion || (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const timer = window.setTimeout(() => setStage(0), reduced ? 1100 : 2900);
    return () => window.clearTimeout(timer);
  }, [stage, reduceMotion]);

  if (stage === 'intro') return <Splash isDark={isDark} onSkip={() => setStage(0)} />;

  const step = stage;
  const goBack = () => { if (step > 0) setStage((step - 1) as Stage); };
  const goNext = () => {
    if (step === 2 && !accepted) return;
    if (step < 4) setStage((step + 1) as Stage);
    else onComplete();
  };
  const backButton = step > 0 ? <button type="button" className="ob-icon-btn" aria-label="上一步" onClick={goBack}><ArrowLeft /></button> : <span />;
  const exitButton = step > 0 ? <button type="button" className="ob-icon-btn" aria-label="退出引导并进入展示" onClick={onComplete}><CloseIcon /></button> : null;
  let body: React.ReactNode;

  if (step === 0) {
    body = (
      <div className="ob-cover">
        <img className="ob-cover__logo" src="./favicon.svg" width="104" height="104" alt="MiuixDesign" />
        <h1 className="ob-brand-title">MiuixDesign</h1>
        <p className="ob-version">v0.1.0 (1)</p>
        <p className="ob-cover__lead">以 Miuix 为设计基准的 HTML 界面展示。选一种外观，认识组件，再用几个平静的步骤探索全部界面。</p>
        <div className="ob-about-card">
          <div className="ob-about-row"><span>沿用 Miuix 设计语言</span><span className="ob-about-row__end">Miuix</span></div>
          <div className="ob-about-row"><span>组件、图标、颜色与文字样式</span><span className="ob-about-row__end">完整展示</span></div>
          <div className="ob-about-row"><span>演示数据仅保存在本机</span><span className="ob-about-row__end">本机</span></div>
        </div>
        <div className="ob-actions ob-actions--split">
          <Button fullWidth onClick={onComplete}>跳过</Button>
          <Button fullWidth variant="primary" onClick={() => setStage(1)}>开始设置</Button>
        </div>
      </div>
    );
  } else if (step === 1) {
    body = (
      <div className="ob-step">
        <div className="ob-step__head"><p className="ob-kicker">外观</p><h1 className="ob-title">选择你的外观模式。</h1><p className="ob-lead">浅色与深色均采用 Miuix 色板。稍后可以在“设置”中切换到莫奈动态取色。</p></div>
        <div className="ob-mode-cards" role="group" aria-label="外观模式">
          <button type="button" className={'ob-mode-card' + (!isDark ? ' is-active' : '')} aria-pressed={!isDark} onClick={() => setColorMode('light')}>
            <ModeArt light />
            <span className="ob-mode-card__label">浅色模式</span>
          </button>
          <button type="button" className={'ob-mode-card' + (isDark ? ' is-active' : '')} aria-pressed={isDark} onClick={() => setColorMode('dark')}>
            <ModeArt />
            <span className="ob-mode-card__label">深色模式</span>
          </button>
        </div>
        <div className="ob-actions ob-actions--single"><Button fullWidth variant="primary" onClick={() => setStage(2)}>下一步</Button></div>
      </div>
    );
  } else if (step === 2) {
    body = (
      <div className="ob-step">
        <div className="ob-step__head"><p className="ob-kicker">隐私与本地数据</p><h1 className="ob-title">明亮，但有边界。</h1><p className="ob-lead">本演示离线运行，状态只保存在此设备上，不使用账户、统计分析或远程字体。</p></div>
        <div className="ob-card ob-privacy-card">
          <div className="ob-privacy"><span className="ob-privacy__icon"><LockIcon /></span><div><strong>只保存在这台设备</strong><p>主题、开关与引导进度存入 localStorage。</p></div></div>
          <div className="ob-privacy"><span className="ob-privacy__icon ob-privacy__icon--green"><OfflineIcon /></span><div><strong>离线也能使用</strong><p>所有脚本、样式与图标都随这份站点一起加载。</p></div></div>
          <div className="ob-privacy"><span className="ob-privacy__icon ob-privacy__icon--warm"><ResetIcon /></span><div><strong>随时可以清空</strong><p>在“设置”中重置演示数据，即可恢复所有默认值。</p></div></div>
        </div>
        <button type="button" className={'ob-consent' + (accepted ? ' is-checked' : '')} role="checkbox" aria-checked={accepted} onClick={() => setAccepted((v) => !v)}>
          <span className="ob-consent__box" aria-hidden="true">{accepted && <CheckMark />}</span>
          <span>我已知晓：本演示的状态仅保存在这台设备上。</span>
        </button>
        <div className="ob-actions ob-actions--single"><Button fullWidth variant="primary" disabled={!accepted} onClick={() => setStage(3)}>同意并继续</Button></div>
      </div>
    );
  } else if (step === 3) {
    body = (
      <div className="ob-step">
        <div className="ob-step__head"><p className="ob-kicker">偏好设置</p><h1 className="ob-title">让它更像你。</h1><p className="ob-lead">选择几个收尾选项。每一项都是真正的 Miuix 开关，之后也可以修改。</p></div>
        <div className="ob-card">
          <div className="ob-pref"><span className="ob-pref__copy"><strong>触感反馈</strong><small>在支持的设备上提供轻触反馈</small></span><Switch checked={haptics} onCheckedChange={setHaptics} ariaLabel="触感反馈" /></div>
          <div className="ob-pref"><span className="ob-pref__copy"><strong>更新提醒</strong><small>仅作为演示提醒，不会发送任何内容</small></span><Switch checked={reminders} onCheckedChange={setReminders} ariaLabel="更新提醒" /></div>
          <div className="ob-pref"><span className="ob-pref__copy"><strong>减弱动效</strong><small>让过渡保持安静、即时</small></span><Switch checked={reduceMotion} onCheckedChange={setReduceMotion} ariaLabel="减弱动效" /></div>
        </div>
        <div className="ob-actions ob-actions--single"><Button fullWidth variant="primary" onClick={() => setStage(4)}>完成设置</Button></div>
      </div>
    );
  } else {
    body = (
      <div className="ob-finish">
        <div className="ob-finish__seal"><CheckMark /></div>
        <h1 className="ob-title">一切就绪。</h1>
        <p className="ob-lead">你的选择已保存在此设备。首页、图标、颜色、文字样式与设置都等待探索。</p>
        <div className="ob-about-card">
          <div className="ob-about-row"><span>外观</span><span className="ob-about-row__end">{isDark ? '深色模式' : '浅色模式'}</span></div>
          <div className="ob-about-row"><span>隐私说明</span><span className="ob-about-row__end">已确认</span></div>
          <div className="ob-about-row"><span>MiuixDesign</span><span className="ob-about-row__end">v0.1.0</span></div>
        </div>
        <div className="ob-actions ob-actions--split">
          <Button fullWidth onClick={goBack}>上一步</Button>
          <Button fullWidth variant="primary" onClick={onComplete}>进入展示</Button>
        </div>
      </div>
    );
  }

  return (
    <section className={'ob-root' + (step === 0 || step === 4 ? ' ob-root--pastel' : '')} aria-label="MiuixDesign 首次启动引导">
      <header className="ob-top">{backButton}<div className="ob-top__right"><span className="ob-progress-label">{step + 1} / 5</span>{exitButton}</div></header>
      <main className="ob-content">{body}</main>
    </section>
  );
};

export default Onboarding;
