import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Accessibility, Code, Moon, Palette, PenTool, Sparkles, Bell, Briefcase, ChartColumn, CircleHelp, FileText, FolderKanban, House, ListChecks, ListFilter, Settings, Users, Wallet, Lock, Mail, Smartphone, User } from 'lucide-react';
import { Logo as BrandLogo } from '../docs/brand/Logo';
import { Button, ButtonIcon, LinkButton } from '../components/Button/Button';
import { Avatar, FeaturedIcon } from '../components/Display/Display';
import { Input } from '../components/Form/Input';
import { PasswordInput } from '../components/Portal/PasswordInput';
import { Alert } from '../components/Overlay/Alert';
import { Footer } from '../components/Navigation/Footer';
import { Select } from '../components/Form/Select';
import { Textarea } from '../components/Form/Textarea';
import { Checkbox } from '../components/Selection/Checkbox';
import { SelectionCard, SelectionCardGroup } from '../components/Selection/SelectionCard';
import { Breadcrumbs, NavItem, Pagination } from '../components/Navigation/Navigation';
import { Header, Sidebar, SidebarUser } from '../components/Navigation/AppShell';
import { BottomNavigation, BottomNavItem } from '../components/Navigation/BottomNavigation';
import { Stepper } from '../components/Navigation/Stepper';
import { Slideout } from '../components/Overlay/Slideout';
import { Banner } from '../components/Portal/Banner';
import { PageHeader } from '../components/Portal/PageHeader';
import { MetricCard } from '../components/Portal/MetricCard';
import { ActivityFeed, ActivityItem } from '../components/Portal/ActivityFeed';
import { DescriptionItem, DescriptionList } from '../components/Portal/DescriptionList';
import { DocumentItem, DocumentList } from '../components/Portal/DocumentList';
import { ProductCard, ProductGrid } from '../components/Commerce/ProductCard';
import { ActiveFilters, FilterGroup } from '../components/Commerce/Filters';
import { products } from '../components/Commerce/demo-data';
import { Accordion } from '../components/Content/Content';
import { List, ListItem } from '../components/Display/List';
import { ButtonGroup } from '../components/Button/ButtonGroup';
import { Toggle } from '../components/Selection/Checkbox';
import { Badge } from '../components/Display/Display';
import { SectionHeader } from '../components/Portal/SectionHeader';
import { SkipLink } from '../components/Navigation/SkipLink';
import { Hero } from '../components/Marketing/Hero';
import { FeatureGrid, FeatureItem, PricingGrid, TestimonialGrid } from '../components/Marketing/FeatureItem';
import { PricingCard } from '../components/Marketing/PricingCard';
import { Testimonial } from '../components/Marketing/Testimonial';
import { CtaSection } from '../components/Marketing/CtaSection';
import './templates.css';

const meta: Meta = {
  title: 'Templates',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Page templates, the same as the Templates page in Figma. Log in, Sign up and Forgot password have no header or footer: one task, nothing else on the page. Every spacing and width comes from the layout tokens (`--layout-*`), so the pages follow the breakpoints. Resize the viewport to see them adapt: below 900px the Sidebar makes way for a header and Bottom navigation, and the Shop filters move into a Slideout.' } },
  },
};
export default meta;
type Story = StoryObj;

const Logo = () => (
  <a href="#" aria-label="MyUI home" style={{ display: 'inline-flex', textDecoration: 'none' }}>
    <BrandLogo size="small" tagline="" label="MyUI" />
  </a>
);

