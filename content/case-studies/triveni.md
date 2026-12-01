---
title: Triveni — From AI-first study tools to teacher-led quizzes
role: Founder and Product Lead
---

# Triveni: from AI-first study tools to teacher-led quizzes

*Sunil Hanamshetty · Founder and Product Lead · May 2025 onward*

**The decision in one minute.** I founded Triveni in May 2025 for JEE, NEET, KCET and Class 11–12 students. Returning students disproportionately used quizzes, yet half of new users in my funnel review never started one: the path took six steps.

I moved AI Notes and flashcards out of the entry point, cut the path to two steps, and let teachers create and share tournaments after a student said:

> “Your content is good, but we would have done more of it if it came from our teachers.”

Mixpanel Day-1 quiz completion was 15% in an earlier period and 28% later; peak WAU was 259. Among registered first-time players, 370 of 744 completed another tournament within seven days. Nineteen of 32 creator accounts created content again on or after day 56. Across three offers, 22 customers paid Rs 7,744. Section 5 explains the evidence limits.

| 370 of 744 | 19 of 32 | Rs 7,744 | 6 steps to 2 |
| --- | --- | --- | --- |
| Registered first-time players who completed another tournament within 7 days | Active creator accounts with another content creation record on or after day 56 | Gross payments from 22 customers across three offers | Path to a first quiz |

## 1. The product and the user



Triveni began as a study app for students preparing for competitive exams. The current product covers school and entrance-exam practice such as Class 11 and 12, JEE, NEET, and KCET; later paid offers included KCET and Agri CET courses. The first version offered AI Notes and flashcards alongside quizzes.

I built an Agno pipeline to turn PDFs into notes and quiz questions, check outputs against accuracy rules with an LLM-as-judge, and regenerate outputs that failed.

We met students at colleges and onboarded them individually. They wanted relevant questions, immediate feedback, and a reason to practise again. A tournament gave them a clear unit of value: choose a topic, answer a set of questions, see the result, and explore another.

Interviews later showed that the source of those questions mattered. Students trusted practice from teachers they knew more than generic app content.


![Current Triveni quiz feed](/case-studies/triveni/quiz-feed.png)

*Current quiz feed; later product, not the May 2025 launch screen.*



We built Triveni as a three-person team. I owned the core product, engineering, and analytics, including student interviews, the funnel analysis, and the Agno pipeline. My co-founder owned marketing and acquisition. I made the call to move away from an AI-first entry point. My younger brother was the third team member and helped streamline the PDF-parsing ETL used to extract quiz content.

### Decision timeline

<table header-row="true">
<colgroup>
<col width="292" />
<col width="412" />
</colgroup>
<tr>
<td>
When
</td>
<td>
What happened
</td>
</tr>
<tr>
<td>
May 2025
</td>
<td>
Triveni launched with AI Notes, flashcards, and quizzes; we onboarded students in person at colleges.
</td>
</tr>
<tr>
<td>
Jul–Aug 2025
</td>
<td>
Referral codes recorded 22 referred users in July and 64 in August.
</td>
</tr>
<tr>
<td>
31 Jul–23 Aug 2025
</td>
<td>
I tested Rs 10 and Rs 20 tournament entry: nine recorded payments from six buyers, Rs 160 gross. We continued referral campaigns afterward.
</td>
</tr>
<tr>
<td>
Around Aug–Sep 2025
</td>
<td>
Student interviews and the early funnel review showed returning students disproportionately used quizzes, while half of new users in the reviewed funnel did not start one.
</td>
</tr>
<tr>
<td>
Around Aug–Sep 2025
</td>
<td>
I moved AI Notes and flashcards out of the entry point and cut the path to a first quiz from six steps to two.
</td>
</tr>
<tr>
<td>
Sep 2025
</td>
<td>
We began reaching out to teachers and shifting content supply toward teacher-created tournaments.
</td>
</tr>
<tr>
<td>
Nov 2025
</td>
<td>
We switched to a mobile-app experience.
</td>
</tr>
<tr>
<td>
Jan–Mar 2026
</td>
<td>
We continued reaching out to creators.
</td>
</tr>
<tr>
<td>
Early Mar 2026
</td>
<td>
We ran the KCET campaign and offered its course at Rs 399.
</td>
</tr>
<tr>
<td>
Late Mar 2026
</td>
<td>
We ran the Agri CET campaign and offered its course at Rs 599.
</td>
</tr>
<tr>
<td>
After May 2026
</td>
<td>
I made the web app an entry point and the mobile app the full experience, adding daily coins and a subscription for higher usage. No subscription purchases were recorded.
</td>
</tr>
</table>

