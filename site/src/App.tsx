import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from 'react';
import {
  Accessibility, ArrowRight, Clock, Code, FileUp, Heart, ListChecks, Moon, Package, Volume2, VolumeX, Palette, Pause, PenTool, Play, RotateCcw,
  Smartphone, Sparkles, Sun, WandSparkles,
} from 'lucide-react';
import {
  Accordion, Badge, Button, ButtonGroup, ButtonIcon, CodeBlock, CopyInput, CtaSection, FeatureGrid, FeatureItem, FeaturedIcon, Footer, Header, Hero as HeroSection,
  IconList, IconListItem, LinkButton, PricingCard, PricingGrid, SectionHeader, SkipLink, Stat as StatItem, StatGroup, Table, TableCard, Tag, Toast, ToastRegion, cx,
} from '@rbbds/ui';
import { Logo } from '../../src/docs/brand/Logo';
import { WHITE, brandScale, contrast } from '../../src/docs/brand/color';
import { BRAND_SKILL, COMPONENTS, CTA, FAQ, FOOTER, HERO, INSTALL, LICENSES, LINKS, NAV, NOT_FOUND, PRICING, REASONS, SKILL_VIDEO, SPONSOR, STATS, STEPS, TRY, UI, VIDEO, VIDEO_SECTION, WHY } from './content';
import { reducedMotion, useCountUp, useDeviceMotionVars, useLogoEyes, useLook, usePointerVars, useReveal, useScrolled, useSponsorToast, type BrandStyle } from './hooks';
import { ComponentTabs, HeroShowcase, MiniPreview } from './Showcase';

type Look = ReturnType<typeof useLook>;

/** The centered heading above a section: the MyUI SectionHeader (Align Center, Size lg) with an eyebrow. */
function SectionHead({ eyebrow, title, text, id }: { eyebrow: string; title: string; text?: string; id: string }) {
  return <SectionHeader className="site-head" data-reveal align="center" size="lg" eyebrow={eyebrow} title={title} description={text} titleId={id} />;
}

const WHY_ICONS: Record<string, ReactNode> = {
  code: <Code />, palette: <Palette />, figma: <PenTool />, accessibility: <Accessibility />, moon: <Moon />, sparkles: <Sparkles />,
};