/* ---------- App shell: Sidebar on wide screens, a header and Bottom navigation below 900px ---------- */
type AppSection = 'home' | 'settings' | 'none';
function AppShell({ current, children }: { current: AppSection; children: ReactNode }) {
  return (
    <div className="rb-template rb-template--app">
      <div className="rb-template__mobile-header">
        <Header logo={<Logo />} actions={<ButtonIcon hierarchy="tertiary" icon={<Bell />} aria-label="Notifications" />} />
      </div>
      <div className="rb-template__body">
        <div className="rb-template__sidebar">
          <Sidebar
            logo={<Logo />}
            footer={<><NavItem href="#" icon={<Settings />} active={current === 'settings'}>Settings</NavItem><NavItem href="#" icon={<CircleHelp />}>Help</NavItem></>}
            user={<SidebarUser avatar={<Avatar name="Sanne de Vries" initials="SV" />} name="Sanne de Vries" email="sanne@example.com" />}
          >
            <NavItem href="#" icon={<House />} active={current === 'home'}>Home</NavItem>
            <NavItem href="#" icon={<FolderKanban />} count={12}>Projects</NavItem>
            <NavItem href="#" icon={<ListChecks />}>Tasks</NavItem>
            <NavItem href="#" icon={<ChartColumn />}>Reports</NavItem>
            <NavItem href="#" icon={<Users />}>Team</NavItem>
          </Sidebar>
        </div>
        <main className="rb-template__main">{children}</main>
      </div>
      <div className="rb-template__bottom-nav">
        <BottomNavigation>
          <BottomNavItem href="#" icon={<House />} active={current === 'home'}>Home</BottomNavItem>
          <BottomNavItem href="#" icon={<FolderKanban />}>Projects</BottomNavItem>
          <BottomNavItem href="#" icon={<ListChecks />} badge>Tasks</BottomNavItem>
          <BottomNavItem href="#" icon={<ChartColumn />}>Reports</BottomNavItem>
          <BottomNavItem href="#" icon={<Settings />} active={current === 'settings'}>Settings</BottomNavItem>
        </BottomNavigation>
      </div>
    </div>
  );
}

const siteHeader = <Header logo={<Logo />} links={[{ label: 'Home', href: '#' }, { label: 'Projects', href: '#', current: true }, { label: 'Team', href: '#' }]} actions={<Avatar name="Sanne de Vries" initials="SV" />} />;

/** A website-style page: a header with links on top and the content in the middle. */
function SiteShell({ banner, children }: { banner?: ReactNode; children: ReactNode }) {
  return (
    <div className="rb-template">
      {siteHeader}
      {banner}
      <main className="rb-template__page">
        <div className="rb-template__content">{children}</div>
      </main>
    </div>
  );
}

/** Account and Settings work with a website header or inside the app shell with a Sidebar (after log in). */
type NavigationArgs = { navigation: 'Header' | 'Sidebar' };
const navigationArg = {
  args: { navigation: 'Header' } as NavigationArgs,
  argTypes: { navigation: { name: 'Navigation', control: { type: 'inline-radio' as const }, options: ['Header', 'Sidebar'] as const, description: 'Header: a website header. Sidebar: the app shell after log in, the same as Dashboard.' } },
};

/* ---------- Dashboard ---------- */
export const Dashboard: Story = {
  render: () => (
    <AppShell current="home">
      <PageHeader title="Dashboard" description="Overview of your workspace." actions={<Button size="sm">New project</Button>} />
      <section aria-labelledby="tpl-kpi">
        <h2 id="tpl-kpi" className="rb-visually-hidden">Key figures</h2>
        <div className="rb-template__row">
          <MetricCard label="Team members" value="1,204" delta="+18" trend="up" meta="this month" icon={<FeaturedIcon size="sm" icon={<Users />} />} />
          <MetricCard label="Monthly invoice" value="€24,580" delta="+2.1%" trend="up" meta="vs last month" icon={<FeaturedIcon size="sm" icon={<Wallet />} />} />
          <MetricCard label="Open tasks" value="7" delta="−3" trend="down" meta="to do" icon={<FeaturedIcon size="sm" icon={<Briefcase />} />} />
          <MetricCard label="Documents" value="42" delta="0" trend="neutral" meta="new" icon={<FeaturedIcon size="sm" icon={<FileText />} />} />
        </div>
      </section>
      <div className="rb-template__row">
        <DocumentList title="Recent documents" actions={<Button hierarchy="link" size="sm">View all</Button>}>
          <DocumentItem title="Quarterly report Q3" href="#" meta="PDF, Oct 12" unread />
          <DocumentItem title="Invoice October" href="#" meta="PDF, Oct 1" />
          <DocumentItem title="Project plan" href="#" meta="PDF, Sep 18" />
        </DocumentList>
        <section aria-labelledby="tpl-activity">
          <h2 id="tpl-activity" className="rb-visually-hidden">Activity</h2>
          <ActivityFeed>
            <ActivityItem title="Sanne added 3 tasks" time="9:14 AM" />
            <ActivityItem title="Invoice October was paid" time="Yesterday" />
            <ActivityItem title="Tom joined the team" time="Oct 10" />
          </ActivityFeed>
        </section>
      </div>
    </AppShell>
  ),
};

