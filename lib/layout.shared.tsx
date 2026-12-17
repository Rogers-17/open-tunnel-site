import type { BaseLayoutProps, LinkItemType } from 'fumadocs-ui/layouts/shared';
import { BookOpen, Server } from 'lucide-react';
import { Logo } from '@/components/logo';
import { docsLinks, site } from './site';

export const navLinks: LinkItemType[] = [
  {
    text: 'Docs',
    url: '/docs',
    active: 'nested-url',
    icon: <BookOpen />,
  },
  {
    text: 'Self-hosting',
    url: docsLinks.selfHosting,
    icon: <Server />,
  },
];

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
    },
    links: navLinks,
    githubUrl: site.links.github,
  };
}
