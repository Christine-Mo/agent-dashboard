export type AgentStatus = 'running' | 'waiting_for_approval' | 'completed' | 'failed'
export interface Agent {
  id: string
  name: string
  initials: string
  category: string
  description: string
  task: string
  status: AgentStatus
  progress: number
  steps: number
  totalSteps: number
  updated: string
  approval?: { action: string; detail: string }
  reason?: string
}
export const statusLabels: Record<AgentStatus, string> = {
  running: 'Running', waiting_for_approval: 'Waiting for Approval', completed: 'Completed', failed: 'Failed',
}
