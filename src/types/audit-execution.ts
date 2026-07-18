import type { EntityId, ISODateString } from './common'

/** Lifecycle state of a single audit run. */
export type AuditExecutionStatus =
  | 'queued'
  | 'running'
  | 'completed'
  | 'failed'
  | 'cancelled'

/** How an execution was kicked off. */
export type AuditTrigger = 'manual' | 'scheduled' | 'ci'

/** Roll-up counts for the requirements evaluated in one run. */
export interface AuditExecutionSummary {
  total: number
  passed: number
  failed: number
  skipped: number
}

/**
 * One run of an {@link AuditConfig}. A completed run points at the report it
 * produced; runs that are still in flight (or failed early) have no report yet.
 */
export interface AuditExecution {
  id: EntityId
  /** References {@link AuditConfig.id}. */
  configId: EntityId
  status: AuditExecutionStatus
  trigger: AuditTrigger
  /** Display name of the user or system that started the run. */
  triggeredBy: string
  startedAt: ISODateString
  /** `null` while the run is queued or running. */
  completedAt: ISODateString | null
  summary: AuditExecutionSummary
  /** References {@link AuditReport.id}; `null` until a report is generated. */
  reportId: EntityId | null
}
