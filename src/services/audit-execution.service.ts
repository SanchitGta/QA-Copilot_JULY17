import type { AuditExecution } from '../types'
import { auditExecutions } from '../mocks/audit-executions'
import { clone, simulateLatency } from './latency'

/** Returns every audit execution. */
export async function getAuditExecutions(): Promise<AuditExecution[]> {
  await simulateLatency()
  return clone(auditExecutions)
}

/** Returns a single audit execution by id, or `undefined` if none matches. */
export async function getAuditExecutionById(
  id: string,
): Promise<AuditExecution | undefined> {
  await simulateLatency()
  const match = auditExecutions.find((execution) => execution.id === id)
  return match ? clone(match) : undefined
}

/** Returns the executions that ran against a given configuration. */
export async function getAuditExecutionsByConfigId(
  configId: string,
): Promise<AuditExecution[]> {
  await simulateLatency()
  const matches = auditExecutions.filter(
    (execution) => execution.configId === configId,
  )
  return clone(matches)
}
