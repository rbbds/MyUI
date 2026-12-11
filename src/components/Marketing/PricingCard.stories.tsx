import type { Meta, StoryObj } from '@storybook/react-vite';
import { PricingCard } from './PricingCard';
import { PricingGrid } from './FeatureItem';
import { Badge } from '../Display/Display';
import { Button, LinkButton } from '../Button/Button';

const meta: Meta<typeof PricingCard> = {
  title: 'Marketing/Pricing card',
  component: PricingCard,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof PricingCard>;

const features = ['Unlimited projects', 'Up to 10 team members', 'Version history of 1 year', 'Support by email within 1 day'];

/** Three plans. The middle one is featured. The cards get the same height, so the buttons line up. */
export const Plans: Story = {
  render: () => (
    <PricingGrid aria-label="Plans">
      <PricingCard name="Starter" description="Free for small teams." price="€0" period="Free, forever" features={features.slice(0, 2)} action={<LinkButton href="#" hierarchy="secondary">Get started</LinkButton>} />
      <PricingCard featured badge={<Badge color="brand">Most popular</Badge>} name="Pro" description="For a team that ships every week." price="€29" period="per month" features={features} action={<LinkButton href="#">Choose Pro</LinkButton>} />
      <PricingCard name="Business" description="For a company with many teams." price="€99" period="per month" featuresTitle="Everything in Pro, and:" features={['Single sign-on', 'A contact person']} action={<LinkButton href="#" hierarchy="secondary">Contact sales</LinkButton>} />
    </PricingGrid>
  ),
};

/** One plan that is not available yet. */
export const ComingSoon: Story = {
  decorators: [(S) => <div style={{ maxWidth: 360 }}><S /></div>],
  args: { name: 'Team', description: 'A license for one company.', badge: <Badge color="gray">Coming soon</Badge>, price: '€49', period: 'One-time payment', features: features.slice(0, 3), action: <Button hierarchy="secondary" aria-disabled="true">Coming soon</Button> },
};
