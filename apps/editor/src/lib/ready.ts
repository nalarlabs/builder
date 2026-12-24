import { useSyncExternalStore } from 'react'

const never = () => () => {}
/**
 * False until the page works. On a slow phone the page can be seen, and typed in, before that:
 * keep submit buttons off until then, and pick up words typed early from the box itself when the page starts.
 */
export const useReady = () => useSyncExternalStore(never, () => true, () => false)
