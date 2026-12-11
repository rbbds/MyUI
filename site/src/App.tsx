import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from 'react';
import {
  Accessibility, ArrowRight, Check, Clock, Code, FileUp, ListChecks, Moon, Package, Volume2, VolumeX, Palette, Pause, PenTool, Play, RotateCcw,
  Smartphone, Sparkles, Sun, WandSparkles,
} from 'lucide-react';
import {
  Accordion, Badge, Button, ButtonGroup, ButtonIcon, Card, LinkButton, CopyInput, FeaturedIcon, Footer, Header, Tag, cx,
} from '@rbbds/ui';
import { Logo } from '../../src/docs/brand/Logo';
import { WHITE, brandScale, contrast } from '../../src/docs/brand/color';
import { BRAND_SKILL, COMPONENTS, CTA, FAQ, FOOTER, HERO, INSTALL, LINKS, NAV, NOT_FOUND, PRICING, REASONS, SKILL_VIDEO, STATS, STEPS, TRY, UI, VIDEO, VIDEO_SECTION, WHY } from './content';
import { reducedMotion, useCountUp, useDeviceMotionVars, useLogoEyes, useLook, usePointerVars, useReveal, useScrolled, type BrandStyle } from './hooks';
import { ComponentTabs, HeroShowcase, MiniPreview } from './Showcase';

type Look = ReturnType<typeof useLook>;

/** A link that looks like a MyUI Button. MyUI's Button is always a <button>; a link that navigates must be an <a>. */
function SectionHead({ eyebrow, title, text, id }: { eyebrow: string; title: string; text?: string; id: string }) {
  return (
    <div className="site-head" data-reveal>
      <p className="site-eyebrow">{eyebrow}</p>
      <h2 id={id} className="site-h2">{title}</h2>
      {text && <p className="site-lead">{text}</p>}
    </div>
  );
}

function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <pre className="site-code" tabIndex={0} role="region" aria-label={label}><code>{code}</code></pre>
  );
}

const WHY_ICONS: Record<string, ReactNode> = {
  code: <Code />, palette: <Palette />, figma: <PenTool />, accessibility: <Accessibility />, moon: <Moon />, sparkles: <Sparkles />,
};

