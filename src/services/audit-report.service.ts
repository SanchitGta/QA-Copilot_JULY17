import type { AuditReport } from '../types'
import { auditReports } from '../mocks/audit-reports'
import { clone, simulateLatency } from './latency'

/** Returns every audit report. */
export async function getAuditReports(): Promise<AuditReport[]> {
  await simulateLatency()
  return clone(auditReports)
}

/** Returns a single audit report by id, or `undefined` if none matches. */
export async function getAuditReportById(
  id: string,
): Promise<AuditReport | undefined> {
  await simulateLatency()
  const match = auditReports.find((report) => report.id === id)
  return match ? clone(match) : undefined
}

/** Returns the report produced by a given execution, if one exists. */
export async function getAuditReportByExecutionId(
  executionId: string,
): Promise<AuditReport | undefined> {
  await simulateLatency()
  const match = auditReports.find(
    (report) => report.executionId === executionId,
  )
  return match ? clone(match) : undefined
}