## 2. What the data said

**Students who returned were disproportionately quizzing, while many new users never reached a quiz.** Interviews showed that some students liked AI Notes and flashcards, but liking a feature was different from building a habit.

In the cohort and funnel analysis I ran during the early product review, students returning two or three times a week were disproportionately doing quizzes. Half of users in the first-session funnel I inspected did not attempt one. The path from opening the app to starting a quiz had six steps, so I had a specific barrier to remove.

**Trust in the content source was the second signal.** One student said, “Your content is good, but we would have done more of it if it came from our teachers.” That changed the product question from how quickly we could generate study material to whether a familiar teacher could give students a reason to practise.

| Measure | Definition | Observed result |
| --- | --- | --- |
| Day-1 quiz-completion return | A unique Mixpanel user who completed at least one quiz tournament on Day 1 across mobile and web, under the saved report's settings. | 15% in an earlier period; 28% in a later period. |
| Peak WAU | Highest reported seven-day count of unique active users. | 259. |
| Creator activity | More than one recorded creation across contests or mini quizzes, after excluding six founder-managed accounts. | 32 reviewed accounts; 19 had another content creation record on or after day 56. |

## 3. The decision

**I made three linked changes: make quizzes the student-facing priority, shorten the route to one, and let teachers lead the content.**

I moved AI Notes and flashcards out of the student entry point. This was difficult because I had built the generation pipeline and some students valued those features. I kept the pipeline as a way to help produce material, while giving practice the prominent place in the student experience.

I cut the route to a first quiz from six steps to two. The first-session funnel showed a reach problem I could address directly. I then shifted content supply toward teachers: they could create a tournament, share it with a class or community, and invite students to practise under a familiar name.

That introduced a real cost: the loop now depended on teachers continuing to create.

| Option considered | What it meant | Why I chose differently |
| --- | --- | --- |
| Keep AI Notes as the entry point and only shorten onboarding | Preserve the original AI-first experience. | The repeat-use signal was in quizzes, so I wanted the shortest path to practice. |
| Improve AI-generated questions without involving teachers | Invest in content generation and quality checks alone. | Student feedback pointed to trust in the teacher as well as question quality. |
| Make teacher-led tournaments the core loop | Teachers create and share; students practise and explore. | This built on an existing teacher–student relationship, while making reliable teacher supply the main risk. |

These were product choices made from interviews and the behaviour available then.



## 4. The new loop

**Teacher creates and shares → student attempts and gets feedback → student explores more practice → teacher sees participation and creates again.**

Teachers brought an existing learning community. A student could arrive for one teacher's tournament, see related practice, and try another. The tournament page shows teacher attribution, a share action, a play action, related content, and visible attempt counts. I wanted the visible participation to give teachers a reason to make the next tournament.

The exploration step appears in recorded gameplay. Among identities whose first recorded tournament completion was between August 2025 and October 2026, 370 of 744 registered accounts completed another tournament within seven days; 232 tried one from a different creator.


![Current Triveni tournament page](/case-studies/triveni/tournament-page.png)

*Current tournament page: attribution, sharing, related content, attempt count, and play.*



