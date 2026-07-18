/**
 * Public service surface for the mock data layer. Feature modules import audit
 * domain data exclusively from here; the `src/mocks` fixtures are internal and
 * must not be imported directly. Domain types are re-exported for convenience
 * so a feature can pull both data and types from a single module.
 *
 * The internal `latency` helper is intentionally not re-exported.
 */
export {
  getAuditConfigs,
  getAuditConfigById,
} from './audit-configuration.service'
export {
  getRequirements,
  getRequirementById,
} from './requirement.service'
export {
  getAuditExecutions,
  getAuditExecutionById,
  getAuditExecutionsByConfigId,
} from './audit-execution.service'
export {
  getAuditReports,
  getAuditReportById,
  getAuditReportByExecutionId,
} from './audit-report.service'
export {
  getAuditHistory,
  getAuditHistoryByConfigId,
} from './audit-history.service'

export type {
  ISODateString,
  EntityId,
  Severity,
  Requirement,
  RequirementCategory,
  RequirementStatus,
  AuditConfig,
  AuditConfigStatus,
  AuditExecution,
  AuditExecutionStatus,
  AuditExecutionSummary,
  AuditTrigger,
  AuditReport,
  AuditFinding,
  FindingStatus,
  AuditHistoryEntry,
  AuditHistoryEvent,
} from '../types'
