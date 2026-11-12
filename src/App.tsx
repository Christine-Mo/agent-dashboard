import { AgentDashboard } from './features/agents/AgentDashboard'
import { ThemeProvider } from './theme/ThemeProvider'
export default function App() {
  return <ThemeProvider><AgentDashboard /></ThemeProvider>
}
