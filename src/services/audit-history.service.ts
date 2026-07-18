import type { AuditHistoryEntry } from '../types'
import { auditHistory } from '../mocks/audit-history'
import { clone, simulateLatency } from './latency'

/** Returns the full audit history timeline, oldest entry first. */
export async function getAuditHistory(): Promise<AuditHistoryEntry[]> {
  await simulateLatency()
  return clone(auditHistory)
}

/** Returns the history entries for a given configuration, oldest entry first. */
export async function getAuditHistoryByConfigId(
  configId: string,
): Promise<AuditHistoryEntry[]> {
  await simulateLatency()
  const matches = auditHistory.filter((entry) => entry.configId === configId)
  return clone(matches)
}
