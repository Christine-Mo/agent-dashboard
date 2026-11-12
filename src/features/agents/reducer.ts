import type { Agent } from './types'
export type AgentAction =
  | { type: 'approve'; id: string }
  | { type: 'reject'; id: string; reason: string }
  | { type: 'tick' }
  | { type: 'reset'; agents: Agent[] }
export function agentReducer(agents: Agent[], action: AgentAction): Agent[] {
  if (action.type === 'reset') return action.agents.map(agent => ({ ...agent }))
  return agents.map(agent => {
    if (action.type === 'tick') {
      if (agent.status !== 'running') return agent
      const progress = Math.min(100, agent.progress + 4)
      return { ...agent, progress, steps: Math.min(agent.totalSteps, Math.floor(progress / 100 * agent.totalSteps)), status: progress === 100 ? 'completed' : 'running', updated: 'Just now' }
    }
    if (agent.id !== action.id || agent.status !== 'waiting_for_approval') return agent
    if (action.type === 'approve') return { ...agent, status: 'running', approval: undefined, updated: 'Just now' }
    if (!action.reason.trim()) return agent
    return { ...agent, status: 'failed', reason: `Approval rejected: ${action.reason.trim()}`, approval: undefined, updated: 'Just now' }
  })
}
