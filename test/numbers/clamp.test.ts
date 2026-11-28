import { describe, expect, it } from 'vitest'
import { clamp } from '../../src/numbers/clamp.js'

describe('clamp', () => {
  it('aplica floor com token padrão', () => {
    expect(clamp(0.0001, { floor: 0.01 })).toBe('<0.01')
  })

  it('aplica ceil com format custom', () => {
    expect(clamp(0.999, { ceil: 0.99, format: (n) => `${Math.round(n * 100)}%` })).toBe('>99%')
  })

  it('dentro do range usa format', () => {
    expect(clamp(50, { floor: 0, ceil: 100, format: (n) => `${n}` })).toBe('50')
  })

  it('valor igual ao floor não recorta', () => {
    expect(clamp(0.5, { floor: 0.5 })).toBe('0.5')
  })

  it('valor igual ao ceil não recorta', () => {
    expect(clamp(0.5, { ceil: 0.5 })).toBe('0.5')
  })

  it('aceita floorToken e ceilToken customizados', () => {
    expect(clamp(0.001, { floor: 0.01, floorToken: '~' })).toBe('~0.01')
    expect(clamp(1.5, { ceil: 1, ceilToken: '>>' })).toBe('>>1')
  })

  it('sem floor nem ceil retorna format(value)', () => {
    expect(clamp(42)).toBe('42')
  })

  it('NaN passa direto', () => {
    expect(clamp(NaN, { floor: 0 })).toBe('NaN')
  })

  it('floor > ceil ainda funciona, floor ganha precedência', () => {
    expect(clamp(0.5, { floor: 1, ceil: 0 })).toBe('<1')
  })

  it('-0 na borda de floor não recorta', () => {
    expect(clamp(-0, { floor: 0 })).toBe('0')
  })

  it('format retornando string vazia', () => {
    expect(clamp(42, { format: () => '' })).toBe('')
  })
})

describe('clamp: locale', () => {
  it('formato padrão localiza o decimal em pt-BR', () => {
    expect(clamp(0.5, { locale: 'pt-BR' })).toBe('0,5')
    expect(clamp(0.0001, { floor: 0.01, locale: 'pt-BR' })).toBe('<0,01')
  })

  it('en continua igual a String(n), sem agrupar milhar', () => {
    expect(clamp(1234.5)).toBe('1234.5')
  })

  it('format customizado ignora locale', () => {
    expect(clamp(0.5, { locale: 'pt-BR', format: (n) => n.toFixed(2) })).toBe('0.50')
  })
})
