<template>
  <div id="tv_chart_container" class="w-full h-full"></div>
</template>

<script setup>
import { onMounted } from 'vue'
import {convertResolution, mockBars} from "../../utils/tradingUtil.js";

// TradingView CDN 路径
const CHARTING_LIB = 'https://charting-library.tradingview-widget.com/charting_library/'

// 加载脚本
function loadScript(src) {
  return new Promise((resolve) => {
    const s = document.createElement('script')
    s.src = src
    s.onload = resolve
    document.body.appendChild(s)
  })
}
const url = 'http://192.168.1.40:9999'

// 自定义 Datafeed ======================================
const MyDatafeed = {
  // 图表初始化调用此函数
  onReady: (cb) => {
    cb({
      supports_search: false, // 是否开启图表左上角的搜索框
      supports_group_request: false, // 批量请求 symbol
      supported_resolutions: ["1", "5", "15", "60", "240", "1D"], // 图表顶部可选择的周期
      supports_marks: false, //图表上的标记（财报等）
      supports_timescale_marks: true, // X轴标记
      supports_time: true, // 返回服务器时间
    })
  },

  // 搜索品种（如 AAPL 输入框）
  searchSymbols: async (query, exchange, type, callback) => {
    // todo 不支持分页数据
    console.log("[searchSymbols]", query, exchange, type);
    const params = {
      market: 'stocks',
      limit: '10',
    }
    const queryString = new URLSearchParams(params).toString()
    const res = await fetch(`${url}/admin/stocker/getAllTicker?${queryString}`);
    const {data} = await res.json();
    const symbols = data.results.map((item) => {
      return {
        symbol: item.ticker,
        full_name: item.name,
        description: item.name,
        exchange: item.primaryExchange,
        type: "stock"
      }
    })
    callback(symbols);
  },

  // 解析 symbol 信息
  resolveSymbol: (symbolName, onSymbolResolvedCallback) => {
    const symbolInfo = {
      name: "BABA",              // 显示名称（图表上显示）
      full_name: "BABA",  // 交易所:交易对，用于唯一标识
      description: "BABA",    // 描述（可显示在图表信息里）
      ticker: "BABA",            // 真实交易代码（通常与 name 一致）
      exchange: "BABA",        // 所属交易所（会显示在界面）

      type: "stock",             // 类型：stock/crypto/futures/index 等
      session: "0930-1600",      // 交易时间（影响是否可显示盘后）
      timezone: "America/New_York", // 时区

      minmov: 1,                 // 最小价格变动单位，例如 1
      pricescale: 100,           // 价格缩放：价格 * 100 = 整数（两位小数）
                                 // 例：如果价格 154.23 → 15423

      has_intraday: true,        // 是否支持分时（1m/5m/15m 等）
      supported_resolutions: [   // 图表支持的周期
        "1", "5", "15", "30", "60", "240", "1D", "1W", "1M"
      ],

      volume_precision: 2,       // 成交量精度（多少小数）
      data_status: "streaming",  // 数据状态：streaming / endofday / delayed 等

      // ---- 可选字段（根据需要开启）----
      has_weekly_and_monthly: true,  // 支持 1W/1M 周月线
      has_daily: true,               // 支持日线
      supported_exchange: ["NASDAQ"] // 支持的交易所过滤
    }
    onSymbolResolvedCallback(symbolInfo)
  },

  // 请求 K 线历史数据
  getBars: async (symbolInfo, resolution, periodParams, onHistoryCallback, onErrorCallback) => {
    console.log(symbolInfo, resolution, periodParams)
    const { from, to } = periodParams
    const timespanParams = convertResolution(resolution);
    console.log(timespanParams)
    try {
      const params = {
        ticker: symbolInfo.name,
        from: from * 1000,
        to: to * 1000,
        ...timespanParams
      }
      console.log("请求开始时间", new Date(from * 1000));
      console.log("请求结束时间", new Date(to * 1000));
      console.log("---------------------------------");
      const queryString = new URLSearchParams(params).toString()
      const res = await fetch(`${url}/admin/stocker/getInfo?${queryString}`);
      const {data} = await res.json();

      const bars1 = data.results.map(item => ({
        time: Number.parseFloat(item.t),  // 必填！K线的时间戳（毫秒），TradingView 要求 time 必须是毫秒值（Unix ms）
        open: item.o,         // 开盘价（数字）
        high: item.h,         // 最高价（数字）
        low: item.l,           // 最低价（数字）
        close: item.c,       // 收盘价（数字）
        volume: Number.parseFloat(item.v)      // 成交量
      }))

      onHistoryCallback(bars1, { noData: bars1.length === 0 })
    } catch (err) {
      onErrorCallback(err)
    }
  },

  // 实时订阅
  subscribeBars: (symbolInfo, resolution, onRealtimeCallback, subscriberUID) => {
    // 示例：用 WebSocket 推送
    window.socket = new WebSocket("ws://localhost:8001/kline")

    window.socket.onmessage = (ev) => {
      const item = JSON.parse(ev.data)

      onRealtimeCallback({
        time: item.time * 1000,
        open: item.open,
        high: item.high,
        low: item.low,
        close: item.close,
        volume: item.volume
      })
    }
  },

  unsubscribeBars: (subscriberUID) => {
    window.socket?.close()
  }
}

// =====================================================

async function initTv() {
  await loadScript(`${CHARTING_LIB}charting_library.standalone.js`)

  new window.TradingView.widget({
    library_path: CHARTING_LIB,
    container: "tv_chart_container",
    symbol: "BABA",
    interval: "1D",
    locale: "zh",
    theme: "dark",
    datafeed: MyDatafeed,
    fullscreen: false,
    width: 1500,
    height: 600,

  })
}

onMounted(() => initTv())
</script>

<style scoped>
#tv_chart_container {
  width: 1500px;
  height: 600px;
}
</style>
