import { plainInteger } from '../../util/number.js'
import type { LocaleStrings } from '../types.js'

const ordinalSuffixes: Record<Intl.LDMLPluralRule, string> = {
  zero: 'th',
  one: 'st',
  two: 'nd',
  few: 'rd',
  many: 'th',
  other: 'th',
}

const ordinalPlural = new Intl.PluralRules('en', { type: 'ordinal' })

export const en: LocaleStrings = {
  id: 'en',
  apNumber: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'],
  byteWords: { singular: 'Byte', plural: 'Bytes' },
  time: {
    moment: 'a moment',
    microsecond: { singular: 'a microsecond', plural: 'microseconds', one: 'microsecond' },
    millisecond: { singular: 'a millisecond', plural: 'milliseconds', one: 'millisecond' },
    second: { singular: 'a second', plural: 'seconds', one: 'second' },
    minute: { singular: 'a minute', plural: 'minutes', one: 'minute' },
    hour: { singular: 'an hour', plural: 'hours', one: 'hour' },
    day: { singular: 'a day', plural: 'days', one: 'day' },
    week: { singular: 'a week', plural: 'weeks', one: 'week' },
    month: { singular: 'a month', plural: 'months', one: 'month' },
    year: { singular: 'a year', plural: 'years', one: 'year' },
    today: 'today',
    yesterday: 'yesterday',
    tomorrow: 'tomorrow',
    connector: 'and',
    separator: ', ',
    past: (delta) => `${delta} ago`,
    future: (delta) => `in ${delta}`,
  },
  intWordScales: [
    { exponent: 3, one: 'thousand', other: 'thousand' },
    { exponent: 6, one: 'million', other: 'million' },
    { exponent: 9, one: 'billion', other: 'billion' },
    { exponent: 12, one: 'trillion', other: 'trillion' },
    { exponent: 15, one: 'quadrillion', other: 'quadrillion' },
    { exponent: 18, one: 'quintillion', other: 'quintillion' },
    { exponent: 21, one: 'sextillion', other: 'sextillion' },
    { exponent: 24, one: 'septillion', other: 'septillion' },
    { exponent: 27, one: 'octillion', other: 'octillion' },
    { exponent: 30, one: 'nonillion', other: 'nonillion' },
    { exponent: 33, one: 'decillion', other: 'decillion' },
    { exponent: 100, one: 'googol', other: 'googol' },
  ],
  ordinal(value) {
    const category = ordinalPlural.select(Math.abs(value))
    return `${plainInteger(value)}${ordinalSuffixes[category]}`
  },
}
