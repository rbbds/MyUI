// @rbbds/mcp carries the docs and tokens of one @rbbds/ui version, so both packages must have the same version.
import { readFileSync } from 'node:fs';
const v = (f) => JSON.parse(readFileSync(f, 'utf8')).version;
const [ui, mcp] = [v('package.json'), v('packages/mcp/package.json')];
if (ui !== mcp) { console.error(`Version mismatch: @rbbds/ui ${ui}, @rbbds/mcp ${mcp}. Set both to the same version.`); process.exit(1); }
console.log(`@rbbds/ui and @rbbds/mcp are both ${ui}`);
