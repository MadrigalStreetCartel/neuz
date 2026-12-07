export function computeKillRates(kills: number, elapsedMs: number): { perMinute: number, perHour: number } {
    if (!Number.isFinite(elapsedMs) || elapsedMs <= 0 || !Number.isFinite(kills)) {
        return { perMinute: 0, perHour: 0 }
    }

    return {
        perMinute: kills * 60000 / elapsedMs,
        perHour: kills * 3600000 / elapsedMs,
    }
}
