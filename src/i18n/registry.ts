import type { LocaleId, LocaleStrings } from './types.js'
import { en } from './locales/en.js'
import { ptBR } from './locales/pt-BR.js'

const registry = new Map<LocaleId, LocaleStrings>([
  ['en', en],
  ['pt-BR', ptBR],
])

export function getLocale(id: LocaleId): LocaleStrings {
  const strings = registry.get(id)
  if (!strings) {
    throw new RangeError(
      `Locale "${String(id)}" is not registered. Available: ${listLocales().join(', ')}`,
    )
  }
  return strings
}

export function listLocales(): LocaleId[] {
  return [...registry.keys()]
}
