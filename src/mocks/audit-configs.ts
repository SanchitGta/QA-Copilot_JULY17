import type { AuditConfig } from '../types'

/**
 * Internal fixture data. Access through the audit configuration service, never
 * directly from feature modules.
 */
export const auditConfigs: AuditConfig[] = [
  {
    id: 'cfg-001',
    name: 'Release Security Gate',
    description:
      'Security requirements that must pass before any production release.',
    status: 'active',
    requirementIds: ['req-001', 'req-002'],
    owner: 'Security Guild',
    tags: ['release', 'security', 'gate'],
    createdAt: '2026-05-03T09:00:00.000Z',
    updatedAt: '2026-06-20T10:30:00.000Z',
  },
  {
    id: 'cfg-002',
    name: 'Frontend Quality Baseline',
    description:
      'Performance and accessibility baseline for user-facing screens.',
    status: 'active',
    requirementIds: ['req-003', 'req-004'],
    owner: 'Web Platform',
    tags: ['frontend', 'performance', 'a11y'],
    createdAt: '2026-05-12T14:00:00.000Z',
    updatedAt: '2026-06-19T09:15:00.000Z',
  },
  {
    id: 'cfg-003',
    name: 'Compliance Retention Check',
    description:
      'Verifies audit data retention and export requirements for compliance.',
    status: 'draft',
    requirementIds: ['req-005', 'req-006'],
    owner: 'Compliance',
    tags: ['compliance', 'retention'],
    createdAt: '2026-06-16T11:00:00.000Z',
    updatedAt: '2026-06-16T11:00:00.000Z',
  },
]
