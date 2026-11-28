/**
 * Garante que uma opção de casas decimais é um inteiro entre 0 e 100 (a faixa
 * aceita por `Intl.NumberFormat`), com mensagem que cita a opção.
 *
 * @internal
 */
export function assertFractionDigits(name: string, value: number): void {
  if (!Number.isInteger(value) || value < 0 || value > 100) {
    throw new RangeError(`${name} must be an integer between 0 and 100, got ${value}`)
  }
}
