import type { AuditReport } from '../types'

/**
 * Internal fixture data. Access through the audit report service, never
 * directly from feature modules. Reports correspond to the completed
 * executions in `audit-executions.ts`.
 */
export const auditReports: AuditReport[] = [
  {
    id: 'rep-001',
    executionId: 'exec-001',
    configId: 'cfg-001',
    generatedAt: '2026-07-15T08:03:12.000Z',
    score: 100,
    totalChecks: 2,
    passedChecks: 2,
    failedChecks: 0,
    skippedChecks: 0,
    findings: [
      {
        id: 'find-001',
        requirementId: 'req-001',
        status: 'pass',
        severity: 'critical',
        message: 'All protected routes rejected unauthenticated access.',
      },
      {
        id: 'find-002',
        requirementId: 'req-002',
        status: 'pass',
        severity: 'critical',
        message: 'Password hashes use argon2id with per-user salts.',
      },
    ],
  },
  {
    id: 'rep-002',
    executionId: 'exec-002',
    configId: 'cfg-002',
    generatedAt: '2026-07-16T02:01:47.000Z',
    score: 50,
    totalChecks: 2,
    passedChecks: 1,
    failedChecks: 1,
    skippedChecks: 0,
    findings: [
      {
        id: 'find-003',
        requirementId: 'req-003',
        status: 'fail',
        severity: 'high',
        message: 'Dashboard first contentful paint measured at 2.8s (budget 2s).',
        evidence: 'lighthouse-run-2026-07-16.json',
      },
      {
        id: 'find-004',
        requirementId: 'req-004',
        status: 'pass',
        severity: 'high',
        message: 'All interactive controls are keyboard reachable with visible focus.',
      },
    ],
  },
]
