import { useState } from 'react';
import { Bell, Mail, Package, Star, TrendingUp, Users } from 'lucide-react';
import {
  Alert, Avatar, AvatarGroup, Badge, Button, Checkbox, FeaturedIcon, Input, MetricCard, Price, ProgressBar,
  QuantityStepper, Rating, StatusIndicator, StockIndicator, Tabs, Tag, Toggle, Checklist, ChecklistItem,
} from '@rbbds/ui';
import { COMPONENTS } from './content';
import { usePointerVars } from './hooks';

/**
 * The example content below is demo data for a made-up company. It is not a claim about MyUI.
 * Everything in these previews is a real MyUI component.
 */

/** Hero: a small product screen made of real components. It tilts a little with the pointer. */
export function HeroShowcase() {
  const ref = usePointerVars<HTMLDivElement>();
  return (
    <div ref={ref} className="site-stage" role="group" aria-label="Example screen built with MyUI components">
      <div className="site-stage__tilt">
        <div className="site-window">
          <div className="site-window__bar">
            <span className="site-window__dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="site-window__title">Northwind dashboard</span>
            <AvatarGroup size="xs" max={3}>
              <Avatar name="Ava Chen" />
              <Avatar name="Liam Okafor" />
              <Avatar name="Sofia Marin" />
              <Avatar name="Noah Berg" />
            </AvatarGroup>
          </div>
          <div className="site-window__body">
            <div className="site-window__metrics">
              <MetricCard label="Total revenue" value="€24,580" delta="+12.4%" trend="up" meta="vs last month" icon={<FeaturedIcon size="sm" icon={<TrendingUp />} />} />
              <MetricCard label="New customers" value="312" delta="+8.1%" trend="up" meta="vs last month" icon={<FeaturedIcon size="sm" icon={<Users />} />} />
            </div>
            <div className="site-window__row">
              <StatusIndicator color="success">Active</StatusIndicator>
              <StatusIndicator color="info">In progress</StatusIndicator>
              <StatusIndicator color="warning">Waiting for you</StatusIndicator>
            </div>
            <ProgressBar value={72} label="Setup progress" />
            <div className="site-window__row">
              <Button>Save changes</Button>
              <Button hierarchy="secondary">Cancel</Button>
            </div>
          </div>
        </div>
        <div className="site-float site-float--a">
          <Toggle label="Get notifications" hint="An email when there is news." defaultChecked />
        </div>
        <div className="site-float site-float--b">
          <FeaturedIcon size="sm" color="success" icon={<Star />} />
          <span className="site-float__text">
            <strong>Order shipped</strong>
            <span>2 minutes ago</span>
          </span>
        </div>
        <div className="site-float site-float--c">
          <Badge color="brand" dot>New</Badge>
          <Badge color="success">Paid</Badge>
          <Badge color="warning">Draft</Badge>
        </div>
      </div>
    </div>
  );
}

/** A small set of components for the "Try it" section, so the change is visible next to the controls. */
export function MiniPreview() {
  return (
    <div className="site-mini" role="group" aria-label="Preview of MyUI components in your look">
      <div className="site-mini__row">
        <Button>Primary</Button>
        <Button hierarchy="accent">Accent</Button>
        <Button hierarchy="secondary">Secondary</Button>
      </div>
      <Input label="Email address" type="email" placeholder="you@example.com" autoComplete="off" />
      <div className="site-mini__row">
        <Checkbox label="Remember me" defaultChecked />
        <Toggle label="Dark sidebar" defaultChecked />
      </div>
      <ProgressBar value={64} label="Profile complete" />
      <div className="site-mini__row">
        <Badge color="brand">Brand</Badge>
        <Badge color="success">Success</Badge>
        <Badge color="warning">Warning</Badge>
        <Badge color="error">Error</Badge>
      </div>
    </div>
  );
}

