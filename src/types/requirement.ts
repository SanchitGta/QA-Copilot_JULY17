import type { EntityId, ISODateString, Severity } from './common'

/** Broad area a requirement governs. */
export type RequirementCategory =
  | 'functional'
  | 'security'
  | 'performance'
  | 'accessibility'
  | 'compliance'

/** Lifecycle state of a requirement definition. */
export type RequirementStatus = 'active' | 'draft' | 'deprecated'

/**
 * A single quality rule the copilot audits against. Requirements are the
 * building blocks referenced by audit configurations and evaluated by findings.
 */
export interface Requirement {
  id: EntityId
  /** Human-facing short code, e.g. `REQ-014`. */
  code: string
  title: string
  description: string
  category: RequirementCategory
  severity: Severity
  status: RequirementStatus
  createdAt: ISODateString
  updatedAt: ISODateString
}
