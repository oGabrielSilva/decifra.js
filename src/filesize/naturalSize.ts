import { resolveLocale } from '../defaults.js'
import { getLocale } from '../i18n/registry.js'
import type { LocaleId } from '../i18n/types.js'
import { getNumberFormat } from '../util/intl-cache.js'

export interface NaturalSizeOptions {
  /** Locale a usar. Default: locale global de `setDefaultLocale`. */
  locale?: LocaleId
  /** Usa base 1024 com sufixos IEC (`KiB`, `MiB`, ...). Default `false`. */
  binary?: boolean
  /**
   * Modo GNU: base 1024 com sufixos curtos (`K`, `M`, `G`, ...) e sem espaço
   * entre número e sufixo. Tem precedência sobre `binary` quando ambos `true`.
   */
  gnu?: boolean
  /** Formatador customizado da mantissa escalada. Default: 1 casa decimal. */
  format?: (value: number) => string
}

const DECIMAL_SUFFIXES = ['kB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'] as const
const BINARY_SUFFIXES = ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'] as const
const GNU_SUFFIXES = ['K', 'M', 'G', 'T', 'P', 'E', 'Z', 'Y'] as const

/**
 * Tamanho de arquivo humanizado. Abaixo de 1 kB (ou 1 KiB) mostra bytes
 * inteiros (frações são truncadas). Quando a mantissa arredondada chega à
 * base, sobe de unidade (999.950 bytes → "1.0 MB").
 *
 * Valores acima de ~9 × 10¹⁵ bytes (próximo de `Number.MAX_SAFE_INTEGER`)
 * sofrem perda de precisão pela aritmética fp64, mas a mantissa renderizada
 * com 1 casa decimal mascara o erro na prática.
 *
 * @example
 * ```ts
 * naturalSize(3_000_000)                                  // "3.0 MB"
 * naturalSize(5_242_880, { binary: true, locale: 'pt-BR' }) // "5,0 MiB"
 * naturalSize(1_048_576, { gnu: true })                   // "1.0M"
 * naturalSize(1, { locale: 'pt-BR' })                     // "1 byte"
 * ```
 */
export function naturalSize(value: number, opts: NaturalSizeOptions = {}): string {
  if (!Number.isFinite(value)) return String(value)

  const locale = resolveLocale(opts.locale)
  const gnu = opts.gnu ?? false
  const binary = opts.binary ?? false
  const base = gnu || binary ? 1024 : 1000

  const suffixes: readonly string[] = gnu
    ? GNU_SUFFIXES
    : binary
      ? BINARY_SUFFIXES
      : DECIMAL_SUFFIXES
  const integerFormatter = getNumberFormat(locale, { maximumFractionDigits: 0 })
  const scaledFormatter = getNumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
  const format = opts.format ?? ((n: number) => scaledFormatter.format(n))

  const absBytes = Math.abs(value)
  const { byteWords } = getLocale(locale)

  if (absBytes < base) {
    // Bytes são inteiros: trunca como o `%d` do humanize Python (1,4 → "1 byte").
    const bytes = Math.trunc(value) || 0
    if (gnu) return `${getNumberFormat(locale, { useGrouping: false }).format(bytes)}B`
    const word = Math.abs(bytes) === 1 ? byteWords.singular : byteWords.plural
    return `${integerFormatter.format(bytes)} ${word}`
  }

  let divisor = base
  for (let i = 0; i < suffixes.length; i++) {
    const scaled = value / divisor
    const isLast = i === suffixes.length - 1
    // Compara a mantissa já arredondada (1 casa): 999.950 bytes vira "1.0 MB",
    // não "1000.0 kB".
    if (isLast || Math.abs(Math.round(scaled * 10) / 10) < base) {
      const suffix = suffixes[i]!
      return gnu ? `${format(scaled)}${suffix}` : `${format(scaled)} ${suffix}`
    }
    divisor *= base
  }
  /* v8 ignore next */
  throw new Error('unreachable')
}
