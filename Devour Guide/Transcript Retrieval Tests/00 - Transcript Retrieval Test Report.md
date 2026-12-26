# Devour System — YouTube Transcript Retrieval Test Report

**Test Date:** December 26, 2026  
**Scope:** Testing phase only — **3 representative videos** from `Devour Guide/Devour System - Writing Research Notes.md`. No full research batch retrieval was started, no existing writing guides or story/canon files were modified, and no permanent scripts or dependencies were installed.  
**Important Distinction:** Every transcript retrieved in this test is an **AI-generated transcription** produced by Gemini listening directly to the YouTube video input — **not** an original creator-uploaded or auto-generated YouTube caption track.

---

## 1. Environment Capabilities

| Capability | Status in This Environment | Notes |
|---|---|---|
| Command execution | Available | Linux container, 4 vCPU, 4.0 GiB RAM (3.3 GiB available), 189 GiB free on `/tmp` |
| Node.js | Available (`v22.24.0`) | `@google/genai` `2.32.0` already installed in the workspace |
| Python | Available (`3.11.2`) | `youtube_transcript_api`, `yt_dlp`, `whisper`, `faster_whisper`, `playwright` Python packages **not** installed |
| Preinstalled CLI tools | Partial | `ffmpeg`, `ffprobe`, and `playwright-cli` present; `yt-dlp`, `whisper`, `chromium`, `google-chrome` not in PATH |
| Outbound network | Available | YouTube returns `HTTP/2 200`; official YouTube **oEmbed** works and confirms exact title and channel name |
| Direct YouTube watch HTML | **Bot-gated** | Unauthenticated `urllib` fetch returns login/bot gate (`Sign in to confirm` / `LOGIN_REQUIRED`); no `captionTracks` or `lengthSeconds` exposed |
| Gemini API & native video input | **Available & Working** | `GEMINI_API_KEY` is pre-configured (`SET`, value never inspected/printed); `ai.models.list()` returned 61 Gemini models including `gemini-helium`, `gemini-4-helium`, `gemini-3.5-flash`, `gemini-3.8-flash`, `gemini-3.5-transcribe`, and `gemini-2.5-flash` |
| Third-party API keys | **Not configured** | `GOOGLE_API_KEY`, `TRANSCRIPT_API_KEY`, `TRANSCRIPTAPI_KEY`, `SUPADATA_API_KEY` are all `UNSET` |

*Note on billing/tier:* `GEMINI_API_KEY` is pre-configured by the host environment; its exact billing tier (free-tier vs. billed quota) cannot be read from inside the container. Exact token usage per video is recorded below so quota/cost limits can be checked before running a full batch.

---

## 2. Representative Videos Tested

All three videos were selected directly from `Devour Guide/Devour System - Writing Research Notes.md`, prioritizing distinct creators from the requested list, different runtimes, and a multi-speaker podcast format. Titles and channels were verified via YouTube oEmbed.

| # | Title | Creator / Channel | URL | Duration | Selection Role |
|---|---|---|---|---|---|
| 1 | How to Structure a Fantasy Scene (6 Steps) | Jed Herne | https://www.youtube.com/watch?v=3XxhIGd5R4o | ~21:00 (verified via transcript + video token ratio; earlier search snippet listed `18:40`) | Shorter video (solo tutorial + brief testimonial clip) |
| 2 | How I Reached Rising Stars on Royal Road Writing LitRPG | Paul Todkill | https://www.youtube.com/watch?v=1iSg5loXfxc | ~46:46 (matches `00:00–46:45` in output & search metadata) | Longer video (deep-dive solo guide) |
| 3 | How to Write a Strong First Chapter \| WebNovel Male-Lead Podcast EP.01 | WebNovel | https://www.youtube.com/watch?v=D7KfUm_xzl8 | ~28:14–28:16 (matches output & video token ratio; earlier search snippet listed `~35 min`) | Different creator / multi-speaker podcast (Roy & JJ) |

### Test Record Files
- [[01 - Jed Herne - How to Structure a Fantasy Scene (6 Steps)]]
- [[02 - Paul Todkill - How I Reached Rising Stars on Royal Road Writing LitRPG]]
- [[03 - WebNovel - How to Write a Strong First Chapter EP01]]

*(Only short attributed excerpts with timestamps and paraphrased observations are stored in those records — full verbatim copyrighted transcripts were deleted from `/tmp` after verification.)*

---

## 3. Comparison Table

