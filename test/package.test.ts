import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  exports: Record<string, unknown>
  engines: { node: string }
}

describe('package.json', () => {
  it('exports tem condição default para require(esm) e bundlers', () => {
    expect(pkg.exports['.']).toEqual({
      types: './dist/index.d.ts',
      import: './dist/index.js',
      default: './dist/index.js',
    })
  })

  it('expõe ./package.json', () => {
    expect(pkg.exports['./package.json']).toBe('./package.json')
  })

  it('engines exige Node 20+', () => {
    expect(pkg.engines.node).toBe('>=20')
  })
})
