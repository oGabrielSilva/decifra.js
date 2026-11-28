import { afterEach, describe, expect, it } from 'vitest'
import { naturalSize } from '../../src/filesize/naturalSize.js'
import { setDefaultLocale } from '../../src/defaults.js'

afterEach(() => {
  setDefaultLocale('en')
})

describe('naturalSize', () => {
  describe('SI decimal (padrão)', () => {
    it('1MB com base 1000', () => {
      expect(naturalSize(1_000_000)).toBe('1.0 MB')
    })

    it('escala GB', () => {
      expect(naturalSize(1_500_000_000)).toBe('1.5 GB')
    })

    it('1 byte usa singular', () => {
      expect(naturalSize(1)).toBe('1 Byte')
    })

    it('0 bytes usa plural', () => {
      expect(naturalSize(0)).toBe('0 Bytes')
    })

    it('300 bytes', () => {
      expect(naturalSize(300)).toBe('300 Bytes')
    })

    it('negativo preserva sinal', () => {
      expect(naturalSize(-1_000_000)).toBe('-1.0 MB')
    })

    it('valor enorme escala YB', () => {
      expect(naturalSize(1e25)).toBe('10.0 YB')
    })
  })

  describe('binary (IEC)', () => {
    it('1 MB decimal vira KiB binário', () => {
      expect(naturalSize(1_000_000, { binary: true })).toBe('976.6 KiB')
    })

    it('1 KiB exato', () => {
      expect(naturalSize(1024, { binary: true })).toBe('1.0 KiB')
    })

    it('negativo binário', () => {
      expect(naturalSize(-1024, { binary: true })).toBe('-1.0 KiB')
    })
  })

  describe('GNU', () => {
    it('1024 vira 1.0K sem espaço', () => {
      expect(naturalSize(1024, { gnu: true })).toBe('1.0K')
    })

    it('bytes minúsculos viram NB sem espaço', () => {
      expect(naturalSize(500, { gnu: true })).toBe('500B')
    })

    it('escala G', () => {
      expect(naturalSize(1024 ** 3, { gnu: true })).toBe('1.0G')
    })
  })

  describe('pt-BR', () => {
    it('decimal usa vírgula', () => {
      expect(naturalSize(1_500_000, { locale: 'pt-BR' })).toBe('1,5 MB')
    })

    it('singular byte minúsculo', () => {
      expect(naturalSize(1, { locale: 'pt-BR' })).toBe('1 byte')
    })

    it('plural bytes minúsculo', () => {
      expect(naturalSize(0, { locale: 'pt-BR' })).toBe('0 bytes')
    })
  })

  describe('format custom', () => {
    it('usa format se fornecido', () => {
      expect(naturalSize(1_500_000, { format: (n) => n.toFixed(2) })).toBe('1.50 MB')
    })
  })

  describe('default global', () => {
    it('aplica setDefaultLocale', () => {
      setDefaultLocale('pt-BR')
      expect(naturalSize(1_000_000)).toBe('1,0 MB')
    })
  })

  describe('valores não finitos', () => {
    it('NaN passa', () => {
      expect(naturalSize(NaN)).toBe('NaN')
    })
  })
})

describe('naturalSize: bytes fracionários', () => {
  it('trunca bytes fracionários como o humanize (%d)', () => {
    expect(naturalSize(0.5, { locale: 'pt-BR' })).toBe('0 bytes')
    expect(naturalSize(1.4, { locale: 'pt-BR' })).toBe('1 byte')
    expect(naturalSize(1.4)).toBe('1 Byte')
  })

  it('GNU não agrupa milhar em bytes', () => {
    expect(naturalSize(1000, { gnu: true })).toBe('1000B')
    expect(naturalSize(1000, { gnu: true, locale: 'pt-BR' })).toBe('1000B')
  })
})

describe('naturalSize: arredondamento na fronteira de unidade', () => {
  it('999.950 bytes vira 1,0 MB', () => {
    expect(naturalSize(999_950, { locale: 'pt-BR' })).toBe('1,0 MB')
  })

  it('1.048.575 bytes binário vira 1,0 MiB', () => {
    expect(naturalSize(1_048_575, { locale: 'pt-BR', binary: true })).toBe('1,0 MiB')
  })

  it('GNU também sobe de unidade', () => {
    expect(naturalSize(1_048_575, { gnu: true })).toBe('1.0M')
  })

  it('última unidade não estoura', () => {
    expect(naturalSize(1e27, { locale: 'pt-BR' })).toBe('1.000,0 YB')
  })
})
