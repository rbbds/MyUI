import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button/Button';
import { CtaSection } from '../components/Marketing/CtaSection';
import { Hero } from '../components/Marketing/Hero';
import { ShaderBackground, ShaderImage } from './index';

/**
 * Shader effects from `@rbbds/ui/effects`. Decoration only, with a still gradient as fallback.
 * Use the Motion button in the toolbar: reduced shows one still frame, none shows the gradient.
 */
const meta: Meta = { title: 'Effects/Shaders', parameters: { layout: 'fullscreen' }, tags: ['shader', 'webgl', 'background', 'gradient', 'mesh', 'hover'] };
export default meta;
type Story = StoryObj;

const Content = () => (
  <div style={{ maxWidth: 640, margin: '0 auto', padding: '96px 24px', textAlign: 'center', display: 'grid', gap: 16, justifyItems: 'center' }}>
    <h1 className="rb-text-h1" style={{ margin: 0 }}>A background that moves</h1>
    <p className="rb-text-lead" style={{ margin: 0 }}>The colors come from the tokens of your brand, in Light and in Dark.</p>
    <Button>Get started</Button>
  </div>
);

export const Mesh: Story = { render: () => <ShaderBackground preset="mesh"><Content /></ShaderBackground> };
export const Grain: Story = { render: () => <ShaderBackground preset="grain"><Content /></ShaderBackground> };
/** The same, half as strong and standing still. */
export const SoftAndStill: Story = { render: () => <ShaderBackground intensity={0.5} speed={0}><Content /></ShaderBackground> };

const PHOTO = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='960' height='600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#6d5dfc'/><stop offset='1' stop-color='#22c3a6'/></linearGradient></defs><rect width='960' height='600' fill='url(#g)'/><g fill='none' stroke='#fff' stroke-opacity='.55' stroke-width='6'><circle cx='480' cy='300' r='90'/><circle cx='480' cy='300' r='170'/><circle cx='480' cy='300' r='250'/></g></svg>");
/** Move the pointer over the image. Without full motion or WebGL2 it is a plain image. */
export const ImageRipple: Story = { render: () => <div style={{ padding: 32 }}><ShaderImage src={PHOTO} alt="Rings on a gradient" style={{ width: 480, height: 300 }} /></div> };

/** In the background slot of Hero. The shader fills the whole hero; the content stays on top. */
export const InHero: Story = {
  render: () => <Hero titleId="shader-hero" title="One system, every brand" description="Components, tokens and templates that follow your brand in Light and Dark." actions={<><Button>Get started</Button><Button hierarchy="secondary">Read the docs</Button></>} background={<ShaderBackground />} />,
};
/** In the background slot of CTA section with tone dark: the shader takes the dark colors of the section. */
export const InCtaSection: Story = {
  render: () => <div style={{ padding: 32 }}><CtaSection titleId="shader-cta" tone="dark" title="Ready to start?" description="Install the package and build your first page today." actions={<Button>Install</Button>} background={<ShaderBackground preset="grain" />} /></div>,
};
