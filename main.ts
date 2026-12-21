// Hourly SOL/USDC paper-trading bot: concentrated cross-sectional
// momentum over the 7-symbol universe, built to beat buy-and-hold.
// The grader runs `node main.ts`; vendor/makefun-bars.ts is the kit SDK
// shim, vendored byte for byte, and strategy.ts holds the trading logic.

import { runBars } from './vendor/makefun-bars.ts';
import { createStrategy } from './strategy.ts';

await runBars(createStrategy());
