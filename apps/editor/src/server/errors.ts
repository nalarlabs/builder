/** An expected problem the screen can explain. `code` is looked up in the seller's language, never shown raw. */
export class Problem extends Error {
  constructor(public status: number, public code: string, public extra: Record<string, unknown> = {}) { super(code) }
}
export const notFound = () => new Problem(404, 'not_found')
