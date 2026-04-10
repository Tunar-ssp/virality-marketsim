export interface Tick {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp: number;
  volume: number;
}

export interface OHLCV {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type Unsubscribe = () => void;

export interface MarketDataAdapter {
  connect(): Promise<void>;
  disconnect(): void;
  getPrice(symbol: string): Promise<number>;
  getHistory(symbol: string, period: string, count: number): Promise<OHLCV[]>;
  subscribe(symbol: string, callback: (tick: Tick) => void): Unsubscribe;
  isConnected(): boolean;
}
