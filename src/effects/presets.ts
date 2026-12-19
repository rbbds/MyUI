// Fragment shaders (GLSL ES 3.00). Each one only mixes the colors it gets, so the result stays inside the palette of the brand.
const HEAD = `#version 300 es
precision mediump float;
in vec2 v_uv; out vec4 o;
uniform float u_time; uniform vec2 u_resolution; uniform float u_intensity;
`;
const NOISE = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;

/** mesh: soft fields of color that drift slowly. grain: the same, with fine film grain on top. */
const mesh = (grain: boolean) => `${HEAD}${NOISE}
uniform vec3 u_c0; uniform vec3 u_c1; uniform vec3 u_c2; uniform vec3 u_c3;
float blob(vec2 uv, vec2 c, float r){ return smoothstep(r, 0.0, distance(uv, c)); }
void main(){
  vec2 uv = v_uv; uv.x *= u_resolution.x / u_resolution.y;
  float w = u_resolution.x / u_resolution.y, t = u_time * 0.12;
  // Fade to the base color at the edges, so the background has no hard border where a field of color touches it.
  float edge = smoothstep(0.0, 0.18, v_uv.x) * smoothstep(0.0, 0.18, 1.0 - v_uv.x) * smoothstep(0.0, 0.22, v_uv.y) * smoothstep(0.0, 0.22, 1.0 - v_uv.y);
  float k = u_intensity * edge;
  vec3 col = u_c0;
  col = mix(col, u_c1, k * blob(uv, vec2(w * (0.25 + 0.15 * sin(t * 1.3)), 0.70 + 0.15 * cos(t)), 0.9));
  col = mix(col, u_c2, k * blob(uv, vec2(w * (0.75 + 0.12 * cos(t * 0.9)), 0.35 + 0.20 * sin(t * 1.1)), 0.8));
  col = mix(col, u_c3, k * 0.8 * blob(uv, vec2(w * (0.55 + 0.20 * sin(t * 0.7 + 2.0)), 0.55 + 0.15 * cos(t * 1.4)), 0.7));
  ${grain ? 'col += (hash(gl_FragCoord.xy) - 0.5) * 0.045 * u_intensity;' : 'col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;'}
  o = vec4(col, 1.0);
}`;

/** ripple: a soft wave through an image, from the place of the pointer. u_amount goes from 0 (the plain image) to 1. */
const ripple = `${HEAD}
uniform sampler2D u_image; uniform vec2 u_pointer; uniform float u_amount; uniform vec2 u_fit;
void main(){
  vec2 uv = (v_uv - 0.5) * u_fit + 0.5; // object-fit: cover
  vec2 d = v_uv - u_pointer; d.x *= u_resolution.x / u_resolution.y;
  float dist = length(d);
  float wave = sin(dist * 28.0 - u_time * 3.0) * exp(-dist * 4.0);
  uv += normalize(d + 0.0001) * wave * 0.012 * u_amount * u_intensity;
  o = texture(u_image, uv);
}`;

export const BACKGROUNDS = { mesh: mesh(false), grain: mesh(true) };
export const IMAGE_EFFECTS = { ripple };
export type BackgroundPreset = keyof typeof BACKGROUNDS;
export type ImagePreset = keyof typeof IMAGE_EFFECTS;
