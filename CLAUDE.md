# NAVU — Amputee Support App

> Load this file at the start of every build session. Read `research-background.md` for the evidence base, `feature-spec.md` for what to build, `content-strategy.md` and `content-generation-list.md` for the content layer.

---

## What this app is

A mobile support ecosystem for transfemoral (above-knee) amputees in South Africa's public health system. The target user has no private health insurance, faces a 3–6 year prosthetic wait, and has almost no access to rehabilitation, mental health care, or follow-up support after leaving hospital.

No patient-facing prosthetic support app exists anywhere in the world. This is a genuine first-mover.

**Tech stack:** React Native (bare workflow), TypeScript, Android-first

---

## Hard rules — never violate these

1. **Crisis numbers are hardcoded.** SADAG 0800 567 567 / Lifeline 0861 322 322 / SMS 31393. These values live in `src/constants/crisis.ts` and are NEVER fetched from a network source. Verify correct before every release.

2. **PHQ-9 item 9 auto-escalates.** Any positive response to PHQ-9 question 9 (suicidal ideation) must immediately route to the crisis screen. This is non-negotiable. Logic lives in `src/components/PHQScreening/index.tsx`.

3. **CrisisButton is always visible.** The component in `src/components/CrisisButton/index.tsx` is rendered in the root navigator and must appear on every screen without exception.

4. **No AI-generated mental health content.** All mental health and crisis content must be clinically reviewed or produced with SADAG. Do not generate, infer, or approximate clinical guidance.

5. **Offline-first is an architecture decision, not a feature.** All core functionality (exercises, monitoring, crisis resources, escalation) must work fully without connectivity. Background sync when connected. Crisis numbers are hardcoded — never fetched.

6. **Clinical content requires review before publication.** Exercise videos, skin care content, and escalation thresholds must be reviewed by a registered SA physiotherapist and prosthetist. Peer stories require safety review only (no clinical misinformation, no crisis-risk content).

---

## Key constraints

| Constraint | Detail |
|---|---|
| Offline-first | All core features work without data. Background sync on connection. |
| Android-first | Android 10+, 2GB RAM minimum, 5–6 inch screens |
| Low-end devices | Test on R99–R2,500 devices. Do not test only on developer hardware. |
| One-handed operation | All core features accessible with one hand. Min 48dp (9mm) touch targets. |
| No reading required | Audio narration for all content. Icon-based navigation. |
| 4 MVP languages | isiZulu, isiXhosa, Afrikaans, English. Phase 2 adds Sesotho, Setswana. |
| POPIA compliance | Health data = special personal information (Section 26). AES-256 at rest, TLS 1.2+ in transit, explicit opt-in consent, user-controlled deletion. |
| Media compression | Aggressively compress video/audio for offline storage and low-storage devices. |

---

## MVP Features (Phase 1)

1. **Journey Section** — peer stories across 9 emotional moments (`src/screens/Journey/`)
2. **Daily Self-Monitoring Loop** — socket comfort (0–10), skin check, pain diary (PLP/RLP), mood (`src/screens/DailyMonitoring/`)
3. **Exercise Library** — phase-gated video library with 4-language audio tracks (`src/screens/ExerciseLibrary/`)
4. **Guided Mirror Therapy** — phone camera as mirror, voice-narrated sessions (`src/screens/MirrorTherapy/`)
5. **Mental Health** — PHQ-2 → PHQ-9 screening, grief psychoeducation, always-visible crisis button (`src/screens/MentalHealth/`)
6. **Skin & Stump Care Education** — reference content, visual red flags (`src/screens/SkinCare/`)
7. **Fall Prevention** — video walkthroughs, peer voice (`src/screens/FallPrevention/`)
8. **Traffic Light Escalation** — Green/Amber/Red routing for every symptom (`src/screens/Escalation/`)
9. **Caregiver Section** — separate mode within the app (`src/screens/Caregiver/`)
10. **Notifications** — local-only (no network dependency), user-configurable time (`src/services/notifications.ts`)

**Phase 2:** WhatsApp peer groups, PST modules, safety planning, step counting, Sesotho/Setswana  
**Phase 3:** Clinician dashboard, SMS fallback, prosthetist finder

---

## Directory structure

