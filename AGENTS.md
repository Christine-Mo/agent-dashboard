# Contributor instructions

## Scope
This is a local Vite + React + TypeScript prototype. Preserve the original project at `/Users/christine/agent-dashboard`; work only in this copied project. Do not connect external actions or present fixture metrics as real results.

## Structure
- Put shared semantic variables in `src/styles/tokens.css`.
- Use semantic tokens in component CSS rather than literal palette values.
- Keep AgentCard, StatusBadge, and ApprovalButton reusable and typed.
- Keep workflow changes in the pure agent reducer; never mutate fixtures.
- Keep page orchestration in `features/agents` and theme preference in `theme`.
- Use native controls, descriptive labels, visible focus, and reduced-motion support.
- Preserve the existing toolchain and avoid dependencies without a concrete need.

## Checks
Run `npm run build`, `npm run lint`, and `npm run test` after behavioral changes. Inspect both themes and narrow layouts when a browser is available. Report verification limits honestly. Update DESIGN.md and README.md when changing state behavior or setup.
