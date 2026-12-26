# Test Record 02 — Paul Todkill: How I Reached Rising Stars on Royal Road Writing LitRPG

- **Title:** How I Reached Rising Stars on Royal Road Writing LitRPG
- **Creator / Channel:** Paul Todkill *(title and channel verified via YouTube oEmbed)*
- **URL:** https://www.youtube.com/watch?v=1iSg5loXfxc
- **Duration:** ~`46:46` *(verified via search metadata, transcript span `00:00–46:45`, and video token ratio `283,313 / 100.97 ≈ 46:46`)*
- **Method Used:** Gemini Interactions API (`@google/genai` `2.32.0`), `model: "gemini-helium"`, `{ type: "video", uri, resolution: "low", processing: "static" }`, `store: false`, `stream: true`
- **Result:** **Success** (first attempt)
- **Transcript Type:** **AI-generated transcription** *(NOT an original YouTube caption track)*
- **Timestamps Included:** Yes (`72` timestamp tokens from `00:00` to `46:03`)
- **Speaker Distinction:** Yes — single speaker correctly labeled **Paul Todkill** throughout
- **Completeness:** Appears complete (`00:00–46:45`, `10,351` words, `55,708` chars, `0` duplicate paragraph prefixes, closes cleanly on sign-off)
- **Performance & Token Usage:** `191.05s` elapsed (`84.27s` to first text); `308,721` total tokens (`283,313` video + `11,324` text input, `13,734` text output, `350` thought)

## Timestamp Accuracy Check (vs. Official YouTube Chapters)

| Official Chapter | Gemini Transcript Timestamp | Offset |
|---|---|---|
| Download Free Guide / checklist (`02:53`) | `[02:53]` | `0s` |
| What is Rising Stars? (`03:20`) | `[03:18]` | `-2s` |
| Pillar 2: Title (`10:22`) | `[10:20]` | `-2s` |
| The AI Art Discussion (`14:45`) | `[14:43]` | `-2s` |
| Pillar 4: Blurb (`15:58`) | `[15:58]` | `0s` |
| Pillar 5: Pacing (`20:11`) | `[20:11]` | `0s` |
| Chapter Length (`26:20`) | `[26:18]` | `-2s` |
| Posting Chapters (`27:27`) | `[27:27]` | `0s` |
| Purchasing Ads (`37:19`) | `[37:19]` | `0s` |
| Stubbing & Amazon (`42:15`) | `[42:16]` | `+1s` |
| TLDR / Wrap-up (`44:55`) | `[44:52]` | `-3s` |

## Short Attributed Excerpt (with Timestamp)

> `[26:18]` "Because when we're talking about chapters, people always say, 'How long should my chapters be?' Probably between 2,000 and 2,500 words, with the absolute lowest end being around 1,500."

*(Attributed to Paul Todkill. Full verbatim transcript was intentionally NOT committed.)*

## Paraphrased Observations
- Frames Royal Road launch performance around five pre-marketing pillars (concept, title, cover, blurb, pacing) before layering on launch execution (backlog, posting cadence, shoutout swaps, ads).
- Gives concrete early-chapter retention targets (strong drop-off tolerance in the first chapter, tighter retention expectations from chapters 1–5 and chapter 6 onward).
- Notes that he personally views his working title as his biggest launch mistake and later replaced his initial cover art; also covers Patreon monetization and eventual Amazon migration/stubbing (Royal Road-specific, distinct from exclusive WebNovel publishing).

## Errors / Limitations Encountered
- No errors; completed cleanly on the first run.
- Because the video is ~47 minutes long, it consumed `308,721` tokens and took just over 3 minutes — full-batch runs should monitor token budgets and use `>= 420s` timeouts for 45–60+ minute videos.
