import { MarketDataAdapter, Tick, OHLCV, Unsubscribe } from './types';

/**
 * Alpaca Markets Adapter — Stub
 * 
 * Alpaca provides commission-free trading APIs.
 * This adapter will connect to Alpaca's REST and WebSocket APIs.
 * 
 * Required: ALPACA_API_KEY and ALPACA_SECRET_KEY
 */
export class AlpacaAdapter implements MarketDataAdapter {
  private apiKey: string;
  private secretKey: string;
  private baseUrl: string;
  private connected = false;

  constructor(apiKey: string = '', secretKey: string = '', paper: boolean = true) {
    this.apiKey = apiKey;
    this.secretKey = secretKey;
    this.baseUrl = paper 
      ? 'https://paper-api.alpaca.markets'
      : 'https://api.alpaca.markets';
  }

  async connect(): Promise<void> {
    if (!this.apiKey || !this.secretKey) {
      throw new Error('Alpaca API key and secret are required. Add them in Settings > Integrations.');
    }
    try {
      const res = await fetch(`${this.baseUrl}/v2/account`, {
        headers: {
          'APCA-API-KEY-ID': this.apiKey,
          'APCA-API-SECRET-KEY': this.secretKey,
        },
      });
      if (res.ok) {
        this.connected = true;
      } else {
        throw new Error('Invalid Alpaca credentials');
      }
    } catch (e) {
      throw new Error(`Failed to connect to Alpaca: ${(e as Error).message}`);
    }
  }

  disconnect(): void {
    this.connected = false;
  }

  async getPrice(symbol: string): Promise<number> {
    if (!this.connected) throw new Error('Alpaca not connected');
    const res = await fetch(`${this.baseUrl}/v2/stocks/${symbol}/quotes/latest`, {
      headers: {
        'APCA-API-KEY-ID': this.apiKey,
        'APCA-API-SECRET-KEY': this.secretKey,
      },
    });
    const data = await res.json();
    return data.quote?.ap ?? 0;
  }

  async getHistory(symbol: string, period: string, count: number): Promise<OHLCV[]> {
    if (!this.connected) throw new Error('Alpaca not connected');
    // TODO: Map period to Alpaca timeframe params
    return [];
  }

  subscribe(symbol: string, callback: (tick: Tick) => void): Unsubscribe {
    // TODO: WebSocket subscription via wss://stream.data.alpaca.markets
    console.warn('[AlpacaAdapter] Live subscription not yet implemented');
    return () => {};
  }

  isConnected(): boolean {
    return this.connected;
  }
}
