import { MarketDataAdapter, Tick, OHLCV, Unsubscribe } from './types';

const BASE_PRICES: Record<string, number> = {
  'AAPL': 192.30, 'MSFT': 420.50, 'GOOGL': 175.20, 'AMZN': 186.40, 'TSLA': 245.80,
  'NVDA': 878.30, 'META': 505.60, 'NFLX': 628.90, 'JPM': 198.40, 'V': 282.10,
  'BTC/USD': 64231.40, 'ETH/USD': 3420.80, 'SOL/USD': 148.60, 'BNB/USD': 580.20, 'XRP/USD': 0.62,
  'EUR/USD': 1.0845, 'GBP/USD': 1.2680, 'USD/JPY': 151.40, 'AUD/USD': 0.6580, 'USD/CHF': 0.8920,
  'GOLD': 2345.60, 'SILVER': 28.40, 'OIL': 78.30, 'NATGAS': 2.18, 'COPPER': 4.12,
};

function randomWalk(price: number, volatility: number = 0.002): number {
  const change = price * volatility * (Math.random() * 2 - 1);
  return Math.max(price * 0.5, price + change);
}

function generateOHLCV(basePrice: number, count: number, intervalMs: number): OHLCV[] {
  const data: OHLCV[] = [];
  let price = basePrice;
  const now = Date.now();

  for (let i = count - 1; i >= 0; i--) {
    const open = price;
    const moves = Array.from({ length: 10 }, () => randomWalk(price, 0.003));
    price = moves[moves.length - 1];
    const high = Math.max(open, price, ...moves);
    const low = Math.min(open, price, ...moves);
    const volume = Math.floor(1000000 + Math.random() * 5000000);

    data.push({
      time: now - i * intervalMs,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(price.toFixed(2)),
      volume,
    });
  }

  return data;
}

export class DummyAdapter implements MarketDataAdapter {
  private connected = false;
  private prices: Record<string, number> = {};
  private subscriptions: Map<string, Set<(tick: Tick) => void>> = new Map();
  private intervals: Map<string, ReturnType<typeof setInterval>> = new Map();

  async connect(): Promise<void> {
    this.prices = { ...BASE_PRICES };
    this.connected = true;
  }

  disconnect(): void {
    this.connected = false;
    this.intervals.forEach((interval) => clearInterval(interval));
    this.intervals.clear();
    this.subscriptions.clear();
  }

  async getPrice(symbol: string): Promise<number> {
    return this.prices[symbol] ?? 100;
  }

  async getHistory(symbol: string, period: string, count: number): Promise<OHLCV[]> {
    const basePrice = this.prices[symbol] ?? 100;
    const intervalMap: Record<string, number> = {
      '1m': 60000, '5m': 300000, '15m': 900000,
      '1h': 3600000, '4h': 14400000, '1D': 86400000, '1W': 604800000,
    };
    return generateOHLCV(basePrice, count, intervalMap[period] ?? 86400000);
  }

  subscribe(symbol: string, callback: (tick: Tick) => void): Unsubscribe {
    if (!this.subscriptions.has(symbol)) {
      this.subscriptions.set(symbol, new Set());
    }
    this.subscriptions.get(symbol)!.add(callback);

    if (!this.intervals.has(symbol)) {
      const interval = setInterval(() => {
        const oldPrice = this.prices[symbol] ?? 100;
        const newPrice = randomWalk(oldPrice);
        this.prices[symbol] = newPrice;
        const change = newPrice - oldPrice;
        const tick: Tick = {
          symbol,
          price: parseFloat(newPrice.toFixed(2)),
          change: parseFloat(change.toFixed(4)),
          changePercent: parseFloat(((change / oldPrice) * 100).toFixed(4)),
          timestamp: Date.now(),
          volume: Math.floor(Math.random() * 100000),
        };
        this.subscriptions.get(symbol)?.forEach((cb) => cb(tick));
      }, 1000);
      this.intervals.set(symbol, interval);
    }

    return () => {
      this.subscriptions.get(symbol)?.delete(callback);
      if (this.subscriptions.get(symbol)?.size === 0) {
        clearInterval(this.intervals.get(symbol));
        this.intervals.delete(symbol);
        this.subscriptions.delete(symbol);
      }
    };
  }

  isConnected(): boolean {
    return this.connected;
  }
}
