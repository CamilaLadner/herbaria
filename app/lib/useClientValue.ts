import { useSyncExternalStore } from 'react'

const noSubscribe = () => () => {}

/**
 * Lee un valor que solo existe en el navegador (localStorage, clases del <html>)
 * sin romper la hidratación: en el servidor devuelve `server`.
 */
export function useClientValue<T>(get: () => T, server: T): T {
  return useSyncExternalStore(noSubscribe, get, () => server)
}
