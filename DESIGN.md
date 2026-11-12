# Orbit — agent dashboard design system

## Purpose and evidence boundaries
A browser-local prototype for monitoring agent runs and reviewing proposed actions. All names, tasks, timings, and results are fictional demo data. Approval never publishes content or sends messages. No backend or real agent is connected.

## Architecture
- `styles/tokens.css`: foundation variables → semantic roles → limited component aliases.
- `styles/global.css`: base typography, focus styles, reduced motion.
- `components/`: reusable presentation and native-button contracts.
- `features/agents/`: typed data, pure reducer, demo fixtures, dashboard orchestration.
- `theme/ThemeProvider.tsx`: initial system preference, explicit toggle, optional local persistence.

Plain CSS preserves the starter approach without adding a runtime styling library. React useReducer owns workflow state so card rendering does not mutate runs.

## Tokens
Color roles include canvas, surface, text, border, action, focus, and separate text/background tokens for each status. Light and dark override semantic colors; component aliases inherit these values. Typography includes body/mono families, sizes, weights, line heights, and eyebrow tracking. Spacing uses a 4px-based scale plus inline/stack/card/section roles. Radius roles cover controls, cards, dialogs, and pills. Layout breakpoints are structural CSS values, not runtime tokens.

## Visual direction
Quiet green, warm neutral surfaces, restrained borders, and compact information hierarchy aim to keep attention on actions. This is a design choice, not a measured usability result. Status uses written labels as well as color. Avatar letters identify agents without decorative imagery.

## Component contracts
- AgentCard: `{ agent, onReview }`; displays progress and opens details/review.
- StatusBadge: `{ status }`; maps all four AgentStatus values to text and semantic colors.
- ApprovalButton: native button props plus `intent: approve | reject` and `pending`; supplies labels, icon, disabled behavior, and aria-busy. Actual demo decisions are synchronous, so no artificial pending delay is added.

## Workflow
Waiting for Approval → approve → Running → Completed at 100%.
Waiting for Approval → reject with a nonblank reason → Failed, explicitly labeled Approval rejected.
Only waiting runs accept decisions. Repeated/stale decisions are ignored. Rejection preserves current progress. Running demo agents gain four percentage points every four seconds. Completed and failed runs remain stable. Reset restores fixtures. State is in memory and reload resets runs; theme preference alone persists when storage is available.

Rejection maps to Failed because the requested four-state model has no Rejected state. This is a prototype convention, not a claim that an agent execution error occurred.

## Interaction and accessibility
Overview, Approvals, and Activity use real filtered views. Search and status filtering combine. Native dialog provides modal focus containment and Escape dismissal; the originating button regains focus when still mounted. Native buttons, labeled inputs, visible focus, text statuses, progressbar values, reduced-motion rules, and a polite decision announcement support keyboard use. Dialogs show approval context and require a reason to reject. No formal accessibility conformance claim is made.

## Responsive layout
Three columns on wide desktops, two on medium screens, one on mobile. The sidebar becomes a compact top navigation below 680px. Summary tiles reduce to two columns. Themes share spacing and typography.