/* ---------- Account ---------- */
const accountContent = (
  <>
    <PageHeader breadcrumbs={<Breadcrumbs items={[{ label: 'Workspace', href: '#' }, { label: 'Account', href: '#' }, { label: 'My details' }]} />} title="My details" description="Check your details and change them right away." />
    <div className="rb-template__row">
      <DescriptionList title="Personal details" actions={<Button hierarchy="secondary" size="sm">Change</Button>}>
        <DescriptionItem label="Name">Sanne de Vries</DescriptionItem>
        <DescriptionItem label="Email address">sanne@example.com</DescriptionItem>
        <DescriptionItem label="Member since">11/06/2026</DescriptionItem>
      </DescriptionList>
      <DocumentList title="Documents">
        <DocumentItem title="Invoice October" href="#" meta="PDF, Oct 1" unread />
        <DocumentItem title="Terms of service" href="#" meta="PDF, Jan 4" />
      </DocumentList>
    </div>
  </>
);

export const Account: StoryObj<NavigationArgs> = {
  ...navigationArg,
  render: ({ navigation }) => navigation === 'Sidebar'
    ? <AppShell current="none">{accountContent}</AppShell>
    : <SiteShell banner={<Banner color="info" title="Maintenance on Saturday.">The app is unavailable from 8:00 AM to 12:00 PM.</Banner>}>{accountContent}</SiteShell>,
};

/* ---------- Settings ---------- */
function SettingsContent() {
  const [on, setOn] = useState({ email: true, push: false, alerts: true });
  const set = (k: keyof typeof on) => (e: { target: { checked: boolean } }) => setOn({ ...on, [k]: e.target.checked });
  return (
    <>
      <PageHeader title="Settings" description="Manage your profile, notifications and how the app looks." />
      <div className="rb-template__settings">
        <nav className="rb-template__settings-nav" aria-label="Settings">
          <List aria-label="Settings sections">
            <ListItem href="#" leading={<Settings aria-hidden />} title="General" selected />
            <ListItem href="#" leading={<User aria-hidden />} title="Profile" />
            <ListItem href="#" leading={<Lock aria-hidden />} title="Privacy" />
            <ListItem href="#" leading={<Mail aria-hidden />} title="Email" />
          </List>
        </nav>
        <div className="rb-template__stack">
          <List title="Notifications">
            <ListItem leading={<Mail aria-hidden />} title="Email" description="News and product updates" control={<Toggle checked={on.email} onChange={set('email')} />} />
            <ListItem leading={<Smartphone aria-hidden />} title="Push" description="On this device" control={<Toggle checked={on.push} onChange={set('push')} />} />
            <ListItem leading={<Lock aria-hidden />} title="Security alerts" description="New sign-ins and password changes" control={<Toggle checked={on.alerts} onChange={set('alerts')} />} />
          </List>
          <List title="Appearance">
            <ListItem title="Theme" description="Light, dark or like your device" trailing={<ButtonGroup label="Theme" defaultValue="system" options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'System' }]} />} />
          </List>
        </div>
      </div>
    </>
  );
}

export const SettingsPage: StoryObj<NavigationArgs> = {
  name: 'Settings',
  ...navigationArg,
  parameters: { docs: { description: { story: 'On wide screens the sections are a menu next to the settings. Below 900px they are a list with chevrons on top: the usual pattern on phones, where each section opens its own page. Other patterns for small screens: an Accordion, for a few short sections on one page (gets long with many controls), or a Select or Tabs on top, for 3 to 5 sections (shows less of what is there). Pick what fits the number and size of your sections.' } } },
  render: ({ navigation }) => navigation === 'Sidebar'
    ? <AppShell current="settings"><SettingsContent /></AppShell>
    : <SiteShell><SettingsContent /></SiteShell>,
};

/* ---------- Shop ---------- */
const brandOptions = [{ value: 'Northlight', label: 'Northlight', count: 8 }, { value: 'Clay Studio', label: 'Clay Studio', count: 5 }, { value: 'Stride', label: 'Stride', count: 3 }];

