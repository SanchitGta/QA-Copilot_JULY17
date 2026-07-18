import type { AuditExecution } from '../types'

/**
 * Internal fixture data. Access through the audit execution service, never
 * directly from feature modules.
 */
export const auditExecutions: AuditExecution[] = [
  {
    id: 'exec-001',
    configId: 'cfg-001',
    status: 'completed',
    trigger: 'ci',
    triggeredBy: 'ci-pipeline',
    startedAt: '2026-07-15T08:00:00.000Z',
    completedAt: '2026-07-15T08:03:12.000Z',
    summary: { total: 2, passed: 2, failed: 0, skipped: 0 },
    reportId: 'rep-001',
  },
  {
    id: 'exec-002',
    configId: 'cfg-002',
    status: 'completed',
    trigger: 'scheduled',
    triggeredBy: 'nightly-scheduler',
    startedAt: '2026-07-16T02:00:00.000Z',
    completedAt: '2026-07-16T02:01:47.000Z',
    summary: { total: 2, passed: 1, failed: 1, skipped: 0 },
    reportId: 'rep-002',
  },
  {
    id: 'exec-003',
    configId: 'cfg-001',
    status: 'failed',
    trigger: 'manual',
    triggeredBy: 'dana.lee',
    startedAt: '2026-07-17T13:30:00.000Z',
    completedAt: '2026-07-17T13:30:41.000Z',
    summary: { total: 2, passed: 0, failed: 0, skipped: 2 },
    reportId: null,
  },
  {
    id: 'exec-004',
    configId: 'cfg-002',
    status: 'running',
    trigger: 'manual',
    triggeredBy: 'sam.okafor',
    startedAt: '2026-07-18T09:45:00.000Z',
    completedAt: null,
    summary: { total: 2, passed: 0, failed: 0, skipped: 0 },
    reportId: null,
  },
]
