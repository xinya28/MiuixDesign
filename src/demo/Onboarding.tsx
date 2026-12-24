import React, { useEffect, useRef, useState } from 'react';
import { Button, Switch, useMiuixTheme } from '../miuix';
import './onboarding.css';

type Stage = 'startup' | 0 | 1 | 2 | 3;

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

/* Original brand glyph for the welcome layer; the Miuix M matches our favicon. */
const BrandMark: React.FC = () => (
  <svg viewBox="0 0 64 64" width="90" height="90" fill="none" aria-hidden="true">
    <rect x="5" y="5" width="54" height="54" rx="17" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.95)" strokeWidth="2.6" />
    <path d="M18 43V21l9 12 5-7 5 7 9-12v22" stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace('#', '');
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ];
}

const GLOW_ORBS = [
  { x: 0.08, y: 0.1, radius: 0.72, color: '#FFE3A6', alpha: 0.68, phase: 0.2, speed: 0.17, dx: 0.06, dy: 0.04 },
  { x: 0.93, y: 0.18, radius: 0.7, color: '#FFD0A1', alpha: 0.58, phase: 1.8, speed: 0.2, dx: 0.07, dy: 0.05 },
  { x: 0.15, y: 0.64, radius: 0.64, color: '#FF6A91', alpha: 0.55, phase: 3.1, speed: 0.23, dx: 0.06, dy: 0.06 },
  { x: 0.88, y: 0.59, radius: 0.65, color: '#FFA07D', alpha: 0.5, phase: 4.3, speed: 0.19, dx: 0.08, dy: 0.05 },
  { x: 0.5, y: 1.02, radius: 0.88, color: '#6C63E9', alpha: 0.7, phase: 2.3, speed: 0.2, dx: 0.07, dy: 0.04 },
  { x: 0.44, y: 0.46, radius: 0.49, color: '#C997FF', alpha: 0.35, phase: 5.5, speed: 0.25, dx: 0.08, dy: 0.06 },
] as const;;

/**
 * A small, dependency-free animated glow. It follows the same visual idea as
 * HyperCeiler's OOBE welcome shader: soft Oklab-like colour clouds, a pale
 * opening halo, and a restrained logo entrance. No third-party shader code is
 * bundled here; the canvas is deliberately kept at 30fps.
 */
const StartupGlow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = 0;
    let width = 1;
    let height = 1;
    const started = performance.now();

    const paint = (time: number) => {
      const w = width;
      const h = height;
      const base = ctx.createLinearGradient(0, 0, w * 0.82, h);
      base.addColorStop(0, '#FFD2B1');
      base.addColorStop(0.28, '#FFB9AA');
      base.addColorStop(0.54, '#FF91AD');
      base.addColorStop(0.79, '#BDA5FF');
      base.addColorStop(1, '#7D70E8');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'source-over';
      for (const orb of GLOW_ORBS) {
        const ox = (orb.x + Math.sin(time * orb.speed + orb.phase) * orb.dx) * w;
        const oy = (orb.y + Math.cos(time * orb.speed * 0.83 + orb.phase) * orb.dy) * h;
        const r = Math.max(w, h) * orb.radius;
        const [red, green, blue] = hexToRgb(orb.color);
        const gradient = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
        gradient.addColorStop(0, `rgba(${red}, ${green}, ${blue}, ${orb.alpha})`);
        gradient.addColorStop(0.4, `rgba(${red}, ${green}, ${blue}, ${orb.alpha * 0.62})`);
        gradient.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(ox - r, oy - r, r * 2, r * 2);
      }

      // Soft violet centre glaze keeps the white mark readable over pastel light.
      const haze = ctx.createRadialGradient(w * 0.5, h * 0.46, 0, w * 0.5, h * 0.46, Math.max(w, h) * 0.46);
      haze.addColorStop(0, 'rgba(76, 43, 128, 0.28)');
      haze.addColorStop(0.58, 'rgba(76, 43, 128, 0.12)');
      haze.addColorStop(1, 'rgba(76, 43, 128, 0)');
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'screen';
      // The opening halo: a broad soft ring that expands and fades once.
      const ringTime = time / 1.2;
      if (ringTime < 1) {
        const p = Math.min(1, ringTime);
        const eased = 1 - Math.pow(1 - p, 3);
        const radius = Math.min(w, h) * (0.04 + eased * 0.78);
        const band = Math.min(w, h) * 0.085 * (1 - p * 0.55);
        const cx = w * 0.5;
        const cy = h * 0.43;
        const ring = ctx.createRadialGradient(cx, cy, Math.max(0, radius - band), cx, cy, radius + band);
        ring.addColorStop(0, 'rgba(255,255,255,0)');
        ring.addColorStop(0.42, `rgba(255,248,239,${0.25 * (1 - p)})`);
        ring.addColorStop(0.5, `rgba(255,255,255,${0.6 * (1 - p)})`);
        ring.addColorStop(0.58, `rgba(255,232,238,${0.20 * (1 - p)})`);
        ring.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = ring;
        ctx.fillRect(0, 0, w, h);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(reduced ? 2.8 : (performance.now() - started) / 1000);
    };
    resize();
    window.addEventListener('resize', resize);

    const tick = (now: number) => {
      if (now - last >= 32) {
        last = now;
        paint((now - started) / 1000);
      }
      raf = window.requestAnimationFrame(tick);
    };
    if (!reduced) raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hco-glow" aria-hidden="true" />;
};

