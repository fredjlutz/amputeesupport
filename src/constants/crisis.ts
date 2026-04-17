/**
 * NAVU Crisis Resources
 *
 * CRITICAL: These numbers are HARDCODED and must NEVER be fetched from a network source.
 * They must be verified correct before every release.
 * PHQ-9 item 9 (suicidal ideation) auto-escalates to the crisis screen — see PHQScreening component.
 *
 * Sources verified April 2026:
 *   SADAG:    https://www.sadag.org
 *   Lifeline: https://www.lifelinesa.co.za
 */

export const CRISIS = {
  sadag: {
    label: 'SADAG',
    phone: '0800567567',
    displayPhone: '0800 567 567',
    description: 'South African Depression and Anxiety Group — free, 24/7',
  },
  lifeline: {
    label: 'Lifeline SA',
    phone: '0861322322',
    displayPhone: '0861 322 322',
    description: 'Lifeline South Africa — free, 24/7',
  },
  sms: {
    label: 'SMS Crisis Line',
    number: '31393',
    displayNumber: '31393',
    description: 'SMS Lifeline — for when you cannot call',
  },
} as const;
