import type { CSSProperties } from 'react';
import { BoltIcon, FocusIcon, PersonIcon, ScrollIcon } from '@/assets/icons';
import { FeatureCardRow, type FeatureCardData } from '@/components/sections/FeatureCard';

const SOLAR_BENEFITS: FeatureCardData[] = [
  {
    icon: ScrollIcon,
    title: 'Environmental Impact',
    text: 'Solar power generates clean, renewable energy, reducing greenhouse gas emissions and minimizing pollution. This helps protect natural ecosystems and promotes biodiversity, all while actively combating climate change for a healthier planet.',
  },
  {
    icon: PersonIcon,
    title: 'Renewable & Sustainable',
    text: 'The sun is an infinite energy source, providing a sustainable and reliable resource for our energy needs. By tapping into solar power, we can ensure a future with lower environmental impact and an abundant, eco-friendly energy supply.',
  },
  {
    icon: BoltIcon,
    title: 'Lower Energy Costs',
    text: 'Solar panels offer significant savings by cutting or eliminating electricity bills. Over time, homeowners and businesses can benefit from financial incentives and government support, making solar energy a cost-effective, long-term investment.',
  },
  {
    icon: FocusIcon,
    title: 'Energy Independence',
    text: 'By producing solar energy locally, we reduce dependence on traditional fossil fuels and external energy sources. This promotes energy security, stabilizes electricity prices, and empowers communities to be self-sufficient and resilient.',
  },
];

/** The four solar-benefit cards shared by Land Partnership and Solar Power. */
export default function SolarBenefitCards({ tinted, style }: { tinted?: boolean; style?: CSSProperties }) {
  return <FeatureCardRow className="solar-benefits" cards={SOLAR_BENEFITS} tinted={tinted} style={{ gap: 24, ...style }} />;
}
