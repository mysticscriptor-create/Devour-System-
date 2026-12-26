# Test Record 01 — Jed Herne: How to Structure a Fantasy Scene (6 Steps)

- **Title:** How to Structure a Fantasy Scene (6 Steps)
- **Creator / Channel:** Jed Herne *(title and channel verified via YouTube oEmbed)*
- **URL:** https://www.youtube.com/watch?v=3XxhIGd5R4o
- **Duration:** ~`21:00` *(verified by transcript span `00:00–21:00`, video token ratio `127,165 / 100.9 ≈ 21:00`, and official chapter sequence ending after `17:16`; an earlier web-search snippet inaccurately reported `18:40`)*
- **Method Used:** Gemini Interactions API (`@google/genai` `2.32.0`), `model: "gemini-helium"`, `{ type: "video", uri, resolution: "low", processing: "static" }`, `store: false`, `stream: true`
- **Result:** **Success** (on single retry after one transient `service_unavailable` spike)
- **Transcript Type:** **AI-generated transcription** *(NOT an original YouTube caption track)*
- **Timestamps Included:** Yes (`53` timestamp tokens from `00:00` to `20:39`)
- **Speaker Distinction:** Yes — identified host **Jed Herne** and brief testimonial speaker **Josiah Vandenberg** at `[12:57]`
- **Completeness:** Appears complete (`00:00–21:00`, `4,646` words, `26,846` chars, `0` duplicate paragraph prefixes, closes cleanly on video outro)
- **Performance & Token Usage:** `96.74s` elapsed (`77.98s` to first text); `138,378` total tokens (`127,165` video + `5,140` text input, `5,955` text output, `118` thought)

## Timestamp Accuracy Check (vs. Official YouTube Chapters)

| Official Chapter | Gemini Transcript Timestamp | Offset |
|---|---|---|
| Goal (`00:35`) | `[00:35]` | `0s` |
| Conflict (`05:30`) | `[05:34]` | `+4s` |
| Disaster (`08:19`) | `[08:19]` | `0s` |
| Reaction (`13:33`) | `[13:33]` | `0s` |
| Dilemma (`16:07`) | `[16:07]` | `0s` |
| Decision (`17:16`) | `[17:16]` | `0s` |

## Short Attributed Excerpt (with Timestamp)

> `[00:35]` "And the first step is to define your character's goal. Defining the goal is very simple: you simply write down, 'What does your character want?'"  
> `[08:19]` "And this leads into the third piece of structuring your scene, which is the disaster. So, the disaster is where something goes wrong."

*(Attributed to Jed Herne. Full verbatim transcript was intentionally NOT committed.)*

## Paraphrased Observations
- Uses a *Harry Potter and the Philosopher's Stone* ("Through the Trapdoor") walkthrough in a Notion template to demonstrate all six steps end to end.
- Explains pacing control by modulating disaster intensity and placing chapter breaks right after the disaster in opening chapters to sustain reader pull (citing his own space-fantasy novel).
- Notes that the six-step scene loop works fractally inside both micro-beats and full sequences.

## Errors / Limitations Encountered
- Earlier default (`agentic`) attempts timed out in `processing_call` (180s stream / 240s non-stream).
- First `processing: "static"` attempt streamed `20,287` chars before hitting a local 180s timeout.
- Next `processing: "static"` attempt returned transient `service_unavailable` at `65.63s`.
- Single retry completed cleanly in `96.74s`.
