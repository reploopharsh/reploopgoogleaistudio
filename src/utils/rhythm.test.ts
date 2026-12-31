import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ANSWERS,
  ONBOARDING_STEPS,
  advanceOrLoopStepIndex,
  buildCoachSummary,
  cmToInches,
  formatHeight,
  formatHeightInches,
  formatWeight,
  getNextStepIndex,
  getPrevStepIndex,
  inchesToCm,
  isFinalOnboardingStep,
  isValidEmail,
  kgToLbs,
  lbsToKg,
  ratioFromValue,
  valueFromTrackRatio,
} from './rhythm';

test('RepLoop AI chat onboarding follows exact 4-step sequence', () => {
  assert.equal(ONBOARDING_STEPS.length, 4);
  assert.deepEqual(
    ONBOARDING_STEPS.map((s) => s.id),
    ['weight', 'height', 'age', 'goal'],
  );
  assert.equal(getNextStepIndex(0), 1);
  assert.equal(getNextStepIndex(3), 3);
  assert.equal(getPrevStepIndex(0), 0);
  assert.equal(getPrevStepIndex(2), 1);
  assert.equal(isFinalOnboardingStep(2), false);
  assert.equal(isFinalOnboardingStep(3), true);
  assert.equal(ONBOARDING_STEPS[3].buttonLabel, 'Lock In');
  assert.equal(advanceOrLoopStepIndex(3), 0);
});

test('weight and height conversion helpers format cleanly', () => {
  assert.equal(kgToLbs(72), 159);
  assert.equal(Math.round(lbsToKg(160)), 73);
  assert.equal(formatWeight(72, 'kg'), '72 kg');
  assert.equal(formatWeight(72, 'lbs'), '159 lbs');

  assert.equal(cmToInches(175), 69);
  assert.equal(inchesToCm(69), 175);
  assert.equal(formatHeightInches(69), '5\'9"');
  assert.equal(formatHeight(175, 'cm'), '175 cm');
  assert.equal(formatHeight(175, 'ft'), '5\'9"');
});

test('buildCoachSummary scales targets by goal, frequency, and diet', () => {
  const bulk = buildCoachSummary({
    ...DEFAULT_ANSWERS,
    goal: 'build-muscle',
    diet: 'high-protein',
    frequency: '4-5',
  });
  const cut = buildCoachSummary({
    ...DEFAULT_ANSWERS,
    goal: 'lose-fat',
    diet: 'balanced',
    frequency: '2-3',
  });
  const ppl = buildCoachSummary({
    ...DEFAULT_ANSWERS,
    frequency: '6+',
  });

  assert.ok(bulk.calories > cut.calories);
  assert.ok(bulk.proteinGrams >= cut.proteinGrams);
  assert.equal(bulk.splitLabel, 'Upper / Lower');
  assert.equal(cut.splitLabel, 'Full Body');
  assert.equal(ppl.splitLabel, 'Push / Pull / Legs');
});

test('slider ratio and snapping helpers clamp cleanly across weight and height ranges', () => {
  assert.equal(ratioFromValue(40, 40, 140), 0);
  assert.equal(ratioFromValue(90, 40, 140), 0.5);
  assert.equal(ratioFromValue(180, 40, 140), 1);

  assert.equal(valueFromTrackRatio(0, 40, 140), 40);
  assert.equal(valueFromTrackRatio(0.1, 40, 140), 50);
  assert.equal(valueFromTrackRatio(0.6, 40, 140), 100);
  assert.equal(valueFromTrackRatio(1.2, 140, 210), 210);
  assert.equal(valueFromTrackRatio(-0.3, 140, 210), 140);
});

test('isValidEmail validates basic email addresses accurately', () => {
  assert.equal(isValidEmail('alex@reploop.app'), true);
  assert.equal(isValidEmail('  coach.user+1@gmail.com  '), true);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('alex@domain'), false);
  assert.equal(isValidEmail('alex@domain.c'), false);
  assert.equal(isValidEmail('a b@gmail.com'), false);
});
