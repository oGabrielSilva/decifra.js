import { getLocale } from './i18n/registry.js'
import type { LocaleId } from './i18n/types.js'

let defaultLocale: LocaleId = 'en'

/** Locale global atual. Inicia em `'en'`. */
export function getDefaultLocale(): LocaleId {
  return defaultLocale
}

/**
 * Define o locale global, usado quando uma função não recebe `opts.locale`.
 *
 * @throws {RangeError} Se o locale não estiver registrado (`'en'` ou `'pt-BR'`).
 *
 * @example
 * ```ts
 * setDefaultLocale('pt-BR')
 * intComma(1234)  // "1.234"
 * ```
 */
export function setDefaultLocale(id: LocaleId): void {
  getLocale(id)
  defaultLocale = id
}

/**
 * Resolve o locale da chamada e valida que ele está registrado.
 *
 * @internal
 */
export function resolveLocale(id: LocaleId | undefined): LocaleId {
  if (id === undefined) return defaultLocale
  getLocale(id)
  return id
}
