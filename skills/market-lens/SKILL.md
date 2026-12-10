---
name: market-lens
description: Analyze closed OHLCV bars with a transparent original heuristic, rank watchlist candidates, develop TradingView Pine v6 indicators and simulate strategies without placing orders.
---
# Toyol Market Lens v1.0
RM0 research capability. No trading, funds, brokerage credentials, webhooks, market-data scraping or paid dependencies. The score is a heuristic, not a probability, and is not personalized investment advice. No Sharia compliance determination; independently check current official eligibility before any investment. 
## Files
- market-lens.pine: Pine v6 overlay, score table, confirmed-bar alerts.
- market-lens-strategy.pine: same scoring with simulated long-only entry, ATR bracket and weakness exit. Defaults: 10% simulated equity, 100% margin, 0.25% commission per side, 2 ticks slippage, next available tick fills. Illustrative settings; replace with real costs, test gaps and illiquidity.
- analyze.mjs: independent closed-bar OHLCV score engine.
- scan.mjs: ranks an explicitly supplied symbol-to-bars JSON object. No live market data source is included. Input bars must be chronological, use a common timeframe, carry numeric epoch time and open/high/low/close/volume, and explicitly set closed:true. Data provider must be authorized and consistent. Price x volume is only a turnover proxy.
- analyze.test.mjs: deterministic synthetic cases. Run node --test skills/market-lens/analyze.test.mjs.
## Algorithm
Trend 35 (price above EMA20 15; EMA20 above EMA50 20); momentum 25 (positive 3-bar ROC 10 and 10-bar ROC 15); volume 20 (at least 1.5x prior 20-bar average; 10 at 1.2x); breakout 20 (close above prior 20 highs; 10 within 2% below that high). Gate requires at least 100 closed bars, valid volume, EMA20 above EMA50, volume ratio >=1.2, ATR% 0.5–8, optional average price x volume floor. ATR uses SMA of true range, not Wilder ATR. Candidate threshold 75. Signals only on transition into candidate. No future data or external security calls. Pine/JS parity must be confirmed on exported real data; data vendor gaps and EMA seeding can differ.
## Use
Paste one Pine file into TradingView Pine Editor, save, add to chart. Use separate strategy for Strategy Tester; do not enable live broker orders. Daily charts are an initial research choice, not a proven optimum. Run the local scanner with node skills/market-lens/scan.mjs universe.json. 
## Validation gates
12 synthetic JS checks passed in authoring execution; GitHub CI and actual TradingView compiler have not been verified. No historical market performance claims. Before public/commercial release: compile both Pine scripts, check parity with real exported bars, do chronological train/validation/holdout, include fees and slippage, check survivorship and corporate actions, report drawdown, trade count, profit factor and benchmark. Keep product distribution separate from paid signals or regulated advice. No automatic trading. MYReady and existing workflows untouched.
