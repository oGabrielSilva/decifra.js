import { resolveLocale } from '../defaults.js'
import { getLocale } from '../i18n/registry.js'
import type { LocaleId } from '../i18n/types.js'
import { toMilliseconds } from './duration.js'
import type { Duration } from './duration.js'
import { naturalDelta } from './naturalDelta.js'
import type { MinimumTimeUnit } from './naturalDelta.js'

export interface NaturalTimeOptions {
  /** Locale a usar. Default: locale global de `setDefaultLocale`. */
  locale?: LocaleId
  /** Data de referência para `Date`. Default `new Date()`. Use para testes determinísticos. */
  now?: Date
  /** Com `Duration`, trata o delta como futuro ("em 5 minutos"). Ignorado com `Date`. */
  future?: boolean
  /** Unidade mínima, repassada a `naturalDelta`. Default `'seconds'`. */
  minimumUnit?: MinimumTimeUnit
  /** Repassado a `naturalDelta`. Default `true`. */
  months?: boolean
}

/**
 * Tempo relativo localizado ("há 3 minutos", "em um minuto", "an hour ago").
 *
 * Aceita `Date` (referência absoluta, comparada com `opts.now ?? new Date()`)
 * ou `Duration` (delta explícito; positivo = passado, ou ative `future: true`).
 * Não aceita `number` para evitar ambiguidade timestamp/delta — use
 * `new Date(timestamp)` ou `{ seconds, minutes, hours, ... }`.
 *
 * Data inválida devolve `"Invalid Date"`; `Duration` não finita devolve
 * `String(ms)` (`"NaN"`, `"Infinity"`).
 *
 * @throws {TypeError} Se receber algo que não é `Date` nem `Duration` (por exemplo, um `number`).
 *
 * @example
 * ```ts
 * naturalTime(new Date(Date.now() - 180_000), { locale: 'pt-BR' })   // "há 3 minutos"
 * naturalTime({ minutes: 1 }, { future: true, locale: 'pt-BR' })      // "em um minuto"
 * naturalTime({ hours: 1 })                                           // "an hour ago"
 * ```
 */
export function naturalTime(value: Date | Duration, opts: NaturalTimeOptions = {}): string {
  const locale = resolveLocale(opts.locale)
  const time = getLocale(locale).time

  if (typeof value !== 'object' || value === null) {
    throw new TypeError(
      'naturalTime expects a Date or a Duration; use new Date(timestamp) or { seconds, minutes, ... }',
    )
  }

  let pastMs: number
  if (value instanceof Date) {
    const ref = (opts.now ?? new Date()).getTime()
    pastMs = ref - value.getTime()
    if (Number.isNaN(pastMs)) return 'Invalid Date'
  } else {
    pastMs = toMilliseconds(value)
    if (!Number.isFinite(pastMs)) return String(pastMs)
    if (opts.future === true) pastMs = -pastMs
  }

  const naturalDeltaOpts: Parameters<typeof naturalDelta>[1] = { locale }
  if (opts.minimumUnit !== undefined) naturalDeltaOpts.minimumUnit = opts.minimumUnit
  if (opts.months !== undefined) naturalDeltaOpts.months = opts.months

  const deltaText = naturalDelta(Math.abs(pastMs), naturalDeltaOpts)
  return pastMs < 0 ? time.future(deltaText) : time.past(deltaText)
}