| Identity type | First recorded completers | Another tournament within 7 days | Another creator's tournament within 7 days |
| --- | --- | --- | --- |
| Registered account | 744 | 370 (49.7%) | 232 (31.2%) |
| Guest ID | 1,123 | 41 (3.7%) | 23 (2.0%) |

*Another tournament within seven days includes same-day play.*

On the supply side, I reviewed **32 active creator accounts** with more than one recorded content creation across contests or mini quizzes after excluding six founder-managed accounts. **Nineteen of 32 (59.4%)** had another record on or after day 56 from their first recorded creation.

**Seven of 32 (21.9%)** had one specifically during days 56–62. The first measure allows gaps between creations; the second is exact-week activity.

![Creator activity by week](/case-studies/triveni/creator-activity.svg)

*Source: Supabase contests and mini_quizzes; 32 reviewed accounts after excluding six founder-managed accounts and 18 one-record experiments. Week 1 is 100% by construction.*

## 5. Results

The route to a first quiz fell from six steps to two. On the student side, 370 of 744 registered first-time players (49.7%) completed another tournament within seven days, and 232 (31.2%) tried a different creator's tournament. On the supply side, 19 of 32 creator accounts (59.4%) created content again on or after day 56.

Mixpanel showed Day-1 quiz completion at 15% in an earlier period and 28% in a later one, with peak WAU of 259. Revenue came to Rs 7,744 from 22 customers across three offers (Section 6).

> **What this evidence can and cannot show**
>
> 1. The D1 and WAU readings come from saved Mixpanel reports. The original cohort sizes, dates, Day 0 setting, identity rules, and event filters are unavailable, so I cannot calculate a matched lift or a six-week change.
> 2. The quiz path, content source, acquisition, and mobile/web mix changed close together. The observed D1 movement cannot be assigned to one feature.
> 3. Guest IDs were derived from IP address and browser information, so one person could appear as several guest identities. The guest/registered difference is partly a measurement question.
> 4. The 32-account creator cohort counts surviving content creation records across contests and mini quizzes after excluding six founder-managed accounts. It does not verify publication or continuous weekly activity.
> 5. The paid offers reached different audiences at different times. They establish purchases, not an optimal price or a statistically significant test.
> 6. Some early event exports were not kept. The database figures use the records that remain in Supabase and Razorpay; the appendix shows the exact queries.


## 6. Monetisation tests

**Students paid for participation and exam-preparation courses.** I tested Rs 10 or Rs 20 tournament entry from 31 July to 23 August 2025. In March 2026, I offered the KCET course at Rs 399 and then the Agri CET course at Rs 599. These were three sequential offers to different audiences, not a controlled price test.

| Offer | Observed sample | What I learned |
| --- | --- | --- |
| Rs 10/20 quiz or tournament entry, 31 Jul–23 Aug 2025 | Nine captured Razorpay payments from six buyer emails; Rs 160 gross. | A small group would pay to participate, giving me an initial willingness-to-pay signal before the course offers. |
| KCET course, Rs 399, early Mar 2026 | Ten buyers in my payment review; Rs 3,990 gross. | Willingness to pay extended beyond small entry fees to an exam-specific course, but this audience was different. |
| Agri CET course, Rs 599, late Mar 2026 | Six buyers in my payment review; Rs 3,594 gross. | A second exam-specific course found buyers; I would test whether that repeats with comparable cohorts before drawing a price conclusion. |

Across the three offers, Triveni earned **Rs 7,744 in gross revenue from 22 paying customers and 25 transactions**.

After May 2026, I made the web app an entry point and the mobile app the full experience. I added 100 free coins per day and a subscription for higher daily coin usage; the tournament in the screenshot cost 20 coins. No one bought a subscription at the low traffic we had afterward, so Rs 7,744 covers all recorded revenue from these offers.

## 7. What I would test next

