// Writes docs/figma-payload/variants.js: a use_figma script that puts the "when to choose" text from
// docs/content/figma-variants.mjs on every variant of the listed component sets (Selected variant > Description).
// A variant gets the texts of its property values, in property order. Values without a text add nothing;
// a variant with no text at all keeps an empty description. Run it in Figma with the use_figma tool.
import { mkdirSync, writeFileSync } from 'node:fs';
import { figmaVariants } from '../../docs/content/figma-variants.mjs';

// Component set ids in the MyUI Figma file. A new component set goes here and in figma-variants.mjs.
const SET_IDS = ['16946:473', '16947:1323', '16947:1459', '16949:239', '16949:420', '16949:451', '16961:214', '16950:184', '16950:273', '16950:370', '16951:173', '16951:219', '16952:64', '16953:116', '16954:26', '16954:81', '16954:91', '16955:87', '16955:99', '16955:172', '16955:245', '16956:257', '16957:161', '16957:249', '17059:7234', '16960:70', '17600:466', '16960:104', '16960:170', '16993:558', '16994:1221', '16994:1951', '16992:53', '17327:230', '16995:331', '16998:447', '17086:177', '16999:461', '17011:1731', '17662:645', '17033:766', '17031:53', '17031:662', '17031:773', '17031:794', '17034:154', '17034:465', '17034:679', '17503:558', '17739:294', '17743:124', '17035:182', '17035:829', '17035:443', '17037:447', '17037:1227', '17037:1747', '17037:1868', '17045:106', '17046:437', '17046:615', '17610:307', '17611:440', '17618:377', '17046:264', '17052:1468', '17072:30', '17072:349', '17691:643', '17072:418', '17073:520', '17130:16744', '17074:541', '17075:246', '17075:663', '17075:734', '17642:248', '17641:382', '17641:189', '17641:572', '17648:60', '17648:167', '17648:774', '17654:26', '17179:453', '17327:2702'];

const code = `const MAP = ${JSON.stringify(figmaVariants)};\nconst IDS = ${JSON.stringify(SET_IDS)};
const out = { sets: 0, variants: 0, withText: 0, unknown: [] };
const sets = [];
for (const id of IDS) { const s = await figma.getNodeByIdAsync(id); if (s && s.type === 'COMPONENT_SET' && MAP[s.name]) sets.push(s); }
for (const set of sets) {
  const texts = MAP[set.name];
  out.sets++;
  for (const v of set.children) {
    const parts = [];
    for (const pair of v.name.split(',').map((p) => p.trim())) {
      const [axis, value] = pair.split('=');
      const t = texts[axis] && texts[axis][value];
      if (t) parts.push(t);
    }
    v.description = parts.join(' ');
    out.variants++;
    if (parts.length) out.withText++;
  }
}
out.unknown = Object.keys(MAP).filter((n) => !sets.some((s) => s.name === n));
return out;`;
mkdirSync('docs/figma-payload', { recursive: true });
writeFileSync('docs/figma-payload/variants.js', code);
console.log('variants.js', code.length, 'characters,', Object.keys(figmaVariants).length, 'components');
