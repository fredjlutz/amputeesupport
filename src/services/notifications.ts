/**
 * Local Notification Service
 *
 * ALL notifications fire locally — no network dependency.
 * This is a hard requirement: notifications must work without data connectivity.
 *
 * Uses @notifee/react-native for reliable local scheduling.
 *
 * Notification types:
 * - Daily exercise reminder (user-configurable time)
 * - Daily skin check prompt
 * - Weekly PHQ-2 screen prompt (weekly only — overdoing mood monitoring
 *   can reinforce negative processing. See feature-spec.md.)
 */

import notifee, {TriggerType, RepeatFrequency} from '@notifee/react-native';

const CHANNEL_ID = 'navu-daily';

async function ensureChannel(): Promise<void> {
  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'Daily Reminders',
    vibration: true,
  });
}

/**
 * Schedule the daily exercise reminder.
 * @param hour 0–23
 * @param minute 0–59
 */
export async function scheduleExerciseReminder(
  hour: number,
  minute: number,
): Promise<void> {
  await ensureChannel();

  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  if (date <= new Date()) {
    date.setDate(date.getDate() + 1);
  }

  await notifee.createTriggerNotification(
    {
      id: 'exercise-reminder',
      title: 'Time for your exercises',
      body: 'A few minutes of exercise now makes a real difference.',
      android: {channelId: CHANNEL_ID, pressAction: {id: 'default'}},
    },
    {
      type: TriggerType.TIMESTAMP,
      timestamp: date.getTime(),
      repeatFrequency: RepeatFrequency.DAILY,
    },
  );
}

/**
 * Schedule the daily skin check prompt.
 * Fires at 8:00 AM by default. User-configurable.
 */
export async function scheduleSkinCheckReminder(
  hour: number = 8,
  minute: number = 0,
): Promise<void> {
  await ensureChannel();

  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  if (date <= new Date()) {
    date.setDate(date.getDate() + 1);
  }

  await notifee.createTriggerNotification(
    {
      id: 'skin-check',
      title: 'Daily skin check',
      body: 'Check your stump for any redness, swelling, or breakdown.',
      android: {channelId: CHANNEL_ID, pressAction: {id: 'default'}},
    },
    {
      type: TriggerType.TIMESTAMP,
      timestamp: date.getTime(),
      repeatFrequency: RepeatFrequency.DAILY,
    },
  );
}

/**
 * Schedule the weekly PHQ-2 mood screening prompt.
 * Weekly, not daily — overdoing mood monitoring can reinforce negative processing.
 */
export async function scheduleWeeklyMoodCheck(): Promise<void> {
  await ensureChannel();

  const date = new Date();
  // Schedule for next Monday 9:00 AM
  const daysUntilMonday = (8 - date.getDay()) % 7 || 7;
  date.setDate(date.getDate() + daysUntilMonday);
  date.setHours(9, 0, 0, 0);

  await notifee.createTriggerNotification(
    {
      id: 'mood-check',
      title: 'Weekly wellbeing check-in',
      body: 'Two quick questions about how you\'ve been feeling this week.',
      android: {channelId: CHANNEL_ID, pressAction: {id: 'default'}},
    },
    {
      type: TriggerType.TIMESTAMP,
      timestamp: date.getTime(),
      repeatFrequency: RepeatFrequency.WEEKLY,
    },
  );
}

export async function cancelAllNotifications(): Promise<void> {
  await notifee.cancelAllNotifications();
}

export async function cancelNotification(id: string): Promise<void> {
  await notifee.cancelNotification(id);
}
