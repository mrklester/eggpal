# To do

## Track chickens by batch

Show how long each batch of chickens took to lay its first egg, not only one group.

**Why it's not done yet:** the First egg card on the Dashboard assumes all the chickens arrived together. Harvest logs don't say which batch the eggs came from, so if a second batch arrives while the first is laying, the app can't tell whose egg came first.

**What it needs:**
- Let the `flock` table hold one row per batch, with a name and an arrival date. It has one row today.
- Add a batch to each harvest log (`eggharvest`), and a batch picker on Log Harvest.
- Decide which batch the old harvest logs belong to.
- Show the first egg for each batch on the First egg card.
- Add a page or form to add and edit batches.

**To decide first:** are the batches kept apart, so that their eggs can be counted separately? If not, harvests can't be logged by batch.
