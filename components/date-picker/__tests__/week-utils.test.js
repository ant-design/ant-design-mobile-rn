import dayjs from 'dayjs'
import MockDate from 'mockdate'
import {
  convertDateToStringArray,
  convertStringArrayToDate,
} from '../date-picker-week-utils'

describe('date-picker-week-utils', () => {
  afterEach(() => {
    MockDate.reset()
  })

  it('resolves ISO week year accurately when current date is in next ISO week year', () => {
    MockDate.set('2025-12-30T12:00:00')

    const date = convertStringArrayToDate(['2025', '1', '1'])

    expect(dayjs(date).format('YYYY-MM-DD')).toBe('2024-12-30')
    expect(convertDateToStringArray(date)).toEqual(['2025', '1', '1'])
  })

  it('resolves ISO week year accurately when current month/day belongs to previous ISO week year in target year', () => {
    MockDate.set('2026-01-01T12:00:00')

    const date = convertStringArrayToDate(['2021', '1', '1'])

    expect(dayjs(date).format('YYYY-MM-DD')).toBe('2021-01-04')
    expect(convertDateToStringArray(date)).toEqual(['2021', '1', '1'])
  })
})
