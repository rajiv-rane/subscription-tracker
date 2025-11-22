import dayjs from 'dayjs'
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { serve } = require("@upstash/workflow/express");
import Subscription from '../models/subscription.model.js';
import { sendReminderEmail } from '../utils/send-email.js'

const REMINDERS = [7, 5, 2, 1]

export const sendReminders = serve(async (context) => {
  console.log('=== Workflow started ===');
  console.log('Request payload:', context.requestPayload);
  
  const { subscriptionId } = context.requestPayload;
  const subscription = await fetchSubscription(context, subscriptionId);

  console.log('Fetched subscription:', subscription ? {
    id: subscription._id,
    status: subscription.status,
    renewalDate: subscription.renewalDate
  } : 'null');

  if(!subscription || subscription.status !== 'active') {
    console.log(`Workflow stopped: subscription ${subscription ? 'status is ' + subscription.status : 'not found'}`);
    return;
  }

  const renewalDate = dayjs(subscription.renewalDate);
  const today = dayjs().startOf('day');
  
  console.log('Renewal date:', renewalDate.format());
  console.log('Current date:', today.format());

  if(renewalDate.isBefore(today)) {
    console.log(`Renewal date has passed for subscription ${subscriptionId}. Stopping workflow.`);
    return;
  }

  for (const daysBefore of REMINDERS) {
    const reminderDate = renewalDate.subtract(daysBefore, 'day');
    const reminderDay = reminderDate.startOf('day');

    console.log(`Processing ${daysBefore} days before reminder. Reminder date: ${reminderDate.format()}, Today: ${today.format()}`);

    // If reminder date is in the past, skip it
    if(reminderDay.isBefore(today)) {
      console.log(`Skipping ${daysBefore} days before reminder - date has passed: ${reminderDate.format()}`);
      continue;
    }

    // If reminder date is today, trigger immediately
    if(reminderDay.isSame(today)) {
      console.log(`Reminder date is today! Triggering ${daysBefore} days before reminder immediately.`);
      await triggerReminder(context, `${daysBefore} days before reminder`, subscription);
      continue;
    }

    // If reminder date is in the future, sleep until that date
    if(reminderDay.isAfter(today)) {
      await sleepUntilReminder(context, `Reminder ${daysBefore} days before`, reminderDate);
      // After waking up, trigger the reminder
      await triggerReminder(context, `${daysBefore} days before reminder`, subscription);
    }
  }
});

const fetchSubscription = async (context, subscriptionId) => {
  return await context.run('get subscription', async () => {
    return Subscription.findById(subscriptionId).populate('user', 'name email');
  })
}

const sleepUntilReminder = async (context, label, date) => {
  console.log(`Sleeping until ${label} reminder at ${date}`);
  await context.sleepUntil(label, date.toDate());
}

const triggerReminder = async (context, label, subscription) => {
  return await context.run(label, async () => {
    console.log(`Triggering ${label} reminder`);
    console.log(`Email recipient: ${subscription.user.email}`);

    try {
      await sendReminderEmail({
        to: subscription.user.email,
        type: label,
        subscription,
      });
      console.log(`Successfully sent ${label} reminder email`);
    } catch (error) {
      console.error(`Failed to send ${label} reminder email:`, error.message);
      throw error;
    }
  })
}