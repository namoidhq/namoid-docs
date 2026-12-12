# NamoID documentation

Standalone source for [docs.namoid.in](https://docs.namoid.in), built with
[Docusaurus](https://docusaurus.io/).

## Development

```bash
pnpm install
pnpm start
```

The documentation is served from the site root. For example,
`docs/introduction.mdx` is available at `/introduction`.

## Validation

```bash
pnpm typecheck
pnpm build
```

The production build is written to `build/`.

## Deployment

Set the custom domain to `docs.namoid.in`. The repository includes
`static/CNAME` for hosts that use a CNAME file. Set `DOCS_SITE_URL` only when
building a preview for a different canonical origin.

## Maintaining the customer login guides

Start at `/getting-started`. The four quickstarts share the MDX partials in
`docs/quickstarts`. Keep the public guides, SDK reference and `static/llms.txt`
aligned. Verify examples against **published** package tarballs and the selected
instance's discovery document before documenting a new API.

When reviewing changes, try Log in and Sign up in an open Test instance, then
check combined entry, closed registration, allowlists, invitations and waitlists.
Exercise denial, stale state, wrong issuer, nonce and subject mismatch, session
expiry and logout. Check the interactive Acme preview on desktop and mobile.

### Follow-ups outside this repository

- React 4.0.0 redirect buttons lack a signup hint. Track first-class support in
  the SDK before replacing the shared JavaScript example.
- JavaScript 3.2.0 has no analytics outcome consumer. Verify any future release
  and consent behavior before switching away from app-owned events.
- Align Console snippets, examples and agent setup instructions with the
  two-action pattern. Verify preview availability with the product owner before
  changing published availability labels.
