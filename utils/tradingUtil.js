
export function convertResolution(resolution) {
    // 1. 周期是数字（如 "1" "5" "15" "60" …）
    if (!isNaN(resolution)) {
        const minutes = parseInt(resolution);
        // 小于 60 → 分钟周期
        if (minutes < 60) {
            return {
                multiplier: minutes,
                timespan: "minute",
            };
        }
        // 60 或以上 → 小时周期（分钟转小时）
        return {
            multiplier: minutes / 60, // 60 → 1小时, 120 → 2小时
            timespan: "hour",
        };
    }
    // 2. 日线
    if (resolution === "1D" || resolution === "D") {
        return {
            multiplier: 1,
            timespan: "day",
        };
    }
    // 3. 周线
    if (resolution === "1W" || resolution === "W") {
        return {
            multiplier: 1,
            timespan: "week",
        };
    }
    // 4. 月线
    if (resolution === "1M" || resolution === "M") {
        return {
            multiplier: 1,
            timespan: "month",
        };
    }
    // 兜底（不应该触发）
    return {
        multiplier: 1,
        timespan: "day",
    };
}


export function mockBars(startTime, endTime, intervalSec) {
    const bars = []
    let time = startTime
    let price = 100 // 初始价格
    while (time <= endTime) {
        const open = price
        const high = open + Math.random() * 5
        const low = open - Math.random() * 5
        const close = low + Math.random() * (high - low)
        const volume = Math.floor(Math.random() * 1000)

        bars.push({
            time: time * 1000, // TradingView 要求毫秒
            open,
            high,
            low,
            close,
            volume,
        })

        // 下根 K 线时间
        time += intervalSec
        price = close
    }
    return bars
}