| Method | Tested? | Result | Transcript type | Credentials / cost | Limitations |
|---|---|---|---|---|---|
| **Gemini direct YouTube URL (`gemini-helium`, Interactions API, `processing: "static"`, `resolution: "low"`, `stream: true`)** | **Yes** | **3 / 3 SUCCEEDED** (with accurate timestamps, full coverage, speaker labels, zero looping) | **AI-generated transcription** (NOT native YouTube caption) | Uses pre-configured `GEMINI_API_KEY`; billing tier not visible from container (token usage logged below) | Default `agentic` mode hangs on long videos; transient `service_unavailable` spike occurred once; minor phonetic slips possible; 61–191s per video; `634,315` tokens for 3 videos (~101 video tokens/sec at `resolution: "low"`) |
| Gemini direct YouTube URL (`gemini-helium`, default/`agentic` mode) | Yes (Video 1 only) | **Failed (timeout)** | N/A | Same `GEMINI_API_KEY` | Entered internal `processing_call` step and timed out at 180s (streaming) and 240s (non-streaming) with zero transcript output |
| Raw YouTube watch-page HTML scrape (`urllib`) | Prior check only | **Blocked (bot gate)** | N/A | None | Returns login/bot verification (`LOGIN_REQUIRED`); exposes no `captionTracks` or `lengthSeconds` |
| Method A — `yt-dlp` (subtitles only) | **Not tested** (stopped per Phase 2 success rule) | Not evaluated | Native / auto YouTube captions (if accessible) | Free / none | Not preinstalled; likely subject to same YouTube cloud-IP bot gate observed on raw watch HTML |
| Method B — `youtube-transcript-api` | **Not tested** (stopped per Phase 2 success rule) | Not evaluated | Native / auto YouTube captions (if accessible) | Free / none | Not preinstalled; likely subject to cloud-IP bot gate |
| Method C — YouTube built-in transcript UI (browser / `playwright-cli`) | **Not tested** (stopped per Phase 2 success rule) | Not evaluated | Native / auto YouTube captions (if accessible) | Free / none | Stopped after Phase 2 succeeded on all 3; YouTube may require login/CAPTCHA from headless cloud IPs |
| Method D — TranscriptAPI | **Not tested** (stopped per Phase 2 success rule) | Not evaluated | Native / hosted structured captions | **Requires API key** (`TRANSCRIPT_API_KEY` / `TRANSCRIPTAPI_KEY` unset; paid credits) | Not authorized or configured in this environment |
| Method E — Supadata | **Not tested** (stopped per Phase 2 success rule) | Not evaluated | Native caption mode (or billable AI fallback) | **Requires API key** (`SUPADATA_API_KEY` unset; credit-based) | Not authorized or configured in this environment |
| Method F — Audio extraction + Whisper | **Not tested** (stopped per Phase 2 success rule) | Not evaluated | Local AI speech-to-text | Free software; high CPU/time | `ffmpeg`/`ffprobe` present, `whisper` not installed; still requires an accessible audio source without bypassing YouTube restrictions |

*Per testing instructions, once Gemini direct YouTube URL input succeeded reliably on all 3 representative videos, alternative retrieval testing (Methods A–F) was stopped immediately.*

---

## 4. Exact Errors & Issues Encountered During Testing

1. **SDK import path error (local script setup, resolved):** Importing `/app/applet/node_modules/@google/genai/dist/index.mjs` directly bypassed Node conditional exports and threw:  
   `Error: An API Key must be set when running in an unspecified environment. ... Make sure your code imports either '@google/genai/web' or '@google/genai/node' instead of '@google/genai'.`  
   **Fix:** Imported `dist/node/index.mjs` directly in the temporary script.
2. **Default `gemini-helium` mode timeout (Video 1, non-streaming, 240s limit):** Exited with timeout code `124` before returning output.
3. **Default `gemini-helium` mode timeout (Video 1, streaming, 180s limit):** Emitted `interaction.created` and `interaction.status_update` (`in_progress`) at `8.89s`, entered `step.start` with `type: "processing_call"` (default agentic video inspection), and timed out (`EXIT=124`) at 180s with `0` characters of transcript text.
4. **First `processing: "static"` run cut off by 180s timeout (Video 1):** Started streaming real transcript text at `116.1s` and had reached `20,287` characters by `153.2s` when the local `timeout 180` terminated the run before completion.  
   **Fix:** Switched to incremental chunk flushing and raised client timeout (`360–480s`).
5. **Transient high-demand service error (Video 1, `processing: "static"`):** Returned at `65.63s`:  
   `{"error":{"message":"gemini-helium is currently experiencing high demand, spikes in demand are usually temporary. Please try again later.","code":"service_unavailable"},"event_type":"error"}`  
   **Resolution:** Single retry succeeded in `96.74s` with `status: "completed"`.
6. **Raw YouTube HTML bot gate (prior container check):** Unauthenticated watch-page fetch hit `Sign in to confirm` / `LOGIN_REQUIRED` with `has_captionTracks: False` and `lengthSeconds: None`.
7. **Observed transcript quality limitation (minor):** In Video 3 at `[00:36]`, one word in a quoted opening line had a slight phonetic slip (`"Sunny as"` instead of `"Sunny was"`). One brief phrase was explicitly marked `[Inaudible: coffee]` rather than fabricated.
8. **Shell minor note:** First env-check used bash indirect expansion `${!v}` under `/usr/bin/sh` (`Bad substitution`); re-ran via Node.js successfully (boolean presence only).

---

## 5. Most Reliable Configuration & Measured Performance

