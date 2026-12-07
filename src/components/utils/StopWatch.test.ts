import { act, renderHook } from '@testing-library/react'
import { MsFormat, StopWatchValues, useStopWatch } from './StopWatch'

test.each([
    [0, '00:00:00:000'],
    [3723004, '01:02:03:004'],
    [60 * 3600000, '60:00:00:000'],
    [100 * 3600000, '100:00:00:000'],
])('formats %s milliseconds as %s', (timer, formatted) => {
    expect(MsFormat(timer)).toBe(formatted)
    expect(new StopWatchValues(timer).toString()).toBe(formatted)
})

test.each(['01:02:03:004', '100:00:00:000'])('round-trips the stopwatch string %s', (formatted) => {
    const watch = new StopWatchValues(0)
    expect(watch.validStringFormat(formatted)).toBe(true)
    expect(watch.fromString(formatted).toString()).toBe(formatted)
})

test('counts the real elapsed time even when interval ticks are delayed', () => {
    jest.useFakeTimers()
    let now = 1000
    const clock = jest.spyOn(performance, 'now').mockImplementation(() => now)
    jest.spyOn(console, 'log').mockImplementation(() => {})
    try {
        const { result, rerender } = renderHook(({ running }) => useStopWatch(running), {
            initialProps: { running: true },
        })

        // A throttled background window: 5 s pass, but only one tick fires.
        now += 5000
        act(() => { jest.advanceTimersByTime(50) })
        rerender({ running: true })

        expect(result.current.watch?.timer).toBe(5000)
    } finally {
        clock.mockRestore()
        jest.restoreAllMocks()
        jest.useRealTimers()
    }
})
