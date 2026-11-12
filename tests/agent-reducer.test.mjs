import { test } from 'node:test'
import assert from 'node:assert/strict'
import { agentReducer } from '../src/features/agents/reducer.ts'
const waiting = { id: 'one', status: 'waiting_for_approval', progress: 80, steps: 4, totalSteps: 5, approval: { action: 'Send' } }
test('approval resumes only a waiting run and ignores a duplicate decision', () => {
  const approved = agentReducer([waiting], { type: 'approve', id: 'one' })
  assert.equal(approved[0].status, 'running')
  assert.equal(approved[0].approval, undefined)
  assert.deepEqual(agentReducer(approved, { type: 'reject', id: 'one', reason: 'stale' }), approved)
  assert.equal(waiting.status, 'waiting_for_approval')
})
test('rejection requires a nonblank reason and preserves progress', () => {
  assert.deepEqual(agentReducer([waiting], { type: 'reject', id: 'one', reason: '  ' }), [waiting])
  const rejected = agentReducer([waiting], { type: 'reject', id: 'one', reason: '  Needs revision  ' })[0]
  assert.equal(rejected.status, 'failed')
  assert.equal(rejected.reason, 'Approval rejected: Needs revision')
  assert.equal(rejected.progress, 80)
})
test('ticks complete running agents without advancing blocked or terminal agents', () => {
  const result = agentReducer([{ ...waiting, status: 'running', progress: 98 }, waiting, { ...waiting, status: 'failed' }], { type: 'tick' })
  assert.equal(result[0].progress, 100)
  assert.equal(result[0].steps, 5)
  assert.equal(result[0].status, 'completed')
  assert.equal(result[1], waiting)
  assert.equal(result[2].progress, 80)
  assert.deepEqual(agentReducer(result, { type: 'tick' }), result)
})
test('unknown ids cannot mutate agents and reset restores independent records', () => {
  assert.deepEqual(agentReducer([waiting], { type: 'approve', id: 'unknown' }), [waiting])
  const reset = agentReducer([], { type: 'reset', agents: [waiting] })
  assert.deepEqual(reset, [waiting])
  assert.notEqual(reset[0], waiting)
})
