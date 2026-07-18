import type { Requirement } from '../types'

/**
 * Internal fixture data. Do not import from feature modules — go through the
 * requirement service instead. Kept internal so the storage shape can change
 * without touching consumers.
 */
export const requirements: Requirement[] = [
  {
    id: 'req-001',
    code: 'REQ-001',
    title: 'Authentication required for protected routes',
    description:
      'Every route under /app must reject unauthenticated requests with a 401 and redirect to login.',
    category: 'security',
    severity: 'critical',
    status: 'active',
    createdAt: '2026-05-02T09:00:00.000Z',
    updatedAt: '2026-06-18T14:12:00.000Z',
  },
  {
    id: 'req-002',
    code: 'REQ-002',
    title: 'Password storage uses salted hashing',
    description:
      'User passwords must be stored using a per-user salt and an approved KDF (argon2id or bcrypt).',
    category: 'security',
    severity: 'critical',
    status: 'active',
    createdAt: '2026-05-02T09:05:00.000Z',
    updatedAt: '2026-05-02T09:05:00.000Z',
  },
  {
    id: 'req-003',
    code: 'REQ-003',
    title: 'Dashboard first paint under 2 seconds',
    description:
      'The dashboard route must reach first contentful paint within 2s on a mid-tier device over 4G.',
    category: 'performance',
    severity: 'high',
    status: 'active',
    createdAt: '2026-05-10T11:30:00.000Z',
    updatedAt: '2026-06-01T08:00:00.000Z',
  },
  {
    id: 'req-004',
    code: 'REQ-004',
    title: 'Interactive controls are keyboard reachable',
    description:
      'All buttons, links, and form controls must be operable via keyboard and expose a visible focus state.',
    category: 'accessibility',
    severity: 'high',
    status: 'active',
    createdAt: '2026-05-11T13:20:00.000Z',
    updatedAt: '2026-05-11T13:20:00.000Z',
  },
  {
    id: 'req-005',
    code: 'REQ-005',
    title: 'Audit records retained for 12 months',
    description:
      'Audit execution history and reports must remain retrievable for at least 12 months from generation.',
    category: 'compliance',
    severity: 'medium',
    status: 'active',
    createdAt: '2026-05-20T16:45:00.000Z',
    updatedAt: '2026-05-20T16:45:00.000Z',
  },
  {
    id: 'req-006',
    code: 'REQ-006',
    title: 'Report export produces valid CSV',
    description:
      'Exporting a report as CSV must produce RFC 4180 compliant output with a header row.',
    category: 'functional',
    severity: 'low',
    status: 'draft',
    createdAt: '2026-06-15T10:00:00.000Z',
    updatedAt: '2026-06-15T10:00:00.000Z',
  },
]