function FormsDemo() {
  return (
    <div className="site-demo site-demo--two">
      <form className="site-demo__panel" onSubmit={(e) => e.preventDefault()} aria-label="Example form">
        <Input label="Full name" placeholder="Ava Chen" autoComplete="off" />
        <Input label="Work email" type="email" placeholder="ava@northwind.example" hint="We only use this to sign you in." autoComplete="off" />
        <Checkbox label="Send me product updates" defaultChecked />
        <div className="site-demo__row">
          <Button type="submit">Create account</Button>
          <Button hierarchy="tertiary">Back</Button>
        </div>
      </form>
      <div className="site-demo__panel">
        <Alert color="success" title="Your changes are saved">You can close this page now.</Alert>
        <Toggle label="Two-step sign in" hint="Ask for a code when you sign in on a new device." defaultChecked />
        <Toggle label="Weekly summary" hint="One email every Monday." />
        <div className="site-demo__row">
          <Tag>Design</Tag>
          <Tag>Development</Tag>
          <Tag dot>Research</Tag>
        </div>
      </div>
    </div>
  );
}

function DashboardDemo() {
  return (
    <div className="site-demo site-demo--two">
      <div className="site-demo__panel site-demo__panel--plain">
        <MetricCard label="Open orders" value="128" delta="+4.2%" trend="up" meta="vs last week" icon={<FeaturedIcon size="sm" icon={<Package />} />} />
        <MetricCard label="Unread messages" value="17" delta="-3" trend="down" meta="vs yesterday" icon={<FeaturedIcon size="sm" icon={<Mail />} />} />
        <MetricCard label="Alerts" value="2" trend="neutral" delta="0" meta="no change" icon={<FeaturedIcon size="sm" icon={<Bell />} />} />
      </div>
      <div className="site-demo__panel">
        <Checklist title="Get your account ready" done={2} total={4} headingLevel={3}>
          <ChecklistItem title="Create your account" status="done" />
          <ChecklistItem title="Add your company details" status="done" />
          <ChecklistItem title="Invite your team" status="current" description="Add at least one colleague." actions={<Button hierarchy="link" size="sm">Invite now</Button>} />
          <ChecklistItem title="Connect your payment provider" status="open" />
        </Checklist>
      </div>
    </div>
  );
}

function ShopDemo() {
  const [quantity, setQuantity] = useState(2);
  return (
    <div className="site-demo site-demo--two">
      <div className="site-demo__panel">
        <Badge color="brand">Bestseller</Badge>
        <h3 className="site-demo__title">Canvas tote bag</h3>
        <Rating value={4.5} count={128} showValue />
        <Price amount={14.95} compareAt={19.95} currency="EUR" size="lg" />
        <StockIndicator status="low">Only 3 left</StockIndicator>
        <div className="site-demo__row">
          <QuantityStepper label="Quantity canvas tote bag" value={quantity} onValueChange={setQuantity} min={1} max={10} />
          <Button hierarchy="accent">Add to cart</Button>
        </div>
      </div>
      <div className="site-demo__panel">
        <h3 className="site-demo__title">Your order</h3>
        <dl className="site-demo__list">
          <div><dt>Canvas tote bag × {quantity}</dt><dd><Price amount={14.95 * quantity} currency="EUR" size="sm" /></dd></div>
          <div><dt>Shipping</dt><dd><Badge color="success" size="sm">Free</Badge></dd></div>
        </dl>
        <ProgressBar value={Math.min(100, quantity * 20)} label="Progress to free gift wrapping" valuePosition="none" />
        <Button fullWidth>Go to checkout</Button>
      </div>
    </div>
  );
}

/** Tabs with live components per kind of product. */
export function ComponentTabs() {
  return (
    <Tabs
      variant="pill"
      label="Component examples"
      className="site-tabs"
      items={[
        { id: 'forms', label: COMPONENTS.tabs.forms, content: <FormsDemo /> },
        { id: 'dashboard', label: COMPONENTS.tabs.dashboard, content: <DashboardDemo /> },
        { id: 'shop', label: COMPONENTS.tabs.shop, content: <ShopDemo /> },
      ]}
    />
  );
}
