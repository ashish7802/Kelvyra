import { describe, it, expect } from 'vitest';
import { calculateLeadScore } from './lead-score';

describe('calculateLeadScore', () => {
  it('assigns high score and urgent/high priority to enterprise budget and immediate timeline', () => {
    const result = calculateLeadScore({
      serviceInterests: ['Custom Web Applications & Dashboards', 'AI Lead Intelligence & Scoring Systems'],
      budgetRange: '$15,000+ (₹12L+)',
      timeline: 'Immediate (< 3 Weeks)',
      projectDescription: 'We need a bespoke multi-tenant operations dashboard with automated lead routing.',
      companyName: 'Apex Enterprise',
      websiteUrl: 'https://apex.example.com',
    });

    expect(result.score).toBeGreaterThanOrEqual(70);
    expect(['high', 'urgent']).toContain(result.priority);
    expect(result.reasons.length).toBeGreaterThan(0);
    expect(result.breakdown.budgetScore).toBeGreaterThan(0);
  });

  it('handles low-tier budget and vague descriptions appropriately', () => {
    const result = calculateLeadScore({
      serviceInterests: ['Website Redesign & Speed Optimization'],
      budgetRange: 'Under $1,500',
      timeline: 'Planning Ahead (3+ Months)',
      projectDescription: 'Need a simple fix',
    });

    expect(result.score).toBeLessThan(60);
    expect(['low', 'medium']).toContain(result.priority);
  });

  it('never outputs a score outside the 0 to 100 range', () => {
    const minimal = calculateLeadScore({
      serviceInterests: [],
      budgetRange: '',
      timeline: '',
      projectDescription: '',
    });
    expect(minimal.score).toBeGreaterThanOrEqual(0);
    expect(minimal.score).toBeLessThanOrEqual(100);

    const maximal = calculateLeadScore({
      serviceInterests: ['Custom Web Applications & Dashboards', 'AI Lead Intelligence & Scoring Systems', 'High-Performance eCommerce Stores'],
      budgetRange: 'Enterprise $50,000+',
      timeline: 'Immediate (< 3 Weeks)',
      projectDescription: 'Comprehensive software platform with multi-tenant architecture, data pipelines, automated scoring and external CRM integration.',
      businessChallenge: 'High manual overhead and disconnected legacy databases.',
      companyName: 'Global Corp',
      websiteUrl: 'https://globalcorp.example.com',
    });
    expect(maximal.score).toBeGreaterThanOrEqual(0);
    expect(maximal.score).toBeLessThanOrEqual(100);
  });
});
