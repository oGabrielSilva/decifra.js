import { resolveLocale } from '../defaults.js'
import { getLocale } from '../i18n/registry.js'
import type { LocaleId, TimeWords, UnitWords } from '../i18n/types.js'
import { getNumberFormat } from '../util/intl-cache.js'
import { isDisplayedOne } from '../util/plural.js'
import { DAY, HOUR, MINUTE, MONTH, SECOND, WEEK, YEAR, toMilliseconds } from './duration.js'
import type { Delta } from './duration.js'

export type PreciseDeltaUnit =
  'year' | 'month' | 'week' | 'day' | 'hour' | 'minute' | 'second' | 'millisecond' | 'microsecond'

export interface PreciseDeltaOptions {
  /** Locale a usar. Default: locale global de `setDefaultLocale`. */
  locale?: LocaleId
  /** Unidade mínima a considerar. Default `'second'`. */
  minimumUnit?: PreciseDeltaUnit
  /**
   * Unidades a omitir. Default `['week']` — humanize Python não tem semana na
   * hierarquia, então semanas sempre seriam absorvidas em dias. Passe `[]`
   * para habilitar semanas.
   */
  suppress?: readonly PreciseDeltaUnit[]
  /** Formato customizado aplicado apenas ao último valor quando fracionário. */
  format?: (value: number) => string
}

const UNIT_ORDER: readonly PreciseDeltaUnit[] = [
  'year',
  'month',
  'week',
  'day',
  'hour',
  'minute',
  'second',
  'millisecond',
  'microsecond',
]

// Valores em microssegundos para garantir aritmética inteira.
// Evita drift de ponto flutuante quando minimumUnit é 'microsecond'.
const UNIT_US: Record<PreciseDeltaUnit, number> = {
  year: YEAR * 1000,
  month: MONTH * 1000,
  week: WEEK * 1000,
  day: DAY * 1000,
  hour: HOUR * 1000,
  minute: MINUTE * 1000,
  second: SECOND * 1000,
  millisecond: 1000,
  microsecond: 1,
}

/**
 * Duração detalhada em múltiplas unidades, conectadas por separador e
 * conjunção localizados ("2 days, 1 hour and 33 seconds").
 *
 * @example
 * ```ts
 * preciseDelta({ days: 2, seconds: 3633 })                                   // "2 days, 1 hour and 33 seconds"
 * preciseDelta({ days: 2, seconds: 3633 }, { locale: 'pt-BR' })              // "2 dias, 1 hora e 33 segundos"
 * preciseDelta({ minutes: 1 })                                               // "1 minute"
 * preciseDelta({ seconds: 90 }, { locale: 'pt-BR', minimumUnit: 'minute' })  // "1,5 minutos"
 * preciseDelta(NaN)                                                          // "NaN"
 * preciseDelta({ seconds: 33, milliseconds: 123 }, { minimumUnit: 'millisecond' }) // "33 seconds and 123 milliseconds"
 * ```
 */
export function preciseDelta(delta: Delta, opts: PreciseDeltaOptions = {}): string {
  const locale = resolveLocale(opts.locale)
  const time = getLocale(locale).time
  const minimumUnit = opts.minimumUnit ?? 'second'
  const suppress = new Set(opts.suppress ?? ['week'])

  const minIdx = UNIT_ORDER.indexOf(minimumUnit)
  const activeUnits = UNIT_ORDER.slice(0, minIdx + 1).filter((u) => !suppress.has(u))
  if (activeUnits.length === 0) activeUnits.push(minimumUnit)

  const ms = toMilliseconds(delta)
  if (!Number.isFinite(ms)) return String(ms)
  let remainingUs = Math.round(Math.abs(ms) * 1000)
  if (opts.format === undefined) {
    // O formato padrão exibe 2 casas da última unidade. Arredondar o total
    // nessa precisão antes de distribuir faz 59,999 s virar "1 minuto"
    // em vez de "60 segundos".
    const step = UNIT_US[activeUnits[activeUnits.length - 1]!] / 100
    if (step >= 1) remainingUs = Math.round(remainingUs / step) * step
  }

  type Part = { unit: PreciseDeltaUnit; value: number }
  const parts: Part[] = []
  for (let i = 0; i < activeUnits.length; i++) {
    const unit = activeUnits[i]!
    const unitUs = UNIT_US[unit]
    const isLast = i === activeUnits.length - 1
    if (isLast) {
      parts.push({ unit, value: remainingUs / unitUs })
    } else {
      const whole = Math.floor(remainingUs / unitUs)
      remainingUs -= whole * unitUs
      parts.push({ unit, value: whole })
    }
  }

  const filtered = parts.filter((part) => part.value !== 0)
  if (filtered.length === 0) filtered.push(parts[parts.length - 1]!)
  parts.length = 0
  parts.push(...filtered)

  const integerFormatter = getNumberFormat(locale, { maximumFractionDigits: 0 })
  const formatInteger = (n: number) => integerFormatter.format(n)
  const lastFormatter = opts.format ?? defaultFractionalFormat(locale)

  const rendered = parts.map((part, i) => {
    const words = unitWords(time, part.unit)
    const isLast = i === parts.length - 1
    const useLastFormat = isLast && !Number.isInteger(part.value)
    const format = useLastFormat ? lastFormatter : formatInteger
    const noun = isDisplayedOne(part.value, format) ? words.one : words.plural
    return `${format(part.value)} ${noun}`
  })

  return joinList(rendered, time.separator, time.connector)
}

function unitWords(time: TimeWords, unit: PreciseDeltaUnit): UnitWords {
  return time[unit]
}

function defaultFractionalFormat(locale: LocaleId): (value: number) => string {
  const formatter = getNumberFormat(locale, { maximumFractionDigits: 2 })
  return (value) => formatter.format(value)
}

function joinList(items: readonly string[], separator: string, connector: string): string {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]!
  const head = items.slice(0, -1).join(separator)
  const tail = items[items.length - 1]!
  return `${head} ${connector} ${tail}`
}
