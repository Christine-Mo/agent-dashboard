# Orbit · AI Agent Dashboard

A responsive, browser-local React + TypeScript design system prototype, built from the existing Vite starter. No external agent services are connected.

## Run
```sh
npm install
npm run dev
```
Open the Local URL printed by Vite.

## Validate
```sh
npm run build
npm run lint
npm run test
npm run preview
```
Tests use the Node built-in test runner and Node 22.18+ native TypeScript support. Use Node 22.18+ for this project. Production files are emitted to `dist/`.

## Explore
- Monitor six fictional agents across Running, Waiting for Approval, Completed, and Failed.
- Search by agent, task, or category; combine with a status filter.
- Open Approvals to review pending requests; Activity lists completed and failed runs.
- Choose Review request, inspect the proposed action, and approve or enter a rejection reason and reject.
- Approved runs resume and progress toward completion. Rejected requests become Failed with the supplied reason.
- Toggle light/dark mode; the initial theme follows your system unless a saved choice exists.
- Reset demo restores all six starting states.

Running agents gain 4% every four seconds. These are simulated results, not measured performance. Decisions and runs reset on reload. Only theme preference uses localStorage; the app still works when storage is blocked.

## Structure
`src/styles` contains tokens and global styling; `src/components` contains shared UI; `src/features/agents` contains fixtures, types, reducer, and the dashboard; `src/theme` manages theme selection. See DESIGN.md for token contracts and AGENTS.md for contributor instructions.

## Provenance
Copied from `/Users/christine/agent-dashboard` into `/Users/christine/Documents/Codex/agent-dashboard`, excluding dependencies and generated outputs. The original project is not modified. Existing dependency declarations and Vite/TypeScript/Oxlint configuration are retained; no runtime dependencies were added. The test command was added to package scripts.
