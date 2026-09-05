export type LeadPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface LeadScoringInput {
  serviceInterests: string[];
  budgetRange: string;
  timeline: string;
  projectDescription: string;
  businessChallenge?: string | null;
  websiteUrl?: string | null;
  companyName?: string | null;
}

export interface ScoreBreakdown {
  budgetScore: number;
  timelineScore: number;
  serviceScore: number;
  detailScore: number;
  readinessScore: number;
}

export interface LeadScoreResult {
  score: number; // 0 - 100
  priority: LeadPriority;
  reasons: string[];
  breakdown: ScoreBreakdown;
}

/**
 * Calculates a deterministic lead score (0-100) and priority
 * based purely on operational project requirements and readiness.
 * Never uses personal demographics or sensitive traits.
 */
export function calculateLeadScore(input: LeadScoringInput): LeadScoreResult {
  const reasons: string[] = [];

  // 1. Budget Fit (Max: 30 pts)
  let budgetScore = 0;
  const budget = (input.budgetRange || '').toLowerCase();
  if (
    budget.includes('15,000+') ||
    budget.includes('15k+') ||
    budget.includes('50k+') ||
    budget.includes('$50,000+') ||
    budget.includes('enterprise') ||
    budget.includes('12l+') ||
    budget.includes('100k')
  ) {
    budgetScore = 30;
    reasons.push('Enterprise-scale budget tier (+30 pts)');
  } else if (
    budget.includes('6,000 - $15,000') ||
    budget.includes('6k') ||
    budget.includes('5l -') ||
    budget.includes('20k') ||
    budget.includes('$20,000') ||
    budget.includes('15k') ||
    budget.includes('25k')
  ) {
    budgetScore = 25;
    reasons.push('High-value commercial budget tier (+25 pts)');
  } else if (
    budget.includes('3,000 - $6,000') ||
    budget.includes('3k') ||
    budget.includes('2.5l -') ||
    budget.includes('10k') ||
    budget.includes('$10,000')
  ) {
    budgetScore = 20;
    reasons.push('Mid-tier commercial budget (+20 pts)');
  } else if (
    budget.includes('1,500 - $3,000') ||
    budget.includes('1.5k') ||
    budget.includes('1.25l') ||
    budget.includes('5k') ||
    budget.includes('$5,000')
  ) {
    budgetScore = 15;
    reasons.push('Standard growth project budget (+15 pts)');
  } else if (
    budget.includes('under') ||
    budget.includes('<') ||
    budget.includes('1k') ||
    budget.includes('$1,000')
  ) {
    budgetScore = 8;
    reasons.push('Entry-level budget tier (+8 pts)');
  } else {
    budgetScore = 12; // Unspecified / flexible
    reasons.push('Flexible or open budget specified (+12 pts)');
  }

  // 2. Timeline Urgency & Feasibility (Max: 20 pts)
  let timelineScore = 0;
  const timeline = (input.timeline || '').toLowerCase();
  if (timeline.includes('immediate') || timeline.includes('asap') || timeline.includes('urgent') || timeline.includes('this month')) {
    timelineScore = 20;
    reasons.push('Immediate timeline requirement (+20 pts)');
  } else if (timeline.includes('1-2 months') || timeline.includes('1 month') || timeline.includes('soon')) {
    timelineScore = 17;
    reasons.push('Active 1-2 month deployment window (+17 pts)');
  } else if (timeline.includes('3-6 months') || timeline.includes('quarter')) {
    timelineScore = 12;
    reasons.push('Structured quarterly planning window (+12 pts)');
  } else if (timeline.includes('exploratory') || timeline.includes('flexible') || timeline.includes('just looking')) {
    timelineScore = 6;
    reasons.push('Exploratory / early-stage inquiry (+6 pts)');
  } else {
    timelineScore = 10;
    reasons.push('Standard timeline (+10 pts)');
  }

  // 3. Service Scope & Fit (Max: 20 pts)
  let serviceScore = 0;
  const services = input.serviceInterests || [];
  if (services.length > 0) {
    // High-leverage verticals
    const hasAiLead = services.some(s => s.includes('ai') || s.includes('lead'));
    const hasCustomApp = services.some(s => s.includes('custom') || s.includes('app') || s.includes('dashboard'));
    const hasFullWebsite = services.some(s => s.includes('website') || s.includes('redesign'));

    if (hasAiLead && (hasCustomApp || hasFullWebsite)) {
      serviceScore = 20;
      reasons.push('Comprehensive multi-system scope (Web + AI Lead Workflows) (+20 pts)');
    } else if (hasAiLead || hasCustomApp) {
      serviceScore = 18;
      reasons.push('High-intent core vertical match (+18 pts)');
    } else {
      serviceScore = 15;
      reasons.push('Standard service alignment (+15 pts)');
    }
  } else {
    serviceScore = 5;
    reasons.push('General inquiry without specified service (+5 pts)');
  }

  // 4. Specification Completeness & Description Quality (Max: 20 pts)
  let detailScore = 0;
  const descriptionLength = (input.projectDescription || '').trim().length;
  const hasChallenge = !!(input.businessChallenge && input.businessChallenge.trim().length > 15);

  if (descriptionLength > 150 && hasChallenge) {
    detailScore = 20;
    reasons.push('Extremely detailed specification with clear business challenge (+20 pts)');
  } else if (descriptionLength > 100 || (descriptionLength > 50 && hasChallenge)) {
    detailScore = 16;
    reasons.push('Well-defined project description and requirements (+16 pts)');
  } else if (descriptionLength > 40) {
    detailScore = 12;
    reasons.push('Moderate project description (+12 pts)');
  } else {
    detailScore = 5;
    reasons.push('Brief or minimal project description (+5 pts)');
  }

  // 5. Existing Business Readiness (Max: 10 pts)
  let readinessScore = 0;
  const hasCompany = !!(input.companyName && input.companyName.trim().length > 1);
  const hasUrl = !!(input.websiteUrl && input.websiteUrl.trim().length > 3 && input.websiteUrl.includes('.'));

  if (hasCompany && hasUrl) {
    readinessScore = 10;
    reasons.push('Established company with existing web footprint (+10 pts)');
  } else if (hasCompany || hasUrl) {
    readinessScore = 7;
    reasons.push('Identified business venture (+7 pts)');
  } else {
    readinessScore = 3;
    reasons.push('Early stage / individual venture (+3 pts)');
  }

  // Aggregate Total (0 - 100)
  const total = Math.min(100, Math.max(0, budgetScore + timelineScore + serviceScore + detailScore + readinessScore));

  // Determine Priority
  let priority: LeadPriority = 'low';
  if (total >= 80) {
    priority = 'urgent';
  } else if (total >= 65) {
    priority = 'high';
  } else if (total >= 45) {
    priority = 'medium';
  } else {
    priority = 'low';
  }

  return {
    score: total,
    priority,
    reasons,
    breakdown: {
      budgetScore,
      timelineScore,
      serviceScore,
      detailScore,
      readinessScore,
    },
  };
}
