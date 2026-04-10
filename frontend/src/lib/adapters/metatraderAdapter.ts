import { MarketDataAdapter, Tick, OHLCV, Unsubscribe } from './types';

/**
 * MetaTrader 5 Adapter — Stub
 * 
 * This adapter will connect to MetaTrader 5 via a REST bridge (e.g., mt5-http or a custom Python bridge).
 * For now, it returns an error telling users to connect the MT5 bridge.
 * 
 * Architecture:
 *   Browser → This Adapter → MT5 REST Bridge (localhost:8080) → MetaTrader 5 Terminal
 * 
 * Required: A running MT5 terminal with an HTTP bridge on the same machine or network.
 */
export class MetaTraderAdapter implements MarketDataAdapter {
  private bridgeUrl: string;
  private connected = false;

  constructor(bridgeUrl: string = 'http://localhost:8080') {
    this.bridgeUrl = bridgeUrl;
  }

  async connect(): Promise<void> {
    try {
      const res = await fetch(`${this.bridgeUrl}/status`);
      if (res.ok) {
        this.connected = true;
      } else {
        throw new Error('MT5 Bridge not responding');
      }
    } catch {
      throw new Error(
        `Cannot connect to MetaTrader bridge at ${this.bridgeUrl}. ` +
        `Please start the MT5 REST bridge service.`
      );
    }
  }

  disconnect(): void {
    this.connected = false;
  }

  async getPrice(symbol: string): Promise<number> {
    if (!this.connected) throw new Error('MetaTrader not connected');
    const res = await fetch(`${this.bridgeUrl}/price/${symbol}`);
    const data = await res.json();
    return data.price;
  }

  async getHistory(symbol: string, period: string, count: number): Promise<OHLCV[]> {
    if (!this.connected) throw new Error('MetaTrader not connected');
    const res = await fetch(`${this.bridgeUrl}/history/${symbol}?period=${period}&count=${count}`);
    return await res.json();
  }

  subscribe(symbol: string, callback: (tick: Tick) => void): Unsubscribe {
    // TODO: Connect via WebSocket to MT5 bridge for real-time ticks
    console.warn('[MetaTraderAdapter] Live subscription not yet implemented, using polling');
    const interval = setInterval(async () => {
      try {
        const price = await this.getPrice(symbol);
        callback({
          symbol,
          price,
          change: 0,
          changePercent: 0,
          timestamp: Date.now(),
          volume: 0,
        });
      } catch {
        // silently skip if bridge is down
      }
    }, 2000);

    return () => clearInterval(interval);
  }

  isConnected(): boolean {
    return this.connected;
  }
}
