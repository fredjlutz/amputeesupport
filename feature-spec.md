# Feature Specification

> What to build, in what order, and why. Evidence-referenced throughout.

---

## MVP — Phase 1 (Months 1–6)

Validate the core daily loop and the journey section. Everything must work offline.

### 1. Journey Section (peer storytelling)
The app's most distinctive feature. Real amputees tell their story across nine moments from pre-amputation to years later. Three formats: video, voice memo, written piece. The app curates and sequences — it does not instruct or interpret. See `content-strategy.md` for full specification.

**Why:** Neuroscience (Princeton fMRI research): hearing a story synchronises brain activity between storyteller and listener in a way that clinical information does not. Stories bypass defensiveness and are retained longer than facts.

### 2. Daily Self-Monitoring Loop
Three micro-interactions, each under 60 seconds. Opens the app habit.

- **Socket comfort score** — 0–10 slider, one tap
- **Skin photo check** — prompted visual inspection checklist (redness, breakdown, swelling, wound state) with optional photo logging. Not AI-powered. User compares photos over days.
- **Pain diary** — separate logging for phantom limb pain (PLP) and residual limb pain (RLP), with intensity scale and optional free-text note

**Why:** Skin problems affect 74% of amputees; socket fit is the #1 rehabilitation factor (48% of amputees, 66% of clinicians). Self-monitoring improves adherence and enables early intervention before clinical escalation is needed.

### 3. Exercise Library
Phase-gated video library. Audio narration in all 4 MVP languages. No reading required. Filmed with real amputees in home settings.

**Pre-prosthetic phase exercises:**
- Prone lying (contracture prevention — critical for transfemoral users)
- Hip extension (push stump toward ceiling while face down)
- Hip abduction (move stump outward while lying on side)
- Core stability (pelvic tilts, trunk work from lying)
- Compression wrapping — figure-8 technique (video-only, cannot be text-taught)
- Stump elevation positioning
- Crutch walking technique

**Prosthetic phase exercises:**
- Donning and doffing the prosthesis
- Managing sock ply as stump shrinks
- Weight-shifting with prosthesis on
- Rolling over the toe (gait training)
- Sitting down and standing up safely
- Stair technique
- Fall recovery (what to do when you fall, how to get back up)

**Why:** EBAR programme and 12-week personalised exercise RCTs show beneficial effects at 12-month follow-up. Telerehabilitation is non-inferior to face-to-face for musculoskeletal conditions (multiple meta-analyses, $89.55 cheaper per individual).

### 4. Guided Mirror Therapy
Smartphone camera acts as the mirror surface. Guided 10-minute sessions with voice narration.

**Why:** PLP affects 64–80% of lower-limb amputees. Mirror therapy: PLP incidence 11.7% in intervention group vs 28.3% in controls. Zero equipment cost. Expert Delphi consensus endorses as highest-priority non-pharmacological PLP intervention. Absent from every benchmarked app globally.

### 5. Mental Health
Not a mental health app — but mental health is unavoidable when depression affects 20–63% of amputees and the treatment gap is 75–92%.

- **Daily mood check-in** — simple scale, part of the daily loop
- **PHQ-2 screening** — two questions, flagging to PHQ-9 if positive
- **PHQ-9** — if flagged, full validated screen. Item 9 (suicidal ideation) auto-escalates.
- **Grief psychoeducation** — audio-led, not text. What you're feeling is grief. It has no timeline. Relief and grief can coexist. The bad days can come back months later — that is normal.
- **Always-visible crisis button** — persistent in the UI, every screen. SADAG 0800 567 567, Lifeline 0861 322 322, SMS 31393.

**Safety requirement:** PHQ-9 item 9 escalation is non-negotiable. Validated crisis resources with correct numbers only. No AI-generated mental health advice.

**Why:** Depression rebounds to 17–19% at 2.7 years post-discharge — after formal care ends. Friendship Bench JAMA RCT: 78% reduction in depression/suicidal ideation using community-delivered problem-solving therapy.

### 6. Skin and Stump Care Education
Not the daily monitoring loop — this is reference content. When-to-act guides with visual examples.

- Signs of infection (redness, swelling, discharge, fever — explained visually and in audio)
- Wound care while sutures are in place
- Stump massage technique (after sutures out, for desensitisation)
- Socket and liner cleaning routine
- Red flags: when to act immediately

### 7. Fall Prevention
- Home hazard walkthrough (video)
- Safe footwear with a prosthesis
- Wet floor / uneven surface technique
- Peer voice: a fall I had and what I learned

