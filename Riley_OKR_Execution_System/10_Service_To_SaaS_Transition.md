# 10 Service → SaaS Transition

The transition only starts after Phase 2 is real. If you are reading this
during Week 1, you are too early — go back to
[00 First 7 Days](/okr/00-first-7-days).

## Prerequisites Before Touching SaaS

All four must be true:

1. ≥ 3 paying shops on the same 5 workflows.
2. ≥ 3 saved-revenue stories with dollar numbers.
3. Written SOPs for every onboarding step (one doc per workflow).
4. Average onboarding ≤ 5 days, **without** you re-explaining the same
   thing twice.

If any of these is false, stay in Phase 2. Going to SaaS too early kills
the business — you ship a half-product with no proof and pilots churn.

## The 5 Workflows (the future product surface)

These are the things you currently do by hand. SaaS = each becomes
self-serve.

| # | Workflow | Manual Today | Self-Serve Goal |
|---|---|---|---|
| 1 | Missed-call SMS template + rules | You edit Twilio / GHL configs | Owner edits in a 1-page UI |
| 2 | Web/LSA/Yelp speed-to-lead | You wire Zapier per shop | Owner connects sources via OAuth |
| 3 | Estimate follow-up sequence (Day 1/3/5/10) | You pull from Jobber/HCP, build per shop | Native Jobber/HCP integration runs it |
| 4 | Weekly leak report | You write 5 lines per shop on Friday | Auto-generated dashboard email |
| 5 | Compliance (10DLC, opt-in, opt-out) | You set up per shop | Built-in flow during signup |

## Mapping: Manual Step → SaaS Step

For each workflow, write a one-line "manual → self-serve" plan. Example:

> **Missed-call SMS template + rules**
> Manual: I edit each shop's GHL workflow + 4 templates by hand.
> Self-serve: Owner picks from 6 prewritten template families + sets
> business hours in a 1-page UI. Defaults work for 80% of shops.

Repeat for all 5. Ship the **two slowest** first.

## Onboarding Compression Targets

| Phase | Manual Hours Per Shop | Calendar Days |
|---|---|---|
| Phase 2 baseline | 6–10 hours | 3–5 days |
| Phase 3 mid | 3–5 hours | 1–2 days |
| SaaS ready | < 1 hour | Same day |

Time the next 3 onboardings to the minute. Cut the slowest step every
onboarding.

## Pricing Evolution

| Stage | Setup | Monthly | Touch Level |
|---|---|---|---|
| Phase 2 done-for-you | $497–$997 | $199–$499 | High touch |
| Phase 3 hybrid | $297 | $149–$349 | Self-serve config + 1 onboarding call |
| SaaS-only | $0 | $99–$249 | Self-serve via Loom + intercom |

Keep a high-touch tier alive even in SaaS — it funds the next 10x.

## What Stays A Service (never SaaS)

- The first 14-day "saved revenue" story per shop.
- Custom integrations beyond Jobber / HCP / GHL.
- Multi-location enterprise installs.
- Carrier-specific 10DLC rep registration if it gets messy.

Trying to self-serve any of these wastes 6 months for < 10% of revenue.

## Transition Decision Tree (end of Day 90)

```
Onboarding < 1 day AND pilots activating without you?
    -> Start SaaS-first cutover.
       Self-serve signup in 30 days. Keep high-touch tier.

Onboarding still 3+ days OR pilots need handholding?
    -> Stay service-first.
       Hire part-time ops. Ship 1 self-serve workflow per month.

MRR < $2,000 by Day 90?
    -> Re-read 07 Focus Filter.
       Likely fix: tighter ICP or different trade. Not "go SaaS faster."
```

## What Not To Do Mid-Transition

- Do not raise money before MRR > $5,000.
- Do not redesign the product weekly.
- Do not promise enterprise customers a roadmap.
- Do not switch off the done-for-you tier until SaaS-only revenue covers
  fixed costs.

## Single Question To Ask Every Week

> "Is the slowest part of onboarding still the same thing this week as
> last week?"

If yes → that is the next thing to ship.

If no → you are progressing. Update the
[Dashboard](/okr/11-execution-dashboard).
