# EggPal Goal

Help a small egg farm record its daily work and see whether it's making money.

- **ESS, for daily recording:** quickly log eggs harvested by size, sales, expenses such as feed and transportation, and eggs that were broken or used.
- **Admin, for understanding the farm:** turn those logs into answers:
  - Are we making a profit this month?
  - How many eggs are we producing, and in which sizes?
  - How many eggs do we have left to sell?
  - Are we doing better or worse than another month?
  - Is our egg price high enough to cover the feed?
  - How long did the chickens take to lay their first egg?

## How each question is answered

The numbers in the examples are made up.

### 1. Are we making a profit this month?

- **Where to look:** Dashboard > Profit, Expenses and Sales cards
- **What to log:** Log Sales (amount) and Log Expenses (amount)
- **How it's calculated:**
  - Sales = all sale amounts in the month
  - Expenses = all expense amounts in the month, both feed and transportation
  - **Profit = Sales - Expenses**
- **Example:** ₱15,000 sales - ₱9,500 expenses = **₱5,500 profit**
- **How to read it:** above zero means the farm earned money that month. Below zero means it spent more than it earned.

### 2. How many eggs are we producing, and in which sizes?

- **Where to look:** Dashboard > Average eggs per day (last 6 or 12 months) and Daily Egg Production. For all sizes together, Log History > Harvest History. For monthly totals, Analytics > Egg Production Trend. For peak and lowest, Analytics > Egg Production Comparison.
- **What to log:** Log Harvest (number of eggs per size)
- **How it's calculated, for each size:**
  - Harvests logged on the same day are added together first
  - Peak = the day with the most eggs
  - Lowest = the day with the fewest eggs
  - **Average = total eggs / number of days with a harvest log**
  - Monthly total = all eggs harvested in the month
- **Example:** 40, 50 and 60 large eggs over 3 days = peak 60, lowest 40, **average 50 per day**, total 150
- **How to read it:** the average shows a normal day. A big gap between peak and lowest means production is not steady.

### 3. How many eggs do we have left to sell?

- **Where to look:** Analytics > Egg Inventory Left
- **What to log:** Log Harvest, Log Sales (trays and extra pieces), and Log Broken or Used Eggs
- **How it's calculated, for each size and in total:**
  - Eggs sold = trays x 30 + extra pieces
  - Broken or used = eggs broken, eaten or given away
  - **Eggs left = Harvested - Sold - Broken or used**
  - This counts every log since the start, not only this month
- **Example:** 1,000 harvested - 700 sold - 20 broken or used = 280 eggs = **9 trays and 10 pieces**
- **How to read it:** compare it with the eggs you really have. If the numbers differ, a harvest, sale or broken egg was probably not logged.

### 4. Are we doing better or worse than another month?

- **Where to look:**
  - Analytics > Profit Comparison: profit, expenses and sales for any two months
  - Analytics > Egg Production Comparison: peak, lowest, average and total per size for any two months
  - Analytics > Egg Production Trend: each size over the last 6 or 12 months
- **What to log:** Log Harvest, Log Sales and Log Expenses
- **How it's calculated:**
  - Change = newer month - older month
  - **Percent change = change / older month x 100**
  - The trend compares the two latest months that have harvest logs. It uses average eggs per logged day, so a month that isn't finished can still be compared fairly.
- **Example:** large eggs went from 40 per day to 50 per day = +10 per day = **+25%**
- **How to read it:** ↗ means it went up and ↘ means it went down. Up is good for profit, sales and eggs, but not for expenses.

### 5. Is our egg price high enough to cover the feed?

- **Where to look:** Analytics > Egg Price Profitability
- **What to type in:** this is a calculator, so it doesn't use your logs
  - Feed expenses, and how many days the feed will last
  - For each egg size: average price per egg and average eggs per day. Leave a size blank if you don't sell it.
- **How it's calculated:**
  - Revenue for each size = price per egg x eggs per day x days
  - Estimated revenue = the revenue of all sizes added together
  - **Estimated profit = Estimated revenue - Feed expenses**
- **Example:** feed costs ₱9,000 and lasts 30 days
  - Medium: ₱7 x 60 eggs per day x 30 days = ₱12,600
  - Large: ₱8 x 40 eggs per day x 30 days = ₱9,600
  - ₱22,200 revenue - ₱9,000 feed = **₱13,200 estimated profit**
- **How to read it:** green means your prices cover the feed, and red means they don't. It's an estimate that assumes every egg is sold.

### 6. How long did the chickens take to lay their first egg?

- **Where to look:** Dashboard > First egg
- **What to log:** the date the chickens arrived (saved once, on the card itself) and Log Harvest
- **How it's calculated:**
  - First egg = the earliest harvest log, on or after the arrival date, with more than 0 eggs
  - **Days to first egg = first egg date - arrival date**
- **Example:** arrived January 1, first egg January 10 = **9 days**
- **How to read it:** until the first egg is logged, the card shows how many days have passed since they arrived. It assumes all the chickens arrived together.
