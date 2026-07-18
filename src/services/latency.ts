/**
 * Internal helper that mimics network latency so the mock services behave like
 * real async data sources. Not re-exported from the service barrel — it is an
 * implementation detail of the mock layer.
 */
const DEFAULT_LATENCY_MS = 120

export function simulateLatency(ms: number = DEFAULT_LATENCY_MS): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

/**
 * Returns a deep, mutation-safe copy of fixture data so callers can never
 * corrupt the in-memory fixtures by mutating a returned value.
 */
export function clone<T>(value: T): T {
  return structuredClone(value)
}