/** A MyUI Stat whose number counts up when it scrolls into view (site decoration). */
function Stat({ value, prefix = '', suffix, label }: { value: number; prefix?: string; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useCountUp(value, ref);
  return (
    <StatItem
      label={label}
      // The end value is what assistive tech reads; the counting is visual only.
      value={<><span ref={ref} aria-hidden="true">{prefix}{shown}{suffix}</span><span className="rb-visually-hidden">{prefix}{value}{suffix}</span></>}
    />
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

/** The MyUI Hero (Split). The glow, the grid, the tilt and the rise-in are site decoration around it. */
function Hero() {
  const ref = usePointerVars<HTMLDivElement>();
  const motion = useDeviceMotionVars(ref);
  return (
    <div ref={ref} className="site-hero">
      <div className="site-aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="site-grid-bg" aria-hidden="true" />
      <div className="site-container">
        <HeroSection
          layout="split"
          titleId="hero-title"
          badge={<Badge color="brand" size="lg" iconLeading={<Sparkles aria-hidden="true" />}>{HERO.badge}</Badge>}
          title={<>{HERO.titleStart} <span className="site-gradient-text">{HERO.titleAccent}</span></>}
          description={HERO.text}
          actions={
            <>
              <LinkButton href={LINKS.storybook} size="lg" iconTrailing={<ArrowRight aria-hidden="true" />}>{HERO.primary}</LinkButton>
              <LinkButton href="#video" size="lg" hierarchy="secondary" iconLeading={<Play aria-hidden="true" />}>{HERO.secondary}</LinkButton>
            </>
          }
          media={
            <>
              <HeroShowcase />
              {motion.ask && (
                <div className="site-hero__motion">
                  <Button size="sm" hierarchy="secondary" iconLeading={<Smartphone aria-hidden="true" />} onClick={motion.start}>{UI.tilt}</Button>
                </div>
              )}
            </>
          }
        >
          <CopyInput label={HERO.installLabel} value={INSTALL} />
        </HeroSection>
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="site-container" aria-label="MyUI in numbers">
      <StatGroup className="site-stats" data-reveal>
        {STATS.map((s) => <Stat key={s.label} {...s} />)}
      </StatGroup>
    </section>
  );
}

/** Why companies need this: five short lines, right under the hero. */
function Reasons() {
  return (
    <section id="why" className="site-container site-reasons" aria-labelledby="reasons-title">
      <SectionHeader className="site-reasons__intro" data-reveal eyebrow={REASONS.eyebrow} title={REASONS.title} description={REASONS.text} titleId="reasons-title" />
      <IconList className="site-reasons__list" divided>
        {REASONS.items.map((item, i) => (
          <IconListItem key={item.lead} lead={item.lead} data-reveal style={{ '--i': i } as CSSProperties}>{item.text}</IconListItem>
        ))}
      </IconList>
    </section>
  );
}

function Why() {
  return (
    <section id="features" className="site-section site-container" aria-labelledby="why-title">
      <SectionHead id="why-title" {...WHY} />
      <FeatureGrid className="site-bento" aria-labelledby="why-title">
        {WHY.items.map((item, i) => <WhyCard key={item.title} index={i} {...item} />)}
      </FeatureGrid>
    </section>
  );
}

/** A MyUI Feature item (Card). The spotlight that follows the pointer is site decoration: the wrapper passes --mx and --my on. */
function WhyCard({ icon, title, text, index }: { icon: string; title: string; text: string; index: number }) {
  const ref = usePointerVars<HTMLDivElement>();
  return (
    <div ref={ref} className="site-spot-wrap" data-reveal style={{ '--i': index % 3 } as CSSProperties}>
      <FeatureItem className="site-spot" variant="card" icon={<FeaturedIcon icon={WHY_ICONS[icon]} />} title={title}><p>{text}</p></FeatureItem>
    </div>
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
            <CodeBlock code={code} label={TRY.codeLabel} />
          </div>
        </div>

        <SectionHeader className="site-steps-head" data-reveal align="center" headingLevel={3} eyebrow={STEPS.eyebrow} title={STEPS.title} titleId="steps-title" />
        <FeatureGrid className="site-steps" ordered aria-labelledby="steps-title">
          {STEPS.items.map((step, i) => (
            <FeatureItem key={step.title} className="site-step" variant="card" number={i + 1} headingLevel={4} title={step.title} data-reveal style={{ '--i': i } as CSSProperties}>
              <p>{step.text}</p>
              <CodeBlock code={step.code} labels={{ region: `${step.title}: code example`, copy: `Copy code: ${step.title}` }} />
            </FeatureItem>
          ))}
        </FeatureGrid>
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
      <FeatureGrid className="site-flow" columns={4} ordered aria-labelledby="skill-title">
        {BRAND_SKILL.items.map((item, i) => (
          <FeatureItem key={item.title} className="site-flow__item" icon={<FeaturedIcon size="lg" icon={SKILL_ICONS[i]} />} title={item.title} data-reveal style={{ '--i': i } as CSSProperties}>
            <p>{item.text}</p>
          </FeatureItem>
        ))}
      </FeatureGrid>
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
        <PricingGrid className="site-plans" aria-labelledby="pricing-title">
          {PRICING.plans.map((plan, i) => (
            <div key={plan.id} className="site-plan-wrap" data-reveal style={{ '--i': i } as CSSProperties}>
              <PricingCard
                className="site-plan"
                featured={plan.featured}
                badge={plan.href ? <Badge color="success" dot>{PRICING.available}</Badge> : <Badge color="gray" iconLeading={<Clock aria-hidden="true" />}>{PRICING.soon}</Badge>}
                name={plan.name}
                description={plan.text}
                price={`€${plan.price}`}
                period={plan.period}
                features={plan.features}
                action={
                  plan.href
                    ? <LinkButton href={plan.href}>{plan.action}</LinkButton>
                    : <Button hierarchy="secondary" fullWidth aria-disabled="true">{plan.action}</Button>
                }
              />
            </div>
          ))}
        </PricingGrid>
        <p className="site-note" data-reveal>{PRICING.note}</p>
        <p className="site-note" data-reveal>{PRICING.support.text} <a href={LINKS.feedback}>{PRICING.support.feedback}</a> {PRICING.support.or} <a href={LINKS.sponsor}>{PRICING.support.action}</a>.</p>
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

/** The MyUI CTA section (Dark). The glow behind it is site decoration; the wrapper passes the pointer position on. */
function FinalCta() {
  const ref = usePointerVars<HTMLDivElement>();
  return (
    <div className="site-section site-container">
      <div ref={ref} className="site-cta-wrap" data-reveal>
        <CtaSection
          className="site-cta"
          tone="dark"
          titleId="cta-title"
          title={CTA.title}
          description={CTA.text}
          actions={
            <>
              <LinkButton href={LINKS.storybook} size="lg" hierarchy="accent" iconTrailing={<ArrowRight aria-hidden="true" />}>{CTA.primary}</LinkButton>
              <LinkButton href={LINKS.github} size="lg" hierarchy="secondary">{CTA.secondary}</LinkButton>
            </>
          }
        >
          <div className="site-aurora site-aurora--calm" aria-hidden="true"><i /><i /><i /></div>
          <div className="site-cta__install"><CopyInput label={HERO.installLabel} hideLabel value={INSTALL} /></div>
        </CtaSection>
      </div>
    </div>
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
      <SkipLink>{UI.skip}</SkipLink>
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
      <SponsorToast />
    </div>
  );
}

/** A thank-you after the first copy of an install command or code example: once per visitor, not a dialog, closes with the button or Escape. */
function SponsorToast() {
  const { open, close } = useSponsorToast();
  return (
    <ToastRegion>
      {open && (
        <Toast
          color="brand"
          icon={<Heart />}
          title={SPONSOR.title}
          onClose={close}
          actions={<LinkButton href={LINKS.sponsor} hierarchy="link" size="sm" onClick={close}>{SPONSOR.action}</LinkButton>}
        >
          {SPONSOR.text}
        </Toast>
      )}
    </ToastRegion>
  );
}

/** The page Vercel shows for an address that does not exist (site/404.html). Same header and footer as the home page. */
export function NotFoundPage() {
  const look = useLook();
  useLogoEyes();
  return (
    <div className="rb-root site" id="top">
      <SkipLink>{UI.skip}</SkipLink>
      <SiteHeader look={look} base="/" />
      <main id="main" tabIndex={-1} className="site-404">
        <HeroSection
          className="site-404__inner"
          titleId="not-found-title"
          badge={<p className="site-eyebrow">{NOT_FOUND.eyebrow}</p>}
          title={NOT_FOUND.title}
          description={NOT_FOUND.text}
          actions={
            <>
              <LinkButton href="/" size="lg">{NOT_FOUND.home}</LinkButton>
              <LinkButton href={LINKS.storybook} size="lg" hierarchy="secondary">{NOT_FOUND.docs}</LinkButton>
            </>
          }
        />
      </main>
      <SiteFooter base="/" />
    </div>
  );
}

/** The page /licenses/: the icons, flags and fonts MyUI uses, with their copyright lines and license texts. */
export function LicensesPage() {
  const look = useLook();
  useLogoEyes();
  const [overview, ...texts] = LICENSES.sections;
  const table = overview.table!;
  return (
    <div className="rb-root site" id="top">
      <SkipLink>{UI.skip}</SkipLink>
      <SiteHeader look={look} base="/" />
      <main id="main" tabIndex={-1} className="site-legal">
        <div className="site-container site-container--narrow site-legal__inner">
          <HeroSection className="site-legal__head" titleId="licenses-title" title={LICENSES.title} description={LICENSES.intro} />
          <div className="site-legal__overview">
            <TableCard title={overview.heading} headingLevel={2}>
              <Table>
                <thead><tr>{table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{table.rows.map(([part, ...cells]) => <tr key={part}><td>{part}</td>{cells.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
              </Table>
            </TableCard>
            {overview.note && <p className="site-legal__note">{overview.note}</p>}
          </div>
          {texts.map((s, i) => (
            <section key={s.heading} className="site-legal__section" aria-labelledby={`license-${i}`}>
              <h2 id={`license-${i}`} className="site-legal__title">{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter base="/" />
    </div>
  );
}
