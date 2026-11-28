# Changelog

Todas as mudanças notáveis vão neste arquivo, no formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), com versionamento [SemVer](https://semver.org/lang/pt-BR/spec/v2.0.0.html).

## [0.3.1] - 2026-11-28

Sem mudança no código publicado: só ferramentas de desenvolvimento, CI e documentação.

### Mudou

- No CI, `actions/checkout` e `actions/setup-node` passaram para a v5, porque a v4 usava o Node 20 interno, já descontinuado nos runners do GitHub.
- O tsup agora usa o esbuild 0.28.2 (via `resolutions`), que corrige o GHSA-g7r4-m6w7-qqqr (leitura de arquivos pelo servidor de desenvolvimento no Windows).
- O aviso GHSA-g3hv-75wg-m249 do minimatch fica ignorado no `yarn npm audit`. Só o typedoc usa o minimatch, e só com os globs fixos do `typedoc.json`. O typedoc 0.28 não funciona com o minimatch 11, que traz a correção.

### Corrigido

- `docs/API.md`: números de linha de `preciseDelta` desatualizados.

## [0.3.0] - 2026-11-28

### Corrigido

- **Plural pelo valor exibido** em `preciseDelta`, `intWord` e `naturalSize`. Em pt-BR, `preciseDelta(0)` dava "0 segundo" e 90 s em minutos davam "1,5 minuto"; agora saem "0 segundos" e "1,5 minutos". `intWord(1_040_000, { locale: 'pt-BR' })` agora dá "1,0 milhão" (antes "1,0 milhões"), e `preciseDelta({ seconds: 1.001 })` dá "1 second" (antes "1 seconds").
- **Arredondamento na fronteira de unidade** agora sobe para a unidade seguinte. `intWord(999_999)` dá "1.0 million" (antes "1,000.0 thousand"), `naturalSize(999_950)` dá "1.0 MB" (antes "1000.0 kB"), `naturalDelta({ seconds: 59.6 })` dá "a minute" (antes "60 seconds") e `preciseDelta({ seconds: 59.999 })` dá "1 minute".
- `naturalDelta` com `minimumUnit: 'microseconds'` mostra milissegundos a partir de 1 ms, como o humanize; antes dava "500,000 microseconds". Abaixo de um ano, o máximo agora é "11 months" (antes, 360 a 364 dias davam "12 months").
- `naturalSize` trunca bytes fracionários: `0.5` dá "0 Bytes", em vez do antigo "1 Bytes". No modo GNU os bytes não têm mais separador de milhar ("1000B").
- Abaixo de 1000, `intWord` usa o separador decimal do locale (`999,5` em pt-BR).
- `ordinal` e `apNumber` com números enormes não usam mais notação exponencial (antes "1e+21th"). `intComma(-0)` e `scientific(-0)` perdem o sinal de menos.
- O exemplo do JSDoc de `preciseDelta` usava `ms`, que não existe em `Duration`. Agora usa `milliseconds`.

### Mudou (breaking)

- **Entrada inválida tem regra única.** Valor não finito ou `Date` inválida devolve `String(valor)`: `"NaN"`, `"Infinity"` ou `"Invalid Date"`. Antes, `naturalTime` dava "NaN years ago", `preciseDelta(NaN)` dava "NaN years, NaN months…", e `naturalDay`/`naturalDate` lançavam `RangeError: Invalid time value`.
- **Opções inválidas lançam `RangeError` com mensagem clara**: `ndigits`/`precision` fora de 0 a 100 e `maxDenominator < 1` (antes dava "Infinity NaN/0").
- **O locale é validado** em `setDefaultLocale` e por chamada; um locale não registrado lança `RangeError`. Antes, `intComma(1, { locale: 'fr' })` passava sem erro e `setDefaultLocale('fr')` só quebrava depois.
- `naturalTime` com `number` lança `TypeError` em runtime. Antes, um timestamp era tratado como delta ("56 years ago").
- `engines.node` passou para `>=20`.

### Adicionado

- Opção `locale` em `clamp`. O formato padrão usa o separador decimal do locale, sem agrupar milhar; em `en` continua igual a `String(n)`.
- Condição `default` e `./package.json` em `exports`: `require('decifra.js')` funciona no Node 20.19+/22.12+ (antes dava `ERR_PACKAGE_PATH_NOT_EXPORTED`).
- CI no GitHub Actions (Node 20, 22 e 24) e validação do pacote com `publint`.
- JSDoc em português em `naturalTime` e exemplos em `scientific`, `naturalSize` e `naturalDate`. A seção "Entradas inválidas" foi adicionada ao README.

## [0.2.1] - 2026-05-17

### Adicionado

- `docs/API.md` gerado por typedoc a partir do JSDoc, com `yarn docs`.

## [0.2.0] - 2026-05-16

### Mudou (breaking)

- **Funções renomeadas para camelCase** para alinhar com convenção JS: `intcomma` → `intComma`, `intword` → `intWord`, `apnumber` → `apNumber`, `naturalsize` → `naturalSize`, `naturaldelta` → `naturalDelta`, `naturaltime` → `naturalTime`, `naturalday` → `naturalDay`, `naturaldate` → `naturalDate`, `precisedelta` → `preciseDelta`. Tipos análogos (`IntCommaOptions`, etc.) e campos internos da `LocaleStrings` (`intWordScales`, `apNumber`) seguiram o mesmo padrão.
- Pacote npm renomeado para `decifra.js` (era `decifra`).

## [0.1.0] - 2026-05-16

Primeiro release público. Port da biblioteca `humanize` (Python) para TypeScript, com pt-BR de primeira classe.

### Adicionado

- **Números**: `intcomma`, `intword`, `ordinal`, `apnumber`, `fractional`, `scientific`, `clamp`.
- **Tamanho de arquivo**: `naturalsize` (SI, IEC binário, GNU).
- **Tempo e data**: `naturaldelta`, `naturaltime`, `naturalday`, `naturaldate`, `precisedelta`.
- **Locale**: registry com `en` e `pt-BR`, default global via `setDefaultLocale` / `getDefaultLocale`, override per-call em todas as funções.
- **Tipos**: `LocaleId`, `LocaleStrings`, `OrdinalGender`, `Duration`, `Delta`, opções por função (`IntcommaOptions`, `NaturalsizeOptions`, etc.).
- **Build**: ESM-only via `tsup`, declarações `.d.ts`, Node 18+.
