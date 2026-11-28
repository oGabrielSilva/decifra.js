import { afterEach, describe, expect, it } from 'vitest'
import {
  fractional,
  intComma,
  intWord,
  naturalDate,
  naturalDay,
  naturalDelta,
  naturalTime,
  preciseDelta,
  scientific,
  setDefaultLocale,
} from '../src/index.js'
import type { LocaleId } from '../src/index.js'

afterEach(() => {
  setDefaultLocale('en')
})

const invalid = new Date('x')

describe('valores inválidos devolvem String(valor) sem lançar', () => {
  it('naturalDelta com NaN e Infinity', () => {
    expect(naturalDelta(NaN, { locale: 'pt-BR' })).toBe('NaN')
    expect(naturalDelta(Infinity)).toBe('Infinity')
    expect(naturalDelta({ seconds: NaN })).toBe('NaN')
  })

  it('preciseDelta com NaN e Infinity', () => {
    expect(preciseDelta(NaN, { locale: 'pt-BR' })).toBe('NaN')
    expect(preciseDelta(-Infinity)).toBe('-Infinity')
  })

  it('naturalTime com Date inválida ou Duration não finita', () => {
    expect(naturalTime(invalid, { locale: 'pt-BR' })).toBe('Invalid Date')
    expect(naturalTime({ seconds: NaN })).toBe('NaN')
    expect(naturalTime(new Date(), { now: invalid })).toBe('Invalid Date')
  })

  it('naturalDay e naturalDate com data inválida', () => {
    expect(naturalDay(invalid, { locale: 'pt-BR' })).toBe('Invalid Date')
    expect(naturalDay(NaN)).toBe('Invalid Date')
    expect(naturalDate(invalid)).toBe('Invalid Date')
    expect(naturalDate(new Date(), { now: invalid })).toBe('Invalid Date')
  })
})

describe('tipos e opções inválidos lançam erro claro', () => {
  it('naturalTime recusa number em runtime', () => {
    expect(() => naturalTime(Date.now() as unknown as Date)).toThrow(TypeError)
  })

  it('intComma com ndigits fora de 0..100', () => {
    expect(() => intComma(1, { ndigits: -1 })).toThrow(/ndigits/)
    expect(() => intComma(1, { ndigits: 1.5 })).toThrow(RangeError)
  })

  it('scientific com precision fora de 0..100', () => {
    expect(() => scientific(1, { precision: -1 })).toThrow(/precision/)
  })

  it('fractional com maxDenominator menor que 1', () => {
    expect(() => fractional(0.5, { maxDenominator: 0 })).toThrow(/maxDenominator/)
    expect(() => fractional(0.5, { maxDenominator: -5 })).toThrow(RangeError)
  })

  it('locale não registrado', () => {
    expect(() => setDefaultLocale('fr' as LocaleId)).toThrow(RangeError)
    expect(() => intComma(1234, { locale: 'fr' as LocaleId })).toThrow(/fr/)
    expect(() => intWord(1e6, { locale: 'pt' as LocaleId })).toThrow(RangeError)
  })
})
