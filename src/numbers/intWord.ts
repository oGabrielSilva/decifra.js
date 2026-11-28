import { resolveLocale } from '../defaults.js'
import { getLocale } from '../i18n/registry.js'
import type { LocaleId } from '../i18n/types.js'
import { getNumberFormat } from '../util/intl-cache.js'
import { plainNumber } from '../util/number.js'
import { isDisplayedOne } from '../util/plural.js'

export interface IntWordOptions {
  /** Locale a usar. Default: locale global de `setDefaultLocale`. */
  locale?: LocaleId
  /** Formatador da mantissa escalada. Default: 1 casa decimal localizada. */
  format?: (value: number) => string
}

/**
 * Converte um número grande em texto com escala (mil, milhão, bilhão, …).
 * Valores abaixo de 1000 retornam sem escala, com o separador decimal do
 * locale. Quando a mantissa arredondada chega a 1000, sobe de escala.
 *
 * @example
 * ```ts
 * intWord(123_455_913)                        // "123.5 million"
 * intWord(123_455_913, { locale: 'pt-BR' })   // "123,5 milhões"
 * intWord(1_000_000, { locale: 'pt-BR' })     // "1,0 milhão"
 * intWord(999)                                // "999"
 * ```
 */
export function intWord(value: number, opts: IntWordOptions = {}): string {
  if (!Number.isFinite(value)) return String(value)

  const locale = resolveLocale(opts.locale)
  const abs = Math.abs(value)

  if (abs < 1000) return plainNumber(value, locale)

  const scales = getLocale(locale).intWordScales
  let index = 0
  for (let i = 0; i < scales.length; i++) {
    if (abs >= 10 ** scales[i]!.exponent) index = i
    else break
  }
  // Se a mantissa arredondada (1 casa) chega a 1000, sobe para a próxima escala
  // contígua: 999.999 vira "1.0 million" em vez de "1,000.0 thousand".
  const next = scales[index + 1]
  if (
    next !== undefined &&
    next.exponent === scales[index]!.exponent + 3 &&
    Math.abs(Math.round((value / 10 ** scales[index]!.exponent) * 10) / 10) >= 1000
  ) {
    index++
  }
  const scale = scales[index]!

  const scaled = value / 10 ** scale.exponent
  const format = opts.format ?? defaultFormat(locale)
  const formatted = format(scaled)
  // Pluralização de magnitude: usa "1,0 milhão" mas "1,5 milhões" (PT culto).
  // Intl.PluralRules('pt-BR').select(1.5) === 'one' devolveria "milhão", então
  // a regra compara o texto exibido com o de 1 (1,04 exibe "1,0" → singular).
  const label = isDisplayedOne(scaled, format) ? scale.one : scale.other

  return `${formatted} ${label}`
}

function defaultFormat(locale: LocaleId): (value: number) => string {
  const formatter = getNumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
  return (value) => formatter.format(value)
}
