import type { AuditHistoryEntry } from '../types'

/**
 * Internal fixture data. Access through the audit history service, never
 * directly from feature modules. Entries are ordered oldest-first.
 */
export const auditHistory: AuditHistoryEntry[] = [
  {
    id: 'hist-001',
    configId: 'cfg-001',
    executionId: null,
    event: 'config_created',
    actor: 'Security Guild',
    timestamp: '2026-05-03T09:00:00.000Z',
    message: 'Created configuration "Release Security Gate".',
  },
  {
    id: 'hist-002',
    configId: 'cfg-001',
    executionId: 'exec-001',
    event: 'execution_started',
    actor: 'ci-pipeline',
    timestamp: '2026-07-15T08:00:00.000Z',
    message: 'CI-triggered execution started.',
  },
  {
    id: 'hist-003',
    configId: 'cfg-001',
    executionId: 'exec-001',
    event: 'report_generated',
    actor: 'ci-pipeline',
    timestamp: '2026-07-15T08:03:12.000Z',
    message: 'Report generated with a score of 100.',
  },
  {
    id: 'hist-004',
    configId: 'cfg-002',
    executionId: 'exec-002',
    event: 'execution_completed',
    actor: 'nightly-scheduler',
    timestamp: '2026-07-16T02:01:47.000Z',
    message: 'Scheduled execution completed with 1 failing requirement.',
  },
  {
    id: 'hist-005',
    configId: 'cfg-001',
    executionId: 'exec-003',
    event: 'execution_failed',
    actor: 'dana.lee',
    timestamp: '2026-07-17T13:30:41.000Z',
    message: 'Manual execution failed to complete; requirements skipped.',
  },
  {
    id: 'hist-006',
    configId: 'cfg-002',
    executionId: 'exec-004',
    event: 'execution_started',
    actor: 'sam.okafor',
    timestamp: '2026-07-18T09:45:00.000Z',
    message: 'Manual execution started.',
  },
]
