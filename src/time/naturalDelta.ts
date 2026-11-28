import { resolveLocale } from '../defaults.js'
import { getLocale } from '../i18n/registry.js'
import type { LocaleId, TimeWords, UnitWords } from '../i18n/types.js'
import { getNumberFormat } from '../util/intl-cache.js'
import { DAY, HOUR, MINUTE, MONTH, SECOND, YEAR, toMilliseconds } from './duration.js'
import type { Delta } from './duration.js'

export type MinimumTimeUnit = 'microseconds' | 'milliseconds' | 'seconds'

export interface NaturalDeltaOptions {
  /** Locale a usar. Default: locale global de `setDefaultLocale`. */
  locale?: LocaleId
  /** Unidade mínima a considerar. Default `'seconds'`. */
  minimumUnit?: MinimumTimeUnit
  /** Quando `false`, agrupa em dias até atingir um ano. Default `true`. */
  months?: boolean
}

/**
 * Duração na maior unidade não trivial ("16 minutes", "a year", "a moment").
 * Não inclui prefixo de tempo relativo — para isso use `naturalTime`.
 * Delta não finito devolve `String(ms)` (`"NaN"`, `"Infinity"`).
 *
 * @example
 * ```ts
 * naturalDelta({ seconds: 1001 })                                         // "16 minutes"
 * naturalDelta({ seconds: 1001 }, { locale: 'pt-BR' })                    // "16 minutos"
 * naturalDelta({ hours: 1 })                                              // "an hour"
 * naturalDelta(0)                                                         // "a moment"
 * naturalDelta({ milliseconds: 4 }, { minimumUnit: 'milliseconds' })      // "4 milliseconds"
 * ```
 */
export function naturalDelta(delta: Delta, opts: NaturalDeltaOptions = {}): string {
  const locale = resolveLocale(opts.locale)
  const time = getLocale(locale).time
  const ms = toMilliseconds(delta)
  if (!Number.isFinite(ms)) return String(ms)
  const abs = Math.abs(ms)
  const minimumUnit = opts.minimumUnit ?? 'seconds'
  const includeMonths = opts.months ?? true

  // Zero exato sempre é "a moment", independente de minimumUnit.
  if (abs === 0) return time.moment

  // Cada unidade arredonda; quando o arredondamento atinge a unidade de cima
  // (999,6 ms → 1000 ms, 59,6 s → 60 s), cai para a unidade seguinte.
  if (abs < SECOND && minimumUnit !== 'seconds') {
    const micros = Math.round(abs * 1000)
    // Como o humanize: microssegundos só abaixo de 1 ms.
    if (minimumUnit === 'microseconds' && micros < 1000) {
      return renderUnit(micros, time.microsecond, locale)
    }
    const millis = Math.round(abs)
    if (millis < 1000) return renderUnit(millis, time.millisecond, locale)
  }
  if (abs < SECOND && minimumUnit === 'seconds') return time.moment
  if (abs < MINUTE) {
    const seconds = Math.round(abs / SECOND)
    if (seconds < 60) return renderUnit(seconds, time.second, locale)
    return renderUnit(1, time.minute, locale)
  }
  if (abs < HOUR) return renderUnit(Math.floor(abs / MINUTE), time.minute, locale)
  if (abs < DAY) return renderUnit(Math.floor(abs / HOUR), time.hour, locale)

  if (!includeMonths) {
    if (abs < YEAR) return renderUnit(Math.floor(abs / DAY), time.day, locale)
    return renderUnit(Math.floor(abs / YEAR), time.year, locale)
  }

  if (abs < MONTH) return renderUnit(Math.floor(abs / DAY), time.day, locale)
  // 360–364 dias dariam "12 meses"; abaixo de um ano o teto é 11.
  if (abs < YEAR) return renderUnit(Math.min(Math.floor(abs / MONTH), 11), time.month, locale)
  return renderUnit(Math.floor(abs / YEAR), time.year, locale)
}

function renderUnit(count: number, words: UnitWords, locale: LocaleId): string {
  if (count === 1) return words.singular
  const formatted = getNumberFormat(locale).format(count)
  return `${formatted} ${words.plural}`
}

export type { TimeWords }
