# Riley OKR Execution System — Source Files

Source-of-truth Markdown for the **CardSnap** execution OS
([getcardsnap.com](https://getcardsnap.com)).

## The One-Paragraph Idea

**CardSnap** helps collectors answer *should I grade this card?* before paying
PSA fees. Text-based analysis shows raw vs PSA 9 vs PSA 10 economics, fees,
and a grade-or-skip verdict. Free: 5 analyses. Pro: $9.99/mo or $99/yr.

Growth: SEO (grading ROI intent) + r/sportscards community replies + daily UGC
shorts + LinkedIn. North star: paid signups and MRR.

## File Map

| File | What It Is |
|---|---|
| `00_First_7_Days.md` | Day-by-day plan for Week 1 |
| `01_Master_North_Star.md` | The single 12-month target |
| `02_90_Day_Execution_Plan.md` | Three phases, three exit gates |
| `03_Weekly_Execution_System.md` | Sunday setup + Friday review cadence |
| `04_Daily_Action_System.md` | The 2-hour daily block, in order |
| `05_Phase_By_Phase_Playbook.md` | Validate → Growth Scale → Expand |
| `06_Business_Opportunity_Analysis.md` | TAM, ICP, competition, pricing |
| `07_Focus_Filter.md` | The 5-question test for new ideas |
| `08_Sales_Customer_Interview_Playbook.md` | Reddit replies + collector discovery |
| `09_Content_Traction_System.md` | SEO, UGC, LinkedIn from quotes |
| `10_Service_To_SaaS_Transition.md` | Scale what works (CardSnap is already SaaS) |
| `11_Execution_Dashboard.md` | Weekly scorecard + anchor metrics |
| `12_Source_Insights_From_Riley_Sessions.md` | Why CardSnap, why this wedge |
| `13_Opus_Validation_Amendments.md` | Opus stress-test changes (May 2026) |

## How This Relates To The Site

- Published pages live in `pages/okr/*.mdx` (Nextra).
- Edit the `.mdx` file for site changes, then mirror here if you maintain
  both (or edit here and copy to `.mdx`).
- Internal links use site routes like `/okr/11-execution-dashboard`.

## CardSnap Repo Reference

Product code and growth scripts live at `/Users/openclaw/projects/cardsnap`:

- `npm run growth:intel` — daily SEO/UGC opportunity board
- `npm run ugc:daily` — full UGC pack (intel + TTS + Remotion MP4s)

## Kill Rule

Portfolio: MRR < **$200 by Day 60** → rethink monthly tier before scaling.
