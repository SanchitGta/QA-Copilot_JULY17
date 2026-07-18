import type { EntityId, ISODateString } from './common'

/** Kind of event captured on the audit timeline. */
export type AuditHistoryEvent =
  | 'config_created'
  | 'config_updated'
  | 'execution_started'
  | 'execution_completed'
  | 'execution_failed'
  | 'report_generated'

/**
 * An immutable timeline entry describing something that happened to a
 * configuration or one of its executions. Feature screens render these as an
 * activity feed.
 */
export interface AuditHistoryEntry {
  id: EntityId
  /** References {@link AuditConfig.id}. */
  configId: EntityId
  /** References {@link AuditExecution.id}; `null` for config-level events. */
  executionId: EntityId | null
  event: AuditHistoryEvent
  /** Display name of the user or system responsible for the event. */
  actor: string
  timestamp: ISODateString
  message: string
}
