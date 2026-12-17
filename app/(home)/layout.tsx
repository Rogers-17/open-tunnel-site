import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { GitHubStarsLink } from '@/components/github-stars';
import { SiteFooter } from '@/components/site-footer';
import { baseOptions } from '@/lib/layout.shared';
import { site } from '@/lib/site';

export default function Layout({ children }: LayoutProps<'/'>) {
  const options = baseOptions();

  return (
    <HomeLayout
      {...options}
      githubUrl={undefined}
      links={[
        ...(options.links ?? []),
        { type: 'custom', on: 'nav', secondary: true, children: <GitHubStarsLink /> },
        {
          type: 'main',
          on: 'menu',
          text: 'GitHub',
          url: site.links.github,
          external: true,
        },
      ]}
    >
      {children}
      <SiteFooter />
    </HomeLayout>
  );
}
