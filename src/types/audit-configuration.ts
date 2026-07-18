import type { EntityId, ISODateString } from './common'

/** Lifecycle state of an audit configuration. */
export type AuditConfigStatus = 'draft' | 'active' | 'archived'

/**
 * A reusable audit definition: the set of requirements to evaluate together,
 * plus ownership and lifecycle metadata. Executions run against a configuration.
 */
export interface AuditConfig {
  id: EntityId
  name: string
  description: string
  status: AuditConfigStatus
  /** References {@link Requirement.id} for every rule this audit evaluates. */
  requirementIds: EntityId[]
  /** Display name of the owning user or team. */
  owner: string
  tags: string[]
  createdAt: ISODateString
  updatedAt: ISODateString
}
