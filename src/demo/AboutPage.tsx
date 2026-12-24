import React, { useRef, useState } from 'react';
import {
  ArrowPreference,
  Button,
  Card,
  ChevronLeftIcon,
  HorizontalDivider,
  OverlayBottomSheet,
  Text,
} from '../miuix';
import './about.css';

export interface AboutPageProps {
  onBack: () => void;
}

const REPO_URL = 'https://github.com/xinya28/MiuixDesign';
const MIUIX_URL = 'https://github.com/compose-miuix-ui/miuix';
const REACT_URL = 'https://github.com/FireGuo1145/miuix-react';
const HYPERCEILER_URL = 'https://github.com/ReChronoRain/HyperCeiler';
const INSTALLERX_URL = 'https://github.com/wxxsfxyzm/InstallerX-Revived';
const LICENSE_URL = REPO_URL + '/blob/main/LICENSE';

const openExternal = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

/**
 * About page following the Miuix example's collapsing hero and glass cards.
 * Its information architecture also takes cues from InstallerX-Revived's MiuixAboutPage:
 * a compact version block followed by source, license and third-party rows.
 */
export const AboutPage: React.FC<AboutPageProps> = ({ onBack }) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [noticesOpen, setNoticesOpen] = useState(false);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const heroHeight = heroRef.current?.offsetHeight || 360;
    setProgress(Math.max(0, Math.min(1, el.scrollTop / heroHeight)));
  };

  const scrolled = progress >= 0.92;
  const titleOpacity = Math.max(0, Math.min(1, (progress - 0.35) / 0.2));
  const glowOpacity = Math.max(0, 1 - progress * 1.15);

  return (
    <section className={"about-page" + (scrolled ? " is-scrolled" : "")} aria-label="关于 MiuixDesign">
      <div className="about-bg" style={{ opacity: glowOpacity }} aria-hidden="true" />
      <header
        className="about-topbar"
        style={{
          backgroundColor: scrolled
            ? 'color-mix(in srgb, var(--miuix-surface) 82%, transparent)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(145%)' : undefined,
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(145%)' : undefined,
          borderBottom: scrolled ? '1px solid var(--miuix-divider-line)' : '1px solid transparent',
        }}
      >
        <button type="button" className="about-back" aria-label="返回设置" onClick={onBack}>
          <ChevronLeftIcon size={24} />
        </button>
        <span className="about-topbar-title" aria-hidden={titleOpacity < 0.2} style={{ opacity: titleOpacity }}>关于</span>
      </header>

      <div className="about-scroll" ref={scrollRef} onScroll={handleScroll}>
        <section className="about-hero" ref={heroRef} aria-labelledby="about-title">
          <div className="about-hero-icon">
            <img src="./favicon.svg" width={74} height={74} alt="" />
          </div>
          <h1 id="about-title" className="about-hero-name">MiuixDesign</h1>
          <p className="about-hero-version">v0.1.0 (1)</p>
        </section>

        <div className="about-cards">
          <Card className="about-card">
            <ArrowPreference
              title="查看源代码"
              endActions={<span className="about-end-text">GitHub</span>}
              onClick={() => openExternal(REPO_URL)}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <ArrowPreference
              title="上游 Miuix 仓库"
              endActions={<span className="about-end-text">GitHub</span>}
              onClick={() => openExternal(MIUIX_URL)}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <ArrowPreference
              title="miuix-react 底座"
              endActions={<span className="about-end-text">GitHub</span>}
              onClick={() => openExternal(REACT_URL)}
            />
          </Card>

          <Card className="about-card">
            <ArrowPreference
              title="开源许可证"
              endActions={<span className="about-end-text">MIT</span>}
              onClick={() => openExternal(LICENSE_URL)}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <ArrowPreference
              title="第三方组件与来源"
              onClick={() => setNoticesOpen(true)}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <ArrowPreference
              title="启动 OOBE 参考"
              endActions={<span className="about-end-text">HyperCeiler</span>}
              onClick={() => openExternal(HYPERCEILER_URL)}
            />
          </Card>
        </div>
        <div className="about-tail-space" aria-hidden="true" />
      </div>

      <OverlayBottomSheet open={noticesOpen} onDismiss={() => setNoticesOpen(false)} title="组件与来源">
        <div className="about-notices">
          <Text styleName="body2" color="var(--miuix-on-surface-variant-summary)">
            这个页面是直接基于开源实现改出的展示：组件来自 miuix-react 的 Miuix 移植，外壳参照 Miuix 官方 Web 示例，启动 OOBE 参考 HyperCeiler 的流光欢迎页。
          </Text>
          <a className="about-source" href={MIUIX_URL} target="_blank" rel="noreferrer">
            <strong>compose-miuix-ui/miuix</strong>
            <span>Apache-2.0 · 组件设计、官方 Web 示例与 About 页布局</span>
          </a>
          <a className="about-source" href={REACT_URL} target="_blank" rel="noreferrer">
            <strong>FireGuo1145/miuix-react</strong>
            <span>本项目的 React 组件与主题源码底座</span>
          </a>
          <a className="about-source" href={HYPERCEILER_URL} target="_blank" rel="noreferrer">
            <strong>ReChronoRain/HyperCeiler</strong>
            <span>AGPL-3.0 · 启动 OOBE 布局、配色与动效参考；未复制其源码</span>
          </a>
          <a className="about-source" href={INSTALLERX_URL} target="_blank" rel="noreferrer">
            <strong>wxxsfxyzm/InstallerX-Revived</strong>
            <span>GPL-3.0 · 关于页的版本信息与来源卡片结构参考</span>
          </a>
          <Text styleName="footnote1" color="var(--miuix-on-surface-variant-summary)">
            固定提交、授权说明与完整署名见仓库内的 THIRD_PARTY_NOTICES.md。
          </Text>
          <Button fullWidth variant="primary" onClick={() => setNoticesOpen(false)}>
            完成
          </Button>
        </div>
      </OverlayBottomSheet>
    </section>
  );
};

export default AboutPage;