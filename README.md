# Decifra

Formatação humanizada de números, datas, tamanhos e durações para JavaScript e TypeScript. pt-BR de primeira classe.

```ts
import { intComma, naturalSize, naturalTime, setDefaultLocale } from 'decifra.js'

setDefaultLocale('pt-BR')

intComma(1234567) // "1.234.567"
naturalSize(5_242_880, { binary: true }) // "5,0 MiB"
naturalTime(new Date(Date.now() - 180_000)) // "há 3 minutos"
```

## Instalação

```bash
yarn add decifra.js
```

Requer Node 20+. Pacote ESM; no Node 20.19+ e 22.12+ também funciona com `require('decifra.js')`.

## Locale

Toda função que produz texto localizado aceita `{ locale?: 'en' | 'pt-BR' }`. A única exceção é `fractional`, cuja saída (`"1 1/2"`) não depende de idioma. Sem a opção, vale o default global, que começa em `'en'`. Um locale não registrado lança `RangeError`, tanto em `setDefaultLocale` quanto por chamada.

```ts
import { intComma, setDefaultLocale } from 'decifra.js'

intComma(1234) // "1,234"
intComma(1234, { locale: 'pt-BR' }) // "1.234"

setDefaultLocale('pt-BR')
intComma(1234) // "1.234"
```

## Entradas inválidas

- Valores inválidos não lançam erro: devolvem `String(valor)`. `NaN` e `Infinity` viram `"NaN"` e `"Infinity"`, e uma `Date` inválida vira `"Invalid Date"`.
- Opções inválidas lançam `RangeError`: `ndigits` e `precision` fora de 0 a 100, `maxDenominator` menor que 1, locale não registrado.
- `naturalTime` com um `number` lança `TypeError`, porque o número pode ser timestamp ou delta. Use `new Date(ts)` ou `{ seconds, minutes, ... }`.

```ts
naturalDelta(NaN) // "NaN"
naturalDay(new Date('x')) // "Invalid Date"
intComma(1, { ndigits: -1 }) // RangeError
```

## API resumida

| Categoria    | Funções                                                                           |
| ------------ | --------------------------------------------------------------------------------- |
| Números      | `intComma`, `intWord`, `ordinal`, `apNumber`, `fractional`, `scientific`, `clamp` |
| Tamanho      | `naturalSize` (SI, IEC binário, GNU)                                              |
| Tempo / data | `naturalDelta`, `naturalTime`, `naturalDay`, `naturalDate`, `preciseDelta`        |
| Locale       | `setDefaultLocale`, `getDefaultLocale`                                            |

**Documentação completa de cada função, opção e tipo: [`docs/API.md`](./docs/API.md).**

Gere ou atualize a doc localmente com `yarn docs` (typedoc + typedoc-plugin-markdown a partir do JSDoc do código).

## Experimentando localmente

Depois de clonar o repo e rodar `yarn install`:

- `yarn demo` percorre as 13 funções com entradas e saídas comentadas.
- `yarn cli` abre um menu interativo onde você escolhe a função e informa os argumentos.
- `yarn test:run` executa a bateria de testes.

## Changelog

Veja [`CHANGELOG.md`](./CHANGELOG.md).

## Inspiração

Port livre da [`humanize`](https://github.com/python-humanize/humanize) (Python), com API redesenhada para TypeScript.

## Licença

[MIT](LICENSE).
