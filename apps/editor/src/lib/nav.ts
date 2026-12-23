'use client'
import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime'
/** Moves between a store's screens from anywhere: go('products/123'). The store's data stays loaded while moving. */
let router: AppRouterInstance | undefined, base = ''
export const setNav = (r: AppRouterInstance, storeId: string) => { router = r; base = `/stores/${storeId}` }
export const pathTo = (to = '') => (to ? `${base}/${to}` : base || '/')
export const go = (to = '') => router?.push(pathTo(to))
