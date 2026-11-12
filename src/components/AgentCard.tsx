import type { Agent } from '../features/agents/types'
import { StatusBadge } from './StatusBadge'
import { Icon } from './Icon'
export function AgentCard({ agent, onReview }: { agent: Agent; onReview: (agent: Agent) => void }) {
  return <article className={`agent-card card-${agent.status}`}>
    <div className="card-top"><span className={`agent-avatar avatar-${agent.category.toLowerCase()}`}>{agent.initials}</span><StatusBadge status={agent.status} /></div>
    <div className="card-title"><h3>{agent.name}</h3><span className="category">{agent.category}</span></div>
    <p className="card-description">{agent.description}</p>
    <div className="task-block"><span className="eyebrow">CURRENT TASK</span><p>{agent.task}</p></div>
    <div className="progress-label"><span>{agent.status === 'completed' ? 'All steps completed' : `${agent.steps} of ${agent.totalSteps} steps`}</span><span>{agent.progress}%</span></div>
    <div className={`progress-track status-${agent.status}`} role="progressbar" aria-label={`${agent.name} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={agent.progress}><span style={{ width: `${agent.progress}%` }} /></div>
    <div className="card-footer"><span><Icon name="clock" size={14} />{agent.updated}</span><button className={`text-button ${agent.status === 'waiting_for_approval' ? 'review-link' : ''}`} onClick={() => onReview(agent)} aria-label={`${agent.status === 'waiting_for_approval' ? 'Review request for' : 'View details for'} ${agent.name}`}>{agent.status === 'waiting_for_approval' ? 'Review request' : 'View details'}<Icon name="arrow" size={15} /></button></div>
  </article>
}