export const Shop: Story = {
  render: () => {
    const [brands, setBrands] = useState<string[]>(['Northlight']);
    const [open, setOpen] = useState(false);
    const filters = <FilterGroup title="Brand" options={brandOptions} value={brands} onValueChange={setBrands} />;
    return (
      <div className="rb-template">
        {siteHeader}
        <main className="rb-template__page">
          <div className="rb-template__content">
            <PageHeader breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Products' }]} />} title="Products" divider={false} />
            <div className="rb-template__shop">
              <aside className="rb-template__filters" aria-labelledby="tpl-filters"><h2 id="tpl-filters" className="rb-visually-hidden">Filters</h2>{filters}</aside>
              <div className="rb-template__results">
                <div className="rb-template__toolbar">
                  <ActiveFilters resultCount={products.length} filters={brands.map((b) => ({ id: b, label: b }))} onRemove={(id) => setBrands((x) => x.filter((y) => y !== id))} onClear={() => setBrands([])} />
                  <Button className="rb-template__filter-button" hierarchy="secondary" size="sm" iconLeading={<ListFilter aria-hidden />} onClick={() => setOpen(true)}>Filters</Button>
                </div>
                <h2 className="rb-visually-hidden">Results</h2>
                <ProductGrid aria-label="Products">
                  {products.map((p) => <ProductCard key={p.id} href="#" title={p.title} meta={p.meta} price={p.price} compareAt={p.compareAt} rating={p.rating} reviewCount={p.reviewCount} image={{ src: p.image }} stock={p.stock} />)}
                </ProductGrid>
                <Pagination page={1} pageCount={10} onPageChange={() => undefined} />
              </div>
            </div>
          </div>
        </main>
        <Slideout open={open} onClose={() => setOpen(false)} title="Filters" size="sm">{filters}</Slideout>
      </div>
    );
  },
};

/* ---------- Form ---------- */
export const Form: Story = {
  render: () => (
    <div className="rb-template">
      {siteHeader}
      <main className="rb-template__page">
        <div className="rb-template__content rb-template__content--form">
          <Stepper current={2} steps={[{ title: 'Account', href: '#' }, { title: 'Company', href: '#' }, { title: 'Details' }, { title: 'Review' }]} />
          <PageHeader title="Your details" description="We use these details for your invoices." divider={false} />
          <form className="rb-template__fields" onSubmit={(e) => e.preventDefault()}>
            <Input label="Full name" autoComplete="name" required />
            <Input label="Email" type="email" autoComplete="email" required />
            <Select label="Country" options={[{ value: 'nl', label: 'Netherlands' }, { value: 'be', label: 'Belgium' }, { value: 'de', label: 'Germany' }]} />
            <Textarea label="Notes" hint="Optional" />
            <SelectionCardGroup legend="Billing" columns={2}>
              <SelectionCard name="billing" value="monthly" title="Pay monthly" description="€29 per month" defaultChecked />
              <SelectionCard name="billing" value="yearly" title="Pay yearly" description="€290 per year" />
            </SelectionCardGroup>
            <Checkbox label="I agree to the terms of service" required />
            <div className="rb-template__actions">
              <Button hierarchy="secondary" type="button">Previous</Button>
              <Button type="submit">Continue</Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  ),
};

/* ---------- Log in, Sign up, Forgot password ---------- */
function AuthPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <div className="rb-template rb-template--plain rb-template--auth">
      <main className="rb-template__page">
        <div className="rb-template__content rb-template__content--auth">
          <div className="rb-template__head">
            <Logo />
            <PageHeader title={title} description={description} divider={false} />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}

export const LogIn: Story = {
  name: 'Log in',
  render: () => (
    <AuthPage title="Log in" description="Welcome back. Log in with your email address.">
      <form className="rb-template__fields" onSubmit={(e) => e.preventDefault()}>
        <Input label="Email address" type="email" autoComplete="email" placeholder="name@example.com" required />
        <PasswordInput label="Password" autoComplete="current-password" required />
        <div className="rb-template__options">
          <Checkbox label="Remember me" />
          <LinkButton href="#" hierarchy="link">Forgot password?</LinkButton>
        </div>
        <Button type="submit" fullWidth>Log in</Button>
      </form>
      <p className="rb-template__switch">No account yet? <LinkButton href="#" hierarchy="link">Sign up</LinkButton></p>
    </AuthPage>
  ),
};

export const SignUp: Story = {
  name: 'Sign up',
  render: () => (
    <AuthPage title="Create an account" description="It takes less than a minute.">
      <form className="rb-template__fields" onSubmit={(e) => e.preventDefault()}>
        <Input label="Full name" autoComplete="name" placeholder="Your name" required />
        <Input label="Email address" type="email" autoComplete="email" placeholder="name@example.com" hint="We send a link to confirm this address." required />
        <PasswordInput label="Password" autoComplete="new-password" showStrength required />
        <Checkbox label="I agree to the terms and the privacy statement" hint="Read them before you continue." required />
        <Button type="submit" fullWidth>Create account</Button>
      </form>
      <p className="rb-template__switch">Already have an account? <LinkButton href="#" hierarchy="link">Log in</LinkButton></p>
    </AuthPage>
  ),
};

