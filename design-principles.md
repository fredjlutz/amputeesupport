# Design Principles

> 15 evidence-based design principles for the NAVU prosthetic support app. All are required — none are optional enhancements.

---

## 1. Offline-first, data-light architecture

**What it means:** All core content (exercise videos, educational content, daily monitoring, crisis resources) functions fully without connectivity. Background sync when connected. Minimise data consumption to operate within R5/day WhatsApp bundles.

**Why:** Multiple SSA mHealth implementations failed after deployment because offline capability was an afterthought. SA's rural Eastern Cape, Limpopo, and Mpumalanga have variable 3G/4G quality. The architecture decision must be made at the start, not retrofitted.

**Technically:** Native Android app with local storage, or PWA with service workers. Crisis phone numbers are hardcoded — never fetched from network. Notifications fire locally.

---

## 2. Audio-visual content over text

**What it means:** Video exercise demonstrations with voiceover in local languages. Pictogram-based navigation. Audio narration of all educational content. Users should be able to complete the core daily flow with no reading whatsoever.

**Why:** 32% of South Africans have inadequate health literacy. A 3.35 school-grade gap exists between self-reported and actual reading level. SA healthcare communication remains predominantly in English despite 11 official languages. A general rehabilitation app review (2024) found only 5 of 18 apps used age-appropriate imagery for the target cohort.

---

## 3. Phase-gated rehabilitation content

**What it means:** Exercise and rehabilitation content is matched to where the user is in their journey — pre-prosthetic, early prosthetic, advanced. Users progress through phases; content unlocks accordingly. They can also browse ahead.

**Why:** SMART programme (UBC Canada) validated modular educational delivery for amputee rehabilitation. Prevents information overload. Maintains engagement through structured progression. Reduces the risk of a newly post-operative person attempting exercises appropriate only for established prosthetic users.

---

## 4. Daily self-monitoring rituals

**What it means:** Socket comfort score, skin check, pain diary (PLP vs RLP), mood check-in — each under 60 seconds. This is the daily habit loop that opens the app.

**Why:** Skin problems affect 74% of amputees; socket fit is the #1 rehabilitation factor (48% of amputees, 66% of clinicians). Self-monitoring improves adherence and enables early intervention. Supports future remote monitoring capability (Phase 3).

**Design note:** Each micro-interaction must genuinely take under 60 seconds. If any takes longer, reduce it. The habit loop only works if users can complete it quickly.

---

## 5. Mirror therapy as a core feature

**What it means:** Guided 10-minute mirror therapy sessions using the smartphone camera as the reflective surface. No equipment required.

**Why:** PLP affects 64–80% of lower-limb amputees. Mirror therapy: 11.7% PLP incidence in intervention group vs 28.3% in controls. Expert Delphi consensus endorses as highest-priority non-pharmacological PLP intervention. Zero equipment cost. Absent from every benchmarked app globally. First-mover advantage.

---

## 6. WhatsApp-integrated peer support (Phase 2)

**What it means:** Peer support delivered via WhatsApp groups, not a proprietary in-app social layer. Facilitated groups matched by amputation type, geography, and language. Blended peer-professional moderation.

**Why:** 93–96% of SA internet users use WhatsApp — average 24h 55min/month (highest globally). Building a competing social layer is unnecessary and lower-adoption. WhatsApp-based peer support has documented clinical impact across African health contexts: psychiatric crisis prevention (Ghana), HIV behaviour change (Kenya), caregiver mental health (Zambia/Tanzania).

---

## 7. Caregiver-inclusive design

**What it means:** A dedicated caregiver mode within the app with role-specific content — not an afterthought, a parallel experience. Stump care, transfer techniques, fall prevention, emotional coping, caregiver self-care.

**Why:** 82%+ of lower-limb amputation caregivers are female. Cape Town study: most worked full-time while caregiving, earned <R1,001/month. Caregiver support significantly predicts amputee life satisfaction and depression outcomes. Conflict with caregivers independently predicts depressive symptoms. Feature absent from every benchmarked app globally.

---

## 8. Ubuntu-grounded community philosophy

**What it means:** Frame peer support through collectivist, mutual-care principles — "I am because we are." The community section is not a support group with a clinical framing. It is people who have been through the same thing, sharing what they know.

**Why:** Ubuntu is a pan-African philosophy that maps directly onto peer support mechanisms. Research in SA multimorbidity care found Ubuntu-shaped support enables help-seeking through kinship and clan ties, particularly in rural communities. SA HIV peer navigator programmes provide a proven operational model.

---

## 9. Tiered clinical escalation (traffic light)