### Working Configuration
- **SDK:** `@google/genai` `2.32.0` (Node entry point)
- **Method:** `ai.interactions.create(...)` with `store: false`, `stream: true`
- **Model:** `gemini-helium`
- **Video input block:** `{ type: "video", uri: "https://www.youtube.com/watch?v=<ID>", resolution: "low", processing: "static" }`
- **Request rule:** Exactly **1 YouTube URL per request**, run sequentially with incremental saving and a 420–480s timeout.

### Measured Results (3 / 3 Completed)

| Video | Runtime | Elapsed | First Text | Words | Chars | Input Video Tokens | Input Text Tokens | Output Tokens | Thought Tokens | Total Tokens | Timestamp Verification |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| V1: Jed Herne | ~21:00 | 96.74s | 77.98s | 4,646 | 26,846 | 127,165 | 5,140 | 5,955 | 118 | 138,378 | **0–4s error** across all 6 official chapters |
| V2: Paul Todkill | ~46:46 | 191.05s | 84.27s | 10,351 | 55,708 | 283,313 | 11,324 | 13,734 | 350 | 308,721 | **0–3s error** across 11 checked official chapters |
| V3: WebNovel EP.01 | ~28:14 | 61.18s | 38.07s | 5,465 | 30,450 | 171,194 | 6,882 | 7,277 | 1,863 | 187,216 | Caught both **Roy** and **JJ**; spans full video |
| **Total (3 videos)** | **~96 min** | **349s (~5.8 min)** | — | **20,462** | **113,004** | **581,672** | **23,346** | **26,966** | **2,331** | **634,315** | Video rate: **~100.9–101.0 tokens/sec** |

*(No repetition loops detected: `dup_prefix80 = 0` across all three outputs. Independent cross-check: `video_tokens / 100.95` predicted ~`21:00` for V1, ~`46:46` for V2, and ~`28:16` for V3 — matching Gemini's reported end times.)*

---

## 6. Recommended Primary Method for Full Retrieval

**Use Gemini direct YouTube URL input via the Interactions API (`gemini-helium`, `processing: "static"`, `resolution: "low"`, `store: false`, `stream: true`)**, processing **one video URL per request, sequentially**, saving outputs locally as they complete, with **420–600s timeouts** and **one bounded retry with backoff** for transient `service_unavailable` errors.

Always label resulting notes as **AI-generated transcriptions** rather than native YouTube captions, and avoid committing full verbatim copyrighted transcripts into the repository (store structured notes, verified quotes with timestamps, and extracted craft lessons instead).

---

## 7. Recommended Fallback

If a specific video fails under `gemini-helium` (e.g., repeated `service_unavailable`, age/region/embedding restriction, or private video):
1. **First fallback:** Try another available Gemini video-capable model from the same API (e.g., `gemini-3.5-flash`, `gemini-3.8-flash`, or `gemini-2.5-flash`) with the exact same `processing: "static"` + `resolution: "low"` configuration before introducing external tools.
2. **Second fallback (only if Gemini cannot access the video at all):** Test `yt-dlp` subtitle-only retrieval or `playwright-cli` YouTube transcript UI (both untested here due to Phase 2 success). Expect possible cloud-IP bot-gate blocks.
3. **Paid third-party API fallback (only if explicitly approved):** TranscriptAPI or Supadata (both require new external API keys and credits).

---

## 8. Credentials, Accounts, Costs & Approvals Needed

- **Already available:** `GEMINI_API_KEY` is already configured in this environment — **no new account, OAuth login, or third-party key is needed** to run Gemini direct YouTube URL retrieval.
- **What still needs user confirmation before a full batch:**
  1. **Quota / billing tier approval:** This 3-video test consumed **`634,315` total tokens** (`~101 video tokens/sec` + `~4–11k` text input + `~6–14k` output per video). For ~30 remaining research videos (if average length is ~25–30 minutes), expect roughly **~5–7 million total tokens**. Confirm your AI Studio / Gemini API free-tier or budget allowance supports that volume.
  2. **Storage format approval:** Confirm you want **paraphrased research notes + short timestamped attributed quotes** committed to GitHub (recommended to avoid committing full copyrighted verbatim transcripts).
  3. **Batch pacing:** Processing sequentially at ~1–3.5 minutes per video means ~30 videos will take ~45–90 minutes of sequential runs — best split into small batches by creator (e.g., 3–5 videos per batch) to stay resilient against transient `service_unavailable` spikes.

---

## 9. Clear Recommendation for Next Phase

**Proceed with Gemini direct YouTube URL retrieval in small, creator-grouped batches** (3–5 videos at a time, starting with the highest-value gaps such as *WebNovel Writing Room EP.02–04*, *D. R. R. Hatch*, and *Seth Ring*), **only after** you confirm:
1. You are comfortable with the estimated token volume on your Gemini API quota/billing tier, and
2. The output should be **structured, timestamp-verified research notes + short attributed quotes** saved into `Devour Guide/` (rather than committing full verbatim transcripts).

**Status:** Testing phase complete. Waiting for your approval before retrieving any additional videos.
