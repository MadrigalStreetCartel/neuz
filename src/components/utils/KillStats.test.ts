import { computeKillRates } from './KillStats'

test.each([0, -1, NaN, Infinity])('returns zero rates for elapsed time %s', (elapsedMs) => {
    expect(computeKillRates(1, elapsedMs)).toEqual({ perMinute: 0, perHour: 0 })
})

test.each([NaN, Infinity])('returns zero rates for kill count %s', (kills) => {
    expect(computeKillRates(kills, 20000)).toEqual({ perMinute: 0, perHour: 0 })
})

test('computes rates for one kill in 20 seconds', () => {
    expect(computeKillRates(1, 20000)).toEqual({ perMinute: 3, perHour: 180 })
})

test('uses fractional elapsed minutes', () => {
    expect(computeKillRates(10, 89000).perMinute.toFixed(2)).toBe('6.74')
})

test('computes rates for 60 kills in one hour', () => {
    expect(computeKillRates(60, 3600000)).toEqual({ perMinute: 1, perHour: 60 })
})
