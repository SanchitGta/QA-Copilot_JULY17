/**
 * Shared primitives and vocabulary used across the five audit domains.
 * Keeping these in one place keeps severity/date semantics consistent between
 * requirements, executions, reports, and history.
 */

/** ISO-8601 timestamp string, e.g. `2026-07-18T09:30:00.000Z`. */
export type ISODateString = string

/** Opaque identifier for a domain entity. */
export type EntityId = string

/** Severity scale shared by requirements and individual findings. */
export type Severity = 'low' | 'medium' | 'high' | 'critical'
