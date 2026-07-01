import type { WizardData } from '@/context/AppContext';

const FLAG_MAP: Record<string, string> = {
  'Singapore': '🇸🇬',
  'United States': '🇺🇸',
  'United Kingdom': '🇬🇧',
  'UAE': '🇦🇪',
  'Japan': '🇯🇵',
  'Germany': '🇩🇪',
  'France': '🇫🇷',
  'Netherlands': '🇳🇱',
  'China': '🇨🇳',
  'India (for NRI investments)': '🇮🇳',
  'Australia': '🇦🇺',
  'Canada': '🇨🇦',
  'South Korea': '🇰🇷',
  'Mauritius': '🇲🇺',
  'Israel': '🇮🇱',
  'Saudi Arabia': '🇸🇦',
  'Qatar': '🇶🇦',
  'Hong Kong': '🇭🇰',
  'Taiwan': '🇹🇼',
};

export function buildDealSummary(wizardData: WizardData): string {
  const flag = FLAG_MAP[wizardData.originCountry] ?? '🌐';
  const country = wizardData.originCountry || 'Unknown Country';
  const investorType = wizardData.investorType || 'Investor';
  const sector = wizardData.sector || 'Unknown Sector';
  const pct = wizardData.ownershipPct ?? 40;
  const instrument = wizardData.instruments.length > 0 ? wizardData.instruments.join(' + ') : 'Equity Shares';
  return `${flag} ${country} ${investorType} → ${sector} · ${pct}% via ${instrument}`;
}

export function getTodayFormatted(): string {
  return new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
}
