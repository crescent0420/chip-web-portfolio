import type { CSSProperties } from 'react'

/** Stagger for `.reveal` and `.line-mask` animations: sets the `--d` delay custom property. */
export const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
