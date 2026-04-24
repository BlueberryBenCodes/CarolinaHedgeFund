export const strategies = [
  {
    title: 'Equities',
    description:
      'Members underwrite long ideas through bottoms-up modeling, valuation ranges, and catalyst mapping before committee vote.'
  },
  {
    title: 'Shorting',
    description:
      'Teams screen for balance-sheet stress, deteriorating unit economics, and consensus mispricing to build defensible short theses.'
  },
  {
    title: 'Derivatives',
    description:
      'Analysts evaluate volatility surfaces, event optionality, and hedging structures to express tactical and risk-managed views.'
  },
  {
    title: 'Fixed Income',
    description:
      'Coverage includes rate direction, spread decomposition, and relative value across Treasuries and corporate credit.'
  }
];

export const marketDashboard = [
  { ticker: 'S&P 500', value: '5,214', move: '+0.6%', explanation: 'Core proxy for U.S. equity risk appetite and broad earnings expectations.' },
  { ticker: '10Y Treasury', value: '4.31%', move: '-3 bps', explanation: 'Anchor for discount rates, valuation multiples, and recession probabilities.' },
  { ticker: 'VIX', value: '15.8', move: '-0.9', explanation: 'Implied volatility benchmark that helps frame positioning and hedge demand.' },
  { ticker: 'WTI Oil', value: '$79.40', move: '+1.1%', explanation: 'Signals inflation sensitivity and geopolitical transmission into macro regimes.' }
];

export const pipeline = [
  { step: 'Idea', detail: 'A sector pod submits a one-page concept with thesis, variant view, and catalyst map.' },
  { step: 'Research', detail: 'Two-week diligence includes channel checks, scenario analysis, and risk tree construction.' },
  { step: 'Pitch', detail: 'Members defend assumptions in front of PMs and receive a conviction rating.' },
  { step: 'Portfolio Review', detail: 'Existing positions are reviewed against thesis progress, sizing, and macro exposure.' },
  { step: 'Archive', detail: 'Completed work is stored with post-mortems to improve next semester process quality.' }
];

export const researchCards = [
  {
    title: 'Equity Pitch',
    summary: 'UNC student-led deep dive into industrial automation margins and capital allocation inflection.'
  },
  {
    title: 'Macro Memo',
    summary: 'Weekly read on U.S. growth resilience, policy path risk, and rate-volatility implications.'
  },
  {
    title: 'Strategy Note',
    summary: 'Cross-asset positioning update comparing quality factor exposure versus cyclical beta.'
  },
  {
    title: 'Fixed Income Brief',
    summary: 'Credit spread snapshot with issuer watchlist and treasury curve scenario framework.'
  }
];

export const memoWorkflow = [
  'Updates to previous pitches',
  'Upcoming pitch previews',
  'Current portfolio and risk considerations',
  'Large macro events',
  'Final seminar project'
];
