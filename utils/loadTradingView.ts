// utils/loadTradingView.ts
export const loadTradingView = () => {
  return new Promise<void>((resolve, reject) => {
    if ((window as any).TradingView) {
      resolve()
      return
    }

    const script = document.createElement("script")
    script.src = "https://s3.tradingview.com/tv.js"
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject("TradingView 加载失败")

    document.body.appendChild(script)
  })
}
