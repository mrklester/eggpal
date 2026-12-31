# EggPal Goal

Help a small egg farm record its daily work and see whether it's making money.

- **ESS, for daily recording:** quickly log eggs harvested by size, sales, and expenses such as feed and transportation.
- **Admin, for understanding the farm:** turn those logs into answers:
  - Are we making a profit this month?
  - How many eggs are we producing, and in which sizes?
  - How many eggs do we have left to sell?
  - Are we doing better or worse than another month?
  - Is our egg price high enough to cover the feed?

## What answers each question

| Question | Feature | What's missing |
|---|---|---|
| Are we making a profit this month? | Dashboard: Profit, Expenses and Sales cards | - |
| How many eggs are we producing, and in which sizes? | Dashboard: daily chart and stats per size; Analytics: Egg Production Trend (monthly totals) | - |
| How many eggs do we have left to sell? | Analytics: Egg Inventory Left (per size, minus broken or used eggs) | Older sales with no egg count |
| Are we doing better or worse than another month? | Analytics: Egg Production Trend, Profit Comparison and Egg Production Comparison | Profit trend across more than two months |
| Is our egg price high enough to cover the feed? | Analytics: Egg Price Profitability (filled in from the logs) | Costs other than feed |