### 8. Clinical Escalation System — Traffic Light
Every piece of symptom or discomfort content routes to one of three levels:

| Level | Colour | Action |
|---|---|---|
| Green | 🟢 | Self-manage with app guidance |
| Amber | 🟡 | Contact your prosthetist within 24–48 hours |
| Red | 🔴 | Seek immediate medical attention — specific emergency number displayed |

Visual, icon-driven. Works offline. No ambiguous middle ground.

### 9. Caregiver Section
Separate mode within the app. Role-specific content for the person supporting the amputee.

- Stump care and wound management (how to help without taking over)
- Safe transfer techniques (bed to wheelchair to chair)
- Fall prevention: setting up the home environment
- What your person is going through emotionally — and what helps vs what doesn't
- Caregiver self-care: burnout is real and common. This section acknowledges that.
- Peer voice from another caregiver

**Why:** 82%+ of caregivers are female. Cape Town study: most worked full-time while caregiving, earned <R1,001/month. Caregiver support is significantly associated with amputee life satisfaction and lower depression (controlled for global perceived support). Feature absent from every benchmarked app globally.

### 10. Notifications
- Daily exercise reminders (user-configurable time)
- Daily skin check prompt
- PHQ-2 weekly screen prompt (not daily — overdoing mood monitoring can reinforce negative processing)

### 11. Offline-First Architecture
**This is a hard requirement, not a nice-to-have.** All core features — exercise videos, educational content, pain and mood tracking, skin inspection, crisis resources — must function fully offline with background sync when connectivity returns.

Reference: multiple SSA mHealth implementations failed after deployment because offline capability was assumed but not built. The architecture decision must be made at the start, not retrofitted.

---

## Phase 2 (Months 6–12)

Deepen engagement, add community layer, expand language coverage.

- **WhatsApp-integrated peer support** — facilitated groups, matched by amputation type, geography, language. Blended peer-professional moderation. NOT a proprietary chat layer — use the platform users already have.
- **Problem-solving therapy modules** — adapted from Friendship Bench methodology, delivered as self-guided audio modules
- **Safety planning** — structured mental health safety plan for users who flag as high risk
- **Sesotho and Setswana** language support added
- **Step counting and activity monitoring** — integration with Android step counter
- **Validated PROMs tracking** — PLUS-M (prosthetic mobility), Activities-specific Balance Confidence (ABC) scale, PHQ-9 longitudinal tracking
- **Socket volume diary** — user logs daily sock ply, shareable with prosthetist
- **Graded Motor Imagery (GMI) modules** — full three-stage programme for persistent phantom pain

---

## Phase 3 (Months 12–18)

Scale and clinical integration.

- **Clinician dashboard** — remote monitoring for consenting users; prosthetist and physiotherapist view
- **SMS fallback** — core features (exercise reminders, crisis resources) via SMS for users without smartphones or data
- **Prosthetist finder / clinic locator** — public sector clinics with wait time information where available
- **Advanced analytics** — rehabilitation progress visualisation, pain pattern identification
- **Community-generated content** — peer stories added by users with moderation framework
- **Family/caregiver full programme** — expanded from the MVP section

---

## Features deliberately excluded from all phases

Based on market benchmarking and evidence review, the following are not appropriate for this context:

| Feature | Reason excluded |
|---|---|
| Virtual reality (VR) | Inconclusive evidence (1–4 RCTs globally); hardware inaccessible to target population |
| Wearable sensor integration | Hardware cost incompatible with target user income |
| AI clinical diagnosis | Safety risk; regulatory exposure; no validated models for SA context |
| Proprietary in-app social network | WhatsApp penetration (93–96%) makes a competing social layer unnecessary and lower-adoption |
| Gamification / reward systems | Not validated in amputee rehabilitation; risk of trivialising the experience |
| Videoconferencing with clinicians | Bandwidth-dependent; incompatible with offline-first constraint for most users |

---

## What "offline-first" means technically

- All content (videos, audio, exercises, guides) cached on device at onboarding or on WiFi
- All user data (daily monitoring, mood, pain) stored locally first, synced when connected
- Crisis resources (phone numbers, escalation guidance) hardcoded — never fetched from network
- Notifications fire locally — no network dependency
- WhatsApp integration (Phase 2) uses deep links — not API calls — so they work regardless of connectivity

---

*Evidence references in `research-background.md`. Market analysis in `market-benchmarking.md`.*
