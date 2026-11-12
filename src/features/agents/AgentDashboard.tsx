import { useEffect, useReducer, useRef, useState } from 'react'
import { AgentCard } from '../../components/AgentCard'
import { ApprovalButton } from '../../components/ApprovalButton'
import { Icon } from '../../components/Icon'
import { StatusBadge } from '../../components/StatusBadge'
import { initialAgents } from './fixtures'
import { agentReducer } from './reducer'
import { statusLabels } from './types'
import type { Agent, AgentStatus } from './types'
import './dashboard.css'
type View = 'overview' | 'approvals' | 'activity'
export function AgentDashboard() {
  const [agents, dispatch] = useReducer(agentReducer, initialAgents)
  const [view, setView] = useState<View>('overview')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<AgentStatus | 'all'>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [reason, setReason] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const selected = agents.find(agent => agent.id === selectedId)
  const waiting = agents.filter(agent => agent.status === 'waiting_for_approval').length
  const running = agents.filter(agent => agent.status === 'running').length
  useEffect(() => {
    const timer = window.setInterval(() => dispatch({ type: 'tick' }), 4000)
    return () => window.clearInterval(timer)
  }, [])
  const visible = agents.filter(agent => {
    const matchesView = view === 'approvals' ? agent.status === 'waiting_for_approval' : view === 'activity' ? agent.status === 'completed' || agent.status === 'failed' : true
    return matchesView && (filter === 'all' || agent.status === filter) && `${agent.name} ${agent.task} ${agent.category}`.toLowerCase().includes(query.toLowerCase())
  })
  useEffect(() => {
    if (selectedId && !dialog.current?.open) dialog.current?.showModal()
  }, [selectedId])
  useEffect(() => {
    if (!announcement) return
    const timer = window.setTimeout(() => setAnnouncement(''), 6000)
    return () => window.clearTimeout(timer)
  }, [announcement])
  function openReview(agent: Agent) { setSelectedId(agent.id); setReason('') }
  function decide(type: 'approve' | 'reject') {
    if (!selected || selected.status !== 'waiting_for_approval') return
    if (type === 'reject' && !reason.trim()) return
    dispatch(type === 'approve' ? { type, id: selected.id } : { type, id: selected.id, reason })
    setAnnouncement(`${selected.name}: ${type === 'approve' ? 'approved. Demo execution resumed.' : 'rejected. Run marked as failed.'}`)
    dialog.current?.close()
  }
  function navigate(next: View) { setView(next); setFilter('all'); setQuery('') }
  function reset() { dispatch({ type: 'reset', agents: initialAgents }); setAnnouncement('Demo reset. All agents restored to their initial states.') }
  return <div className="app-shell">
    <aside className="sidebar" aria-label="Workspace navigation">
      <a className="brand" href="#main"><span className="brand-mark"><Icon name="spark" size={24} /></span>orbit<span className="brand-period">.</span></a>
      <div className="workspace"><span className="workspace-icon">S</span><div><strong>Studio workspace</strong><span>Personal workspace</span></div><span className="workspace-chevron" aria-hidden="true">⌄</span></div>
      <span className="nav-label">WORKSPACE</span>
      <nav>{([{ id: 'overview', label: 'Overview', icon: 'grid' }, { id: 'approvals', label: 'Approvals', icon: 'check' }, { id: 'activity', label: 'Activity', icon: 'activity' }] as const).map(item => <button key={item.id} className={`nav-item ${view === item.id ? 'active' : ''}`} aria-current={view === item.id ? 'page' : undefined} onClick={() => navigate(item.id)}><Icon name={item.icon} />{item.label}{item.id === 'approvals' && waiting > 0 && <span className="nav-count">{waiting}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="demo-note"><span className="mini-orbit"><Icon name="spark" /></span><strong>A little help. A lot of possibility.</strong><p>Your agents handle the busywork. You stay in control.</p><span className="demo-tag">Interactive demo</span></div><div className="profile"><span className="profile-avatar">JD</span><div><strong>Jamie Davis</strong><span>Demo workspace</span></div></div></div>
    </aside>
    <div className="main-shell"><header className="topbar"><span>Workspace <span className="breadcrumb-slash">/</span> <strong>{view === 'overview' ? 'Overview' : view === 'approvals' ? 'Approvals' : 'Activity'}</strong></span><div className="topbar-right"><span className="demo-indicator"><span />Local demo</span><span className="top-avatar" aria-label="Demo user Jamie Davis">JD</span></div></header>
      <main id="main" className="dashboard"><div className="page-heading"><div><div className="eyebrow page-eyebrow">YOUR AGENT WORKSPACE</div><h1>{view === 'overview' ? 'Good work, in motion.' : view === 'approvals' ? 'You make the call.' : 'Every run, accounted for.'}</h1><p>{view === 'overview' ? 'A little oversight. A lot moving forward. Keep your agents on track.' : view === 'approvals' ? 'Review what your agents want to do before they take the next step.' : 'Review completed work and understand what needs another look.'}</p></div><button className="button button-secondary reset-button" onClick={reset}><Icon name="reset" size={16} />Reset demo</button></div>
      <div className="stats-grid" aria-label="Agent summary">{([{ label: 'Total agents', value: agents.length, detail: 'Across your workspace', icon: 'grid', kind: 'neutral' }, { label: 'Running', value: running, detail: 'Making progress right now', icon: 'play', kind: 'running' }, { label: 'Needs approval', value: waiting, detail: 'Ready for your review', icon: 'clock', kind: 'waiting_for_approval' }, { label: 'Completed', value: agents.filter(a => a.status === 'completed').length, detail: 'Work wrapped up', icon: 'check', kind: 'completed' }] as const).map(stat => <div className="stat-card" key={stat.label}><div className="stat-label">{stat.label}<span className={`stat-icon status-${stat.kind}`}><Icon name={stat.icon} size={17} /></span></div><strong className="stat-value">{String(stat.value).padStart(2, '0')}</strong><span className="stat-detail">{stat.detail}</span></div>)}</div>
      {waiting > 0 && view !== 'activity' && <div className="approval-banner"><span className="banner-icon"><Icon name="clock" size={20} /></span><div><strong>A quick review keeps things moving.</strong><p>{waiting} {waiting === 1 ? 'agent is' : 'agents are'} waiting for your approval before taking the next step.</p></div><button className="text-button" onClick={() => openReview(agents.find(a => a.status === 'waiting_for_approval')!)}>Review approvals<Icon name="arrow" size={17} /></button></div>}
      <section className="agents-section" aria-labelledby="agents-heading"><div className="section-heading"><div><h2 id="agents-heading">{view === 'overview' ? 'Your agents' : view === 'approvals' ? 'Pending approvals' : 'Run history'}<span className="count-pill">{visible.length}</span></h2><p>{view === 'overview' ? 'Purpose-built teammates. One shared view.' : view === 'approvals' ? 'Decide what happens next.' : 'Completed and failed demo runs.'}</p></div><div className="filters"><label className="search-field"><Icon name="search" size={17} /><input aria-label="Search agents" placeholder="Search agents…" value={query} onChange={e => setQuery(e.target.value)} /></label><select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value as AgentStatus | 'all')}><option value="all">All statuses</option>{Object.entries(statusLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></div></div>
      <div className="agents-grid">{visible.map(agent => <AgentCard key={agent.id} agent={agent} onReview={openReview} />)}</div>{visible.length === 0 && <div className="empty-state"><Icon name="search" size={28} /><h3>{view === 'approvals' && !query && filter === 'all' ? 'All caught up.' : 'No matching agents'}</h3><p>{view === 'approvals' && !query && filter === 'all' ? 'There are no requests waiting for your approval.' : 'Try a different search or status filter.'}</p></div>}</section>
      <footer className="dashboard-footer"><span><Icon name="spark" size={14} />Built for a little more headspace.</span><span>Demo data · Progress is simulated · No external actions</span></footer>
      </main>
    </div>
    <div className="announcement" role="status" aria-live="polite">{announcement}</div>
    <dialog ref={dialog} className="review-dialog" aria-labelledby="agent-dialog-title" onClose={() => { if (!dialog.current?.open) setSelectedId(null) }}>{selected && <><div className="dialog-header"><span className="eyebrow">{selected.id} · {selected.category}</span><button className="icon-button" aria-label="Close agent details" onClick={() => dialog.current?.close()}><Icon name="close" /></button></div><h2 id="agent-dialog-title">{selected.name}</h2><StatusBadge status={selected.status} /><div className="dialog-task"><span className="eyebrow">{selected.approval ? 'PROPOSED ACTION' : 'CURRENT TASK'}</span><h3>{selected.approval?.action ?? selected.task}</h3><p>{selected.approval?.detail ?? selected.reason ?? (selected.status === 'completed' ? 'All demo steps have completed successfully.' : 'This simulated run progresses every four seconds. No external systems are connected.')}</p></div>{selected.status === 'waiting_for_approval' && <><p className="review-note">This is a demo. Approval resumes simulated execution; rejection stops the run.</p><label className="reason-label" htmlFor="rejection-reason">Rejection reason <span>(required to reject)</span></label><textarea id="rejection-reason" rows={3} placeholder="Explain what needs to change…" value={reason} onChange={e => setReason(e.target.value)} /><div className="dialog-actions"><ApprovalButton intent="reject" disabled={!reason.trim()} onClick={() => decide('reject')} /><ApprovalButton onClick={() => decide('approve')} /></div></>}</>}</dialog>
  </div>
}
