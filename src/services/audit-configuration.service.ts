import type { AuditConfig } from '../types'
import { auditConfigs } from '../mocks/audit-configs'
import { clone, simulateLatency } from './latency'

/** Returns every audit configuration. */
export async function getAuditConfigs(): Promise<AuditConfig[]> {
  await simulateLatency()
  return clone(auditConfigs)
}

/** Returns a single audit configuration by id, or `undefined` if none matches. */
export async function getAuditConfigById(
  id: string,
): Promise<AuditConfig | undefined> {
  await simulateLatency()
  const match = auditConfigs.find((config) => config.id === id)
  return match ? clone(match) : undefined
}
