# NAVU Amputee Support App — Research & Build Documentation

> **Purpose:** This folder contains all research, product specifications, content strategy, and content generation requirements for the NAVU prosthetic support app.
> 
> **Use with Claude Code:** Load this folder as context at the start of any build session. Start with `research-background.md` for the evidence base, then `feature-spec.md` for what to build, then `content-strategy.md` and `content-generation-list.md` for the content layer.

---

## Documents in this folder

| File | Description |
|---|---|
| `research-background.md` | Full evidence base — SA amputation epidemiology, psychosocial needs, rehabilitation science, mHealth evidence, global app benchmarking |
| `feature-spec.md` | MVP feature set, Phase 2 and 3 roadmap, 15 design principles |
| `content-strategy.md` | Journey section philosophy, the nine moments, peer storytelling evidence, curation principles |
| `content-generation-list.md` | Complete list of ~90 content items needed for MVP launch |
| `design-principles.md` | The 15 evidence-based design principles with rationale |
| `market-benchmarking.md` | Analysis of all existing apps — Össur, Blatchford, SMART (Canada), SA mHealth precedents |

---

## The app in one paragraph

A mobile support ecosystem for transfemoral (above-knee) amputees in South Africa's public health system. Target user has no private health insurance, is on a 3–6 year prosthetic wait in most cases, and has almost no access to rehabilitation, mental health care, or follow-up support after leaving hospital. The app provides peer-led orientation through the journey (video, voice memos, written pieces from real amputees), phase-gated exercise guidance, daily self-monitoring, guided mirror therapy for phantom limb pain, mental health screening and psychoeducation, and a caregiver section. Android-first. Offline-first. Audio-visual content in isiZulu, isiXhosa, Afrikaans, and English. No patient-facing prosthetic support app exists anywhere in the world — this is a genuine first-mover.

---

## Key constraints

- **Offline-first** — all core features must work without data. Background sync when connected.
- **Android-first** — optimise for 2GB RAM devices, small screens, Android 10+
- **Low-end devices** — target R99–R2,500 price range devices that dominate the SA market
- **One-handed operation** — users may be on crutches. All core features accessible with one hand. Minimum 9mm touch targets.
- **No reading required** — audio narration for all content. Icon-based navigation. Video and audio over text.
- **POPIA compliance** — health data is special personal information under SA law. AES-256 at rest, TLS 1.2+ in transit, explicit opt-in consent, user-controlled deletion.
- **Always-visible crisis button** — SADAG 0800 567 567 / SMS 31393. PHQ-9 item 9 auto-escalation.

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

*Research compiled April 2026. Sources: peer-reviewed literature, WHO guidelines, SA health statistics, NGO reports, clinical programme documentation.*
