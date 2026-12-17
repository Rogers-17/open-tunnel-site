import { Comparison } from '@/components/sections/comparison';
import { DocsTeaser } from '@/components/sections/docs-teaser';
import { Features } from '@/components/sections/features';
import { Hero } from '@/components/sections/hero';
import { HowItWorks } from '@/components/sections/how-it-works';
import { OpenSource } from '@/components/sections/open-source';
import { SelfHosting } from '@/components/sections/self-hosting';
import { UseCases } from '@/components/sections/use-cases';

/** Rebuild at most once an hour so the GitHub stars and npm version stay fresh. */
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <UseCases />
      <Comparison />
      <DocsTeaser />
      <SelfHosting />
      <OpenSource />
    </>
  );
}
