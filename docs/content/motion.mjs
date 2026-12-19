// "Motion and effects" per component: what moves, which effect props it has, what stays with less motion,
// and what Figma shows. Only for components where something moves or changes beyond a plain color change.
// Merged into the component docs by docs/content/index.mjs. Patterns and tokens: guide Motion and effects.
const R = {
  move: 'With data-motion="reduced" or the system setting "reduce motion" it does not move; the end state shows at once.',
  loop: 'Keeps turning with reduced motion, because it shows that something is busy. Stops with data-motion="none".',
};
const figmaStates = 'Figma shows the states, not the movement.';

export const motion = {
  card: {
    effects: 'elevation (none, sm, md, lg). With href: hoverEffect (shadow, lift, none) and mediaHover (none, zoom, dim).',
    moves: 'Hover and focus: the shadow changes (pattern State). lift moves the card up 2px, zoom grows the image a little inside its frame.',
    reduced: 'Shadow, surface, underline and dim stay. Lift and zoom do not move.',
    figma: 'Figma shows Elevation and State Hover and Focus (the shadow effect). Lift, zoom and dim exist only in code.',
  },
  'product-card': {
    effects: 'hoverEffect (shadow, lift, none) and mediaHover (none, zoom, dim). Hover and focus use elevation md.',
    moves: 'Hover and focus: the shadow changes (pattern State). lift moves the card up 2px, zoom grows the image a little.',
    reduced: 'Shadow, surface, underline and dim stay. Lift and zoom do not move.',
    figma: 'Figma shows State Hover and Focus (the shadow effect). Lift, zoom and dim exist only in code.',
  },
  hero: {
    effects: 'background: a layer behind the hero, for example a ShaderBackground from @rbbds/ui/effects.',
    moves: 'Nothing by itself. A ShaderBackground in the background slot drifts slowly.',
    reduced: 'A shader shows one still frame with reduced motion, and a still gradient with data-motion="none" or without WebGL2.',
    figma: 'Figma shows the hero without a background layer. Shaders exist only in code.',
  },
  'cta-section': {
    effects: 'background: a layer behind the section, for example a ShaderBackground from @rbbds/ui/effects.',
    moves: 'Nothing by itself. A ShaderBackground in the background slot drifts slowly.',
    reduced: 'A shader shows one still frame with reduced motion, and a still gradient with data-motion="none" or without WebGL2.',
    figma: 'Figma shows the section without a background layer. Shaders exist only in code.',
  },
  'pricing-card': {
    effects: 'The featured card uses elevation lg: a shadow, and in Dark a lighter surface.',
    moves: 'Nothing moves.',
    reduced: 'No change.',
    figma: 'Figma shows Featured with the same elevation.',
  },
  toggle: {
    moves: 'The knob slides to the other side (pattern Expand), the track changes color (pattern State).',
    reduced: R.move + ' The color change stays.',
    figma: figmaStates,
  },
  accordion: {
    moves: 'The chevron turns when an item opens. The panel opens at once, without animation.',
    reduced: 'The chevron turns at once.',
    figma: figmaStates,
  },
  'step-list': {
    moves: 'The chevron turns when a step opens. A loading step shows a turning icon (pattern Busy). The open header keeps its place on screen.',
    reduced: 'The chevron turns at once. ' + R.loop,
    figma: 'Figma shows each status and Open. The loading icon does not turn in Figma.',
  },
  carousel: {
    moves: 'Scrolls smoothly to the next slide. The current dot grows wider (pattern Expand).',
    reduced: 'Jumps to the slide without scrolling. The dot changes at once.',
    figma: figmaStates,
  },
  'product-gallery': {
    moves: 'Scrolls smoothly to the chosen image.',
    reduced: 'Jumps to the image without scrolling.',
    figma: figmaStates,
  },
  slideout: {
    moves: 'Slides in from the side (pattern Appear).',
    reduced: 'Appears at once.',
    figma: 'Figma shows the open panel.',
  },
  progress: {
    moves: 'The bar grows to its new value.',
    reduced: 'The bar shows the new value at once.',
    figma: figmaStates,
  },
  tooltip: {
    moves: 'Fades in and out (pattern Appear).',
    reduced: 'Fades in short; with data-motion="none" it appears at once.',
    figma: 'Figma shows the visible tooltip.',
  },
  skeleton: {
    moves: 'A soft shine moves over the shape (pattern Busy).',
    reduced: 'The shine stops; the shape stays.',
    figma: 'Figma shows the shape without the shine.',
  },
  spinner: {
    moves: 'Turns (pattern Busy).',
    reduced: R.loop,
    figma: 'Figma shows one frame of the spinner.',
  },
  button: {
    moves: 'Colors change on hover and press (pattern State). Loading shows a turning icon (pattern Busy).',
    reduced: 'Colors change in a short time. ' + R.loop,
    figma: 'Figma shows each state and Loading; the icon does not turn in Figma.',
  },
  'skip-link': {
    moves: 'Slides into view when it gets focus.',
    reduced: 'Appears at once.',
    figma: 'Figma shows the visible link.',
  },
  combobox: {
    moves: 'The chevron turns when the list opens.',
    reduced: 'The chevron turns at once.',
    figma: figmaStates,
  },
  'filter-group': {
    moves: 'The chevron turns when a group opens.',
    reduced: 'The chevron turns at once.',
    figma: figmaStates,
  },
  'date-picker': {
    moves: 'The chevron turns when you switch between days and months.',
    reduced: 'The chevron turns at once.',
    figma: figmaStates,
  },
  slider: {
    moves: 'The thumb grows a little on hover and focus.',
    reduced: 'The thumb has its bigger size at once.',
    figma: figmaStates,
  },
  'media-tile': {
    moves: 'While a file is checked, the status icon turns (pattern Busy).',
    reduced: R.loop,
    figma: 'Figma shows Checking; the icon does not turn in Figma.',
  },
  'price-breakdown': {
    moves: 'While the price is calculated, the status icon turns (pattern Busy). Amounts stay in place, so nothing jumps.',
    reduced: R.loop,
    figma: 'Figma shows Calculating; the icon does not turn in Figma.',
  },
  'action-bar': {
    moves: 'While the price is calculated, the icon turns (pattern Busy).',
    reduced: R.loop,
    figma: 'Figma shows Calculating; the icon does not turn in Figma.',
  },
  sidebar: {
    moves: 'In the collapsed sidebar, the name of an item fades in next to it on hover and focus.',
    reduced: 'Fades in short; with data-motion="none" it appears at once.',
    figma: 'Figma shows the collapsed sidebar; the name appears only in code.',
  },
};