```
/
├── CLAUDE.md                     ← You are here
├── README.md                     ← Project overview
├── research-background.md        ← Evidence base
├── feature-spec.md               ← What to build
├── content-strategy.md           ← Journey section philosophy + nine moments
├── content-generation-list.md    ← ~90 content items checklist
├── design-principles.md          ← 15 evidence-based principles
├── index.js                      ← RN entry point
├── App.tsx                       ← Root component
├── package.json
└── src/
    ├── components/
    │   ├── CrisisButton/         ← ALWAYS visible. Hardcoded numbers.
    │   ├── TrafficLight/         ← Green/Amber/Red display component
    │   ├── PHQScreening/         ← PHQ-2 → PHQ-9 with item 9 auto-escalation
    │   ├── AudioPlayer/          ← Offline audio playback
    │   └── VideoPlayer/          ← Offline video playback
    ├── screens/
    │   ├── Journey/              ← 9 moments peer content
    │   ├── DailyMonitoring/      ← Daily loop (socket, skin, pain, mood)
    │   ├── ExerciseLibrary/      ← Phase-gated exercises
    │   ├── MirrorTherapy/        ← Camera-based mirror therapy
    │   ├── MentalHealth/         ← PHQ screening + psychoeducation
    │   ├── SkinCare/             ← Reference content
    │   ├── FallPrevention/       ← Fall prevention content
    │   ├── Escalation/           ← Traffic light routing
    │   ├── Caregiver/            ← Caregiver mode
    │   └── Settings/             ← Language, notifications, data management
    ├── navigation/
    │   ├── AppNavigator.tsx      ← Root navigator (user vs caregiver mode)
    │   ├── MainTabNavigator.tsx  ← Bottom tabs (main user flow)
    │   └── CaregiverNavigator.tsx
    ├── i18n/
    │   ├── index.ts              ← i18next config (device language, fallback: en)
    │   └── translations/
    │       ├── en.json           ← English
    │       ├── zu.json           ← isiZulu
    │       ├── xh.json           ← isiXhosa
    │       └── af.json           ← Afrikaans
    ├── services/
    │   ├── storage.ts            ← AES-256 encrypted local storage (MMKV)
    │   ├── sync.ts               ← Background sync when connected
    │   └── notifications.ts     ← Local-only notifications
    ├── constants/
    │   ├── crisis.ts             ← HARDCODED crisis numbers — never fetch from network
    │   └── phases.ts             ← Rehabilitation phase definitions
    ├── hooks/
    │   └── usePhase.ts           ← Current user rehab phase
    └── store/
        └── index.ts              ← App state (Zustand)
```

---

## Key packages

| Package | Purpose |
|---|---|
| `@react-navigation/native` + `bottom-tabs` + `stack` | Navigation |
| `react-native-mmkv` | AES-256 encrypted local storage (POPIA) |
| `react-native-sqlite-storage` | Structured local DB for monitoring data |
| `react-native-video` | Offline video playback |
| `react-native-track-player` | Audio narration |
| `react-native-camera` | Mirror therapy + skin photo logging |
| `i18next` + `react-i18next` | Multilingual (4 languages) |
| `@notifee/react-native` | Local notifications — no network dependency |
| `react-native-phone-call` | One-tap crisis line dialling |
| `zustand` | Lightweight state management |
| `react-native-get-random-values` | UUID generation for local records |

---

## Rehabilitation phases

Defined in `src/constants/phases.ts`. Content in the exercise library and journey section is gated by phase.

| Phase | Name | Description |
|---|---|---|
| `pre_prosthetic` | Pre-prosthetic | Post-op, waiting for fitting (most SA users — 3–6 years) |
| `early_prosthetic` | Early prosthetic | First fitting through first 3 months |
| `advanced_prosthetic` | Advanced prosthetic | Established user |

---

## The nine journey moments

From `content-strategy.md`. Peer stories are sequenced by moment. Users see their current moment first but can browse freely.

1. The decision or diagnosis (before anything happens)
2. First hours and days in hospital
3. Coming home (the cliff edge)
4. The long wait (SA-specific — 3–6 years, not 6–8 weeks)
5. The first fitting
6. The bad days
7. The family's perspective
8. Practical milestones
9. Living with it, years later

---

## Clinical partners

| Partner | Role |
|---|---|
| Zimele NPC (Cape Town) | Clinical validation, peer story recruitment |
| Stellenbosch University | Content review, academic partnership |
| SADAG | Mental health content, crisis pathway |
| Össur SA | Prosthetist network, mobility clinic access |
| Vula Mobile | Clinical referral pathway integration |

---

## Running the app

```bash
# Install dependencies
npm install

# Android (requires Android Studio + emulator or physical device)
npx react-native run-android

# Metro bundler (separate terminal)
npx react-native start
```

**Test on low-end hardware.** The definition of done for every feature includes testing on a 2GB RAM Android device or emulator. Do not ship features tested only on developer hardware.

---

## Content production notes

- Exercise videos and skin care content require clinical review before publication
- Peer stories require safety review only (no clinical misinformation, no crisis-risk content)
- All audio narration: mother-tongue voices — not AI translation
- Written content: preserve storyteller's dialect and idiom — do not edit for standard written English
- Compression wrapping (figure-8 technique) is the highest-priority exercise video to produce

---

*Research compiled April 2026. Documentation in `research-background.md`.*
