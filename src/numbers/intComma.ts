import { resolveLocale } from '../defaults.js'
import type { LocaleId } from '../i18n/types.js'
import { getNumberFormat } from '../util/intl-cache.js'
import { assertFractionDigits } from '../util/validate.js'

export interface IntCommaOptions {
  /** Locale a usar. Default: locale global de `setDefaultLocale`. */
  locale?: LocaleId
  /** Casas decimais fixas, inteiro de 0 a 100. Se omitido, preserva o original. */
  ndigits?: number
}

/**
 * Formata um número com separador de milhares localizado.
 *
 * @throws {RangeError} Se `ndigits` não for inteiro entre 0 e 100.
 *
 * @example
 * ```ts
 * intComma(1_234_567)                          // "1,234,567"
 * intComma(1_234_567, { locale: 'pt-BR' })     // "1.234.567"
 * intComma(1234.5454, { ndigits: 2 })          // "1,234.55"
 * ```
 */
export function intComma(value: number, opts: IntCommaOptions = {}): string {
  if (opts.ndigits !== undefined) assertFractionDigits('ndigits', opts.ndigits)
  if (!Number.isFinite(value)) return String(value)

  const locale = resolveLocale(opts.locale)
  // Intl.NumberFormat default limita a 3 casas decimais; preservamos todas as
  // casas significativas do float (até o limite de fp64) quando ndigits não é
  // explicitado, alinhando com o comportamento de humanize Python.
  const options: Intl.NumberFormatOptions = {
    useGrouping: true,
    // Esconde o sinal de zero negativo (-0, -0.001 com ndigits 2).
    signDisplay: 'negative',
    maximumFractionDigits: opts.ndigits ?? 20,
  }
  if (opts.ndigits !== undefined) options.minimumFractionDigits = opts.ndigits
  return getNumberFormat(locale, options).format(value)
}