/** After "Send link" the page shows the second state. Focus moves to its title, and the alert is announced. */
function ForgotPassword({ initiallySent = false }: { initiallySent?: boolean }) {
  const [sent, setSent] = useState(initiallySent);
  const [email, setEmail] = useState('name@example.com');
  const [again, setAgain] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!sent || !moved.current) return;
    // The title is not a control, so it gets tabindex -1 to take the focus.
    const h = box.current?.querySelector<HTMLElement>('h1');
    h?.setAttribute('tabindex', '-1');
    h?.focus();
  }, [sent]);
  if (sent) {
    return (
      <div ref={box}>
        <AuthPage title="Check your email" description={`If there is an account for ${email}, you get an email with a link to choose a new password.`}>
          <Alert color="success" title={again ? 'Email sent again' : 'Email sent'} role="status">The link works for 1 hour. Check your spam folder if you do not see it.</Alert>
          <p className="rb-template__switch">No email? <Button hierarchy="link" type="button" onClick={() => setAgain(true)}>Send it again</Button></p>
          <p className="rb-template__switch"><LinkButton href="#" hierarchy="link">Back to log in</LinkButton></p>
        </AuthPage>
      </div>
    );
  }
  return (
    <AuthPage title="Forgot your password?" description="Fill in your email address. We send you a link to choose a new password.">
      <form className="rb-template__fields" onSubmit={(e) => { e.preventDefault(); const v = new FormData(e.currentTarget).get('email'); if (typeof v === 'string' && v) setEmail(v); moved.current = true; setSent(true); }}>
        <Input label="Email address" name="email" type="email" autoComplete="email" placeholder="name@example.com" required />
        <Button type="submit" fullWidth>Send link</Button>
      </form>
      <p className="rb-template__switch"><LinkButton href="#" hierarchy="link">Back to log in</LinkButton></p>
    </AuthPage>
  );
}

export const ForgotPasswordForm: Story = { name: 'Forgot password', render: () => <ForgotPassword /> };
export const ForgotPasswordSent: Story = { name: 'Forgot password: sent', render: () => <ForgotPassword initiallySent /> };

/* ---------- Not found (404) ---------- */
export const NotFound: Story = {
  name: 'Not found (404)',
  render: () => (
    <div className="rb-template rb-template--plain rb-template--center">
      {siteHeader}
      <main className="rb-template__page">
        <div className="rb-template__content rb-template__content--center">
          <p className="rb-template__eyebrow">Error 404</p>
          <PageHeader title="We cannot find this page" description="The page may have moved, or the link has a typo. Check the address, or go to the home page." divider={false} />
          <div className="rb-template__center-actions">
            <LinkButton href="#">Go to the home page</LinkButton>
            <LinkButton href="#" hierarchy="secondary">Contact us</LinkButton>
          </div>
        </div>
      </main>
      <Footer logo={<Logo />} links={[{ label: 'About us', href: '#' }, { label: 'Contact', href: '#' }, { label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }]} copyright="© 2026 Company name. All rights reserved." />
    </div>
  ),
};

/* ---------- Marketing ---------- */
const heroImage = `data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='600'><rect width='1200' height='600' fill='#e5e7eb'/></svg>")}`;
const features = [[<Code key="a" />, 'Fast to start', 'Set up your first project in an afternoon.'], [<Palette key="b" />, 'Your brand', 'Change colors, fonts and the logo in one place.'], [<PenTool key="c" />, 'Works together', 'The same names in design and in code.'], [<Accessibility key="d" />, 'Accessible', 'Keyboard, focus and screen reader names are built in.'], [<Moon key="e" />, 'Light and Dark', 'Every color has a value for Light and for Dark.'], [<Sparkles key="f" />, 'No lock-in', 'Use as much or as little as you like.']] as const;
const quote = { quote: 'Write the words of a real customer here. One or two sentences about what changed for them.', name: 'Name Surname', jobTitle: 'Role, Company', avatar: <Avatar name="Name Surname" initials="NS" /> };

