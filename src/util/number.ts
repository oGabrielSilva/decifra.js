import { getNumberFormat } from './intl-cache.js'

/**
 * Inteiro em dígitos simples, sem agrupamento nem notação exponencial
 * (`String(1e21)` daria `"1e+21"`).
 *
 * @internal
 */
export function plainInteger(value: number): string {
  return getNumberFormat('en', { useGrouping: false, maximumFractionDigits: 0 }).format(value)
}

/**
 * Número localizado sem agrupamento de milhar, preservando as casas decimais
 * significativas. Equivale a `String(n)` com o separador decimal do locale.
 *
 * @internal
 */
export function plainNumber(value: number, locale: string): string {
  return getNumberFormat(locale, {
    useGrouping: false,
    maximumFractionDigits: 20,
    signDisplay: 'negative',
  }).format(value)
}