const Startup: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <section className="hco-startup" aria-label="MiuixDesign 首次启动引导">
    <StartupGlow />
    <div className="hco-space-top" aria-hidden="true" />
    <div className="hco-logo-wrap">
      <BrandMark />
    </div>
    <div className="hco-middle">
      <div className="hco-wordmark-wrap">
        <h1 className="hco-wordmark">MiuixDesign</h1>
      </div>
      <button type="button" className="hco-next" aria-label="继续：开始设置" onClick={onNext}>
        <svg viewBox="0 0 31 22" width="29" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 11h25M19 3l8 8-8 8" />
        </svg>
      </button>
    </div>
    <div className="hco-space-bottom" aria-hidden="true" />
  </section>
);

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const { isDark, setColorMode } = useMiuixTheme();
  const [stage, setStage] = useState<Stage>('startup');
  const [accepted, setAccepted] = useState(false);
  const [haptics, setHaptics] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  if (stage === 'startup') return <Startup onNext={() => setStage(0)} />;

  const step = stage;
  const totalSteps = 4;
  const goBack = () => {
    if (step === 0) setStage('startup');
    else setStage((step - 1) as Stage);
  };
  const goNext = () => {
    if (step === 1 && !accepted) return;
    if (step < 3) setStage((step + 1) as Stage);
    else onComplete();
  };
  const backButton = (
    <button type="button" className="ob-icon-btn" aria-label="上一步" onClick={goBack}>
      <ArrowLeft />
    </button>
  );
  const exitButton = (
    <button type="button" className="ob-icon-btn" aria-label="跳过引导，进入展示" onClick={onComplete}>
      <CloseIcon />
    </button>
  );
  let body: React.ReactNode;

  if (step === 0) {
    body = (
      <div className="ob-step">
        <div className="ob-step__head">
          <p className="ob-kicker">外观</p>
          <h1 className="ob-title">选择你的外观模式。</h1>
          <p className="ob-lead">浅色与深色均采用 Miuix 色板。稍后可以在“设置”中切换到莫奈动态取色。</p>
        </div>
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
        <div className="ob-actions ob-actions--single"><Button fullWidth variant="primary" onClick={() => setStage(1)}>下一步</Button></div>
      </div>
    );
  } else if (step === 1) {
    body = (
      <div className="ob-step">
        <div className="ob-step__head">
          <p className="ob-kicker">隐私与本地数据</p>
          <h1 className="ob-title">明亮，但有边界。</h1>
          <p className="ob-lead">本演示离线运行，状态只保存在此设备上，不使用账户、统计分析或远程字体。</p>
        </div>
        <div className="ob-card ob-privacy-card">
          <div className="ob-privacy"><span className="ob-privacy__icon"><LockIcon /></span><div><strong>只保存在这台设备</strong><p>主题与引导完成状态存入 localStorage。</p></div></div>
          <div className="ob-privacy"><span className="ob-privacy__icon ob-privacy__icon--green"><OfflineIcon /></span><div><strong>离线也能使用</strong><p>所有脚本、样式与图标都随这份站点一起加载。</p></div></div>
          <div className="ob-privacy"><span className="ob-privacy__icon ob-privacy__icon--warm"><ResetIcon /></span><div><strong>随时可以清空</strong><p>可随时清除浏览器的站点数据，恢复初始状态。</p></div></div>
        </div>
        <button type="button" className={'ob-consent' + (accepted ? ' is-checked' : '')} role="checkbox" aria-checked={accepted} onClick={() => setAccepted((v) => !v)}>
          <span className="ob-consent__box" aria-hidden="true">{accepted && <CheckMark />}</span>
          <span>我已知晓：本演示的状态仅保存在这台设备上。</span>
        </button>
        <div className="ob-actions ob-actions--single"><Button fullWidth variant="primary" disabled={!accepted} onClick={() => setStage(2)}>同意并继续</Button></div>
      </div>
    );
  } else if (step === 2) {
    body = (
      <div className="ob-step">
        <div className="ob-step__head">
          <p className="ob-kicker">偏好设置</p>
          <h1 className="ob-title">让它更像你。</h1>
          <p className="ob-lead">试用几个收尾开关。它们用于呈现 Miuix Switch 的真实交互。</p>
        </div>
        <div className="ob-card">
          <div className="ob-pref"><span className="ob-pref__copy"><strong>触感反馈</strong><small>演示开关的初始开启状态</small></span><Switch checked={haptics} onCheckedChange={setHaptics} ariaLabel="触感反馈" /></div>
          <div className="ob-pref"><span className="ob-pref__copy"><strong>更新提醒</strong><small>仅用于呈现偏好开关，不会发送通知</small></span><Switch checked={reminders} onCheckedChange={setReminders} ariaLabel="更新提醒" /></div>
          <div className="ob-pref"><span className="ob-pref__copy"><strong>减弱动效</strong><small>在本次引导内减弱页面过渡</small></span><Switch checked={reduceMotion} onCheckedChange={setReduceMotion} ariaLabel="减弱动效" /></div>
        </div>
        <div className="ob-actions ob-actions--single"><Button fullWidth variant="primary" onClick={() => setStage(3)}>完成设置</Button></div>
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
    <section className={'ob-root' + (reduceMotion ? ' ob-reduce-motion' : '')} aria-label="MiuixDesign 首次启动引导">
      <header className="ob-top">
        {backButton}
        <div className="ob-top__right">
          <span className="ob-progress-label">{step + 1} / {totalSteps}</span>
          {exitButton}
        </div>
      </header>
      <main className="ob-content">{body}</main>
    </section>
  );
};

export default Onboarding;