import { statusLabels } from '../features/agents/types'
import type { AgentStatus } from '../features/agents/types'
export function StatusBadge({ status }: { status: AgentStatus }) {
  return <span className={`status-badge status-${status}`}><span className="status-dot" aria-hidden="true" />{statusLabels[status]}</span>
}
