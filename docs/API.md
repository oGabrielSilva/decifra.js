# decifra.js

## Interfaces

### ApNumberOptions

Defined in: [numbers/apNumber.ts:6](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/apNumber.ts#L6)

#### Properties

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [numbers/apNumber.ts:8](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/apNumber.ts#L8)

Locale a usar. Default: locale global de `setDefaultLocale`.

---

### ClampOptions

Defined in: [numbers/clamp.ts:5](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/clamp.ts#L5)

#### Properties

##### ceil?

```ts
ceil?: number;
```

Defined in: [numbers/clamp.ts:11](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/clamp.ts#L11)

Limite superior. Valores acima viram `ceilToken + format(ceil)`.

##### ceilToken?

```ts
ceilToken?: string;
```

Defined in: [numbers/clamp.ts:15](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/clamp.ts#L15)

Token prefixo quando recortado pelo `ceil`. Default `'>'`.

##### floor?

```ts
floor?: number;
```

Defined in: [numbers/clamp.ts:9](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/clamp.ts#L9)

Limite inferior. Valores abaixo viram `floorToken + format(floor)`.

##### floorToken?

```ts
floorToken?: string;
```

Defined in: [numbers/clamp.ts:13](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/clamp.ts#L13)

Token prefixo quando recortado pelo `floor`. Default `'<'`.

##### format?

```ts
format?: (value) => string;
```

Defined in: [numbers/clamp.ts:20](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/clamp.ts#L20)

Formatador do número. Default: o número com o separador decimal do locale,
sem agrupar milhar (em `en`, igual a `String(value)`).

###### Parameters

| Parameter | Type     |
| --------- | -------- |
| `value`   | `number` |

###### Returns

`string`

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [numbers/clamp.ts:7](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/clamp.ts#L7)

Locale do formato padrão. Default: locale global de `setDefaultLocale`.

---

### Duration

Defined in: [time/duration.ts:5](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L5)

Duração estruturada. Anos contam 365 dias, meses contam 30 dias —
aproximações idênticas às do humanize Python.

#### Properties

##### days?

```ts
days?: number;
```

Defined in: [time/duration.ts:9](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L9)

##### hours?

```ts
hours?: number;
```

Defined in: [time/duration.ts:10](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L10)

##### microseconds?

```ts
microseconds?: number;
```

Defined in: [time/duration.ts:14](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L14)

##### milliseconds?

```ts
milliseconds?: number;
```

Defined in: [time/duration.ts:13](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L13)

##### minutes?

```ts
minutes?: number;
```

Defined in: [time/duration.ts:11](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L11)

##### months?

```ts
months?: number;
```

Defined in: [time/duration.ts:7](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L7)

##### seconds?

```ts
seconds?: number;
```

Defined in: [time/duration.ts:12](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L12)

##### weeks?

```ts
weeks?: number;
```

Defined in: [time/duration.ts:8](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L8)

##### years?

```ts
years?: number;
```

Defined in: [time/duration.ts:6](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L6)

---

### FractionalOptions

Defined in: [numbers/fractional.ts:1](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/fractional.ts#L1)

#### Properties

##### maxDenominator?

```ts
maxDenominator?: number;
```

Defined in: [numbers/fractional.ts:3](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/fractional.ts#L3)

Limite superior do denominador na aproximação, `>= 1`. Default `1000`.

---

### IntCommaOptions

Defined in: [numbers/intComma.ts:6](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/intComma.ts#L6)

#### Properties

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [numbers/intComma.ts:8](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/intComma.ts#L8)

Locale a usar. Default: locale global de `setDefaultLocale`.

##### ndigits?

```ts
ndigits?: number;
```

Defined in: [numbers/intComma.ts:10](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/intComma.ts#L10)

Casas decimais fixas, inteiro de 0 a 100. Se omitido, preserva o original.

---

### IntWordOptions

Defined in: [numbers/intWord.ts:8](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/intWord.ts#L8)

#### Properties

##### format?

```ts
format?: (value) => string;
```

Defined in: [numbers/intWord.ts:12](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/intWord.ts#L12)

Formatador da mantissa escalada. Default: 1 casa decimal localizada.

###### Parameters

| Parameter | Type     |
| --------- | -------- |
| `value`   | `number` |

###### Returns

`string`

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [numbers/intWord.ts:10](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/intWord.ts#L10)

Locale a usar. Default: locale global de `setDefaultLocale`.

---

### LocaleStrings

Defined in: [i18n/types.ts:55](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L55)

#### Properties

##### apNumber

```ts
readonly apNumber: ApNumberTable;
```

Defined in: [i18n/types.ts:58](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L58)

##### byteWords

```ts
readonly byteWords: ByteWords;
```

Defined in: [i18n/types.ts:59](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L59)

##### id

```ts
readonly id: LocaleId;
```

Defined in: [i18n/types.ts:56](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L56)

##### intWordScales

```ts
readonly intWordScales: readonly IntWordScale[];
```

Defined in: [i18n/types.ts:57](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L57)

##### time

```ts
readonly time: TimeWords;
```

Defined in: [i18n/types.ts:60](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L60)

#### Methods

##### ordinal()

```ts
ordinal(value, gender): string;
```

Defined in: [i18n/types.ts:61](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L61)

###### Parameters

| Parameter | Type                              |
| --------- | --------------------------------- |
| `value`   | `number`                          |
| `gender`  | [`OrdinalGender`](#ordinalgender) |

###### Returns

`string`

---

### NaturalDateOptions

Defined in: [time/naturalDate.ts:5](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDate.ts#L5)

#### Properties

##### format?

```ts
format?: DateTimeFormatOptions;
```

Defined in: [time/naturalDate.ts:11](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDate.ts#L11)

Opções de `Intl.DateTimeFormat`; substituem o formato padrão.

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [time/naturalDate.ts:7](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDate.ts#L7)

Locale a usar. Default: locale global de `setDefaultLocale`.

##### now?

```ts
now?: Date;
```

Defined in: [time/naturalDate.ts:9](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDate.ts#L9)

Data de referência. Default `new Date()`. Use para testes determinísticos.

---

### NaturalDayOptions

Defined in: [time/naturalDay.ts:7](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDay.ts#L7)

#### Properties

##### format?

```ts
format?: DateTimeFormatOptions;
```

Defined in: [time/naturalDay.ts:13](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDay.ts#L13)

Opções de `Intl.DateTimeFormat` para datas fora de hoje/ontem/amanhã.

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [time/naturalDay.ts:9](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDay.ts#L9)

Locale a usar. Default: locale global de `setDefaultLocale`.

##### now?

```ts
now?: Date;
```

Defined in: [time/naturalDay.ts:11](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDay.ts#L11)

Data de referência. Default `new Date()`. Use para testes determinísticos.

---

### NaturalDeltaOptions

Defined in: [time/naturalDelta.ts:10](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDelta.ts#L10)

#### Properties

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [time/naturalDelta.ts:12](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDelta.ts#L12)

Locale a usar. Default: locale global de `setDefaultLocale`.

##### minimumUnit?

```ts
minimumUnit?: MinimumTimeUnit;
```

Defined in: [time/naturalDelta.ts:14](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDelta.ts#L14)

Unidade mínima a considerar. Default `'seconds'`.

##### months?

```ts
months?: boolean;
```

Defined in: [time/naturalDelta.ts:16](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDelta.ts#L16)

Quando `false`, agrupa em dias até atingir um ano. Default `true`.

---

### NaturalSizeOptions

Defined in: [filesize/naturalSize.ts:6](https://github.com/oGabrielSilva/decifra.js/blob/main/src/filesize/naturalSize.ts#L6)

#### Properties

##### binary?

```ts
binary?: boolean;
```

Defined in: [filesize/naturalSize.ts:10](https://github.com/oGabrielSilva/decifra.js/blob/main/src/filesize/naturalSize.ts#L10)

Usa base 1024 com sufixos IEC (`KiB`, `MiB`, ...). Default `false`.

##### format?

```ts
format?: (value) => string;
```

Defined in: [filesize/naturalSize.ts:17](https://github.com/oGabrielSilva/decifra.js/blob/main/src/filesize/naturalSize.ts#L17)

Formatador customizado da mantissa escalada. Default: 1 casa decimal.

###### Parameters

| Parameter | Type     |
| --------- | -------- |
| `value`   | `number` |

###### Returns

`string`

##### gnu?

```ts
gnu?: boolean;
```

Defined in: [filesize/naturalSize.ts:15](https://github.com/oGabrielSilva/decifra.js/blob/main/src/filesize/naturalSize.ts#L15)

Modo GNU: base 1024 com sufixos curtos (`K`, `M`, `G`, ...) e sem espaço
entre número e sufixo. Tem precedência sobre `binary` quando ambos `true`.

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [filesize/naturalSize.ts:8](https://github.com/oGabrielSilva/decifra.js/blob/main/src/filesize/naturalSize.ts#L8)

Locale a usar. Default: locale global de `setDefaultLocale`.

---

### NaturalTimeOptions

Defined in: [time/naturalTime.ts:9](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalTime.ts#L9)

#### Properties

##### future?

```ts
future?: boolean;
```

Defined in: [time/naturalTime.ts:15](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalTime.ts#L15)

Com `Duration`, trata o delta como futuro ("em 5 minutos"). Ignorado com `Date`.

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [time/naturalTime.ts:11](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalTime.ts#L11)

Locale a usar. Default: locale global de `setDefaultLocale`.

##### minimumUnit?

```ts
minimumUnit?: MinimumTimeUnit;
```

Defined in: [time/naturalTime.ts:17](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalTime.ts#L17)

Unidade mínima, repassada a `naturalDelta`. Default `'seconds'`.

##### months?

```ts
months?: boolean;
```

Defined in: [time/naturalTime.ts:19](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalTime.ts#L19)

Repassado a `naturalDelta`. Default `true`.

##### now?

```ts
now?: Date;
```

Defined in: [time/naturalTime.ts:13](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalTime.ts#L13)

Data de referência para `Date`. Default `new Date()`. Use para testes determinísticos.

---

### OrdinalOptions

Defined in: [numbers/ordinal.ts:5](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/ordinal.ts#L5)

#### Properties

##### gender?

```ts
gender?: OrdinalGender;
```

Defined in: [numbers/ordinal.ts:9](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/ordinal.ts#L9)

Gênero do sufixo (relevante em pt-BR: `'º'` masc, `'ª'` fem). Default `'male'`.

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [numbers/ordinal.ts:7](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/ordinal.ts#L7)

Locale a usar. Default: locale global de `setDefaultLocale`.

---

### PreciseDeltaOptions

Defined in: [time/preciseDelta.ts:20](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/preciseDelta.ts#L20)

#### Properties

##### format?

```ts
format?: (value) => string;
```

Defined in: [time/preciseDelta.ts:32](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/preciseDelta.ts#L32)

Formato customizado aplicado apenas ao último valor quando fracionário.

###### Parameters

| Parameter | Type     |
| --------- | -------- |
| `value`   | `number` |

###### Returns

`string`

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [time/preciseDelta.ts:22](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/preciseDelta.ts#L22)

Locale a usar. Default: locale global de `setDefaultLocale`.

##### minimumUnit?

```ts
minimumUnit?: PreciseDeltaUnit;
```

Defined in: [time/preciseDelta.ts:24](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/preciseDelta.ts#L24)

Unidade mínima a considerar. Default `'second'`.

##### suppress?

```ts
suppress?: readonly PreciseDeltaUnit[];
```

Defined in: [time/preciseDelta.ts:30](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/preciseDelta.ts#L30)

Unidades a omitir. Default `['week']` — humanize Python não tem semana na
hierarquia, então semanas sempre seriam absorvidas em dias. Passe `[]`
para habilitar semanas.

---

### ScientificOptions

Defined in: [numbers/scientific.ts:6](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/scientific.ts#L6)

#### Properties

##### locale?

```ts
locale?: LocaleId;
```

Defined in: [numbers/scientific.ts:8](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/scientific.ts#L8)

Locale a usar. Default: locale global de `setDefaultLocale`.

##### precision?

```ts
precision?: number;
```

Defined in: [numbers/scientific.ts:10](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/scientific.ts#L10)

Casas decimais da mantissa, inteiro de 0 a 100. Default `2`.

## Type Aliases

### Delta

```ts
type Delta = number | Duration
```

Defined in: [time/duration.ts:21](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/duration.ts#L21)

Entrada de delta para `naturalDelta`, `naturalTime` (Duration) e
`preciseDelta`. `number` é interpretado como milissegundos.

---

### LocaleId

```ts
type LocaleId = 'en' | 'pt-BR'
```

Defined in: [i18n/types.ts:1](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L1)

---

### MinimumTimeUnit

```ts
type MinimumTimeUnit = 'microseconds' | 'milliseconds' | 'seconds'
```

Defined in: [time/naturalDelta.ts:8](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDelta.ts#L8)

---

### OrdinalGender

```ts
type OrdinalGender = 'male' | 'female'
```

Defined in: [i18n/types.ts:3](https://github.com/oGabrielSilva/decifra.js/blob/main/src/i18n/types.ts#L3)

---

### PreciseDeltaUnit

```ts
type PreciseDeltaUnit =
  'year' | 'month' | 'week' | 'day' | 'hour' | 'minute' | 'second' | 'millisecond' | 'microsecond'
```

Defined in: [time/preciseDelta.ts:9](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/preciseDelta.ts#L9)

## Functions

### apNumber()

```ts
function apNumber(value, opts?): string
```

Defined in: [numbers/apNumber.ts:23](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/apNumber.ts#L23)

Estilo Associated Press: escreve dígitos de 0 a 9 por extenso, o resto
como string numérica. Decimais são truncados. Negativos passam direto.

#### Parameters

| Parameter | Type                                  |
| --------- | ------------------------------------- |
| `value`   | `number`                              |
| `opts?`   | [`ApNumberOptions`](#apnumberoptions) |

#### Returns

`string`

#### Example

```ts
apNumber(4) // "four"
apNumber(4, { locale: 'pt-BR' }) // "quatro"
apNumber(10) // "10"
apNumber(-1) // "-1"
```

---

### clamp()

```ts
function clamp(value, opts?): string
```

Defined in: [numbers/clamp.ts:35](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/clamp.ts#L35)

Recorta um valor entre `floor` e `ceil`. Fora dos limites, devolve o limite
formatado prefixado pelo token correspondente.

#### Parameters

| Parameter | Type                            |
| --------- | ------------------------------- |
| `value`   | `number`                        |
| `opts?`   | [`ClampOptions`](#clampoptions) |

#### Returns

`string`

#### Example

```ts
clamp(0.0001, { floor: 0.01 }) // "<0.01"
clamp(0.999, { ceil: 0.99, format: (n) => `${Math.round(n * 100)}%` }) // ">99%"
clamp(0.5, { floor: 0, ceil: 1 }) // "0.5"
clamp(0.0001, { floor: 0.01, locale: 'pt-BR' }) // "<0,01"
```

---

### fractional()

```ts
function fractional(value, opts?): string
```

Defined in: [numbers/fractional.ts:21](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/fractional.ts#L21)

Aproxima um número decimal como fração comum reduzida (algoritmo de
frações contínuas, equivalente a `Fraction.limit_denominator` do Python).
Não depende de locale: a saída só tem dígitos, espaço e barra.

#### Parameters

| Parameter | Type                                      |
| --------- | ----------------------------------------- |
| `value`   | `number`                                  |
| `opts?`   | [`FractionalOptions`](#fractionaloptions) |

#### Returns

`string`

#### Throws

Se `maxDenominator` for menor que 1.

#### Example

```ts
fractional(1 / 3) // "1/3"
fractional(1.5) // "1 1/2"
fractional(0.25) // "1/4"
fractional(2) // "2"
```

---

### getDefaultLocale()

```ts
function getDefaultLocale(): LocaleId
```

Defined in: [defaults.ts:7](https://github.com/oGabrielSilva/decifra.js/blob/main/src/defaults.ts#L7)

Locale global atual. Inicia em `'en'`.

#### Returns

[`LocaleId`](#localeid)

---

### intComma()

```ts
function intComma(value, opts?): string
```

Defined in: [numbers/intComma.ts:25](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/intComma.ts#L25)

Formata um número com separador de milhares localizado.

#### Parameters

| Parameter | Type                                  |
| --------- | ------------------------------------- |
| `value`   | `number`                              |
| `opts?`   | [`IntCommaOptions`](#intcommaoptions) |

#### Returns

`string`

#### Throws

Se `ndigits` não for inteiro entre 0 e 100.

#### Example

```ts
intComma(1_234_567) // "1,234,567"
intComma(1_234_567, { locale: 'pt-BR' }) // "1.234.567"
intComma(1234.5454, { ndigits: 2 }) // "1,234.55"
```

---

### intWord()

```ts
function intWord(value, opts?): string
```

Defined in: [numbers/intWord.ts:28](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/intWord.ts#L28)

Converte um número grande em texto com escala (mil, milhão, bilhão, …).
Valores abaixo de 1000 retornam sem escala, com o separador decimal do
locale. Quando a mantissa arredondada chega a 1000, sobe de escala.

#### Parameters

| Parameter | Type                                |
| --------- | ----------------------------------- |
| `value`   | `number`                            |
| `opts?`   | [`IntWordOptions`](#intwordoptions) |

#### Returns

`string`

#### Example

```ts
intWord(123_455_913) // "123.5 million"
intWord(123_455_913, { locale: 'pt-BR' }) // "123,5 milhões"
intWord(1_000_000, { locale: 'pt-BR' }) // "1,0 milhão"
intWord(999) // "999"
```

---

### naturalDate()

```ts
function naturalDate(value, opts?): string
```

Defined in: [time/naturalDate.ts:33](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDate.ts#L33)

Formata uma data localmente, incluindo o ano quando ela está a mais de
cinco meses do `now` de referência. Diferente de `naturalDay`, sempre
retorna data formatada (não delega para "hoje" / "ontem" / "amanhã").
Data inválida devolve `"Invalid Date"`.

#### Parameters

| Parameter | Type                                        |
| --------- | ------------------------------------------- |
| `value`   | `number` \| `Date`                          |
| `opts?`   | [`NaturalDateOptions`](#naturaldateoptions) |

#### Returns

`string`

#### Example

```ts
naturalDate(new Date(2020, 0, 2), { locale: 'pt-BR' }) // "02 de jan. de 2020"
naturalDate(new Date(2007, 5, 5)) // "Jun 05 2007"
```

---

### naturalDay()

```ts
function naturalDay(value, opts?): string
```

Defined in: [time/naturalDay.ts:30](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDay.ts#L30)

Retorna "hoje", "ontem", "amanhã" (localizado) para datas próximas.
Caso contrário formata a data via `Intl.DateTimeFormat`. Data inválida
devolve `"Invalid Date"`.

#### Parameters

| Parameter | Type                                      |
| --------- | ----------------------------------------- |
| `value`   | `number` \| `Date`                        |
| `opts?`   | [`NaturalDayOptions`](#naturaldayoptions) |

#### Returns

`string`

#### Example

```ts
naturalDay(new Date()) // "today"
naturalDay(yesterday, { locale: 'pt-BR' }) // "ontem"
naturalDay(new Date(2020, 0, 2)) // "Jan 02"
```

---

### naturalDelta()

```ts
function naturalDelta(delta, opts?): string
```

Defined in: [time/naturalDelta.ts:33](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalDelta.ts#L33)

Duração na maior unidade não trivial ("16 minutes", "a year", "a moment").
Não inclui prefixo de tempo relativo — para isso use `naturalTime`.
Delta não finito devolve `String(ms)` (`"NaN"`, `"Infinity"`).

#### Parameters

| Parameter | Type                                          |
| --------- | --------------------------------------------- |
| `delta`   | [`Delta`](#delta)                             |
| `opts?`   | [`NaturalDeltaOptions`](#naturaldeltaoptions) |

#### Returns

`string`

#### Example

```ts
naturalDelta({ seconds: 1001 }) // "16 minutes"
naturalDelta({ seconds: 1001 }, { locale: 'pt-BR' }) // "16 minutos"
naturalDelta({ hours: 1 }) // "an hour"
naturalDelta(0) // "a moment"
naturalDelta({ milliseconds: 4 }, { minimumUnit: 'milliseconds' }) // "4 milliseconds"
```

---

### naturalSize()

```ts
function naturalSize(value, opts?): string
```

Defined in: [filesize/naturalSize.ts:41](https://github.com/oGabrielSilva/decifra.js/blob/main/src/filesize/naturalSize.ts#L41)

Tamanho de arquivo humanizado. Abaixo de 1 kB (ou 1 KiB) mostra bytes
inteiros (frações são truncadas). Quando a mantissa arredondada chega à
base, sobe de unidade (999.950 bytes → "1.0 MB").

Valores acima de ~9 × 10¹⁵ bytes (próximo de `Number.MAX_SAFE_INTEGER`)
sofrem perda de precisão pela aritmética fp64, mas a mantissa renderizada
com 1 casa decimal mascara o erro na prática.

#### Parameters

| Parameter | Type                                        |
| --------- | ------------------------------------------- |
| `value`   | `number`                                    |
| `opts?`   | [`NaturalSizeOptions`](#naturalsizeoptions) |

#### Returns

`string`

#### Example

```ts
naturalSize(3_000_000) // "3.0 MB"
naturalSize(5_242_880, { binary: true, locale: 'pt-BR' }) // "5,0 MiB"
naturalSize(1_048_576, { gnu: true }) // "1.0M"
naturalSize(1, { locale: 'pt-BR' }) // "1 byte"
```

---

### naturalTime()

```ts
function naturalTime(value, opts?): string
```

Defined in: [time/naturalTime.ts:42](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/naturalTime.ts#L42)

Tempo relativo localizado ("há 3 minutos", "em um minuto", "an hour ago").

Aceita `Date` (referência absoluta, comparada com `opts.now ?? new Date()`)
ou `Duration` (delta explícito; positivo = passado, ou ative `future: true`).
Não aceita `number` para evitar ambiguidade timestamp/delta — use
`new Date(timestamp)` ou `{ seconds, minutes, hours, ... }`.

Data inválida devolve `"Invalid Date"`; `Duration` não finita devolve
`String(ms)` (`"NaN"`, `"Infinity"`).

#### Parameters

| Parameter | Type                                        |
| --------- | ------------------------------------------- |
| `value`   | [`Duration`](#duration) \| `Date`           |
| `opts?`   | [`NaturalTimeOptions`](#naturaltimeoptions) |

#### Returns

`string`

#### Throws

Se receber algo que não é `Date` nem `Duration` (por exemplo, um `number`).

#### Example

```ts
naturalTime(new Date(Date.now() - 180_000), { locale: 'pt-BR' }) // "há 3 minutos"
naturalTime({ minutes: 1 }, { future: true, locale: 'pt-BR' }) // "em um minuto"
naturalTime({ hours: 1 }) // "an hour ago"
```

---

### ordinal()

```ts
function ordinal(value, opts?): string
```

Defined in: [numbers/ordinal.ts:24](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/ordinal.ts#L24)

Sufixo ordinal localizado. Decimais são truncados.

#### Parameters

| Parameter | Type                                |
| --------- | ----------------------------------- |
| `value`   | `number`                            |
| `opts?`   | [`OrdinalOptions`](#ordinaloptions) |

#### Returns

`string`

#### Example

```ts
ordinal(1) // "1st"
ordinal(2) // "2nd"
ordinal(11) // "11th"
ordinal(1, { locale: 'pt-BR' }) // "1º"
ordinal(1, { locale: 'pt-BR', gender: 'female' }) // "1ª"
```

---

### preciseDelta()

```ts
function preciseDelta(delta, opts?): string
```

Defined in: [time/preciseDelta.ts:75](https://github.com/oGabrielSilva/decifra.js/blob/main/src/time/preciseDelta.ts#L75)

Duração detalhada em múltiplas unidades, conectadas por separador e
conjunção localizados ("2 days, 1 hour and 33 seconds").

#### Parameters

| Parameter | Type                                          |
| --------- | --------------------------------------------- |
| `delta`   | [`Delta`](#delta)                             |
| `opts?`   | [`PreciseDeltaOptions`](#precisedeltaoptions) |

#### Returns

`string`

#### Example

```ts
preciseDelta({ days: 2, seconds: 3633 }) // "2 days, 1 hour and 33 seconds"
preciseDelta({ days: 2, seconds: 3633 }, { locale: 'pt-BR' }) // "2 dias, 1 hora e 33 segundos"
preciseDelta({ minutes: 1 }) // "1 minute"
preciseDelta({ seconds: 90 }, { locale: 'pt-BR', minimumUnit: 'minute' }) // "1,5 minutos"
preciseDelta(NaN) // "NaN"
preciseDelta({ seconds: 33, milliseconds: 123 }, { minimumUnit: 'millisecond' }) // "33 seconds and 123 milliseconds"
```

---

### scientific()

```ts
function scientific(value, opts?): string
```

Defined in: [numbers/scientific.ts:45](https://github.com/oGabrielSilva/decifra.js/blob/main/src/numbers/scientific.ts#L45)

Notação científica com mantissa e expoente em sobrescrito Unicode.

Usamos `×` (U+00D7, sinal de multiplicação) em vez do `x` ASCII que o
humanize Python emite. É o glifo correto para multiplicação matemática
e é o que LaTeX, Wikipedia e a literatura científica usam. Divergência
intencional do upstream.

#### Parameters

| Parameter | Type                                      |
| --------- | ----------------------------------------- |
| `value`   | `number`                                  |
| `opts?`   | [`ScientificOptions`](#scientificoptions) |

#### Returns

`string`

#### Throws

Se `precision` não for inteiro entre 0 e 100.

#### Example

```ts
scientific(500) // "5.00 × 10²"
scientific(0.0001, { locale: 'pt-BR' }) // "1,00 × 10⁻⁴"
scientific(1234, { precision: 0 }) // "1 × 10³"
```

---

### setDefaultLocale()

```ts
function setDefaultLocale(id): void
```

Defined in: [defaults.ts:22](https://github.com/oGabrielSilva/decifra.js/blob/main/src/defaults.ts#L22)

Define o locale global, usado quando uma função não recebe `opts.locale`.

#### Parameters

| Parameter | Type                    |
| --------- | ----------------------- |
| `id`      | [`LocaleId`](#localeid) |

#### Returns

`void`

#### Throws

Se o locale não estiver registrado (`'en'` ou `'pt-BR'`).

#### Example

```ts
setDefaultLocale('pt-BR')
intComma(1234) // "1.234"
```