**What it means:** Every symptom and discomfort reference routes to Green (self-manage) / Amber (contact prosthetist within 48 hours) / Red (immediate medical attention with specific emergency number). Visual, icon-driven. Works offline. No ambiguous middle ground.

**Why:** The app must never position itself as a substitute for professional care. Clinical risks include incorrect self-assessment of wound infections (which can progress to sepsis and re-amputation), inappropriate exercise progression causing falls, and missed malalignment causing secondary musculoskeletal damage.

---

## 10. Always-accessible crisis support

**What it means:** A persistent "I need help now" button visible on every screen. Tapping it immediately displays SADAG 0800 567 567, Lifeline 0861 322 322, and SMS line 31393. PHQ-9 item 9 (suicidal ideation) auto-escalates to this screen.

**Why:** Meta-analysis of mental health app RCTs found 6.7% deterioration rate among users. Systematic review found most depression/suicide apps do not adhere to clinical safety guidelines, with some providing incorrect crisis numbers. This is a hard requirement, not a feature.

**Technical note:** Crisis numbers are hardcoded — never fetched from a remote source. Numbers must be verified correct before each release.

---

## 11. Multilingual from MVP — not added later

**What it means:** Launch in isiZulu, isiXhosa, Afrikaans, and English. All content has audio narration in all four languages. Add Sesotho and Setswana in Phase 2.

**Why:** MomConnect demonstrated national-scale deployment with all 11 SA languages via WhatsApp. Attempting English-first with future translation is a documented failure pattern — content designed in English rarely translates well to SA language contexts, and emotional content in African languages degrades significantly under AI translation.

**Production note:** Mother-tongue voiceover by community members, not AI translation.

---

## 12. One-handed operation

**What it means:** All core functions accessible with one hand. Large touch targets (minimum 9mm / 48dp). No gestures that require two hands. Primary actions reachable without stretching.

**Why:** Users may be on crutches. Users may be adjusting to single-limb balance. Users may be in the middle of an exercise. One-handed operation is not an accessibility enhancement — it is baseline usability for this specific population.

---

## 13. POPIA-compliant data architecture

**What it means:** Health data classified as "special personal information" under POPIA (Section 26). AES-256 encryption at rest, TLS 1.2+ in transit. Explicit opt-in consent — voluntary, specific, informed. Pseudonymisation where possible. User-controlled data export and deletion. Plain-language privacy policy.

**Why:** Legal requirement. POPIA Section 26 applies. Alignment with GDPR provides a rigorous benchmark. Mental health screening data (PHQ-9 results) carries additional sensitivity requirements.

---

## 14. Co-designed with users — at every stage

**What it means:** Involve transfemoral amputees, caregivers, prosthetists, and physiotherapists in design at every stage — not just initial discovery. SMART (Canada) followed this methodology: 31 healthcare professionals and 26 amputees in development, 9 users in usability testing, 12 in feasibility study. This is the gold standard.

**Why:** JMIR research confirms user-centred design is "crucial for maximum uptake" in sub-Saharan Africa. The 15 principles in this document are the research conclusions — co-design with users is the mechanism by which all of them are validated in practice.

**Zimele NPC (Cape Town)** is the recommended co-design partner for the SA amputee population.

---

## 15. Low-end Android optimisation

**What it means:** Target Android 10+, 2GB RAM minimum, small screens (5–6 inch), low-end GPU. Aggressively compress all media. Test on R99–R2,500 devices before any release. Do not test only on developer devices.

**Why:** SA smartphone market is dominated by low-cost Android devices. MTN launched a R99 4G smartphone in May 2025. The government removed excise duties on phones under R2,500. Ultra-low-cost devices represent the target population's actual hardware.

**Common failure mode:** Apps built and tested on high-end developer devices perform poorly on the actual target device. Testing on low-end hardware must be part of the definition of done for every feature.

---

## Summary table

| # | Principle | Category |
|---|---|---|
| 1 | Offline-first, data-light | Architecture |
| 2 | Audio-visual over text | Content/UX |
| 3 | Phase-gated content | Content |
| 4 | Daily self-monitoring rituals | UX/Feature |
| 5 | Mirror therapy as core feature | Feature |
| 6 | WhatsApp peer support (Phase 2) | Feature |
| 7 | Caregiver-inclusive design | Feature/UX |
| 8 | Ubuntu-grounded community | Product philosophy |
| 9 | Tiered clinical escalation | Safety |
| 10 | Always-accessible crisis support | Safety |
| 11 | Multilingual from MVP | Content |
| 12 | One-handed operation | Accessibility/UX |
| 13 | POPIA-compliant data | Legal/Architecture |
| 14 | Co-designed with users | Process |
| 15 | Low-end Android optimisation | Engineering |
