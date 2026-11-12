import type { ButtonHTMLAttributes } from 'react'
import { Icon } from './Icon'
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { intent?: 'approve' | 'reject'; pending?: boolean }
export function ApprovalButton({ intent = 'approve', pending = false, disabled, children, ...props }: Props) {
  return <button {...props} type="button" className={`button ${intent === 'approve' ? 'button-primary' : 'button-danger'}`} disabled={disabled || pending} aria-busy={pending}><Icon name={intent === 'approve' ? 'check' : 'close'} />{pending ? 'Processing…' : children ?? (intent === 'approve' ? 'Approve & run' : 'Reject')}</button>
}
