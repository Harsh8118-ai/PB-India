import type { SpecItem } from '@/types/product'

/** Part of the proposed standard configuration. */
export const std = (label: string, detail: string): SpecItem => ({ label, detail, status: 'standard' })

/** Optional add-on or upgrade. */
export const opt = (label: string, detail: string): SpecItem => ({ label, detail, status: 'optional' })