**Test a signup prompt after a guest's first result, starting with better identity tracking.** Guests were 1,123 of 1,867 first-time recorded tournament completers, about 60%. Only 41 guest IDs (3.7%) showed another tournament within seven days. Some of the gap may reflect fragmented guest IDs, and some may be real drop-off.

First, I would assign a stable anonymous ID stored on the device, so a returning guest can be recognized without requiring signup. Then I would randomly show half of eligible guests a one-tap phone signup prompt on the result screen: “Save your score and get your next tournament.” The other half would see the current result screen.

The success metric would be the share of guests completing a second tournament within seven days, measured on the stable ID. The guardrail would be exits from the result screen without a next action. I would ship only if second-tournament completion improves and exits do not rise materially. More signups alone would not establish a stronger practice habit.

Across August 2025–October 2026, the 1,123 first-time guest IDs average about 75 per month; recent months recorded no guest IDs, so I would verify guest tracking before projecting test length. At the historical pace, a 50/50 test would take roughly 16 months to detect a doubling of second-tournament completion. I would ship the stable ID first, then measure real guest volume and return for four weeks.

If return is far above 3.7%, the gap was largely measurement. If it stays low and traffic is sufficient, I would run the prompt for 12 weeks as a directional read; otherwise, I would first raise guest traffic through teacher shares.

A second, smaller teacher-side test would send a participation update three days after a first tournament, showing its actual attempt count and inviting the creator to make the next one. I would measure the share of new creators who make a second creation in week 2.

## 8. What I would do differently

**Save measurement definitions as decisions are made.** I would preserve Mixpanel report settings, cohort dates and counts, Day 0 event, platform filters, and the original feature-use export.

**Instrument shares end to end.** I would record share, open, first attempt, repeat attempt, and signup with a stable link ID, because referral codes captured only part of the teacher sharing flow.

**Measure dependable content supply.** I would track exact-week repeat creation and student return by teacher, separately from creators who reappear after long gaps.

## Appendix: SQL and query outputs

These queries reproduce recorded tournament exploration, creator supply, and referral-code measures. Query B includes six excluded founder-managed account IDs, without names or personal annotations, so the 32-account denominator can be reproduced. Timestamp-without-time-zone columns are treated as UTC. Query C reports referral months in Asia/Kolkata and converts referral instants to UTC when comparing them with tournament completion timestamps.

### A. Tournament exploration after a first recorded completion

**Output:** `registered_first_players = 744`; `tried_another_within_7d = 370`; `tried_different_creator_within_7d = 232`. This query covers registered accounts only and measures tournament behaviour, not app D1.

```sql
WITH plays AS (
  SELECT user_id, contest_id, created_at AS played_at
  FROM public.contest_scores
  WHERE user_id IS NOT NULL AND contest_id IS NOT NULL
), first_play AS (
  SELECT DISTINCT ON (user_id)
         user_id, contest_id AS first_contest_id, played_at AS first_at
  FROM plays
  ORDER BY user_id, played_at, contest_id
)
SELECT COUNT(*) AS registered_first_players,
       COUNT(*) FILTER (WHERE EXISTS (
         SELECT 1 FROM plays p
         WHERE p.user_id = f.user_id
           AND p.played_at > f.first_at
           AND p.played_at <= f.first_at + interval '7 days'
           AND p.contest_id <> f.first_contest_id
       )) AS tried_another_within_7d,
       COUNT(*) FILTER (WHERE EXISTS (
         SELECT 1 FROM plays p
         JOIN public.contests next_c ON next_c.id = p.contest_id
         WHERE p.user_id = f.user_id
           AND p.played_at > f.first_at
           AND p.played_at <= f.first_at + interval '7 days'
           AND p.contest_id <> f.first_contest_id
           AND first_c.created_by IS NOT NULL
           AND next_c.created_by IS NOT NULL
           AND next_c.created_by <> first_c.created_by
       )) AS tried_different_creator_within_7d
FROM first_play f
LEFT JOIN public.contests first_c ON first_c.id = f.first_contest_id
WHERE f.first_at >= timestamp '2025-08-01'
  AND f.first_at < timestamp '2026-11-01'
  AND f.first_at < (now() AT TIME ZONE 'UTC') - interval '7 days';
```

