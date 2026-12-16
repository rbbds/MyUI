# Publishing @rbbds/mcp

After the first version, `publish.yml` publishes `@rbbds/mcp` together with `@rbbds/ui` on every GitHub Release. Nothing to do by hand.

## The first version (once)

npm can only add a trusted publisher to a package that exists, so the first version is published by hand, like `@rbbds/ui` 1.0.0.

1. Get the released code: `git checkout main && git pull`
2. Install and build the data: `npm ci && npm --prefix packages/mcp ci && npm run mcp:test`
3. Log in to npm: `npm login`
4. Publish: `cd packages/mcp && npm publish --access public`
5. On npmjs.com open `@rbbds/mcp` > Settings > Trusted publisher and add: GitHub Actions, owner `rbbds`, repository `MyUI`, workflow `publish.yml`. The same values as for `@rbbds/ui`.

Not part of the published package (`files` in package.json).
