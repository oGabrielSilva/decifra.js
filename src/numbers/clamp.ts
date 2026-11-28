import { resolveLocale } from '../defaults.js'
import type { LocaleId } from '../i18n/types.js'
import { plainNumber } from '../util/number.js'

export interface ClampOptions {
  /** Locale do formato padrão. Default: locale global de `setDefaultLocale`. */
  locale?: LocaleId
  /** Limite inferior. Valores abaixo viram `floorToken + format(floor)`. */
  floor?: number
  /** Limite superior. Valores acima viram `ceilToken + format(ceil)`. */
  ceil?: number
  /** Token prefixo quando recortado pelo `floor`. Default `'<'`. */
  floorToken?: string
  /** Token prefixo quando recortado pelo `ceil`. Default `'>'`. */
  ceilToken?: string
  /**
   * Formatador do número. Default: o número com o separador decimal do locale,
   * sem agrupar milhar (em `en`, igual a `String(value)`).
   */
  format?: (value: number) => string
}

/**
 * Recorta um valor entre `floor` e `ceil`. Fora dos limites, devolve o limite
 * formatado prefixado pelo token correspondente.
 *
 * @example
 * ```ts
 * clamp(0.0001, { floor: 0.01 })                                                // "<0.01"
 * clamp(0.999, { ceil: 0.99, format: n => `${Math.round(n * 100)}%` })          // ">99%"
 * clamp(0.5, { floor: 0, ceil: 1 })                                             // "0.5"
 * clamp(0.0001, { floor: 0.01, locale: 'pt-BR' })                               // "<0,01"
 * ```
 */
export function clamp(value: number, opts: ClampOptions = {}): string {
  if (!Number.isFinite(value)) return String(value)

  const locale = resolveLocale(opts.locale)
  const format = opts.format ?? ((n: number) => plainNumber(n, locale))
  const floorToken = opts.floorToken ?? '<'
  const ceilToken = opts.ceilToken ?? '>'

  if (opts.floor !== undefined && value < opts.floor) {
    return `${floorToken}${format(opts.floor)}`
  }
  if (opts.ceil !== undefined && value > opts.ceil) {
    return `${ceilToken}${format(opts.ceil)}`
  }
  return format(value)
}