function Stat({ value, prefix = '', suffix, label }: { value: number; prefix?: string; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useCountUp(value, ref);
  return (
    <div ref={ref} className="site-stat">
      {/* The end value is what assistive tech reads; the counting is visual only. */}
      <dt className="site-stat__label">{label}</dt>
      <dd className="site-stat__value"><span aria-hidden="true">{prefix}{shown}{suffix}</span><span className="rb-visually-hidden">{prefix}{value}{suffix}</span></dd>
    </div>
  );
}

/** base: '' on the home page, '/' on other pages, so the links in the header still lead to the sections of the home page. */
function SiteHeader({ look, base = '' }: { look: Look; base?: string }) {
  const scrolled = useScrolled();
  const dark = look.theme === 'dark';
  const toggle = (e: MouseEvent<HTMLButtonElement>) => look.setTheme(dark ? 'light' : 'dark', { x: e.clientX, y: e.clientY });
  return (
    <div className={cx('site-header', scrolled && 'is-scrolled')}>
      <Header
        logo={<a href={base ? base : '#top'} className="site-logo-link" aria-label={base ? UI.homePage : UI.home}><Logo tagline="" label="" aria-hidden="true" role="presentation" /></a>}
        links={NAV.map((l) => ({ ...l, href: base + l.href }))}
        actions={
          <>
            <ButtonIcon hierarchy="tertiary" icon={dark ? <Sun /> : <Moon />} aria-label={dark ? UI.toLight : UI.toDark} onClick={toggle} />
            <LinkButton href={LINKS.storybook} size="sm" className="site-header__cta">{HERO.primary}</LinkButton>
          </>
        }
      />
    </div>
  );
}

function Hero() {
  const ref = usePointerVars<HTMLElement>();
  const motion = useDeviceMotionVars(ref);
  return (
    <section ref={ref} className="site-hero" aria-labelledby="hero-title">
      <div className="site-aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="site-grid-bg" aria-hidden="true" />
      <div className="site-container site-hero__inner">
        <div className="site-hero__copy">
          <Badge color="brand" size="lg" iconLeading={<Sparkles aria-hidden="true" />} className="site-rise" style={{ '--i': 0 } as CSSProperties}>{HERO.badge}</Badge>
          <h1 id="hero-title" className="site-display site-rise" style={{ '--i': 1 } as CSSProperties}>
            {HERO.titleStart} <span className="site-gradient-text">{HERO.titleAccent}</span>
          </h1>
          <p className="site-hero__text site-rise" style={{ '--i': 2 } as CSSProperties}>{HERO.text}</p>
          <div className="site-hero__actions site-rise" style={{ '--i': 3 } as CSSProperties}>
            <LinkButton href={LINKS.storybook} size="lg" iconTrailing={<ArrowRight aria-hidden="true" />}>{HERO.primary}</LinkButton>
            <LinkButton href="#video" size="lg" hierarchy="secondary" iconLeading={<Play aria-hidden="true" />}>{HERO.secondary}</LinkButton>
          </div>
          <div className="site-hero__install site-rise" style={{ '--i': 4 } as CSSProperties}>
            <CopyInput label={HERO.installLabel} value={INSTALL} />
          </div>
        </div>
        <div className="site-hero__visual site-rise" style={{ '--i': 3 } as CSSProperties}>
          <HeroShowcase />
          {motion.ask && (
            <div className="site-hero__motion">
              <Button size="sm" hierarchy="secondary" iconLeading={<Smartphone aria-hidden="true" />} onClick={motion.start}>{UI.tilt}</Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="site-container" aria-label="MyUI in numbers">
      <dl className="site-stats" data-reveal>
        {STATS.map((s) => <Stat key={s.label} {...s} />)}
      </dl>
    </section>
  );
}

/** Why companies need this: five short lines, right under the hero. */
function Reasons() {
  return (
    <section id="why" className="site-container site-reasons" aria-labelledby="reasons-title">
      <div className="site-reasons__intro" data-reveal>
        <p className="site-eyebrow">{REASONS.eyebrow}</p>
        <h2 id="reasons-title" className="site-h2 site-h2--sm">{REASONS.title}</h2>
        <p className="site-body">{REASONS.text}</p>
      </div>
      <ul className="site-reasons__list">
        {REASONS.items.map((item, i) => (
          <li key={item.lead} data-reveal style={{ '--i': i } as CSSProperties}>
            <Check aria-hidden="true" />
            <span><strong>{item.lead}</strong> {item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Why() {
  return (
    <section id="features" className="site-section site-container" aria-labelledby="why-title">
      <SectionHead id="why-title" {...WHY} />
      <ul className="site-bento">
        {WHY.items.map((item, i) => <WhyCard key={item.title} index={i} {...item} />)}
      </ul>
    </section>
  );
}

function WhyCard({ icon, title, text, index }: { icon: string; title: string; text: string; index: number }) {
  const ref = usePointerVars<HTMLLIElement>();
  return (
    <li ref={ref} className="site-spot" data-reveal style={{ '--i': index % 3 } as CSSProperties}>
      <FeaturedIcon icon={WHY_ICONS[icon]} />
      <h3 className="site-h3">{title}</h3>
      <p className="site-body">{text}</p>
    </li>
  );
}

const PHONE = '(max-width: 599px)';

/**
 * Phones get the upright video (4:5), wider screens the wide one (16:9). The choice follows the screen width,
 * but never while the video is playing or paused halfway: turning a phone must not restart the video.
 */
function useUpright(player: RefObject<HTMLVideoElement | null>, hasUpright: boolean) {
  const [upright, setUpright] = useState(() => hasUpright && window.matchMedia(PHONE).matches);
  useEffect(() => {
    if (!hasUpright) return;
    const query = window.matchMedia(PHONE);
    const onChange = () => {
      const video = player.current;
      if (video && (!video.paused || video.currentTime > 0)) return;
      setUpright(query.matches);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [player, hasUpright]);
  return upright;
}

function Video() {
  const player = useRef<HTMLVideoElement>(null);
  const upright = useUpright(player, Boolean(VIDEO.mobile.src));
  const file = upright ? VIDEO.mobile : VIDEO;
  return (
    <section id="video" className="site-section site-container" aria-labelledby="video-title">
      <SectionHead id="video-title" eyebrow={VIDEO_SECTION.eyebrow} title={VIDEO_SECTION.title} text={VIDEO_SECTION.text} />
      <div className={cx('site-video', upright && 'site-video--upright')} data-reveal>
        {VIDEO.src ? (
          <video key={file.src} ref={player} className="site-video__player" controls playsInline preload="metadata" poster={file.poster || undefined} aria-label={VIDEO.title}>
            <source src={file.src} type="video/mp4" />
          </video>
        ) : (
          <div className="site-video__soon">
            <div className="site-aurora site-aurora--calm" aria-hidden="true"><i /><i /><i /></div>
            <span className="site-video__play" aria-hidden="true"><Play /></span>
            <Badge color="brand" iconLeading={<Clock aria-hidden="true" />}>{PRICING.soon}</Badge>
            <h3 className="site-h3">{VIDEO_SECTION.soonTitle}</h3>
            <p className="site-body">{VIDEO_SECTION.soonText}</p>
            <LinkButton href="#try" hierarchy="secondary" iconTrailing={<ArrowRight aria-hidden="true" />}>{VIDEO_SECTION.soonAction}</LinkButton>
          </div>
        )}
      </div>
    </section>
  );
}

function TryIt({ look }: { look: Look }) {
  const scale = look.color ? brandScale(look.color) : null;
  const ratio = scale ? contrast(WHITE, scale.scale['600']) : null;
  const attrs = [look.brand !== 'iris' && `data-brand="${look.brand}"`, look.theme === 'dark' && 'data-theme="dark"'].filter(Boolean).join(' ');
  const code = [
    `<html${attrs ? ` ${attrs}` : ''}>`,
    scale ? `\n\n/* Your brand CSS */\n:root {\n  --brand-color-primary-600: ${scale.scale['600']};\n  /* The Brand builder writes all 12 steps. */\n}` : '',
  ].join('');
  return (
    <section id="try" className="site-section site-band" aria-labelledby="try-title">
      <div className="site-container">
        <SectionHead id="try-title" eyebrow={TRY.eyebrow} title={TRY.title} text={TRY.text} />
        <div className="site-try" data-reveal>
          <div className="site-try__controls">
            <div className="site-field">
              <span className="site-label" aria-hidden="true">{TRY.styleLabel}</span>
              <ButtonGroup
                label={TRY.styleLabel}
                value={look.brand}
                onValueChange={(v) => look.setBrand(v as BrandStyle)}
                options={TRY.styles.map((s) => ({ value: s.value, label: s.label }))}
              />
              <p className="site-hint">{TRY.styles.find((s) => s.value === look.brand)?.text}</p>
            </div>
            <div className="site-field">
              <span className="site-label" aria-hidden="true">{TRY.themeLabel}</span>
              <ButtonGroup
                label={TRY.themeLabel}
                value={look.theme}
                onValueChange={(v) => look.setTheme(v === 'dark' ? 'dark' : 'light')}
                options={[{ value: 'light', label: 'Light', icon: <Sun aria-hidden="true" /> }, { value: 'dark', label: 'Dark', icon: <Moon aria-hidden="true" /> }]}
              />
            </div>
            <div className="site-field">
              <span className="site-label" id="try-color">{TRY.colorLabel}</span>
              <div className="site-swatches" role="group" aria-labelledby="try-color">
                {TRY.swatches.map((s) => (
                  <button key={s.hex} type="button" className="site-swatch" aria-pressed={look.color === s.hex} aria-label={s.name} onClick={() => look.setColor(s.hex)}>
                    <span style={{ background: s.hex }} />
                  </button>
                ))}
                <label className="site-swatch site-swatch--custom">
                  <span className="rb-visually-hidden">{TRY.customColor}</span>
                  <input type="color" value={look.color ?? '#4f46e5'} onChange={(e) => look.setColor(e.target.value)} />
                  <Palette aria-hidden="true" />
                </label>
                {look.color && <Button hierarchy="tertiary" size="sm" iconLeading={<RotateCcw aria-hidden="true" />} onClick={() => look.setColor(null)}>{TRY.reset}</Button>}
              </div>
              <p className="site-hint" role="status">
                {ratio !== null && (ratio >= 4.5 ? TRY.contrastOk(ratio.toFixed(1)) : TRY.contrastLow(ratio.toFixed(1)))}
              </p>
            </div>
          </div>
          <div className="site-try__result">
            <MiniPreview />
            <div>
              <p className="site-label">{TRY.codeLabel}</p>
              <CodeBlock code={code} label={TRY.codeLabel} />
            </div>
          </div>
        </div>

        <div className="site-steps-head" data-reveal>
          <p className="site-eyebrow">{STEPS.eyebrow}</p>
          <h3 className="site-h2 site-h2--sm">{STEPS.title}</h3>
        </div>
        <ol className="site-steps">
          {STEPS.items.map((step, i) => (
            <li key={step.title} className="site-step" data-reveal style={{ '--i': i } as CSSProperties}>
              <span className="site-step__number" aria-hidden="true">{i + 1}</span>
              <h4 className="site-h3">{step.title}</h4>
              <p className="site-body">{step.text}</p>
              <CodeBlock code={step.code} label={`${step.title}: code example`} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Marquee() {
  const [paused, setPaused] = useState(false);
  const half = Math.ceil(COMPONENTS.names.length / 2);
  const rows = [COMPONENTS.names.slice(0, half), COMPONENTS.names.slice(half)];
  return (
    <div className={cx('site-marquee', paused && 'is-paused')} data-reveal>
      {/* The moving list is decoration: the same components are in Storybook. It can be paused (WCAG 2.2.2). */}
      <div aria-hidden="true">
        {rows.map((row, r) => (
          <div key={r} className={cx('site-marquee__row', r === 1 && 'site-marquee__row--reverse')}>
            <div className="site-marquee__track">
              {[...row, ...row].map((name, i) => <Tag key={`${name}-${i}`}>{name}</Tag>)}
            </div>
          </div>
        ))}
      </div>
      <ButtonIcon className="site-marquee__pause" hierarchy="secondary" size="sm" icon={paused ? <Play /> : <Pause />} aria-label={paused ? COMPONENTS.play : COMPONENTS.pause} onClick={() => setPaused(!paused)} />
    </div>
  );
}

function Components() {
  return (
    <section id="components" className="site-section" aria-labelledby="components-title">
      <div className="site-container">
        <SectionHead id="components-title" eyebrow={COMPONENTS.eyebrow} title={COMPONENTS.title} text={COMPONENTS.text} />
      </div>
      <Marquee />
      <div className="site-container">
        <div data-reveal>
          <ComponentTabs />
        </div>
        <div className="site-center" data-reveal>
          <LinkButton href={LINKS.storybook} hierarchy="secondary" iconTrailing={<ArrowRight aria-hidden="true" />}>{COMPONENTS.action}</LinkButton>
        </div>
      </div>
    </section>
  );
}

const SKILL_ICONS = [<Package key="a" />, <FileUp key="b" />, <ListChecks key="c" />, <WandSparkles key="d" />];

/**
 * The brand skill demo. It starts by itself when it scrolls into view, without sound and in a loop, and stops
 * when it leaves the screen. It does not start by itself with reduced motion or after the visitor pressed pause.
 * The pause button is always there (WCAG 2.2.2); the sound button turns the music and effects on.
 */
function SkillVideo() {
  const player = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const upright = useUpright(player, Boolean(SKILL_VIDEO.mobile.src));
  const file = upright ? SKILL_VIDEO.mobile : SKILL_VIDEO;
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = player.current;
    if (!video || reducedMotion() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!stopped.current) video.play().catch(() => { /* the browser said no: the play button still works */ });
    }, { threshold: 0.5 });
    io.observe(video);
    return () => io.disconnect();
  }, [file.src]);

  const toggle = () => {
    const video = player.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {}); else video.pause();
  };

  return (
    <div className={cx('site-video site-skill-video', upright && 'site-video--upright')} data-reveal>
      <video
        key={file.src}
        ref={player}
        className="site-video__player"
        muted={muted}
        loop
        playsInline
        preload="metadata"
        poster={file.poster || undefined}
        aria-label={SKILL_VIDEO.title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={file.src} type="video/mp4" />
      </video>
      <div className="site-skill-video__controls">
        <ButtonIcon hierarchy="secondary" icon={playing ? <Pause /> : <Play />} aria-label={playing ? SKILL_VIDEO.pause : SKILL_VIDEO.play} onClick={toggle} />
        <ButtonIcon hierarchy="secondary" icon={muted ? <VolumeX /> : <Volume2 />} aria-label={muted ? SKILL_VIDEO.soundOn : SKILL_VIDEO.soundOff} onClick={() => setMuted(!muted)} />
      </div>
    </div>
  );
}

function BrandSkill() {
  return (
    <section id="brand-skill" className="site-section site-container" aria-labelledby="skill-title">
      <SectionHead id="skill-title" eyebrow={BRAND_SKILL.eyebrow} title={BRAND_SKILL.title} text={BRAND_SKILL.text} />
      {SKILL_VIDEO.src && <SkillVideo />}
      <ol className="site-flow">
        {BRAND_SKILL.items.map((item, i) => (
          <li key={item.title} className="site-flow__item" data-reveal style={{ '--i': i } as CSSProperties}>
            <FeaturedIcon size="lg" icon={SKILL_ICONS[i]} />
            <h3 className="site-h3">{item.title}</h3>
            <p className="site-body">{item.text}</p>
          </li>
        ))}
      </ol>
      <div className="site-center" data-reveal>
        <LinkButton href={LINKS.brandSkill} hierarchy="secondary" iconTrailing={<ArrowRight aria-hidden="true" />}>{BRAND_SKILL.action}</LinkButton>
      </div>
      <p className="site-note" data-reveal>{BRAND_SKILL.note}</p>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="site-section site-band" aria-labelledby="pricing-title">
      <div className="site-container">
        <SectionHead id="pricing-title" eyebrow={PRICING.eyebrow} title={PRICING.title} text={PRICING.text} />
        <ul className="site-plans">
          {PRICING.plans.map((plan, i) => (
            <li key={plan.id} data-reveal style={{ '--i': i } as CSSProperties}>
              <Card
                className={cx('site-plan', plan.featured && 'site-plan--featured')}
                elevated={plan.featured}
                title={plan.name}
                description={plan.text}
                meta={plan.available ? <Badge color="success" dot>Available now</Badge> : <Badge color="gray" iconLeading={<Clock aria-hidden="true" />}>{PRICING.soon}</Badge>}
                actions={
                  plan.available
                    ? <LinkButton href={LINKS.npm} className="site-plan__action">{plan.action}</LinkButton>
                    : <Button hierarchy="secondary" fullWidth aria-disabled="true">{plan.action}</Button>
                }
              >
                <p className="site-price">
                  <span className="site-price__amount">€{plan.price}</span>
                  <span className="site-price__period">{plan.period}</span>
                </p>
                <ul className="site-checks">
                  {plan.features.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
        <p className="site-note" data-reveal>{PRICING.note}</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="site-section site-container site-container--narrow" aria-labelledby="faq-title">
      <SectionHead id="faq-title" eyebrow={FAQ.eyebrow} title={FAQ.title} />
      <div data-reveal>
        <Accordion
          allowMultiple={false}
          defaultValue={[FAQ.items[0].id]}
          items={FAQ.items.map((item) => ({ id: item.id, title: item.q, content: <p className="site-body">{item.a}</p> }))}
        />
      </div>
    </section>
  );
}

function FinalCta() {
  const ref = usePointerVars<HTMLDivElement>();
  return (
    <section className="site-section site-container" aria-labelledby="cta-title">
      <div ref={ref} className="site-cta" data-reveal data-theme="dark">
        <div className="site-aurora site-aurora--calm" aria-hidden="true"><i /><i /><i /></div>
        <h2 id="cta-title" className="site-h2">{CTA.title}</h2>
        <p className="site-lead">{CTA.text}</p>
        <div className="site-cta__install"><CopyInput label={HERO.installLabel} hideLabel value={INSTALL} /></div>
        <div className="site-hero__actions">
          <LinkButton href={LINKS.storybook} size="lg" hierarchy="accent" iconTrailing={<ArrowRight aria-hidden="true" />}>{CTA.primary}</LinkButton>
          <LinkButton href={LINKS.github} size="lg" hierarchy="secondary">{CTA.secondary}</LinkButton>
        </div>
      </div>
    </section>
  );
}

function SiteFooter({ base = '' }: { base?: string }) {
  const columns = FOOTER.groups.map((g) => ({ ...g, links: g.links.map((l) => ({ ...l, href: l.href.startsWith('#') ? base + l.href : l.href })) }));
  return (
    <Footer
      className="site-footer"
      logo={<Logo tagline={FOOTER.tagline} />}
      columns={columns}
      legalLinks={FOOTER.legal}
      copyright={FOOTER.copyright}
    />
  );
}

export function App() {
  const look = useLook();
  useReveal();
  useLogoEyes();
  return (
    <div className="rb-root site" id="top">
      <a className="site-skip" href="#main">{UI.skip}</a>
      <SiteHeader look={look} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Reasons />
        <Stats />
        <Why />
        <Video />
        <TryIt look={look} />
        <Components />
        <BrandSkill />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

/** The page Vercel shows for an address that does not exist (site/404.html). Same header and footer as the home page. */
export function NotFoundPage() {
  const look = useLook();
  useLogoEyes();
  return (
    <div className="rb-root site" id="top">
      <a className="site-skip" href="#main">{UI.skip}</a>
      <SiteHeader look={look} base="/" />
      <main id="main" tabIndex={-1} className="site-404">
        <div className="site-404__inner">
          <p className="site-eyebrow">{NOT_FOUND.eyebrow}</p>
          <h1 className="site-h2">{NOT_FOUND.title}</h1>
          <p className="site-lead">{NOT_FOUND.text}</p>
          <div className="site-404__actions">
            <LinkButton href="/" size="lg">{NOT_FOUND.home}</LinkButton>
            <LinkButton href={LINKS.storybook} size="lg" hierarchy="secondary">{NOT_FOUND.docs}</LinkButton>
          </div>
        </div>
      </main>
      <SiteFooter base="/" />
    </div>
  );
}
