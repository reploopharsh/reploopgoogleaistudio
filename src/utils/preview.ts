import {
  buildCoachSummary,
  formatHeight,
  formatWeight,
  getDietLabel,
  getGoalLabel,
  type OnboardingAnswers,
} from './rhythm';

export type PostLoginScreenId = 'hub' | 'paywall' | 'chat';

export type PaywallPlanId = 'annual' | 'monthly';

export interface PaywallPlan {
  id: PaywallPlanId;
  title: string;
  priceLabel: string;
  cadenceLabel: string;
  detailLabel: string;
  badgeLabel?: string;
}

export const PAYWALL_PLANS: readonly PaywallPlan[] = [
  {
    id: 'annual',
    title: 'Annual',
    priceLabel: '$49.99',
    cadenceLabel: '/ yr',
    detailLabel: '$4.17 / mo · Billed yearly',
    badgeLabel: 'Save 58%',
  },
  {
    id: 'monthly',
    title: 'Monthly',
    priceLabel: '$9.99',
    cadenceLabel: '/ mo',
    detailLabel: 'Flexible · Cancel anytime',
  },
] as const;

export const VALID_REFERRAL_CODES: Readonly<Record<string, { benefit: string; trialDays: number }>> = {
  REPLOOP: { benefit: '14-day free trial unlocked', trialDays: 14 },
  LOOP14: { benefit: '14-day free trial unlocked', trialDays: 14 },
  FOUNDER: { benefit: '30-day founder trial unlocked', trialDays: 30 },
  FIRSTWEEK: { benefit: '7-day free trial unlocked', trialDays: 7 },
};

export interface ReferralValidationResult {
  valid: boolean;
  code: string;
  benefit?: string;
  trialDays?: number;
  error?: string;
}

export function normalizeReferralCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function validateReferralCode(raw: string): ReferralValidationResult {
  const code = normalizeReferralCode(raw);
  if (!code) {
    return { valid: false, code, error: 'Enter a referral code' };
  }
  if (code.length < 3) {
    return { valid: false, code, error: 'Code must be at least 3 characters' };
  }
  const match = VALID_REFERRAL_CODES[code];
  if (!match) {
    return {
      valid: false,
      code,
      error: 'Code not recognized — try REPLOOP',
    };
  }
  return {
    valid: true,
    code,
    benefit: match.benefit,
    trialDays: match.trialDays,
  };
}

export const CHAT_QUICK_PROMPTS: readonly string[] = [
  'Build my first session',
  'Adjust my calories',
  'Why this split?',
] as const;

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

export function buildWelcomeCoachMessage(answers: OnboardingAnswers): string {
  const summary = buildCoachSummary(answers);
  const weight = formatWeight(answers.weightKg, answers.weightUnit);
  const height = formatHeight(answers.heightCm, answers.heightUnit);
  return `I’ve tuned your plan around ${weight}, ${height}, and ${getGoalLabel(answers.goal).toLowerCase()} — ${summary.splitLabel} split at ~${summary.calories} kcal and ${summary.proteinGrams}g protein. What do you want to work on first?`;
}

export function buildCoachReply(input: string, answers: OnboardingAnswers): string {
  const text = input.toLowerCase();
  const summary = buildCoachSummary(answers);
  const goal = getGoalLabel(answers.goal).toLowerCase();
  const diet = getDietLabel(answers.diet).toLowerCase();

  if (text.includes('session') || text.includes('workout') || text.includes('push') || text.includes('day')) {
    if (summary.splitLabel === 'Push / Pull / Legs') {
      return `For your Push day: Incline DB Press 3×8–10, Flat Machine Press 3×10, Seated Lateral Raises 4×15, and Rope Pushdowns 3×12. Keep 1–2 reps in reserve on set 1 and add 2.5 kg next time you hit the top of the rep range.`;
    }
    if (summary.splitLabel === 'Full Body') {
      return `Start with Full Body A: Goblet or Barbell Squat 3×8, Bench Press 3×8, Seated Cable Row 3×10, RDL 3×10, and Hanging Knee Raises 3×12. Aim to beat last week by one clean rep per exercise.`;
    }
    return `For Upper A: Incline Barbell Press 3×6–8, Chest-Supported Row 3×8–10, Overhead Press 3×8, Lat Pulldown 3×10–12, and Cable Lateral Raises 3×15. Log every set and I’ll adjust next week’s load automatically.`;
  }

  if (text.includes('calorie') || text.includes('macro') || text.includes('protein') || text.includes('diet') || text.includes('eat')) {
    return `You’re currently at ~${summary.calories} kcal/day with ${summary.proteinGrams}g protein on a ${diet} setup for ${goal}. If your weekly weight average drifts off target for 14 days, shift calories by ±150 kcal while keeping protein steady.`;
  }

  if (text.includes('split') || text.includes('frequency') || text.includes('why')) {
    return `With your weekly pace, a ${summary.splitLabel} split hits every major muscle twice a week with enough recovery between heavy sessions—ideal for ${goal} without burning out your joints.`;
  }

  if (text.includes('sleep') || text.includes('recover') || text.includes('sore')) {
    return `If soreness is still high on training day, drop one working set from your compounds today and keep the load the same. Recovery drives adaptation—target 7–8 hours of sleep and stay hydrated.`;
  }

  return `Got it. Based on your ${summary.splitLabel} plan (~${summary.calories} kcal, ${summary.proteinGrams}g protein), stay consistent with progressive overload this week and let me know if you want to swap an exercise or adjust today’s volume.`;
}
