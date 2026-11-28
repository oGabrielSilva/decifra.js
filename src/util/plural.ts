/**
 * Decide singular pelo texto exibido, não pelo valor bruto: é singular quando
 * `format(value)` mostra o mesmo que `format(1)` ou `format(-1)`.
 *
 * Evita "1,0 milhões" (valor bruto 1,04) e "1 seconds" (valor bruto 1,001),
 * e não depende de `Intl.PluralRules('pt-BR')`, que classifica 0 e 1,5 como
 * `one` ("0 segundo", "1,5 minuto").
 *
 * @internal
 */
export function isDisplayedOne(value: number, format: (n: number) => string): boolean {
  const shown = format(value)
  return shown === format(1) || shown === format(-1)
}
