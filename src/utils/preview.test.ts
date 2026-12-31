import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_ANSWERS } from './rhythm';
import {
  PAYWALL_PLANS,
  buildCoachReply,
  buildWelcomeCoachMessage,
  normalizeReferralCode,
  validateReferralCode,
} from './preview';

test('PAYWALL_PLANS includes annual and monthly options', () => {
  assert.equal(PAYWALL_PLANS.length, 2);
  assert.equal(PAYWALL_PLANS[0].id, 'annual');
  assert.equal(PAYWALL_PLANS[1].id, 'monthly');
  assert.ok(PAYWALL_PLANS[0].badgeLabel);
});

test('validateReferralCode normalizes input and validates demo codes accurately', () => {
  assert.equal(normalizeReferralCode('  rep loop  '), 'REPLOOP');

  const empty = validateReferralCode('   ');
  assert.equal(empty.valid, false);
  assert.equal(empty.error, 'Enter a referral code');

  const short = validateReferralCode('ab');
  assert.equal(short.valid, false);
  assert.equal(short.error, 'Code must be at least 3 characters');

  const unknown = validateReferralCode('nope99');
  assert.equal(unknown.valid, false);
  assert.ok(unknown.error?.includes('REPLOOP'));

  const valid = validateReferralCode(' reploop ');
  assert.equal(valid.valid, true);
  assert.equal(valid.code, 'REPLOOP');
  assert.equal(valid.trialDays, 14);
});

test('coach chat helpers personalize replies using onboarding answers', () => {
  const welcome = buildWelcomeCoachMessage(DEFAULT_ANSWERS);
  assert.ok(welcome.includes('72 kg'));
  assert.ok(welcome.includes('175 cm'));
  assert.ok(welcome.includes('Upper / Lower'));

  const workout = buildCoachReply('Build my first session', {
    ...DEFAULT_ANSWERS,
    frequency: '6+',
  });
  assert.ok(workout.includes('Push day'));

  const calories = buildCoachReply('Adjust my calories', DEFAULT_ANSWERS);
  assert.ok(calories.includes('kcal/day'));
  assert.ok(calories.includes('protein'));
});
