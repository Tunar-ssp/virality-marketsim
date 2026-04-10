export interface SimulationConfig {
  mode: 'random-walk' | 'mean-reversion' | 'momentum' | 'trend-following';
  symbol: string;
  startPrice: number;
  volatility: number;
  drift: number;
  interval: number; // ms between ticks
  duration: number; // total ticks
}

export interface SimulationTick {
  index: number;
  price: number;
  time: number;
}

export function runRandomWalk(config: SimulationConfig): SimulationTick[] {
  const ticks: SimulationTick[] = [];
  let price = config.startPrice;
  for (let i = 0; i < config.duration; i++) {
    const shock = config.volatility * (Math.random() * 2 - 1);
    price = price * (1 + config.drift / config.duration + shock);
    price = Math.max(price * 0.01, price);
    ticks.push({ index: i, price: parseFloat(price.toFixed(2)), time: Date.now() + i * config.interval });
  }
  return ticks;
}

export function runMeanReversion(config: SimulationConfig): SimulationTick[] {
  const ticks: SimulationTick[] = [];
  let price = config.startPrice;
  const mean = config.startPrice;
  const reversionSpeed = 0.05;
  for (let i = 0; i < config.duration; i++) {
    const shock = config.volatility * (Math.random() * 2 - 1);
    const reversion = reversionSpeed * (mean - price);
    price = price + reversion + price * shock;
    price = Math.max(price * 0.01, price);
    ticks.push({ index: i, price: parseFloat(price.toFixed(2)), time: Date.now() + i * config.interval });
  }
  return ticks;
}

export function runMomentum(config: SimulationConfig): SimulationTick[] {
  const ticks: SimulationTick[] = [];
  let price = config.startPrice;
  let momentum = 0;
  for (let i = 0; i < config.duration; i++) {
    const shock = config.volatility * (Math.random() * 2 - 1);
    momentum = 0.7 * momentum + 0.3 * shock;
    price = price * (1 + config.drift / config.duration + momentum);
    price = Math.max(price * 0.01, price);
    ticks.push({ index: i, price: parseFloat(price.toFixed(2)), time: Date.now() + i * config.interval });
  }
  return ticks;
}

export function runSimulation(config: SimulationConfig): SimulationTick[] {
  switch (config.mode) {
    case 'random-walk': return runRandomWalk(config);
    case 'mean-reversion': return runMeanReversion(config);
    case 'momentum': return runMomentum(config);
    case 'trend-following': return runMomentum({ ...config, drift: config.drift * 2 });
    default: return runRandomWalk(config);
  }
}
