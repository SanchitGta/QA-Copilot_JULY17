import type { Requirement } from '../types'
import { requirements } from '../mocks/requirements'
import { clone, simulateLatency } from './latency'

/** Returns every requirement definition. */
export async function getRequirements(): Promise<Requirement[]> {
  await simulateLatency()
  return clone(requirements)
}

/** Returns a single requirement by id, or `undefined` if none matches. */
export async function getRequirementById(
  id: string,
): Promise<Requirement | undefined> {
  await simulateLatency()
  const match = requirements.find((requirement) => requirement.id === id)
  return match ? clone(match) : undefined
}
