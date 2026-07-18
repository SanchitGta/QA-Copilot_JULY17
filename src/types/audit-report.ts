import type { EntityId, ISODateString, Severity } from './common'

/** Outcome of evaluating one requirement within a report. */
export type FindingStatus = 'pass' | 'fail' | 'skipped'

/** The evaluated result for a single requirement inside a report. */
export interface AuditFinding {
  id: EntityId
  /** References {@link Requirement.id} that was evaluated. */
  requirementId: EntityId
  status: FindingStatus
  severity: Severity
  message: string
  /** Optional supporting detail, e.g. a log excerpt or link. */
  evidence?: string
}

/**
 * The durable output of a completed {@link AuditExecution}: an overall score
 * plus a finding per evaluated requirement.
 */
export interface AuditReport {
  id: EntityId
  /** References {@link AuditExecution.id} that produced this report. */
  executionId: EntityId
  /** References {@link AuditConfig.id} the execution ran against. */
  configId: EntityId
  generatedAt: ISODateString
  /** Overall pass rate on a 0–100 scale. */
  score: number
  totalChecks: number
  passedChecks: number
  failedChecks: number
  skippedChecks: number
  findings: AuditFinding[]
}