### B. Creator content after eight weeks

**Result:** 32 reviewed creator accounts; 19 had a content creation record on or after day 56, and seven had one in days 56–62. Six excluded founder-managed account IDs are included solely to reproduce this cohort. No names, emails, or personal annotations are included. For this analysis, I treat contests.created_at (timestamp without time zone) as a UTC wall time, so created_at::date gives its UTC calendar day. mini_quizzes.created_at is timestamp with time zone, so (created_at AT TIME ZONE 'UTC')::date first converts the instant to UTC. The expressions differ because the column types differ; both produce UTC calendar dates.

```sql
WITH excluded_accounts(creator_id) AS (
  VALUES
    ('f09691e9-39c1-49d0-977c-eb13d511df9e'::uuid),
    ('1d0cf4c3-5f5b-4d9e-9683-d1e54c810256'::uuid),
    ('8f8c2362-f8ae-4507-886d-1a5c283d8ed8'::uuid),
    ('aec0aa86-5e89-4019-ae6a-975167edc2e9'::uuid),
    ('860450e8-86c6-4f4f-b9d6-e3b602eba832'::uuid),
    ('d0689ed9-8ba7-44db-918f-469a43395f43'::uuid)
), content_events AS (
  SELECT created_by AS creator_id,
         created_at::date AS content_day
  FROM public.contests
  WHERE created_by IS NOT NULL
  UNION ALL
  SELECT created_by AS creator_id,
         (created_at AT TIME ZONE 'UTC')::date AS content_day
  FROM public.mini_quizzes
  WHERE created_by IS NOT NULL
), active_creators AS (
  SELECT e.creator_id,
         MIN(e.content_day) AS first_content_day
  FROM content_events e
  WHERE NOT EXISTS (
    SELECT 1 FROM excluded_accounts x
    WHERE x.creator_id = e.creator_id
  )
  GROUP BY e.creator_id
  HAVING COUNT(*) > 1
)
SELECT COUNT(*) AS active_creator_accounts,
       COUNT(*) FILTER (WHERE EXISTS (
         SELECT 1 FROM content_events e
         WHERE e.creator_id = a.creator_id
           AND e.content_day >= a.first_content_day + 56
       )) AS creators_with_content_after_eight_weeks,
       COUNT(*) FILTER (WHERE EXISTS (
         SELECT 1 FROM content_events e
         WHERE e.creator_id = a.creator_id
           AND e.content_day >= a.first_content_day + 56
           AND e.content_day < a.first_content_day + 63
       )) AS creators_with_content_in_week_9
FROM active_creators a;
```

**Output:** `active_creator_accounts = 32`; `creators_with_content_after_eight_weeks = 19`; `creators_with_content_in_week_9 = 7`.

### C. Referral-code relationships that led to tournament play

**Output:** July 2025: 22 recorded referred users, four later tournament completers. August 2025: 64 recorded referred users, six later completers. These 86 referral-code relationships are only a captured subset of teacher sharing.

```sql
SELECT date_trunc('month', r.created_at AT TIME ZONE 'Asia/Kolkata')::date
         AS referral_month,
       COUNT(DISTINCT r.referred_id) AS recorded_referred_users,
       COUNT(DISTINCT r.referred_id) FILTER (WHERE EXISTS (
         SELECT 1 FROM public.contest_scores s
         WHERE s.user_id = r.referred_id
           AND s.created_at >= (r.created_at AT TIME ZONE 'UTC')
       )) AS later_tournament_completers
FROM public.referrals r
GROUP BY 1 ORDER BY 1;
```