/** A marketing page made of library components only: Hero, Feature item, Pricing card, Testimonial, Section header with Accordion, CTA section and Footer. The quotes are placeholders. */
export const Marketing: Story = {
  render: () => (
    <div className="rb-template rb-template--plain" style={{ position: 'relative' }}>
      <SkipLink href="#marketing-main" />
      <Header logo={<Logo />} links={[{ label: 'Features', href: '#' }, { label: 'Pricing', href: '#' }, { label: 'FAQ', href: '#' }]} actions={<LinkButton href="#" size="sm">Get started</LinkButton>} />
      <main id="marketing-main" tabIndex={-1}>
        <div className="rb-template__band">
          <Hero titleId="mk-hero" badge={<Badge color="brand">New: version 2.0</Badge>} title="A short promise in a few words" description="One or two sentences that say what the product does and for whom." actions={<><LinkButton href="#" size="lg">Get started</LinkButton><LinkButton href="#" size="lg" hierarchy="secondary">Learn more</LinkButton></>} media={<img src={heroImage} alt="" />} />
        </div>
        <section className="rb-template__band rb-template__band--alt" aria-labelledby="mk-features">
          <div className="rb-template__content">
            <SectionHeader titleId="mk-features" align="center" size="lg" eyebrow="Features" title="Why teams choose us" description="Six reasons in one line each." />
            <FeatureGrid aria-labelledby="mk-features">{features.map(([i, t, x]) => <FeatureItem key={t} variant="card" icon={<FeaturedIcon icon={i} />} title={t}><p>{x}</p></FeatureItem>)}</FeatureGrid>
          </div>
        </section>
        <section className="rb-template__band" aria-labelledby="mk-pricing">
          <div className="rb-template__content">
            <SectionHeader titleId="mk-pricing" align="center" size="lg" eyebrow="Pricing" title="Simple prices" description="Pick a plan. You can change it at any time." />
            <PricingGrid aria-labelledby="mk-pricing">
              <PricingCard name="Starter" description="Free for small teams." price="€0" period="Free, forever" features={['Up to 3 projects', 'Up to 2 team members']} action={<LinkButton href="#" hierarchy="secondary">Get started</LinkButton>} />
              <PricingCard featured badge={<Badge color="brand">Most popular</Badge>} name="Pro" description="For a team that ships every week." price="€29" period="per month" features={['Unlimited projects', 'Up to 10 team members', 'Version history of 1 year']} action={<LinkButton href="#">Choose Pro</LinkButton>} />
              <PricingCard name="Business" description="For a company with many teams." price="€99" period="per month" features={['Everything in Pro', 'Single sign-on']} action={<LinkButton href="#" hierarchy="secondary">Contact sales</LinkButton>} />
            </PricingGrid>
          </div>
        </section>
        <section className="rb-template__band rb-template__band--alt" aria-labelledby="mk-quotes">
          <div className="rb-template__content">
            <SectionHeader titleId="mk-quotes" align="center" size="lg" eyebrow="Customers" title="What customers say" description="Use real quotes only, with permission." />
            <TestimonialGrid aria-labelledby="mk-quotes"><Testimonial {...quote} /><Testimonial {...quote} /><Testimonial {...quote} /></TestimonialGrid>
          </div>
        </section>
        <section className="rb-template__band" aria-labelledby="mk-faq">
          <div className="rb-template__content rb-template__content--form">
            <SectionHeader titleId="mk-faq" align="center" size="lg" eyebrow="FAQ" title="Questions and answers" />
            <Accordion items={[{ id: 'a', title: 'Can I change my plan later?', content: <p>Yes, at any time.</p> }, { id: 'b', title: 'Can I invite my team?', content: <p>Yes, from the Pro plan.</p> }, { id: 'c', title: 'How do I cancel?', content: <p>In your account, under Plan.</p> }]} />
          </div>
        </section>
        <div className="rb-template__band">
          <div className="rb-template__content">
            <CtaSection tone="dark" titleId="mk-cta" title="Ready to start?" description="It takes less than a minute." actions={<><LinkButton href="#" size="lg">Get started</LinkButton><LinkButton href="#" size="lg" hierarchy="secondary">Talk to us</LinkButton></>} />
          </div>
        </div>
      </main>
      <Footer logo={<Logo />} links={[{ label: 'About us', href: '#' }, { label: 'Contact', href: '#' }, { label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }]} copyright="© 2026 Company name. All rights reserved." />
    </div>
  ),
};
