/**
 * Public barrel for every audit domain type. Feature modules and services
 * import domain types from `@/types` (or a relative equivalent) rather than
 * reaching into individual files.
 */
export type { ISODateString, EntityId, Severity } from './common'
export type {
  Requirement,
  RequirementCategory,
  RequirementStatus,
} from './requirement'
export type { AuditConfig, AuditConfigStatus } from './audit-configuration'
export type {
  AuditExecution,
  AuditExecutionStatus,
  AuditExecutionSummary,
  AuditTrigger,
} from './audit-execution'
export type {
  AuditReport,
  AuditFinding,
  FindingStatus,
} from './audit-report'
export type { AuditHistoryEntry, AuditHistoryEvent } from './audit-history'
